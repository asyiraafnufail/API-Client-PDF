import React from 'react';
import { Database, Key, TableProperties as TableIcon } from 'lucide-react';
import GlassCard from '../components/GlassCard';

const TableSchema = ({ name, desc, fields, delay }) => (
    <GlassCard delay={delay} className="group hover:bg-slate-800/50">
        <div className="flex items-center gap-2 mb-3 pb-3 border-b border-white/5">
            <TableIcon size={18} className="text-green-400" />
            <h3 className="text-lg font-bold text-green-400 font-mono">{name}</h3>
        </div>
        <p className="text-slate-400 mb-4 text-xs italic">{desc}</p>
        <div className="space-y-2">
            {fields.map((field, i) => (
                <div key={i} className="flex items-center justify-between text-xs font-mono p-1.5 rounded bg-slate-950/30 border border-white/5 group-hover:border-white/10 transition-colors">
                    <div className="flex items-center gap-2 text-slate-300">
                        {field.key === 'PK' && <Key size={10} className="text-yellow-400" />}
                        {field.key === 'FK' && <Key size={10} className="text-blue-400" />}
                        {!field.key && <div className="w-2.5" />}
                        <span>{field.name}</span>
                        <span className="text-slate-500">{field.type}</span>
                    </div>
                    <span className={`px-1.5 py-0.5 rounded text-[10px] ${field.key === 'PK' ? 'bg-yellow-500/20 text-yellow-400' :
                            field.key === 'FK' ? 'bg-blue-500/20 text-blue-400' :
                                'bg-slate-700/50 text-slate-500'
                        }`}>
                        {field.key || 'COL'}
                    </span>
                </div>
            ))}
        </div>
    </GlassCard>
);

export default function DatabaseSchema() {
    const tables = [
        {
            name: 'users',
            desc: 'Registered user accounts with subscription info',
            fields: [
                { name: 'id', type: 'INT AUTO_INCREMENT', key: 'PK' },
                { name: 'name', type: 'VARCHAR(100)' },
                { name: 'email', type: 'VARCHAR(100) UNIQUE' },
                { name: 'password_hash', type: 'VARCHAR(255)' },
                { name: 'plan_type', type: "ENUM('none','free','pro','engineer')" },
                { name: 'daily_usage', type: 'INT DEFAULT 0' },
                { name: 'last_reset_date', type: 'DATE' },
                { name: 'created_at', type: 'TIMESTAMP' }
            ]
        },
        {
            name: 'api_keys',
            desc: 'API authentication keys for subscribers',
            fields: [
                { name: 'id', type: 'INT AUTO_INCREMENT', key: 'PK' },
                { name: 'user_id', type: 'INT', key: 'FK' },
                { name: 'key_string', type: 'VARCHAR(64) UNIQUE' },
                { name: 'status', type: "ENUM('active','inactive')" },
                { name: 'created_at', type: 'TIMESTAMP' }
            ]
        },
        {
            name: 'guest_usage',
            desc: 'IP-based usage tracking for guest users',
            fields: [
                { name: 'ip_address', type: 'VARCHAR(45)', key: 'PK' },
                { name: 'daily_usage', type: 'INT DEFAULT 0' },
                { name: 'last_reset_date', type: 'DATE' },
                { name: 'created_at', type: 'TIMESTAMP' }
            ]
        }
    ];

    return (
        <div>
            {/* Database Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                <GlassCard className="bg-blue-900/10 border-blue-500/30">
                    <h3 className="font-bold text-blue-400 mb-1 flex items-center gap-2">
                        <Database size={18} /> Primary Storage: MySQL
                    </h3>
                    <p className="text-xs text-slate-400">Relational database for user accounts, API keys, and usage tracking.</p>
                </GlassCard>
                <GlassCard className="bg-green-900/10 border-green-500/30">
                    <h3 className="font-bold text-green-400 mb-1 flex items-center gap-2">
                        <Database size={18} /> File Storage: Local
                    </h3>
                    <p className="text-xs text-slate-400">Temporary upload directory, files deleted after conversion.</p>
                </GlassCard>
            </div>

            {/* Tables */}
            <h3 className="text-lg font-bold text-white mb-4">Database Tables</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tables.map((table, idx) => (
                    <TableSchema key={idx} {...table} delay={idx * 0.1} />
                ))}
            </div>

            {/* Relationships */}
            <GlassCard delay={0.4} className="mt-8 bg-gradient-to-br from-purple-900/20 to-blue-900/20 border-purple-500/30">
                <h3 className="text-lg font-bold text-white mb-4">Table Relationships</h3>
                <div className="space-y-2 text-sm font-mono">
                    <p className="text-slate-300">
                        <span className="text-green-400">api_keys.user_id</span>
                        <span className="text-slate-500"> → </span>
                        <span className="text-yellow-400">users.id</span>
                        <span className="text-slate-500 ml-2">(One-to-Many)</span>
                    </p>
                    <p className="text-slate-400 text-xs mt-2">
                        Each user can have one active API key at a time. Old keys are deactivated when regenerating.
                    </p>
                </div>
            </GlassCard>
        </div>
    );
}
