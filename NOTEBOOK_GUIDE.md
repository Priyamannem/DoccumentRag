# 📓 Updated Jupyter Notebook Guide

## ✨ What Changed?

The Jupyter notebook (`backend/notebook.ipynb`) has been updated with **interactive file upload widgets**. You no longer need to type file paths manually!

## 🎯 New Features

### 1. Interactive File Upload
- **Upload button** - Click to select files from your computer
- **Drag and drop** - Simply drag files into the upload area
- **Instant feedback** - See file name and size immediately
- **Format validation** - Only accepts PDF, DOCX, and TXT files

### 2. Interactive Q&A Widget
- **Text input** - Type questions directly in the notebook
- **Ask button** - Click to get answers instantly
- **No code editing needed** - Just type and click!

## 🚀 How to Use

### Step 1: Start Jupyter Notebook

```powershell
cd backend
.\venv\Scripts\Activate.ps1
jupyter notebook notebook.ipynb
```

### Step 2: Run Setup Cells

1. Run **Cell 1**: Install requirements (first time only)
2. Run **Cell 2**: Import libraries and configure API
3. Run **Cell 3**: Load document processing functions
4. Run **Cell 4**: Load text chunking function
5. Run **Cell 5**: Load embedding model

### Step 3: Upload Your Document

**Cell 6** now has an interactive upload widget:

1. **Click "Choose File" button** or **drag and drop** your file
2. Supported formats: PDF, DOCX, TXT
3. You'll see: ✅ File uploaded with filename and size
4. **Click "📄 Process Document"** button
5. Wait for text extraction and chunking to complete

**Screenshots of what you'll see:**
```
📁 Upload Your Document
Supported formats: PDF, DOCX, TXT

[Choose File] button
[📄 Process Document] button

Output:
✅ File uploaded: sample_document.txt
📊 File size: 3.29 KB
👉 Click 'Process Document' button to extract and analyze the text
```

### Step 4: Create Embeddings and Index

1. Run **Cell 7**: Create embeddings (progress bar will show)
2. Run **Cell 8**: Create FAISS index
3. Run **Cell 9**: Load search functions

### Step 5: Ask Questions

#### Option A: Edit Question in Code (Cell 12)
```python
question = "What is Artificial Intelligence?"  # Change this
```
Then run the cell.

#### Option B: Interactive Q&A Widget (Cell 13) ⭐ NEW!

1. Run Cell 13 to display the interactive widget
2. Type your question in the text box
3. Click "🔍 Ask" button
4. Get instant answers with sources!

**Example:**
```
💬 Interactive Q&A
Ask questions about your uploaded document:

[Type your question here...]  [🔍 Ask]

Output:
❓ Question: What is Artificial Intelligence?
🤔 Thinking...
💬 Answer:
================================================================================
Artificial Intelligence (AI) is a branch of computer science...
================================================================================
📚 Sources:
1. (Similarity: 2.3456)
Artificial Intelligence (AI) is a branch of computer science...
```

## 🎨 Visual Example Workflow

```
┌─────────────────────────────────────┐
│  Step 1: Run Setup Cells (1-5)     │
└─────────────────────────────────────┘
            ↓
┌─────────────────────────────────────┐
│  Step 2: Upload File (Cell 6)      │
│  📁 [Choose File] → sample.pdf     │
│  📄 [Process Document]              │
└─────────────────────────────────────┘
            ↓
┌─────────────────────────────────────┐
│  Step 3: Create Embeddings (Cell 7)│
│  Progress: 100% [████████████]      │
└─────────────────────────────────────┘
            ↓
┌─────────────────────────────────────┐
│  Step 4: Create Index (Cell 8)     │
│  ✅ FAISS index created             │
└─────────────────────────────────────┘
            ↓
┌─────────────────────────────────────┐
│  Step 5: Ask Questions (Cell 13)   │
│  [Type question...] [🔍 Ask]       │
│  💬 AI Answer appears below         │
└─────────────────────────────────────┘
```

## 🆚 Before vs After

### ❌ Old Way (Manual File Path)
```python
DOCUMENT_PATH = "path/to/your/document.pdf"  # Had to type this manually
document_text = extract_text(DOCUMENT_PATH)
```

### ✅ New Way (Interactive Upload)
```
📁 Upload Your Document
[Choose File] 👈 Click here or drag & drop
[📄 Process Document]

✅ File uploaded: my_document.pdf
📊 File size: 1.25 MB
```

## 💡 Tips

1. **File Size**: Start with smaller files (< 5MB) for faster processing
2. **PDF Files**: Works best with text-based PDFs (not scanned images)
3. **Progress**: Watch the progress bar during embedding creation
4. **Multiple Questions**: Use the interactive widget (Cell 13) to ask many questions without re-running cells
5. **Save Index**: Run Cell 14 to save your FAISS index for later use
6. **Load Index**: Run Cell 15 to reload a previously processed document

## 🔧 Troubleshooting

### Widget doesn't appear
- Make sure you ran: `pip install ipywidgets`
- Restart Jupyter kernel: Kernel → Restart

### "Choose File" button not working
- Try using drag & drop instead
- Check browser console for errors
- Try refreshing the page

### Upload fails
- Check file format (must be PDF, DOCX, or TXT)
- Try a smaller file first
- Check backend terminal for errors

## 📊 What Each Cell Does

| Cell | Function | Interactive? |
|------|----------|--------------|
| 1-5 | Setup & imports | ❌ No |
| 6 | **File upload** | ✅ Yes - Upload widget |
| 7 | Create embeddings | ❌ No |
| 8 | Create FAISS index | ❌ No |
| 9-11 | Search functions | ❌ No |
| 12 | Ask question (code) | ❌ No |
| 13 | **Ask question (widget)** | ✅ Yes - Q&A widget |
| 14 | Save index | ❌ No |
| 15 | Load index | ❌ No |

## 🎯 Recommended Workflow

For the best experience:

1. **First Time Setup**:
   - Run cells 1-5 sequentially
   - Upload document in cell 6
   - Run cells 7-9 to create index

2. **Asking Questions**:
   - Use Cell 13 (interactive widget) for multiple questions
   - No need to re-run other cells
   - Type, click, get answer!

3. **New Session**:
   - If FAISS index exists, run Cell 15 to load it
   - Skip directly to Cell 13 for questions

## 📝 Example Questions to Try

After uploading `sample_document.txt`:

- "What is Artificial Intelligence?"
- "List the types of AI mentioned"
- "Explain machine learning"
- "What are the applications of AI in healthcare?"
- "What are the ethical considerations discussed?"

## 🎉 Benefits of New Approach

✅ **No file paths to type** - Just click and upload
✅ **Visual feedback** - See filename and size
✅ **Error prevention** - File type validation
✅ **Easier for beginners** - Intuitive interface
✅ **Interactive Q&A** - Ask questions without editing code
✅ **Faster workflow** - Click buttons instead of editing cells

---

**Enjoy your upgraded notebook experience! 🚀**

For any issues, check the main README.md or project documentation.
