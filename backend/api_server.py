"""
FastAPI Server for RAG Application
Provides REST endpoints for document upload and question answering
"""

import os
import shutil
from pathlib import Path
from typing import List, Optional
from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
import google.generativeai as genai
from sentence_transformers import SentenceTransformer
import faiss
import numpy as np
import PyPDF2
from docx import Document
from langchain.text_splitter import RecursiveCharacterTextSplitter

# Load environment variables
load_dotenv()

# Initialize FastAPI app
app = FastAPI(title="RAG Document Q&A API", version="1.0.0")

# CORS configuration for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configuration
UPLOAD_DIR = Path("uploads")
FAISS_INDEX_PATH = Path("faiss_index")
UPLOAD_DIR.mkdir(exist_ok=True)
FAISS_INDEX_PATH.mkdir(exist_ok=True)

# Initialize Google Gemini
GOOGLE_API_KEY = os.getenv("GOOGLE_API_KEY")
if not GOOGLE_API_KEY:
    raise ValueError("GOOGLE_API_KEY environment variable not set")

genai.configure(api_key=GOOGLE_API_KEY)

# Global state
embedding_model = None
faiss_index = None
document_chunks = []
metadata = []


class QueryRequest(BaseModel):
    query: str
    top_k: int = 3


class QueryResponse(BaseModel):
    answer: str
    sources: List[str]


def load_embedding_model():
    """Load sentence transformer model for embeddings"""
    global embedding_model
    if embedding_model is None:
        print("Loading embedding model...")
        embedding_model = SentenceTransformer('all-MiniLM-L6-v2')
    return embedding_model


def extract_text_from_pdf(file_path: Path) -> str:
    """Extract text from PDF file"""
    text = ""
    with open(file_path, 'rb') as file:
        pdf_reader = PyPDF2.PdfReader(file)
        for page in pdf_reader.pages:
            text += page.extract_text()
    return text


def extract_text_from_docx(file_path: Path) -> str:
    """Extract text from DOCX file"""
    doc = Document(file_path)
    return "\n".join([paragraph.text for paragraph in doc.paragraphs])


def extract_text_from_txt(file_path: Path) -> str:
    """Extract text from TXT file"""
    with open(file_path, 'r', encoding='utf-8') as file:
        return file.read()


def extract_text(file_path: Path) -> str:
    """Extract text based on file extension"""
    extension = file_path.suffix.lower()
    
    if extension == '.pdf':
        return extract_text_from_pdf(file_path)
    elif extension == '.docx':
        return extract_text_from_docx(file_path)
    elif extension == '.txt':
        return extract_text_from_txt(file_path)
    else:
        raise ValueError(f"Unsupported file type: {extension}")


def chunk_text(text: str, chunk_size: int = 500, chunk_overlap: int = 50) -> List[str]:
    """Split text into chunks using RecursiveCharacterTextSplitter"""
    text_splitter = RecursiveCharacterTextSplitter(
        chunk_size=chunk_size,
        chunk_overlap=chunk_overlap,
        length_function=len,
    )
    chunks = text_splitter.split_text(text)
    return chunks


def create_embeddings(chunks: List[str]) -> np.ndarray:
    """Create embeddings for text chunks"""
    model = load_embedding_model()
    embeddings = model.encode(chunks, show_progress_bar=True)
    return embeddings


def create_faiss_index(embeddings: np.ndarray):
    """Create FAISS index from embeddings"""
    global faiss_index
    dimension = embeddings.shape[1]
    faiss_index = faiss.IndexFlatL2(dimension)
    faiss_index.add(embeddings.astype('float32'))
    
    # Save index to disk
    faiss.write_index(faiss_index, str(FAISS_INDEX_PATH / "index.faiss"))


def search_similar_chunks(query: str, top_k: int = 3) -> List[tuple]:
    """Search for similar chunks using FAISS"""
    global faiss_index, document_chunks
    
    if faiss_index is None or len(document_chunks) == 0:
        raise HTTPException(status_code=400, detail="No documents uploaded yet")
    
    model = load_embedding_model()
    query_embedding = model.encode([query]).astype('float32')
    
    distances, indices = faiss_index.search(query_embedding, top_k)
    
    results = []
    for idx, distance in zip(indices[0], distances[0]):
        if idx < len(document_chunks):
            results.append((document_chunks[idx], distance))
    
    return results


