import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Upload, FileImage, FileText, ArrowRight, Loader2, AlertCircle, Crown, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import GlassCard from '../components/GlassCard';
import { convert, keys, subscription } from '../services/api';

const Home = () => {
    const navigate = useNavigate();
    const [file, setFile] = useState(null);
    const [dragActive, setDragActive] = useState(false);
    const [converting, setConverting] = useState(false);
    const [user, setUser] = useState(null);
    const [apiKey, setApiKey] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [usage, setUsage] = useState({ daily_usage: 0, plan_type: 'none' });
    const fileInputRef = useRef(null);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
            fetchUserKey();
            fetchStatus();
        }
    }, []);

    const fetchUserKey = async () => {
        try {
            const response = await keys.get();
            if (response.data.data?.apiKey) {
                setApiKey(response.data.data.apiKey);
            }
        } catch (err) { }
    };

    const fetchStatus = async () => {
        try {
            const response = await subscription.getStatus();
            setUsage(response.data.data);
        } catch (err) { }
    };

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            validateAndSetFile(e.dataTransfer.files[0]);
        }
    };

    const handleChange = (e) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            validateAndSetFile(e.target.files[0]);
        }
    };

    const validateAndSetFile = (file) => {
        const validTypes = ['image/jpeg', 'image/png', 'image/jpg'];
        if (validTypes.includes(file.type)) {
            setFile(file);
            setError('');
            setSuccess(false);
        } else {
            setError('Please upload a valid image (JPG/PNG)');
        }
    };

    const handleConvert = async () => {
        if (!file) return;

        setConverting(true);
        setError('');

        try {
            const formData = new FormData();
            formData.append('image', file);

            // Only send API key if user is logged in AND has a valid API key
            // Otherwise let the request go as guest (no auth headers)
            const keyToUse = user && apiKey ? apiKey : null;
            const blob = await convert.imageToPdf(keyToUse, formData);

            // Create download link
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `${file.name.split('.')[0]}.pdf`);
            document.body.appendChild(link);
            link.click();
            link.remove();

            setSuccess(true);
            setFile(null);
            if (user) fetchStatus(); // Update usage count
        } catch (err) {
            const msg = err.message || 'Conversion failed.';
            setError(msg);
            if (msg.toLowerCase().includes('limit')) {
                // If limit reached
                setTimeout(() => navigate('/subscription'), 2000);
            }
        } finally {
            setConverting(false);
        }
    };

    return (
        <div className="min-h-screen pt-20 px-4 flex flex-col items-center justify-center">
            <div className="text-center max-w-3xl mx-auto mb-12">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 flex flex-col md:block items-center justify-center gap-2">
                        <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">Image</span>
                        <span className="text-white mx-4">to</span>
                        <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">PDF</span>
                    </h1>
                    <p className="text-xl text-slate-400 mb-8 max-w-2xl mx-auto">
                        Fast, secure, and developer-friendly conversion tool.
                    </p>

                    {!user ? (
                        <div className="flex items-center justify-center gap-4 text-sm">
                            <span className="px-3 py-1 bg-slate-800 rounded-full text-slate-400 border border-slate-700">
                                Guest Limit: 3 / Day
                            </span>
                            <Link to="/login" className="text-blue-400 hover:text-blue-300 flex items-center gap-1 font-medium">
                                Login for more <ArrowRight size={14} />
                            </Link>
                        </div>
                    ) : (
                        <div className="flex items-center justify-center gap-4 text-sm">
                            <span className="px-3 py-1 bg-slate-800 rounded-full text-slate-400 border border-slate-700 uppercase font-bold text-xs tracking-wider">
                                {usage.plan_type} Plan
                            </span>
                            <Link to="/subscription" className="text-blue-400 hover:text-blue-300 flex items-center gap-1">
                                Upgrade Plan <Crown size={14} />
                            </Link>
                        </div>
                    )}
                </motion.div>
            </div>

            <GlassCard className="max-w-xl w-full p-8 relative overflow-hidden backdrop-blur-2xl">
                {/* Drop Zone */}
                <div
                    className={`relative border-2 border-dashed rounded-2xl h-64 flex flex-col items-center justify-center transition-all duration-300 ${dragActive
                        ? 'border-blue-500 bg-blue-500/10 scale-[1.02]'
                        : file
                            ? 'border-green-500/50 bg-green-500/5'
                            : 'border-slate-700 hover:border-slate-600 hover:bg-slate-800/50'
                        }`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                >
                    <input
                        ref={fileInputRef}
                        type="file"
                        className="hidden"
                        onChange={handleChange}
                        accept="image/png, image/jpeg, image/jpg"
                    />

                    <AnimatePresence mode="wait">
                        {file ? (
                            <motion.div
                                key="file"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                className="text-center"
                            >
                                <div className="w-16 h-16 bg-green-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4 text-green-400">
                                    <FileImage size={32} />
                                </div>
                                <p className="font-medium text-white mb-1">{file.name}</p>
                                <p className="text-sm text-slate-500 mb-4">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                                <button
                                    onClick={() => setFile(null)}
                                    className="text-xs text-red-400 hover:text-red-300"
                                >
                                    Remove file
                                </button>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="empty"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="text-center"
                            >
                                <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-4 text-slate-400">
                                    <Upload size={32} />
                                </div>
                                <p className="font-medium text-slate-300 mb-2">
                                    Drag & Drop image here
                                </p>
                                <p className="text-sm text-slate-500 mb-6">or</p>
                                <button
                                    onClick={() => fileInputRef.current?.click()}
                                    className="px-6 py-2 bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium rounded-lg transition-colors"
                                >
                                    Browse Files
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Error / Success Messages */}
                <AnimatePresence>
                    {error && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="mt-4 p-3 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-400 text-sm"
                        >
                            <AlertCircle size={16} />
                            {error}
                        </motion.div>
                    )}
                    {success && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="mt-4 p-3 bg-green-500/10 border border-green-500/20 rounded-xl flex items-center gap-3 text-green-400 text-sm"
                        >
                            <FileText size={16} />
                            PDF Downloaded Successfully!
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Convert Button */}
                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleConvert}
                    disabled={!file || converting}
                    className={`w-full mt-6 py-4 rounded-xl font-bold flex items-center justify-center gap-2 text-lg shadow-xl shadow-blue-900/20 transition-all ${file
                        ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white cursor-pointer'
                        : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                        }`}
                >
                    {converting ? (
                        <>
                            <Loader2 className="animate-spin" /> Converting...
                        </>
                    ) : (
                        <>
                            Convert to PDF <ArrowRight className={file ? 'text-white' : 'text-slate-500'} />
                        </>
                    )}
                </motion.button>
            </GlassCard>

            <div className="mt-8 text-center">
                <Link to="/docs" className="text-slate-500 hover:text-slate-300 transition-colors text-sm flex items-center gap-2">
                    <FileText size={14} /> Read Documentation
                </Link>
            </div>
        </div>
    );
};

export default Home;
