import React from 'react';
import { Server, Users, Database, ArrowRight, FileImage, FileText, Shield } from 'lucide-react';
import GlassCard from '../components/GlassCard';

const FlowStep = ({ number, title, desc }) => (
    <div className="flex items-start gap-4 group">
        <div className="w-10 h-10 rounded-full bg-blue-600/20 border border-blue-500/30 flex items-center justify-center font-bold text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 shadow-[0_0_15px_rgba(37,99,235,0.2)]">
            {number}
        </div>
        <div>
            <h4 className="font-bold text-lg text-slate-200 group-hover:text-blue-400 transition-colors">{title}</h4>
            <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
        </div>
    </div>
);

export default function SystemOverview() {
    return (
        <div className="space-y-8">
            {/* Architecture Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <GlassCard hoverEffect delay={0.1} className="bg-gradient-to-br from-blue-900/20 to-transparent">
                    <div className="mb-4 w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400">
                        <Users size={24} />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Frontend (React)</h3>
                    <p className="text-sm text-slate-400">
                        Single Page Application built with Vite + React. Features glassmorphism UI, subscription management, and drag-drop file upload.
                    </p>
                </GlassCard>

                <GlassCard hoverEffect delay={0.2} className="bg-gradient-to-br from-purple-900/20 to-transparent">
                    <div className="mb-4 w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400">
                        <Server size={24} />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Backend (Express)</h3>
                    <p className="text-sm text-slate-400">
                        RESTful API with JWT authentication, API key management, rate limiting by IP and user plan, and PDF generation with PDFKit.
                    </p>
                </GlassCard>

                <GlassCard hoverEffect delay={0.3} className="bg-gradient-to-br from-pink-900/20 to-transparent">
                    <div className="mb-4 w-12 h-12 rounded-lg bg-pink-500/20 flex items-center justify-center text-pink-400">
                        <Database size={24} />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Database (MySQL)</h3>
                    <p className="text-sm text-slate-400">
                        Stores user accounts, subscription plans, API keys, and usage tracking. Guest usage tracked by IP address.
                    </p>
                </GlassCard>
            </div>

            {/* Processing Flow */}
            <GlassCard delay={0.4} className="relative overflow-hidden">
                <div className="absolute top-0 right-0 p-32 bg-blue-600/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="p-2 bg-green-500/10 rounded-lg text-green-400">
                            <ArrowRight size={20} />
                        </div>
                        <h3 className="text-xl font-bold">Conversion Flow</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
                        <FlowStep number="1" title="Upload Image" desc="User selects JPG/PNG image (max 10MB) via drag-drop or file picker" />
                        <FlowStep number="2" title="Authentication Check" desc="Check API Key, JWT Token, or track by IP for guest users" />
                        <FlowStep number="3" title="Rate Limit Check" desc="Verify daily usage against plan limit (3/10/100/500)" />
                        <FlowStep number="4" title="Increment Usage" desc="Update usage counter in database before processing" />
                        <FlowStep number="5" title="PDF Generation" desc="PDFKit creates PDF with image, auto-sized page" />
                        <FlowStep number="6" title="Stream Response" desc="PDF streamed directly to browser for download" />
                    </div>
                </div>
            </GlassCard>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <GlassCard delay={0.5} className="bg-gradient-to-br from-green-900/10 to-transparent border-green-500/20">
                    <div className="flex items-center gap-3 mb-4">
                        <Shield className="text-green-400" size={24} />
                        <h3 className="text-lg font-bold text-white">Security Features</h3>
                    </div>
                    <ul className="space-y-2 text-sm text-slate-400">
                        <li>• JWT tokens with configurable expiration</li>
                        <li>• bcrypt password hashing</li>
                        <li>• API keys for programmatic access</li>
                        <li>• IP-based tracking for guest abuse prevention</li>
                    </ul>
                </GlassCard>

                <GlassCard delay={0.6} className="bg-gradient-to-br from-orange-900/10 to-transparent border-orange-500/20">
                    <div className="flex items-center gap-3 mb-4">
                        <FileImage className="text-orange-400" size={24} />
                        <h3 className="text-lg font-bold text-white">Conversion Features</h3>
                    </div>
                    <ul className="space-y-2 text-sm text-slate-400">
                        <li>• Supports JPG and PNG formats</li>
                        <li>• Auto-sizing page dimensions</li>
                        <li>• Image centered on page</li>
                        <li>• Temp files auto-deleted after conversion</li>
                    </ul>
                </GlassCard>
            </div>
        </div>
    );
}
