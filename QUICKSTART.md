# RAG Application - Quick Start Guide

## 🎯 Choose Your Setup Method

### Option 1: Local Development (Recommended for Development)

**Prerequisites:**
- Python 3.10+
- Node.js 18+
- Google Gemini API Key

**Steps:**

1. **Get your Google Gemini API Key**
   - Visit: https://makersuite.google.com/app/apikey
   - Create a new API key
   - Copy the key

2. **Run the startup script**
   ```powershell
   .\start.ps1
   ```

3. **When prompted, add your API key to `backend\.env`**
   ```
   GOOGLE_API_KEY=your_actual_api_key_here
   ```

4. **Access the application**
   - Frontend: http://localhost:5173
   - Backend: http://localhost:8000
   - API Docs: http://localhost:8000/docs

---

### Option 2: Docker Deployment (Recommended for Production)

**Prerequisites:**
- Docker Desktop installed and running
- Google Gemini API Key

**Steps:**

1. **Get your Google Gemini API Key**
   - Visit: https://makersuite.google.com/app/apikey

2. **Add your API key to `.env` file**
   - Copy `.env.example` to `.env`
   - Edit `.env` and add your key:
   ```
   GOOGLE_API_KEY=your_actual_api_key_here
   ```

3. **Run the Docker startup script**
   ```powershell
   .\start-docker.ps1
   ```

4. **Access the application**
   - Frontend: http://localhost:5173
   - Backend: http://localhost:8000

---

## 📚 Manual Setup Instructions

### Backend Setup (Manual)

```powershell
# Navigate to backend
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
.\venv\Scripts\Activate.ps1

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env
# Edit .env and add your GOOGLE_API_KEY

# Run the server
python api_server.py
```

### Frontend Setup (Manual)

```powershell
# Open new terminal and navigate to frontend
cd frontend

# Install dependencies
npm install

# Run development server
npm run dev
```

---

## 🧪 Testing the Application

1. **Upload a document**
   - Click the upload area
   - Select a PDF, DOCX, or TXT file
   - Wait for processing

2. **Ask questions**
   - Type your question in the chat interface
   - Get AI-powered answers based on your document

---

## 🛠️ Using Jupyter Notebook

```powershell
# Navigate to backend
cd backend

# Activate virtual environment (if not already)
.\venv\Scripts\Activate.ps1

# Install Jupyter
pip install jupyter

# Launch notebook
jupyter notebook notebook.ipynb
```

---

## 🐛 Troubleshooting

### Backend won't start
- ✅ Check if `GOOGLE_API_KEY` is set in `.env`
- ✅ Ensure Python 3.10+ is installed
- ✅ Verify virtual environment is activated

### Frontend won't start
- ✅ Check if Node.js is installed
- ✅ Delete `node_modules` and run `npm install` again
- ✅ Ensure port 5173 is available

### "Backend Offline" in UI
- ✅ Ensure backend is running on port 8000
- ✅ Check backend terminal for errors
- ✅ Verify API key is correct

### Docker issues
- ✅ Ensure Docker Desktop is running
- ✅ Check `.env` file has correct API key
- ✅ View logs: `docker-compose logs backend`

---

## 📖 Additional Resources

- **Full README**: See `README.md` for comprehensive documentation
- **API Documentation**: http://localhost:8000/docs (when backend is running)
- **Jupyter Notebook**: `backend/notebook.ipynb` for interactive exploration

---

## 🎉 You're Ready!

The application should now be running. Upload a document and start asking questions!

**Need help?** Check the troubleshooting section or review the full README.md
