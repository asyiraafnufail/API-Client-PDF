import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Key, Copy, RefreshCw, Shield, AlertCircle, CheckCircle, Crown, Lock, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import GlassCard from '../components/GlassCard';
import { keys, subscription } from '../services/api';

const Dashboard = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [apiKey, setApiKey] = useState(null);
    const [loading, setLoading] = useState(true);
    const [generating, setGenerating] = useState(false);
    const [error, setError] = useState('');
    const [copied, setCopied] = useState(false);
    const [stats, setStats] = useState({ plan_type: 'none', daily_usage: 0 });

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (!storedUser) {
            navigate('/login');
            return;
        }
        setUser(JSON.parse(storedUser));
        initDashboard();
    }, [navigate]);

    const initDashboard = async () => {
        try {
            const [keyRes, statRes] = await Promise.allSettled([
                keys.get(),
                subscription.getStatus()
            ]);

            if (keyRes.status === 'fulfilled' && keyRes.value.data.data) {
                setApiKey(keyRes.value.data.data);
            }
            if (statRes.status === 'fulfilled') {
                setStats(statRes.value.data.data);
            }
        } catch (err) {
            console.error('Init error', err);
        } finally {
            setLoading(false);
        }
    };

    const generateKey = async () => {
        setGenerating(true);
        setError('');
        try {
            const response = await keys.generate();
            setApiKey(response.data.data);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to generate API Key');
        } finally {
            setGenerating(false);
        }
    };

    const copyToClipboard = () => {
        if (apiKey?.apiKey) {
            navigator.clipboard.writeText(apiKey.apiKey);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    const getPlanLimit = (plan) => {
        switch (plan) {
            case 'free': return 100;
            case 'pro': return 500;
            case 'engineer': return 100000;
            default: return 10; // Basic
        }
    };

    if (loading) return null;

    const limit = getPlanLimit(stats.plan_type);
    const percentage = Math.min((stats.daily_usage / limit) * 100, 100);

    return (
        <div className="min-h-screen pt-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
                        <p className="text-slate-400">Manage your API Access & Subscription</p>
                    </div>
                    <div className="flex items-center gap-3 px-4 py-2 bg-slate-800/50 rounded-lg border border-white/5">
                        <Shield className="text-green-400" size={20} />
                        <span className="text-slate-300 font-mono text-sm">{user?.email}</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* API Key Card */}
                    <GlassCard className="p-6 md:col-span-2">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold flex items-center gap-2">
                                <Key className="text-blue-400" /> API Key
                            </h2>
                            {apiKey && (
                                <span className="px-2 py-1 bg-green-500/10 text-green-400 text-xs rounded border border-green-500/20 uppercase font-bold tracking-wider">
                                    Active
                                </span>
                            )}
                        </div>

                        {error && (
                            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center gap-2 text-red-400 text-sm">
                                <AlertCircle size={16} /> {error}
                            </div>
                        )}

                        {stats.plan_type === 'none' ? (
                            <div className="text-center py-8 bg-slate-900/30 rounded-xl border border-white/5">
                                <div className="w-16 h-16 bg-slate-800/50 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Lock className="text-slate-500" size={32} />
                                </div>
                                <h3 className="text-lg font-medium text-white mb-2">API Access Locked</h3>
                                <p className="text-slate-400 text-sm mb-6 max-w-md mx-auto">
                                    You need an active subscription plan to generate and use API Keys.
                                </p>
                                <Link
                                    to="/subscription"
                                    className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:shadow-lg hover:shadow-blue-500/25 text-white rounded-lg font-medium transition-all inline-flex items-center gap-2"
                                >
                                    Subscribe Now <Crown size={16} />
                                </Link>
                            </div>
                        ) : apiKey ? (
                            <div className="space-y-4">
                                <div className="p-4 bg-slate-950/50 rounded-xl border border-white/10 flex items-center justify-between group">
                                    <code className="font-mono text-slate-300 text-sm break-all">
                                        {apiKey.apiKey}
                                    </code>
                                    <button
                                        onClick={copyToClipboard}
                                        className="ml-4 p-2 hover:bg-white/10 rounded-lg transition-colors relative"
                                        title="Copy to clipboard"
                                    >
                                        {copied ? <CheckCircle className="text-green-400" size={18} /> : <Copy className="text-slate-400" size={18} />}
                                    </button>
                                </div>
                                <div className="flex items-center justify-between text-sm text-slate-500">
                                    <span>Created: {new Date(apiKey.createdAt || Date.now()).toLocaleDateString()}</span>
                                    <button
                                        onClick={generateKey}
                                        disabled={generating}
                                        className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors"
                                    >
                                        <RefreshCw size={14} className={generating ? 'animate-spin' : ''} />
                                        Regenerate Key
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="text-center py-6">
                                <p className="text-slate-400 mb-4">All set! Generate your first API Key to get started.</p>
                                <button
                                    onClick={generateKey}
                                    disabled={generating}
                                    className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors"
                                >
                                    Generate Key
                                </button>
                            </div>
                        )}
                    </GlassCard>

                    {/* Usage Stats */}
                    <GlassCard className="p-6">
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="font-bold text-lg text-slate-200">Current Plan</h3>
                            <span className={`uppercase text-xs font-bold px-2 py-1 rounded border ${stats.plan_type === 'none'
                                ? 'bg-slate-800 text-slate-400 border-slate-700'
                                : 'bg-blue-500/10 text-blue-400 border-blue-500/30'
                                }`}>
                                {stats.plan_type === 'none' ? 'Basic' : stats.plan_type}
                            </span>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-slate-400">Daily Usage</span>
                                    <span className="text-white font-mono">{stats.daily_usage} / {limit}</span>
                                </div>
                                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full transition-all duration-500 ${percentage > 90 ? 'bg-red-500' : 'bg-blue-500'}`}
                                        style={{ width: `${percentage}%` }}
                                    />
                                </div>
                            </div>

                            {stats.plan_type === 'none' && (
                                <div className="p-3 bg-yellow-500/5 border border-yellow-500/10 rounded-lg text-xs text-yellow-200/70 flex gap-2">
                                    <AlertCircle size={14} className="shrink-0 mt-0.5" />
                                    <div>
                                        <p className="font-bold mb-1">Upgrade Recommended</p>
                                        <p>You are on the Basic tier (10 req/day). Upgrade to Free Plan for 100 req/day and API access.</p>
                                    </div>
                                </div>
                            )}

                            {stats.plan_type !== 'engineer' && (
                                <Link to="/subscription" className="block w-full text-center py-2 text-sm text-blue-400 hover:text-blue-300 border border-white/5 rounded-lg hover:bg-white/5 transition-colors">
                                    Change Plan
                                </Link>
                            )}
                        </div>
                    </GlassCard>

                    {/* Integration Guide */}
                    <GlassCard className="p-6">
                        <h3 className="font-bold text-lg mb-4 text-slate-200">Quick Integration</h3>
                        <div className="p-3 bg-slate-950/50 rounded-lg border border-white/5 font-mono text-xs text-slate-400 overflow-x-auto mb-4 custom-scrollbar">
                            curl -X POST {window.location.protocol}//{window.location.hostname}:3000/api/v1/convert \<br />
                            &nbsp;&nbsp;-H "x-api-key: {apiKey?.apiKey || 'YOUR_KEY'}" \<br />
                            &nbsp;&nbsp;-F "image=@file.jpg"
                        </div>
                        <div className="text-right">
                            <Link to="/docs" className="text-xs text-slate-500 hover:text-white flex items-center justify-end gap-1">
                                View Full Docs <ArrowRight size={12} />
                            </Link>
                        </div>
                    </GlassCard>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
