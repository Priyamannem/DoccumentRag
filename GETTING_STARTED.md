# 🚀 RAG Document Q&A - Getting Started

## Welcome! 👋

You now have a complete, production-ready RAG (Retrieval Augmented Generation) application that allows you to upload documents and ask AI-powered questions about them.

## 🎯 What This Application Does

1. **Upload Documents** - PDF, DOCX, or TXT files
2. **Process & Index** - Automatically extracts text, chunks it, creates embeddings, and stores in FAISS
3. **Ask Questions** - Chat with your documents using Google Gemini AI
4. **Get Answers** - Receive contextual answers with source citations

## 📸 Application Preview

The application features a modern, premium interface with:
- **Left Panel**: Drag-and-drop document upload with gradient styling
- **Right Panel**: ChatGPT-like chat interface with message history
- **Top Stats**: Real-time dashboard showing documents, chunks, and index status
- **Beautiful Design**: Gradient backgrounds, smooth animations, professional UI

See the generated mockups for visual reference!

## ⚡ Quick Start (3 Steps)

### Step 1: Get Your Google Gemini API Key

1. Visit: **https://makersuite.google.com/app/apikey**
2. Sign in with your Google account
3. Click **"Create API Key"**
4. Copy the key (starts with "AIza...")

### Step 2: Configure Environment

Open `backend\.env.example` and save it as `backend\.env`:

```env
GOOGLE_API_KEY=AIzaSy...YOUR_KEY_HERE
HOST=0.0.0.0
PORT=8000
```

### Step 3: Start the Application

#### Option A: Automated Startup (Easiest)

```powershell
.\start.ps1
```

This script will:
- ✅ Check for .env file
- ✅ Create Python virtual environment
- ✅ Install all dependencies
- ✅ Start backend server (port 8000)
- ✅ Start frontend server (port 5173)
- ✅ Open browser automatically

#### Option B: Docker Deployment

```powershell
.\start-docker.ps1
```

This script will:
- ✅ Build Docker containers
- ✅ Start services with Docker Compose
- ✅ Open browser automatically

## 🌐 Access the Application

Once running:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs

## 📝 First Test

1. **Upload the sample document**
   - Drag and drop `sample_document.txt` or click to browse
   - Wait for "Document processed successfully" message

2. **Ask your first question**
   - Example: "What is Artificial Intelligence?"
   - Example: "What are the types of AI mentioned?"
   - Example: "Explain machine learning"

3. **Review the answer**
   - AI will respond based on document content
   - Sources are shown below the answer
   - Chat history is maintained

## 📚 Documentation Guide

| File | Purpose | When to Read |
|------|---------|--------------|
| **QUICKSTART.md** | Fast setup instructions | Start here! |
| **README.md** | Complete documentation | For detailed info |
| **PROJECT_SUMMARY.md** | Project overview | To understand what's included |
| **TIPS.md** | Best practices & optimization | After basic setup |
| **CHECKLIST.md** | Complete file list | To verify setup |

## 🛠️ Manual Setup (Advanced Users)

### Backend

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
cp .env.example .env
# Edit .env and add your GOOGLE_API_KEY
python api_server.py
```

### Frontend

```powershell
cd frontend
npm install
npm run dev
```

## 🐳 Docker Alternative

If you prefer Docker:

```powershell
# Create .env file
cp .env.example .env
# Edit .env and add your GOOGLE_API_KEY

