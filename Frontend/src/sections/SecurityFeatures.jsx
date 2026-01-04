import React from 'react';
import { Shield, Lock, FileKey, Server, Eye, AlertTriangle } from 'lucide-react';
import GlassCard from '../components/GlassCard';

export default function SecurityFeatures() {
    const features = [
        {
            title: 'API Key Authentication',
            desc: 'Secure access control with revocable keys using SHA-256 hashing.',
            icon: KeyIcon,
            items: ['Hashed storage', 'Scoped permissions', 'Auto-expiration']
        },
        {
            title: 'Rate Limiting',
            desc: 'Advanced traffic control to prevent abuse and DDoS attacks.',
            icon: Server,
            items: ['Sliding window algorithm', 'Per-tier quotas', 'Burst handling']
        },
        {
            title: 'Input Validation',
            desc: 'Strict sanitization of all incoming files and parameters.',
            icon: FileKey,
            items: ['Magic number check', 'Malware scanning', 'Size enforcement']
        },
        {
            title: 'Data Encryption',
            desc: 'End-to-end encryption for data in transit and at rest.',
            icon: Lock,
            items: ['TLS 1.3 throughout', 'AES-256 S3 Encryption', 'Secure deletion']
        },
        {
            title: 'Audit Logging',
            desc: 'Comprehensive immutable logs for all system activities.',
            icon: Eye,
            items: ['Request tracing', 'Error capture', 'Security alerts']
        },
        {
            title: 'Attack Mitigation',
            desc: 'Proactive defense against common web vulnerabilities.',
            icon: Shield,
            items: ['Cloudflare WAF', 'SQLi protection', 'XSS prevention']
        }
    ];

    function KeyIcon({ className }) { return <div className={className}><Lock size={20} /></div> }

    return (
        <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {features.map((feature, idx) => {
                    const Icon = feature.icon;
                    return (
                        <GlassCard key={idx} delay={idx * 0.1} hoverEffect>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-2 bg-red-500/10 rounded-lg text-red-400">
                                    <Icon className="" />
                                </div>
                                <h3 className="text-lg font-bold text-red-100">{feature.title}</h3>
                            </div>
                            <p className="text-sm text-slate-400 mb-4">{feature.desc}</p>
                            <ul className="space-y-2">
                                {feature.items.map((item, i) => (
                                    <li key={i} className="flex items-center gap-2 text-xs text-slate-300">
                                        <Shield size={12} className="text-green-500" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </GlassCard>
                    );
                })}
            </div>

            <GlassCard className="bg-red-900/10 border-red-500/20">
                <div className="flex items-start gap-4">
                    <div className="p-3 bg-red-500/20 rounded-full text-red-400">
                        <AlertTriangle size={24} />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-red-400 mb-2">Automated Data Retention Policy</h3>
                        <p className="text-sm text-slate-400 mb-4">
                            To ensure user privacy and compliance with GDPR/CCPA, our system automatically purges data according to strict schedules.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="bg-slate-900/50 p-3 rounded-lg border border-red-500/10">
                                <div className="text-xs text-slate-500 uppercase font-bold mb-1">Input Images</div>
                                <div className="text-white font-mono">1 Hour</div>
                            </div>
                            <div className="bg-slate-900/50 p-3 rounded-lg border border-red-500/10">
                                <div className="text-xs text-slate-500 uppercase font-bold mb-1">Generated PDFs</div>
                                <div className="text-white font-mono">24 Hours</div>
                            </div>
                            <div className="bg-slate-900/50 p-3 rounded-lg border border-red-500/10">
                                <div className="text-xs text-slate-500 uppercase font-bold mb-1">Failed Jobs</div>
                                <div className="text-white font-mono">7 Days</div>
                            </div>
                        </div>
                    </div>
                </div>
            </GlassCard>
        </div>
    );
}