def generate_answer_with_gemini(query: str, context_chunks: List[str]) -> str:
    """Generate answer using Google Gemini with retrieved context"""
    context = "\n\n".join(context_chunks)
    
    prompt = f"""You are a helpful assistant that answers questions based on the provided context.
Answer the question using ONLY the information from the context below. If the answer cannot be found in the context, say "I cannot find this information in the uploaded documents."

Context:
{context}

Question: {query}

Answer:"""
    
    try:
        model = genai.GenerativeModel('gemini-1.5-flash')
        response = model.generate_content(prompt)
        return response.text
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error generating answer: {str(e)}")


@app.get("/")
async def root():
    """Health check endpoint"""
    return {
        "status": "online",
        "message": "RAG Document Q&A API is running",
        "documents_loaded": len(document_chunks) > 0
    }


@app.post("/upload")
async def upload_document(file: UploadFile = File(...)):
    """
    Upload and process a document
    Supports: PDF, DOCX, TXT
    """
    global document_chunks, metadata
    
    # Validate file type
    allowed_extensions = {'.pdf', '.docx', '.txt'}
    file_extension = Path(file.filename).suffix.lower()
    
    if file_extension not in allowed_extensions:
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported file type. Allowed: {', '.join(allowed_extensions)}"
        )
    
    # Save uploaded file
    file_path = UPLOAD_DIR / file.filename
    try:
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error saving file: {str(e)}")
    
    try:
        # Extract text
        print(f"Extracting text from {file.filename}...")
        text = extract_text(file_path)
        
        if not text.strip():
            raise HTTPException(status_code=400, detail="No text could be extracted from the file")
        
        # Chunk text
        print("Chunking text...")
        chunks = chunk_text(text)
        document_chunks.extend(chunks)
        
        # Create metadata
        for i, chunk in enumerate(chunks):
            metadata.append({
                "source": file.filename,
                "chunk_id": i,
                "preview": chunk[:100] + "..." if len(chunk) > 100 else chunk
            })
        
        # Create embeddings
        print("Creating embeddings...")
        embeddings = create_embeddings(document_chunks)
        
        # Create FAISS index
        print("Creating FAISS index...")
        create_faiss_index(embeddings)
        
        return {
            "status": "success",
            "message": f"Document '{file.filename}' processed successfully",
            "filename": file.filename,
            "chunks_created": len(chunks),
            "total_chunks": len(document_chunks)
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing document: {str(e)}")


@app.post("/ask", response_model=QueryResponse)
async def ask_question(request: QueryRequest):
    """
    Ask a question and get an answer based on uploaded documents
    """
    if not document_chunks:
        raise HTTPException(
            status_code=400,
            detail="No documents uploaded. Please upload a document first."
        )
    
    try:
        # Search for similar chunks
        print(f"Searching for: {request.query}")
        similar_chunks = search_similar_chunks(request.query, request.top_k)
        
        # Extract chunks and sources
        context_chunks = [chunk for chunk, _ in similar_chunks]
        sources = []
        
        for chunk, distance in similar_chunks:
            # Find metadata for this chunk
            chunk_index = document_chunks.index(chunk)
            if chunk_index < len(metadata):
                sources.append(metadata[chunk_index]["source"])
        
        # Generate answer using Gemini
        print("Generating answer with Gemini...")
        answer = generate_answer_with_gemini(request.query, context_chunks)
        
        return QueryResponse(
            answer=answer,
            sources=list(set(sources))  # Remove duplicates
        )
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing query: {str(e)}")


@app.delete("/reset")
async def reset_database():
    """Reset the database and clear all documents"""
    global document_chunks, metadata, faiss_index
    
    document_chunks = []
    metadata = []
    faiss_index = None
    
    # Clear uploaded files
    for file in UPLOAD_DIR.glob("*"):
        if file.is_file():
            file.unlink()
    
    # Clear FAISS index
    for file in FAISS_INDEX_PATH.glob("*"):
        if file.is_file():
            file.unlink()
    
    return {"status": "success", "message": "Database reset successfully"}


@app.get("/stats")
async def get_stats():
    """Get statistics about the current database"""
    return {
        "total_chunks": len(document_chunks),
        "total_documents": len(set(m["source"] for m in metadata)) if metadata else 0,
        "index_ready": faiss_index is not None,
        "model_loaded": embedding_model is not None
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        app,
        host=os.getenv("HOST", "0.0.0.0"),
        port=int(os.getenv("PORT", 8000))
    )