# Build and run
docker-compose up --build
```

## 🔍 Verify Everything Works

### Check Backend Health
Visit: http://localhost:8000

You should see:
```json
{
  "status": "online",
  "message": "RAG Document Q&A API is running",
  "documents_loaded": false
}
```

### Check Frontend
Visit: http://localhost:5173

You should see the beautiful gradient interface with upload area and chat panel.

### Check API Documentation
Visit: http://localhost:8000/docs

Interactive Swagger UI for testing API endpoints.

## 🎓 Explore with Jupyter Notebook

For deeper understanding:

```powershell
cd backend
.\venv\Scripts\Activate.ps1
pip install jupyter
jupyter notebook notebook.ipynb
```

The notebook includes:
- Step-by-step document processing
- Embedding creation walkthrough
- FAISS indexing tutorial
- Interactive Q&A testing

## 🎨 Customize Your Application

### Change Colors
Edit `frontend/tailwind.config.js`:
```javascript
colors: {
  primary: {
    500: '#0ea5e9',  // Your brand color
  },
}
```

### Adjust Chunk Size
Edit `backend/api_server.py`:
```python
chunks = chunk_text(text, chunk_size=500, chunk_overlap=50)
```

### Modify Retrieved Chunks
Edit `frontend/src/components/Chat.jsx`:
```javascript
const response = await askQuestion(input, 3);  // Change 3 to preferred value
```

## 🚨 Troubleshooting

### Issue: "Backend Offline"
**Solution**: 
- Ensure backend is running on port 8000
- Check terminal for error messages
- Verify GOOGLE_API_KEY is set correctly

### Issue: "Module not found"
**Solution**:
- Backend: Ensure virtual environment is activated
- Frontend: Run `npm install` in frontend directory

### Issue: "Cannot upload file"
**Solution**:
- Check file format (must be PDF, DOCX, or TXT)
- Ensure backend is running
- Check browser console for errors

### Issue: Docker won't start
**Solution**:
- Ensure Docker Desktop is running
- Check .env file exists with API key
- View logs: `docker-compose logs backend`

## 📊 Understanding the Architecture

```
User → Frontend (React) → Backend (FastAPI) → Processing Pipeline
                                              ↓
                                         Document → Chunks → Embeddings → FAISS
                                              ↓
                                         Query → Retrieval → Gemini AI → Answer
```

## 🎯 What to Do Next

### For Learning:
1. ✅ Read through the Jupyter notebook
2. ✅ Explore API documentation
3. ✅ Review the codebase
4. ✅ Try different documents
5. ✅ Experiment with parameters

### For Development:
1. ✅ Customize the UI
2. ✅ Add new features (see TIPS.md for ideas)
3. ✅ Integrate with your database
4. ✅ Add authentication
5. ✅ Deploy to production

### For Production:
1. ✅ Set up HTTPS/SSL
2. ✅ Configure monitoring
3. ✅ Add rate limiting
4. ✅ Set up backups
5. ✅ Implement authentication
6. ✅ Use environment-specific configs

## 💡 Pro Tips

1. **Start small**: Test with small documents first
2. **Read TIPS.md**: Learn optimization techniques
3. **Use the notebook**: Great for understanding internals
4. **Monitor logs**: Check for errors or issues
5. **Backup your data**: Save FAISS index and uploads

## 🤝 Getting Help

If you encounter issues:

1. **Check documentation**: README.md has detailed troubleshooting
2. **Review logs**: Backend terminal shows detailed errors
3. **API docs**: http://localhost:8000/docs for API testing
4. **Notebook**: Use for debugging processing pipeline

## 📱 Application Features

### Upload Interface
- Drag and drop support
- File type validation
- Upload progress indicator
- Success/error messages
- Multiple format support

### Chat Interface
- Message history
- User and bot avatars
- Source citations
- Loading animations
- Copy/paste support
- Smooth scrolling

### Dashboard
- Document count
- Chunk statistics
- Index status
- Backend health indicator

## 🎉 You're Ready!

Everything is set up and ready to go. Here's your action plan:

1. ✅ **Add your Google Gemini API key** to `backend\.env`
2. ✅ **Run the startup script**: `.\start.ps1`
3. ✅ **Upload the sample document**: `sample_document.txt`
4. ✅ **Ask your first question**: "What is AI?"
5. ✅ **Explore and customize**: Make it your own!

## 📞 Project Information

- **Technology**: Python, FastAPI, React, Tailwind CSS, FAISS, Google Gemini
- **Deployment**: Local, Docker, Cloud-ready
- **License**: MIT (use freely)
- **Version**: 1.0.0

---

**Happy Building! 🚀**

Need more help? Check out:
- 📖 README.md for complete docs
- 💡 TIPS.md for optimization
- ✅ CHECKLIST.md for feature list
- 📊 PROJECT_SUMMARY.md for overview

*Built with ❤️ using modern AI and web technologies*
