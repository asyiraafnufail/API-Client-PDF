import React, { useState } from 'react';
import { Lock, Copy, Check, Crown, Users, Zap } from 'lucide-react';
import GlassCard from '../components/GlassCard';

const EndpointRow = ({ method, path, desc, auth, authType, delay }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(`${method} ${path}`);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const methodColors = {
        POST: 'bg-green-500/20 text-green-400 border-green-500/30',
        GET: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    };

    const authLabels = {
        jwt: { text: 'JWT', color: 'text-orange-400 bg-orange-500/10 border-orange-500/20' },
        apikey: { text: 'API Key', color: 'text-purple-400 bg-purple-500/10 border-purple-500/20' },
        optional: { text: 'Optional', color: 'text-slate-400 bg-slate-500/10 border-slate-500/20' }
    };

    return (
        <GlassCard delay={delay} className="bg-slate-900/40">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4 flex-1 flex-wrap">
                    <span className={`px-3 py-1.5 rounded-lg border font-bold text-xs tracking-wider ${methodColors[method]}`}>
                        {method}
                    </span>
                    <code className="font-mono text-slate-300 text-sm">{path}</code>
                    {auth && authType && (
                        <div className={`flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full border ${authLabels[authType]?.color}`}>
                            <Lock size={10} /> {authLabels[authType]?.text}
                        </div>
                    )}
                </div>
                <div className="flex items-center gap-4">
                    <p className="text-slate-400 text-sm hidden md:block">{desc}</p>
                    <button
                        onClick={handleCopy}
                        className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
                    >
                        {copied ? <Check size={16} className="text-green-400" /> : <Copy size={16} />}
                    </button>
                </div>
            </div>
        </GlassCard>
    );
};

export default function APIEndpoints() {
    const endpoints = [
        { method: 'POST', path: '/api/auth/register', desc: 'Create new user account', auth: false },
        { method: 'POST', path: '/api/auth/login', desc: 'Authenticate & get JWT token', auth: false },
        { method: 'POST', path: '/api/keys/generate', desc: 'Generate API Key (requires subscription)', auth: true, authType: 'jwt' },
        { method: 'GET', path: '/api/keys', desc: 'Get current API Key', auth: true, authType: 'jwt' },
        { method: 'POST', path: '/api/subscription/upgrade', desc: 'Upgrade to subscription plan', auth: true, authType: 'jwt' },
        { method: 'GET', path: '/api/subscription/status', desc: 'Get current plan & usage', auth: true, authType: 'jwt' },
        { method: 'POST', path: '/api/v1/convert', desc: 'Convert Image to PDF', auth: true, authType: 'optional' },
    ];

    const plans = [
        { name: 'Guest', limit: '3/day', desc: 'No login required', icon: Users },
        { name: 'Basic', limit: '10/day', desc: 'Login, no subscription', icon: Users },
        { name: 'Free', limit: '100/day', desc: 'Free subscription ($0)', icon: Crown },
        { name: 'Pro', limit: '500/day', desc: '$19/month', icon: Zap },
    ];

    return (
        <div className="space-y-6">
            {/* Rate Limits by Plan */}
            <div className="mb-8">
                <h3 className="text-lg font-bold text-white mb-4">Rate Limits by Plan</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {plans.map((plan, i) => (
                        <GlassCard key={i} delay={i * 0.1} className="text-center py-4">
                            <plan.icon className="mx-auto mb-2 text-blue-400" size={24} />
                            <h4 className="text-xl font-bold text-white mb-1">{plan.limit}</h4>
                            <p className="text-sm text-blue-400 font-bold uppercase tracking-wider">{plan.name}</p>
                            <p className="text-xs text-slate-500 mt-1">{plan.desc}</p>
                        </GlassCard>
                    ))}
                </div>
            </div>

            {/* API Info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                {[
                    { label: 'Base URL', val: 'api-imgtopdf.apiservicely.site', sub: 'API Server' },
                    { label: 'Max File Size', val: '10 MB', sub: 'Input Limit' },
                    { label: 'Formats', val: 'JPG, PNG', sub: 'Supported' }
                ].map((stat, i) => (
                    <GlassCard key={i} delay={i * 0.1} className="text-center py-4">
                        <h4 className="text-2xl font-bold text-white mb-1">{stat.val}</h4>
                        <p className="text-xs text-blue-400 font-bold uppercase tracking-wider">{stat.sub}</p>
                        <p className="text-xs text-slate-500 mt-1">{stat.label}</p>
                    </GlassCard>
                ))}
            </div>

            {/* Endpoints List */}
            <h3 className="text-lg font-bold text-white mb-4">Available Endpoints</h3>
            <div className="space-y-3">
                {endpoints.map((ep, idx) => (
                    <EndpointRow key={idx} {...ep} delay={idx * 0.05 + 0.3} />
                ))}
            </div>

            {/* Convert Endpoint Detail */}
            <GlassCard delay={0.5} className="mt-8 bg-gradient-to-br from-blue-900/20 to-purple-900/20 border-blue-500/30">
                <h3 className="text-lg font-bold text-white mb-4">Convert Endpoint Details</h3>
                <div className="space-y-4 text-sm">
                    <div>
                        <p className="text-slate-400 mb-2">Authentication Priority:</p>
                        <ol className="list-decimal list-inside text-slate-300 space-y-1">
                            <li><code className="text-purple-400">x-api-key</code> header → Uses API Key (requires subscription)</li>
                            <li><code className="text-orange-400">Authorization: Bearer</code> → Uses JWT token</li>
                            <li>No auth → Guest mode (tracked by IP)</li>
                        </ol>
                    </div>
                    <div>
                        <p className="text-slate-400 mb-2">Response Headers:</p>
                        <ul className="list-disc list-inside text-slate-300 space-y-1">
                            <li><code className="text-green-400">X-RateLimit-Limit</code>: Your daily limit</li>
                            <li><code className="text-green-400">X-RateLimit-Remaining</code>: Remaining conversions today</li>
                        </ul>
                    </div>
                </div>
            </GlassCard>
        </div>
    );
}
