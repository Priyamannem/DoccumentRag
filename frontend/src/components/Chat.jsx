import React, { useState, useRef, useEffect } from 'react';
import { Send, Loader2, MessageCircle, Bot, User, Sparkles } from 'lucide-react';
import { askQuestion } from '../services/api';

const Chat = ({ documentUploaded }) => {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!input.trim()) return;

        if (!documentUploaded) {
            setMessages((prev) => [
                ...prev,
                {
                    id: Date.now(),
                    type: 'system',
                    text: 'Please upload a document first before asking questions.',
                },
            ]);
            return;
        }

        const userMessage = {
            id: Date.now(),
            type: 'user',
            text: input,
        };

        setMessages((prev) => [...prev, userMessage]);
        setInput('');
        setLoading(true);

        try {
            const response = await askQuestion(input);

            const botMessage = {
                id: Date.now() + 1,
                type: 'bot',
                text: response.answer,
                sources: response.sources,
            };

            setMessages((prev) => [...prev, botMessage]);
        } catch (error) {
            const errorMessage = {
                id: Date.now() + 1,
                type: 'error',
                text: error.response?.data?.detail || 'Failed to get response. Please try again.',
            };
            setMessages((prev) => [...prev, errorMessage]);
        } finally {
            setLoading(false);
        }
    };

    const LoadingIndicator = () => (
        <div className="flex items-start gap-3 fade-in">
            <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center shadow-lg">
                <Bot className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1 bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-4 shadow-sm">
                <div className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
                    <span className="text-gray-600 text-sm font-medium">Thinking...</span>
                </div>
            </div>
        </div>
    );

    const WelcomeMessage = () => (
        <div className="flex flex-col items-center justify-center h-full text-center p-8 space-y-6">
            <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full blur-2xl opacity-20 animate-pulse-slow"></div>
                <div className="relative p-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl shadow-2xl">
                    <MessageCircle className="w-16 h-16 text-white" />
                </div>
            </div>

            <div className="space-y-2">
                <h3 className="text-3xl font-bold gradient-text">
                    Ready to Answer Your Questions
                </h3>
                <p className="text-gray-500 max-w-md">
                    Upload a document and start asking questions. I'll provide answers based on the content.
                </p>
            </div>

            {documentUploaded && (
                <div className="bg-green-50 border border-green-200 rounded-xl p-4 max-w-md fade-in">
                    <p className="text-green-800 font-medium flex items-center gap-2">
                        <Sparkles className="w-4 h-4" />
                        Document loaded! Ask me anything about it.
                    </p>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-2xl w-full">
                <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                    <p className="text-sm text-gray-600">
                        💡 <strong>Example:</strong> What is the main topic of this document?
                    </p>
                </div>
                <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                    <p className="text-sm text-gray-600">
                        🔍 <strong>Example:</strong> Can you summarize the key points?
                    </p>
                </div>
            </div>
        </div>
    );

    return (
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 flex flex-col h-[700px]">
            {/* Header */}
            <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-2xl">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl">
                        <MessageCircle className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-gray-800">AI Assistant</h2>
                        <p className="text-sm text-gray-600">
                            Powered by Gemini 1.5 Flash
                        </p>
                    </div>
                </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-thin">
                {messages.length === 0 ? (
                    <WelcomeMessage />
                ) : (
                    <>
                        {messages.map((message) => (
                            <div
                                key={message.id}
                                className={`flex items-start gap-3 fade-in ${message.type === 'user' ? 'flex-row-reverse' : ''
                                    }`}
                            >
                                {/* Avatar */}
                                <div
                                    className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center shadow-lg ${message.type === 'user'
                                            ? 'bg-gradient-to-br from-green-500 to-emerald-600'
                                            : message.type === 'error'
                                                ? 'bg-gradient-to-br from-red-500 to-pink-600'
                                                : message.type === 'system'
                                                    ? 'bg-gradient-to-br from-gray-500 to-gray-600'
                                                    : 'bg-gradient-to-br from-purple-500 to-blue-600'
                                        }`}
                                >
                                    {message.type === 'user' ? (
                                        <User className="w-6 h-6 text-white" />
                                    ) : (
                                        <Bot className="w-6 h-6 text-white" />
                                    )}
                                </div>

                                {/* Message Bubble */}
                                <div
                                    className={`flex-1 max-w-[80%] ${message.type === 'user' ? 'text-right' : ''
                                        }`}
                                >
                                    <div
                                        className={`inline-block rounded-2xl p-4 shadow-sm ${message.type === 'user'
                                                ? 'bg-gradient-to-br from-blue-600 to-purple-600 text-white'
                                                : message.type === 'error'
                                                    ? 'bg-red-50 text-red-800 border border-red-200'
                                                    : message.type === 'system'
                                                        ? 'bg-gray-50 text-gray-800 border border-gray-200'
                                                        : 'bg-gradient-to-r from-gray-50 to-gray-100 text-gray-800'
                                            }`}
                                    >
                                        <p className="text-sm leading-relaxed whitespace-pre-wrap">
                                            {message.text}
                                        </p>

                                        {message.sources && message.sources.length > 0 && (
                                            <div className="mt-3 pt-3 border-t border-gray-300">
                                                <p className="text-xs font-semibold mb-1">Sources:</p>
                                                <div className="flex flex-wrap gap-1">
                                                    {message.sources.map((source, idx) => (
                                                        <span
                                                            key={idx}
                                                            className="text-xs bg-white/50 px-2 py-1 rounded-md"
                                                        >
                                                            📄 {source}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}

                        {loading && <LoadingIndicator />}
                        <div ref={messagesEndRef} />
                    </>
                )}
            </div>

            {/* Input Form */}
            <div className="p-6 border-t border-gray-200 bg-gray-50 rounded-b-2xl">
                <form onSubmit={handleSubmit} className="flex gap-3">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder={
                            documentUploaded
                                ? 'Ask a question about your document...'
                                : 'Upload a document first...'
                        }
                        disabled={!documentUploaded || loading}
                        className="flex-1 px-4 py-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed transition-all"
                    />
                    <button
                        type="submit"
                        disabled={!documentUploaded || loading || !input.trim()}
                        className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center gap-2"
                    >
                        {loading ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                        ) : (
                            <>
                                <Send className="w-5 h-5" />
                                <span className="hidden sm:inline">Send</span>
                            </>
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Chat;
