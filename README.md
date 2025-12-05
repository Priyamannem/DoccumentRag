# RAG Document Q&A Application

A production-ready full-stack Retrieval Augmented Generation (RAG) application that allows users to upload documents, process them using AI, and ask questions about the content using Google Gemini.

## 🌟 Features

- **Document Processing**: Upload PDF, DOCX, and TXT files
- **Intelligent Chunking**: Automatically splits documents using RecursiveCharacterTextSplitter
- **Vector Embeddings**: Creates embeddings using sentence-transformers
- **FAISS Vector Database**: Efficient similarity search
- **AI-Powered Q&A**: Answers questions using Google Gemini 1.5 Flash
- **Modern UI**: Beautiful React interface with Tailwind CSS
- **Real-time Chat**: ChatGPT-like conversation interface
- **Docker Support**: Easy deployment with Docker Compose

## 🏗️ Architecture

```
┌─────────────────┐         ┌──────────────────┐         ┌─────────────────┐
│  React Frontend │◄───────►│  FastAPI Backend │◄───────►│  Google Gemini  │
│  (Port 5173)    │         │    (Port 8000)   │         │      API        │
└─────────────────┘         └──────────────────┘         └─────────────────┘
                                     │
                                     ▼
                            ┌──────────────────┐
                            │  FAISS Vector DB  │
                            │  + Embeddings     │
                            └──────────────────┘
```

## 📋 Prerequisites

