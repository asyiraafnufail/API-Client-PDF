import React from 'react';
import { Server, Globe, Database, Box, Terminal } from 'lucide-react';
import GlassCard from '../components/GlassCard';

export default function TechStack() {
    const stack = {
        frontend: [
            { name: 'React 18', desc: 'Modern UI Library with Hooks' },
            { name: 'Vite', desc: 'Fast build tool & dev server' },
            { name: 'TailwindCSS', desc: 'Utility-first CSS framework' },
            { name: 'Framer Motion', desc: 'Animation library' },
            { name: 'React Router', desc: 'Client-side routing' },
            { name: 'Lucide React', desc: 'Icon library' }
        ],
        backend: [
            { name: 'Node.js', desc: 'JavaScript runtime' },
            { name: 'Express.js', desc: 'Web framework' },
            { name: 'PDFKit', desc: 'PDF generation library' },
            { name: 'Multer', desc: 'File upload middleware' },
            { name: 'JSON Web Token', desc: 'JWT authentication' },
            { name: 'bcrypt', desc: 'Password hashing' }
        ],
        database: [
            { name: 'MySQL', desc: 'Relational database' },
            { name: 'mysql2', desc: 'Node.js MySQL driver with Promises' }
        ],
        devtools: [
            { name: 'npm', desc: 'Package manager' },
            { name: 'dotenv', desc: 'Environment variables' },
            { name: 'CORS', desc: 'Cross-origin resource sharing' }
        ]
    };

    const categories = [
        { id: 'frontend', icon: Globe, color: 'text-purple-400', bg: 'bg-purple-500/10', label: 'Frontend' },
        { id: 'backend', icon: Server, color: 'text-blue-400', bg: 'bg-blue-500/10', label: 'Backend' },
        { id: 'database', icon: Database, color: 'text-green-400', bg: 'bg-green-500/10', label: 'Database' },
        { id: 'devtools', icon: Box, color: 'text-orange-400', bg: 'bg-orange-500/10', label: 'DevTools' }
    ];

    return (
        <div className="space-y-8">
            {categories.map((cat, idx) => {
                const Icon = cat.icon;
                return (
                    <div key={idx}>
                        <div className="flex items-center gap-3 mb-4">
                            <div className={`p-2 rounded-lg ${cat.bg} ${cat.color}`}>
                                <Icon size={24} />
                            </div>
                            <h3 className={`text-2xl font-bold ${cat.color}`}>
                                {cat.label} <span className="text-white">Stack</span>
                            </h3>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {stack[cat.id].map((item, i) => (
                                <GlassCard key={i} delay={idx * 0.1 + i * 0.05} className="group hover:bg-white/5">
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <h4 className="font-bold text-white group-hover:text-blue-400 transition-colors">{item.name}</h4>
                                            <p className="text-sm text-slate-400 mt-1">{item.desc}</p>
                                        </div>
                                        {cat.id === 'backend' && (
                                            <Terminal size={16} className="text-slate-600 group-hover:text-slate-400 transition-colors" />
                                        )}
                                    </div>
                                </GlassCard>
                            ))}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
