import React, { useState, useEffect } from 'react';
import FileUpload from './components/FileUpload';
import Chat from './components/Chat';
import { Database, FileText, Brain, RefreshCw } from 'lucide-react';
import { getStats, checkHealth } from './services/api';

function App() {
    const [documentUploaded, setDocumentUploaded] = useState(false);
    const [stats, setStats] = useState(null);
    const [backendOnline, setBackendOnline] = useState(false);

    useEffect(() => {
        checkBackendHealth();
        loadStats();
    }, []);

    const checkBackendHealth = async () => {
        try {
            await checkHealth();
            setBackendOnline(true);
        } catch (error) {
            setBackendOnline(false);
        }
    };

    const loadStats = async () => {
        try {
            const data = await getStats();
            setStats(data);
            setDocumentUploaded(data.total_chunks > 0);
        } catch (error) {
            console.error('Failed to load stats:', error);
        }
    };

    const handleUploadSuccess = (result) => {
        setDocumentUploaded(true);
        loadStats();
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
            {/* Header */}
            <header className="bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-200 sticky top-0 z-10">
                <div className="container mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl shadow-lg">
                                <Brain className="w-8 h-8 text-white" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold gradient-text">
                                    RAG Document Q&A
                                </h1>
                                <p className="text-sm text-gray-600">
                                    AI-Powered Document Intelligence
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            {/* Backend Status */}
                            <div className="flex items-center gap-2">
                                <div
                                    className={`w-2 h-2 rounded-full ${backendOnline ? 'bg-green-500' : 'bg-red-500'
                                        } animate-pulse`}
                                />
                                <span className="text-sm text-gray-600">
                                    {backendOnline ? 'Backend Online' : 'Backend Offline'}
                                </span>
                            </div>

                            {/* Refresh Stats */}
                            <button
                                onClick={loadStats}
                                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                                title="Refresh stats"
                            >
                                <RefreshCw className="w-5 h-5 text-gray-600" />
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="container mx-auto px-6 py-8">
                {/* Stats Bar */}
                {stats && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:shadow-lg transition-shadow">
                            <div className="flex items-center gap-3">
                                <div className="p-3 bg-blue-100 rounded-lg">
                                    <FileText className="w-6 h-6 text-blue-600" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Documents</p>
                                    <p className="text-2xl font-bold text-gray-800">
                                        {stats.total_documents}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:shadow-lg transition-shadow">
                            <div className="flex items-center gap-3">
                                <div className="p-3 bg-purple-100 rounded-lg">
                                    <Database className="w-6 h-6 text-purple-600" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Text Chunks</p>
                                    <p className="text-2xl font-bold text-gray-800">
                                        {stats.total_chunks}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:shadow-lg transition-shadow">
                            <div className="flex items-center gap-3">
                                <div className="p-3 bg-green-100 rounded-lg">
                                    <Brain className="w-6 h-6 text-green-600" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Index Status</p>
                                    <p className="text-lg font-bold text-gray-800">
                                        {stats.index_ready ? (
                                            <span className="text-green-600">✓ Ready</span>
                                        ) : (
                                            <span className="text-yellow-600">⚠ Not Ready</span>
                                        )}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Main Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* File Upload Section */}
                    <div className="space-y-6">
                        <FileUpload onUploadSuccess={handleUploadSuccess} />

                        {/* Info Card */}
                        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl shadow-xl p-8 text-white">
                            <h3 className="text-xl font-bold mb-4">How it works</h3>
                            <ol className="space-y-3">
                                <li className="flex items-start gap-3">
                                    <span className="flex-shrink-0 w-6 h-6 bg-white/20 rounded-full flex items-center justify-center text-sm font-bold">
                                        1
                                    </span>
                                    <span>Upload your PDF, DOCX, or TXT document</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="flex-shrink-0 w-6 h-6 bg-white/20 rounded-full flex items-center justify-center text-sm font-bold">
                                        2
                                    </span>
                                    <span>
                                        The system extracts and processes text into embeddings
                                    </span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="flex-shrink-0 w-6 h-6 bg-white/20 rounded-full flex items-center justify-center text-sm font-bold">
                                        3
                                    </span>
                                    <span>Ask questions about your document content</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="flex-shrink-0 w-6 h-6 bg-white/20 rounded-full flex items-center justify-center text-sm font-bold">
                                        4
                                    </span>
                                    <span>
                                        Get AI-powered answers based on retrieved context
                                    </span>
                                </li>
                            </ol>
                        </div>
                    </div>

                    {/* Chat Section */}
                    <div>
                        <Chat documentUploaded={documentUploaded} />
                    </div>
                </div>

                {/* Footer */}
                <footer className="mt-12 text-center text-gray-600">
                    <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
                        <p className="text-sm">
                            Powered by{' '}
                            <span className="font-semibold text-blue-600">
                                Google Gemini 1.5 Flash
                            </span>
                            ,{' '}
                            <span className="font-semibold text-purple-600">FAISS</span>, and{' '}
                            <span className="font-semibold text-pink-600">
                                Sentence Transformers
                            </span>
                        </p>
                        <p className="text-xs text-gray-500 mt-2">
                            Built with React, FastAPI, and modern AI technologies
                        </p>
                    </div>
                </footer>
            </main>
        </div>
    );
}

export default App;