- Python 3.10+
- Node.js 18+
- Docker & Docker Compose (for containerized deployment)
- Google Gemini API Key ([Get one here](https://makersuite.google.com/app/apikey))

## 🚀 Quick Start

### 1. Clone and Setup

```bash
cd c:\Desktop\DoccumentRag
```

### 2. Backend Setup

#### Create and activate virtual environment (optional but recommended)

```bash
cd backend
python -m venv venv

# On Windows
.\venv\Scripts\activate

# On Linux/Mac
source venv/bin/activate
```

#### Install dependencies

```bash
pip install -r requirements.txt
```

#### Configure environment variables

```bash
# Copy the example file
cp .env.example .env

# Edit .env and add your Google Gemini API key
# GOOGLE_API_KEY=your_actual_api_key_here
```

#### Run the backend server

```bash
python api_server.py
```

The backend will be available at `http://localhost:8000`

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:5173`

### 4. Access the Application

Open your browser and navigate to `http://localhost:5173`

## 🐳 Docker Deployment

### Using Docker Compose (Recommended)

1. **Create environment file**:

```bash
cp .env.example .env
# Edit .env and add your GOOGLE_API_KEY
```

2. **Build and run**:

```bash
docker-compose up --build
```

3. **Access**:
   - Frontend: `http://localhost:5173`
   - Backend API: `http://localhost:8000`
   - API Docs: `http://localhost:8000/docs`

### Stopping the containers

```bash
docker-compose down
```

### View logs

```bash
docker-compose logs -f
```

## 📊 Using Jupyter Notebook

The project includes an interactive Jupyter Notebook for exploring the RAG pipeline:

1. **Install Jupyter**:

```bash
cd backend
pip install jupyter
```

2. **Launch Notebook**:

```bash
jupyter notebook notebook.ipynb
```

3. **Run cells sequentially** to:
   - Upload and process documents
   - Create embeddings
   - Build FAISS index
   - Test Q&A functionality

## 🔧 API Endpoints

### Health Check
```
GET /
```

### Upload Document
```
POST /upload
Content-Type: multipart/form-data

Body:
- file: PDF/DOCX/TXT file
```

### Ask Question
```
POST /ask
Content-Type: application/json

Body:
{
  "query": "Your question here",
  "top_k": 3
}
```

### Get Statistics
```
GET /stats
```

### Reset Database
```
DELETE /reset
```

## 📁 Project Structure

```
DoccumentRag/
├── backend/
│   ├── api_server.py          # FastAPI server
│   ├── notebook.ipynb         # Jupyter notebook for exploration
│   ├── requirements.txt       # Python dependencies
│   ├── .env.example          # Environment template
│   ├── .gitignore
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Chat.jsx      # Chat interface component
│   │   │   └── FileUpload.jsx # File upload component
│   │   ├── services/
│   │   │   └── api.js        # API service layer
│   │   ├── App.jsx           # Main application
│   │   ├── main.jsx          # Entry point
│   │   └── index.css         # Global styles
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── nginx.conf
│   └── Dockerfile
├── docker-compose.yml
├── .env.example
└── README.md
```

## 🎯 How It Works

1. **Document Upload**: User uploads a PDF, DOCX, or TXT file
2. **Text Extraction**: Backend extracts text from the document
3. **Chunking**: Text is split into chunks using RecursiveCharacterTextSplitter
4. **Embedding**: Each chunk is converted to a vector embedding using sentence-transformers
5. **Indexing**: Embeddings are stored in FAISS for efficient similarity search
6. **Query Processing**: When a user asks a question:
   - Query is converted to an embedding
   - FAISS finds the most similar chunks
   - Context is sent to Google Gemini
   - Gemini generates an answer based on the context
7. **Response**: Answer is displayed in the chat interface with source citations

## 🔑 Environment Variables

### Backend (.env)
```
GOOGLE_API_KEY=your_google_gemini_api_key
HOST=0.0.0.0
PORT=8000
```

### Frontend (optional)
```
VITE_API_URL=http://localhost:8000
```

## 🛠️ Technology Stack

### Backend
- **Python 3.10+**
- **FastAPI**: Modern web framework
- **Google Gemini API**: LLM for answer generation
- **FAISS**: Vector similarity search
- **Sentence Transformers**: Text embeddings
- **LangChain**: Document processing utilities
- **PyPDF2**: PDF text extraction
- **python-docx**: DOCX text extraction

### Frontend
- **React 18**: UI framework
- **Vite**: Build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **Axios**: HTTP client
- **Lucide React**: Icon library

### DevOps
- **Docker**: Containerization
- **Docker Compose**: Multi-container orchestration
- **Nginx**: Web server for production

## 📝 Usage Examples

### 1. Upload a Document

1. Click the upload area or drag & drop a file
2. Wait for processing to complete
3. You'll see a success message with chunk count

### 2. Ask Questions

Example queries:
- "What is the main topic of this document?"
- "Can you summarize the key points?"
- "What does the document say about [specific topic]?"
- "List the main findings"

### 3. View Statistics

The dashboard shows:
- Number of documents uploaded
- Total text chunks
- Index status

## 🔍 Troubleshooting

### Backend won't start
- Ensure `GOOGLE_API_KEY` is set in `.env`
- Check Python version: `python --version` (should be 3.10+)
- Verify all dependencies are installed: `pip install -r requirements.txt`

### Frontend won't start
- Ensure Node.js is installed: `node --version`
- Delete `node_modules` and reinstall: `rm -rf node_modules && npm install`

### "Backend Offline" message
- Ensure backend is running on port 8000
- Check CORS configuration in `api_server.py`
- Verify firewall settings

### Upload fails
- Check file format (PDF, DOCX, or TXT only)
- Ensure file is not corrupted
- Check backend logs for errors

### Docker issues
- Ensure Docker is running
- Check `.env` file exists with correct API key
- View logs: `docker-compose logs backend`

## 🚀 Production Deployment

### Recommended Steps:

1. **Set environment variables** properly
2. **Use a reverse proxy** (Nginx/Traefik) for SSL/TLS
3. **Enable CORS** only for specific domains
4. **Set up monitoring** (logs, health checks)
5. **Use Docker Compose** or Kubernetes for orchestration
6. **Backup** FAISS index and uploads directory regularly

### Environment-Specific Configuration:

```bash
# Production
VITE_API_URL=https://api.yourdomain.com

# Development
VITE_API_URL=http://localhost:8000
```

## 📊 Performance Considerations

- **Chunk Size**: Default is 500 characters. Adjust based on your documents
- **Top K**: Default is 3 chunks for context. Increase for more comprehensive answers
- **Embedding Model**: Using `all-MiniLM-L6-v2` for balance of speed and quality
- **FAISS Index**: Using `IndexFlatL2` for exact search. Consider `IndexIVFFlat` for larger datasets

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🙏 Credits

- **Google Gemini**: LLM API
- **FAISS**: Meta's similarity search library
- **Sentence Transformers**: Hugging Face embeddings
- **FastAPI**: Modern Python web framework
- **React**: Facebook's UI library

## 📧 Support

For issues or questions:
1. Check the troubleshooting section
2. Review API documentation at `http://localhost:8000/docs`
3. Open an issue on GitHub

---

**Built with ❤️ using modern AI and web technologies**
