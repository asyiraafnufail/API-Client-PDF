import React, { useState } from 'react';
import { Database, GitBranch, Workflow, Activity, Share2, FileCode } from 'lucide-react';
import { motion } from 'framer-motion';
import GlassCard from '../components/GlassCard';
import NeoButton from '../components/NeoButton';

const SequenceDiagram = () => {
    const steps = [
        { actor: 'Client', action: 'Upload Image', target: 'API Gateway', type: 'req' },
        { actor: 'API Gateway', action: 'Validate Key', target: 'Auth Service', type: 'req' },
        { actor: 'Auth Service', action: 'Token Valid', target: 'API Gateway', type: 'res' },
        { actor: 'API Gateway', action: 'Forward Data', target: 'Upload Service', type: 'req' },
        { actor: 'Upload Service', action: 'Save File', target: 'S3 Storage', type: 'req' },
        { actor: 'Upload Service', action: 'Job Queued', target: 'Redis Queue', type: 'req' },
        { actor: 'Upload Service', action: 'Job ID', target: 'Client', type: 'res' }
    ];

    return (
        <div className="space-y-4">
            {steps.map((step, i) => (
                <div key={i} className="flex items-center gap-4 text-sm font-mono">
                    <div className="w-24 text-right text-blue-400">{step.actor}</div>
                    <div className="flex-1 flex items-center gap-2">
                        <div className={`h-0.5 flex-1 ${step.type === 'req' ? 'bg-slate-600' : 'bg-green-600/50 dashed'}`} />
                        <span className="text-slate-300 px-2 py-1 bg-slate-800 rounded text-xs">{step.action}</span>
                        <div className="h-0.5 flex-1 bg-slate-600" />
                        <div className="text-slate-600">
                            {step.type === 'req' ? '▶' : '◀'}
                        </div>
                    </div>
                    <div className="w-24 text-left text-purple-400">{step.target}</div>
                </div>
            ))}
        </div>
    );
};

export default function DetailedDocumentation() {
    const [activeTab, setActiveTab] = useState('erd');

    return (
        <div>
            <div className="flex flex-wrap gap-2 mb-8 justify-center p-2 bg-slate-900/50 rounded-xl w-fit mx-auto border border-white/5">
                <NeoButton active={activeTab === 'erd'} onClick={() => setActiveTab('erd')} icon={Database}>ERD</NeoButton>
                <NeoButton active={activeTab === 'sequence'} onClick={() => setActiveTab('sequence')} icon={Workflow}>Sequence</NeoButton>
                <NeoButton active={activeTab === 'dataflow'} onClick={() => setActiveTab('dataflow')} icon={Activity}>Data Flow</NeoButton>
            </div>

            <GlassCard className="min-h-[400px]">
                {activeTab === 'erd' && (
                    <div className="text-center">
                        <h3 className="text-2xl font-bold mb-4 flex items-center justify-center gap-2">
                            <Database className="text-green-400" /> Entity Relationship Diagram
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 text-left">
                            {[
                                {
                                    name: 'users',
                                    color: 'border-blue-500',
                                    fields: [
                                        { name: 'id', type: 'UUID', pk: true },
                                        { name: 'email', type: 'VARCHAR', unique: true },
                                        { name: 'password', type: 'HASH' },
                                        { name: 'created_at', type: 'TIMESTAMP' }
                                    ]
                                },
                                {
                                    name: 'api_keys',
                                    color: 'border-purple-500',
                                    fields: [
                                        { name: 'id', type: 'UUID', pk: true },
                                        { name: 'user_id', type: 'UUID', fk: true },
                                        { name: 'key_hash', type: 'VARCHAR', unique: true },
                                        { name: 'rate_limit', type: 'INT' }
                                    ]
                                },
                                {
                                    name: 'conversions',
                                    color: 'border-pink-500',
                                    fields: [
                                        { name: 'id', type: 'UUID', pk: true },
                                        { name: 'user_id', type: 'UUID', fk: true },
                                        { name: 'status', type: 'ENUM' },
                                        { name: 'output_url', type: 'TEXT' }
                                    ]
                                },
                                {
                                    name: 'jobs',
                                    color: 'border-yellow-500',
                                    fields: [
                                        { name: 'id', type: 'UUID', pk: true },
                                        { name: 'conversion_id', type: 'UUID', fk: true },
                                        { name: 'attempts', type: 'INT' },
                                        { name: 'priority', type: 'INT' }
                                    ]
                                }
                            ].map((table, i) => (
                                <div key={i} className={`bg-slate-900/50 rounded-lg border-l-4 ${table.color} border-y border-r border-slate-700 p-4 hover:bg-slate-800 transition-colors`}>
                                    <div className="flex justify-between items-center mb-3">
                                        <span className="font-bold text-lg text-slate-200">{table.name}</span>
                                        <Database size={14} className="text-slate-500" />
                                    </div>
                                    <div className="space-y-2 font-mono text-xs">
                                        {table.fields.map((field, j) => (
                                            <div key={j} className="flex justify-between items-center text-slate-400 border-b border-slate-800 pb-1 last:border-0">
                                                <div className="flex items-center gap-2">
                                                    {field.pk && <span className="text-yellow-500 text-[10px]">PK</span>}
                                                    {field.fk && <span className="text-blue-500 text-[10px]">FK</span>}
                                                    <span className={field.pk || field.fk ? 'text-slate-200' : ''}>{field.name}</span>
                                                </div>
                                                <span className="text-slate-600">{field.type}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <p className="mt-8 text-slate-500 text-sm italic">
                            *Simplified schema view. See Database section for full details.
                        </p>
                    </div>
                )}

                {activeTab === 'sequence' && (
                    <div>
                        <h3 className="text-2xl font-bold mb-8 flex items-center justify-center gap-2">
                            <Workflow className="text-purple-400" /> Conversion Sequence
                        </h3>
                        <SequenceDiagram />
                    </div>
                )}

                {activeTab === 'dataflow' && (
                    <div className="space-y-6">
                        <h3 className="text-2xl font-bold mb-4 flex items-center justify-center gap-2">
                            <Activity className="text-orange-400" /> Data Flow Levels
                        </h3>

                        {[0, 1, 2].map((level) => (
                            <div key={level} className="flex items-center gap-4 p-4 bg-slate-900/30 rounded-lg">
                                <div className="font-mono text-3xl font-bold text-slate-700">L{level}</div>
                                <div>
                                    <h4 className="font-bold text-slate-200">Level {level} Flow</h4>
                                    <p className="text-sm text-slate-400">
                                        {level === 0 ? 'Context Diagram: System Input/Output' :
                                            level === 1 ? 'Process Decomposition' : 'Detailed Sub-processes'}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </GlassCard>
        </div>
    );
}
