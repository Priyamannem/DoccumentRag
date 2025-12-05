import React, { useState, useCallback } from 'react';
import { Upload, FileText, AlertCircle, CheckCircle, Loader2 } from 'lucide-react';
import { uploadDocument } from '../services/api';

const FileUpload = ({ onUploadSuccess }) => {
    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [status, setStatus] = useState({ type: '', message: '' });
    const [dragActive, setDragActive] = useState(false);

    const handleDrag = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    }, []);

    const handleDrop = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFileChange(e.dataTransfer.files[0]);
        }
    }, []);

    const handleFileChange = (selectedFile) => {
        const allowedTypes = ['.pdf', '.docx', '.txt'];
        const fileExtension = '.' + selectedFile.name.split('.').pop().toLowerCase();

        if (!allowedTypes.includes(fileExtension)) {
            setStatus({
                type: 'error',
                message: `Unsupported file type. Please upload PDF, DOCX, or TXT files.`
            });
            return;
        }

        setFile(selectedFile);
        setStatus({ type: '', message: '' });
    };

    const handleUpload = async () => {
        if (!file) {
            setStatus({ type: 'error', message: 'Please select a file first' });
            return;
        }

        setUploading(true);
        setStatus({ type: '', message: '' });

        try {
            const result = await uploadDocument(file);
            setStatus({
                type: 'success',
                message: `✓ ${result.message} (${result.chunks_created} chunks created)`
            });
            setFile(null);

            if (onUploadSuccess) {
                onUploadSuccess(result);
            }
        } catch (error) {
            setStatus({
                type: 'error',
                message: error.response?.data?.detail || 'Failed to upload document'
            });
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl">
                    <Upload className="w-6 h-6 text-white" />
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">Upload Document</h2>
                    <p className="text-sm text-gray-500">PDF, DOCX, or TXT files supported</p>
                </div>
            </div>

            {/* Drag and Drop Area */}
            <div
                className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 ${dragActive
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'
                    }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
            >
                <input
                    type="file"
                    id="file-upload"
                    className="hidden"
                    accept=".pdf,.docx,.txt"
                    onChange={(e) => e.target.files[0] && handleFileChange(e.target.files[0])}
                />

                <label htmlFor="file-upload" className="cursor-pointer">
                    <div className="flex flex-col items-center gap-4">
                        <div className="p-4 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full">
                            <FileText className="w-12 h-12 text-blue-600" />
                        </div>

                        {file ? (
                            <div className="fade-in">
                                <p className="text-lg font-semibold text-gray-800">{file.name}</p>
                                <p className="text-sm text-gray-500 mt-1">
                                    {(file.size / 1024).toFixed(2)} KB
                                </p>
                            </div>
                        ) : (
                            <>
                                <div>
                                    <p className="text-lg font-semibold text-gray-700">
                                        Drag & drop your file here
                                    </p>
                                    <p className="text-sm text-gray-500 mt-1">or click to browse</p>
                                </div>
                                <div className="flex gap-2 text-xs text-gray-400">
                                    <span className="px-2 py-1 bg-gray-100 rounded">PDF</span>
                                    <span className="px-2 py-1 bg-gray-100 rounded">DOCX</span>
                                    <span className="px-2 py-1 bg-gray-100 rounded">TXT</span>
                                </div>
                            </>
                        )}
                    </div>
                </label>
            </div>

            {/* Upload Button */}
            {file && (
                <button
                    onClick={handleUpload}
                    disabled={uploading}
                    className="w-full mt-6 px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 fade-in"
                >
                    {uploading ? (
                        <span className="flex items-center justify-center gap-2">
                            <Loader2 className="w-5 h-5 animate-spin" />
                            Processing Document...
                        </span>
                    ) : (
                        <span className="flex items-center justify-center gap-2">
                            <Upload className="w-5 h-5" />
                            Upload & Process
                        </span>
                    )}
                </button>
            )}

            {/* Status Messages */}
            {status.message && (
                <div
                    className={`mt-4 p-4 rounded-xl flex items-start gap-3 fade-in ${status.type === 'success'
                            ? 'bg-green-50 border border-green-200'
                            : 'bg-red-50 border border-red-200'
                        }`}
                >
                    {status.type === 'success' ? (
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    ) : (
                        <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    )}
                    <p
                        className={`text-sm font-medium ${status.type === 'success' ? 'text-green-800' : 'text-red-800'
                            }`}
                    >
                        {status.message}
                    </p>
                </div>
            )}
        </div>
    );
};

export default FileUpload;
