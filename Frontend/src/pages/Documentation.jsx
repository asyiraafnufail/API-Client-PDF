import { useState } from 'react';
import { FileText, Database, Shield, Zap, Layers, Server, Code2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Import all sections
import SystemOverview from '../sections/SystemOverview';
import ComponentDiagram from '../sections/ComponentDiagram';
import DatabaseSchema from '../sections/DatabaseSchema';
import APIEndpoints from '../sections/APIEndpoints';
import SecurityFeatures from '../sections/SecurityFeatures';
import TechStack from '../sections/TechStack';
import DetailedDocumentation from '../sections/DetailedDocumentation';

// Components
import GlassCard from '../components/GlassCard';
import NeoButton from '../components/NeoButton';

function Documentation() {
    const [activeTab, setActiveTab] = useState('overview');

    const tabs = [
        { id: 'overview', label: 'Overview', icon: FileText },
        { id: 'component', label: 'Components', icon: Layers },
        { id: 'database', label: 'Database', icon: Database },
        { id: 'api', label: 'API Specs', icon: Server },
        { id: 'security', label: 'Security', icon: Shield },
        { id: 'tech', label: 'Tech Stack', icon: Code2 },
        { id: 'detail', label: 'Detail Docs', icon: Zap },
    ];

    return (
        <div className="min-h-screen pt-20 pb-10 px-4 sm:px-6 lg:px-8">
            {/* Header */}
            <div className="max-w-7xl mx-auto mb-12 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-4">
                        v1.2.0 Request For Comments
                    </span>
                    <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                        Image to PDF <br />
                        <span className="text-blue-500">API Documentation</span>
                    </h1>
                    <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
                        Comprehensive technical documentation for the high-performance conversion API.
                        Including architecture diagrams, database schemas, and data flow.
                    </p>
                </motion.div>
            </div>

            {/* Navigation */}
            <div className="max-w-7xl mx-auto mb-12 overflow-x-auto pb-4 custom-scrollbar">
                <div className="flex gap-2 min-w-max justify-center">
                    {tabs.map((tab) => (
                        <NeoButton
                            key={tab.id}
                            active={activeTab === tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            icon={tab.icon}
                        >
                            {tab.label}
                        </NeoButton>
                    ))}
                </div>
            </div>

            {/* Content Area */}
            <div className="max-w-7xl mx-auto">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 20, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.98 }}
                        transition={{ duration: 0.3 }}
                    >
                        {activeTab === 'overview' && <SystemOverview />}
                        {activeTab === 'component' && <ComponentDiagram />}
                        {activeTab === 'database' && <DatabaseSchema />}
                        {activeTab === 'api' && <APIEndpoints />}
                        {activeTab === 'security' && <SecurityFeatures />}
                        {activeTab === 'tech' && <TechStack />}
                        {activeTab === 'detail' && <DetailedDocumentation />}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Footer */}
            <footer className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 text-center text-slate-500 text-sm">
                <p>&copy; 2025 PWS API Team. High Performance Architecture.</p>
            </footer>
        </div>
    );
}

export default Documentation;
