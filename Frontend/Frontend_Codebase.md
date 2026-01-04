# Frontend Codebase

## package.json

```json
{
  "name": "frontend",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  },
  "dependencies": {
    "@tailwindcss/postcss": "^4.1.18",
    "autoprefixer": "^10.4.23",
    "framer-motion": "^12.23.26",
    "lucide-react": "^0.562.0",
    "postcss": "^8.5.6",
    "react": "^19.2.0",
    "react-dom": "^19.2.0",
    "tailwindcss": "^4.1.18"
  },
  "devDependencies": {
    "@eslint/js": "^9.39.1",
    "@types/react": "^19.2.5",
    "@types/react-dom": "^19.2.3",
    "@vitejs/plugin-react": "^5.1.1",
    "eslint": "^9.39.1",
    "eslint-plugin-react-hooks": "^7.0.1",
    "eslint-plugin-react-refresh": "^0.4.24",
    "globals": "^16.5.0",
    "vite": "^7.2.4"
  }
}

```

## vite.config.js

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})

```

## tailwind.config.js

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}

```

## postcss.config.js

```javascript
export default {
    plugins: {
        '@tailwindcss/postcss': {},
        autoprefixer: {},
    },
}

```

## index.html

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>frontend</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>

```

## src/main.jsx

```javascript
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

```

## src/index.css

```css
@import "tailwindcss";

:root {
  font-family: Inter, system-ui, Avenir, Helvetica, Arial, sans-serif;
}

body {
  margin: 0;
  min-width: 320px;
  min-height: 100vh;
  background-color: #0f172a;
  color: white;
}

/* Glassmorphism Utilities */
.glass-panel {
  background: rgba(30, 41, 59, 0.7);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
}

.glass-card {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.glass-card:hover {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.02) 100%);
  border-color: rgba(255, 255, 255, 0.1);
}

/* Scrollbar */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: #0f172a;
}

::-webkit-scrollbar-thumb {
  background: #334155;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #475569;
}
```

## src/App.jsx

```javascript
import React, { useState } from 'react';
import { Server, Code, Database, Zap, Shield, FileText, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import NeoButton from './components/NeoButton';
import SystemOverview from './sections/SystemOverview';
import ComponentDiagram from './sections/ComponentDiagram';
import DatabaseSchema from './sections/DatabaseSchema';
import APIEndpoints from './sections/APIEndpoints';
import SecurityFeatures from './sections/SecurityFeatures';
import TechStack from './sections/TechStack';
import DetailedDocumentation from './sections/DetailedDocumentation';

function App() {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', name: 'System Overview', icon: Server },
    { id: 'component', name: 'Komponen', icon: Code },
    { id: 'database', name: 'Database', icon: Database },
    { id: 'api', name: 'API Endpoints', icon: Zap },
    { id: 'security', name: 'Security', icon: Shield },
    { id: 'tech', name: 'Tech Stack', icon: FileText },
    { id: 'detailed', name: 'Detail Docs', icon: Activity }
  ];

  return (
    <div className="min-h-screen bg-[#0f172a] text-white relative overflow-hidden selection:bg-blue-500/30">
      {/* Background Gradients */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-600/10 blur-[100px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-600/10 blur-[100px]" />
        <div className="absolute top-[40%] left-[30%] w-[30%] h-[30%] rounded-full bg-cyan-600/5 blur-[80px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium tracking-wide">
            SYSTEM ARCHITECTURE v1.0
          </div>
          <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-white via-blue-200 to-blue-400 bg-clip-text text-transparent tracking-tight">
            Image to PDF Converter API
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Scalable microservices architecture designed for high-performance processing and secure document management.
          </p>
        </motion.div>

        {/* Navigation */}
        <div className="flex flex-wrap gap-3 mb-12 justify-center">
          {tabs.map((tab) => (
            <NeoButton
              key={tab.id}
              id={tab.id}
              active={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              icon={tab.icon}
            >
              {tab.name}
            </NeoButton>
          ))}
        </div>

        {/* Main Content Area */}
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
            {activeTab === 'detailed' && <DetailedDocumentation />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default App;

```

## src/components/GlassCard.jsx

```javascript
import React from 'react';
import { motion } from 'framer-motion';

const GlassCard = ({ children, className = '', hoverEffect = false, delay = 0 }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay }}
            className={`glass-card rounded-2xl p-6 border border-white/10 ${hoverEffect ? 'hover:border-blue-400/30 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10' : ''
                } ${className}`}
        >
            {children}
        </motion.div>
    );
};

export default GlassCard;

```

## src/components/NeoButton.jsx

```javascript
import React from 'react';
import { motion } from 'framer-motion';

const NeoButton = ({ children, onClick, active = false, icon: Icon, className = '' }) => {
    return (
        <motion.button
            whileHover={{ scale: 1.02, backgroundColor: active ? 'rgba(37, 99, 235, 1)' : 'rgba(30, 41, 59, 0.8)' }}
            whileTap={{ scale: 0.98 }}
            onClick={onClick}
            className={`relative overflow-hidden flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 border ${active
                    ? 'bg-blue-600 text-white border-blue-500 shadow-lg shadow-blue-500/30'
                    : 'bg-slate-800/50 text-slate-300 border-white/5 hover:text-white hover:border-white/10'
                } ${className}`}
        >
            {active && (
                <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-500 -z-10"
                />
            )}
            {Icon && <Icon size={18} className={active ? 'text-white' : 'text-slate-400'} />}
            <span className="relative z-10">{children}</span>
        </motion.button>
    );
};

export default NeoButton;

```

## src/sections/SystemOverview.jsx

```javascript
import React from 'react';
import { Server, Users, Database, ArrowRight } from 'lucide-react';
import GlassCard from '../components/GlassCard';

/* Helper for flow steps */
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
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <GlassCard hoverEffect delay={0.1} className="bg-gradient-to-br from-blue-900/20 to-transparent">
                    <div className="mb-4 w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400">
                        <Users size={24} />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Client Layer</h3>
                    <p className="text-sm text-slate-400">
                        Interfaces for users and developers including Web Dashboard, Mobile Apps, and Third-party Integrations.
                    </p>
                </GlassCard>

                <GlassCard hoverEffect delay={0.2} className="bg-gradient-to-br from-purple-900/20 to-transparent">
                    <div className="mb-4 w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400">
                        <Server size={24} />
                    </div>
                    <h3 className="text-xl font-bold mb-2">API Gateway</h3>
                    <p className="text-sm text-slate-400">
                        Centralized entry point managing Authentication, Rate Limiting, and Load Balancing for all requests.
                    </p>
                </GlassCard>

                <GlassCard hoverEffect delay={0.3} className="bg-gradient-to-br from-pink-900/20 to-transparent">
                    <div className="mb-4 w-12 h-12 rounded-lg bg-pink-500/20 flex items-center justify-center text-pink-400">
                        <Database size={24} />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Backend Services</h3>
                    <p className="text-sm text-slate-400">
                        Microservices for Image Processing, Storage management, and async Queue processing.
                    </p>
                </GlassCard>
            </div>

            <GlassCard delay={0.4} className="relative overflow-hidden">
                <div className="absolute top-0 right-0 p-32 bg-blue-600/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="p-2 bg-green-500/10 rounded-lg text-green-400">
                            <ArrowRight size={20} />
                        </div>
                        <h3 className="text-xl font-bold">Processing Flow</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
                        <FlowStep number="1" title="Client Request" desc="User uploads image via API Key authenticated request" />
                        <FlowStep number="2" title="Gateway Check" desc="Validate Key, check Rate Limits & Permissions" />
                        <FlowStep number="3" title="Queueing" desc="Upload to Storage & push Job to Redis Queue" />
                        <FlowStep number="4" title="Processing" desc="Worker picks job, extracts text (OCR), converts to PDF" />
                        <FlowStep number="5" title="Persist" desc="Save result to S3/Storage & update DB status" />
                        <FlowStep number="6" title="Delivery" desc="Return secure download URL & metadata to Client" />
                    </div>
                </div>
            </GlassCard>
        </div>
    );
}

```

## src/sections/ComponentDiagram.jsx

```javascript
import React from 'react';
import { Code, Check, Shield, Database, Cloud, Zap, Bell, Activity } from 'lucide-react';
import GlassCard from '../components/GlassCard';

const ComponentCard = ({ name, desc, features, icon: Icon, delay }) => (
    <GlassCard hoverEffect delay={delay} className="border-t-2 border-t-transparent hover:border-t-purple-500">
        <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
                <Icon size={20} />
            </div>
            <h3 className="text-xl font-bold text-slate-200">{name}</h3>
        </div>
        <p className="text-slate-400 mb-4 text-sm min-h-[40px]">{desc}</p>
        <ul className="space-y-2">
            {features.map((feature, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-slate-300">
                    <Check size={14} className="text-green-400 flex-shrink-0" />
                    {feature}
                </li>
            ))}
        </ul>
    </GlassCard>
);

export default function ComponentDiagram() {
    const components = [
        {
            name: 'API Gateway',
            desc: 'Central entry point handling all incoming traffic.',
            icon: Shield,
            features: ['NGINX / Kong', 'Load Balancer', 'SSL/TLS Termination', 'DDoS Protection']
        },
        {
            name: 'Auth Service',
            desc: 'Manages identity and access control.',
            icon: Code,
            features: ['API Key Generation', 'JWT Tokens', 'Rate Limiting', 'Usage Tracking']
        },
        {
            name: 'Upload Service',
            desc: 'Handles secure file ingestion and validation.',
            icon: Cloud,
            features: ['File Validation', 'Size Check', 'Format Detection', 'Virus Scanning']
        },
        {
            name: 'Conversion Service',
            desc: 'Core engine for image processing.',
            icon: Zap,
            features: ['Image to PDF', 'OCR Processing', 'Compression', 'Watermarking']
        },
        {
            name: 'Storage Service',
            desc: 'Scalable object storage management.',
            icon: Database,
            features: ['AWS S3 / Cloudinary', 'CDN Integration', 'Auto Cleanup', 'Backup']
        },
        {
            name: 'Queue Service',
            desc: 'Asynchronous job processing management.',
            icon: Activity,
            features: ['Redis / RabbitMQ', 'Priority Queue', 'Retry Logic', 'Dead Letter Queue']
        },
        {
            name: 'Notification Service',
            desc: 'Real-time updates and webhooks.',
            icon: Bell,
            features: ['Webhook Delivery', 'Email Alerts', 'Status Updates', 'Error Reporting']
        },
        {
            name: 'Analytics Service',
            desc: 'System health and usage monitoring.',
            icon: Activity,
            features: ['Usage Stats', 'Performance Metrics', 'Error Tracking', 'Admin Dashboard']
        }
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {components.map((comp, idx) => (
                <ComponentCard
                    key={idx}
                    {...comp}
                    delay={idx * 0.1}
                />
            ))}
        </div>
    );
}

```

## src/sections/DatabaseSchema.jsx

```javascript
import React from 'react';
import { Database, Key, TableProperties as TableIcon, Zap } from 'lucide-react';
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
                        {field.includes('(PK)') && <Key size={10} className="text-yellow-400" />}
                        {field.includes('(FK)') && <Key size={10} className="text-blue-400" />}
                        {!field.includes('PK') && !field.includes('FK') && <div className="w-2.5" />}
                        <span>{field.replace(/ \((PK|FK)\)/, '')}</span>
                    </div>
                    <span className={`px-1.5 py-0.5 rounded text-[10px] ${field.includes('PK') ? 'bg-yellow-500/20 text-yellow-400' :
                        field.includes('FK') ? 'bg-blue-500/20 text-blue-400' :
                            'bg-slate-700/50 text-slate-500'
                        }`}>
                        {field.includes('PK') ? 'PK' : field.includes('FK') ? 'FK' : 'COL'}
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
            desc: 'Registered developers & admin accounts',
            fields: ['id (PK)', 'email', 'name', 'password_hash', 'created_at', 'is_active']
        },
        {
            name: 'api_keys',
            desc: 'Authentication keys with rate limits',
            fields: ['id (PK)', 'user_id (FK)', 'key_hash', 'name', 'rate_limit', 'expires_at']
        },
        {
            name: 'conversions',
            desc: 'Core transaction records',
            fields: ['id (PK)', 'user_id (FK)', 'status', 'input_files', 'output_url', 'created_at']
        },
        {
            name: 'usage_logs',
            desc: 'API request auditing',
            fields: ['id (PK)', 'api_key_id (FK)', 'endpoint', 'status', 'latency', 'ip_address']
        },
        {
            name: 'jobs',
            desc: 'Async processing queue state',
            fields: ['id (PK)', 'conversion_id (FK)', 'status', 'priority', 'attempts', 'error_log']
        },
        {
            name: 'subscriptions',
            desc: 'Billing & Quota management',
            fields: ['id (PK)', 'user_id (FK)', 'tier', 'daily_quota', 'features', 'expires_at']
        }
    ];

    return (
        <div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                <GlassCard className="bg-blue-900/10 border-blue-500/30">
                    <h3 className="font-bold text-blue-400 mb-1 flex items-center gap-2">
                        <Database size={18} /> Primary Storage: PostgreSQL
                    </h3>
                    <p className="text-xs text-slate-400">Structured data, relational integrity, complex queries.</p>
                </GlassCard>
                <GlassCard className="bg-red-900/10 border-red-500/30">
                    <h3 className="font-bold text-red-400 mb-1 flex items-center gap-2">
                        <Zap size={18} /> Cache Layer: Redis
                    </h3>
                    <p className="text-xs text-slate-400">Rate limiting counters, session store, job queues.</p>
                </GlassCard>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tables.map((table, idx) => (
                    <TableSchema key={idx} {...table} delay={idx * 0.1} />
                ))}
            </div>
        </div>
    );
}

```

## src/sections/APIEndpoints.jsx

```javascript
import React, { useState } from 'react';
import { Lock, Copy, Check, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import GlassCard from '../components/GlassCard';

const EndpointRow = ({ method, path, desc, auth, highlight, delay }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(`${method} ${path}`);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const methodColors = {
        POST: 'bg-green-500/20 text-green-400 border-green-500/30',
        GET: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
        PUT: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
        DELETE: 'bg-red-500/20 text-red-400 border-red-500/30'
    };

    return (
        <GlassCard
            delay={delay}
            className={`relative group ${highlight ? 'bg-yellow-900/10 border-yellow-500/20' : 'bg-slate-900/40'}`}
        >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4 flex-1">
                    <span className={`px-3 py-1.5 rounded-lg border font-bold text-xs tracking-wider ${methodColors[method] || methodColors.GET}`}>
                        {method}
                    </span>
                    <code className="font-mono text-slate-300 text-sm">{path}</code>
                    {auth && (
                        <div className="flex items-center gap-1 text-[10px] text-orange-400 bg-orange-500/10 px-2 py-0.5 rounded-full border border-orange-500/20">
                            <Lock size={10} /> Secured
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
            {highlight && (
                <div className="absolute top-0 right-0 p-1">
                    <div className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
                </div>
            )}
        </GlassCard>
    );
};

export default function APIEndpoints() {
    const endpoints = [
        { method: 'POST', path: '/api/v1/auth/register', desc: 'Create new user account', auth: false },
        { method: 'POST', path: '/api/v1/auth/login', desc: 'Authenticate & get token', auth: false },
        { method: 'POST', path: '/api/v1/keys/generate', desc: 'Create new API Key', auth: true },
        { method: 'GET', path: '/api/v1/keys', desc: 'List active API Keys', auth: true },
        { method: 'POST', path: '/api/v1/convert', desc: 'Convert Image to PDF', auth: true, highlight: true },
        { method: 'POST', path: '/api/v1/convert/ocr', desc: 'Convert with OCR', auth: true, highlight: true },
        { method: 'POST', path: '/api/v1/convert/watermark', desc: 'Apply watermark', auth: true },
        { method: 'POST', path: '/api/v1/pdf/merge', desc: 'Merge multiple PDFs', auth: true },
        { method: 'GET', path: '/api/v1/jobs/{id}', desc: 'Check job status', auth: true }
    ];

    return (
        <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                {[
                    { label: 'Free Tier', val: '10 req/min', sub: 'Rate Limit' },
                    { label: 'Max File Size', val: '10 MB', sub: 'Input Limit' },
                    { label: 'Retention', val: '24 Hours', sub: 'File Storage' }
                ].map((stat, i) => (
                    <GlassCard key={i} delay={i * 0.1} className="text-center py-4">
                        <h4 className="text-2xl font-bold text-white mb-1">{stat.val}</h4>
                        <p className="text-xs text-blue-400 font-bold uppercase tracking-wider">{stat.sub}</p>
                        <p className="text-xs text-slate-500 mt-1">{stat.label}</p>
                    </GlassCard>
                ))}
            </div>

            <div className="space-y-3">
                {endpoints.map((ep, idx) => (
                    <EndpointRow key={idx} {...ep} delay={idx * 0.05 + 0.3} />
                ))}
            </div>
        </div>
    );
}

```

## src/sections/SecurityFeatures.jsx

```javascript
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

```

## src/sections/TechStack.jsx

```javascript
import React from 'react';
import { Layers, Database, Globe, Server, Cpu, Box, Terminal } from 'lucide-react';
import GlassCard from '../components/GlassCard';

export default function TechStack() {
    const stack = {
        backend: [
            { name: 'Node.js + Express', desc: 'High-performance API Server' },
            { name: 'Python + FastAPI', desc: 'Data Processing Worker' },
            { name: 'Sharp / PDFKit', desc: 'Image manipulation engines' },
            { name: 'Tesseract.js', desc: 'OCR Text Extraction' },
            { name: 'BullMQ', desc: 'Robust Job Queue' }
        ],
        frontend: [
            { name: 'React + Vite', desc: 'Modern SPA Dashboard' },
            { name: 'TailwindCSS', desc: 'Utility-first styling' },
            { name: 'Framer Motion', desc: 'Smooth animations' },
            { name: 'Recharts', desc: 'Data visualization' }
        ],
        database: [
            { name: 'PostgreSQL', desc: 'Primary Relational DB' },
            { name: 'Redis', desc: 'In-memory Cache & Queue' },
            { name: 'Prisma ORM', desc: 'Type-safe Database Access' }
        ],
        infrastructure: [
            { name: 'Docker', desc: 'Containerization' },
            { name: 'AWS S3', desc: 'Scalable Object Storage' },
            { name: 'NGINX', desc: 'Reverse Proxy & Load Balancer' },
            { name: 'GitHub Actions', desc: 'CI/CD Pipeline' }
        ]
    };

    const categories = [
        { id: 'backend', icon: Server, color: 'text-blue-400', bg: 'bg-blue-500/10' },
        { id: 'frontend', icon: Globe, color: 'text-purple-400', bg: 'bg-purple-500/10' },
        { id: 'database', icon: Database, color: 'text-green-400', bg: 'bg-green-500/10' },
        { id: 'infrastructure', icon: Box, color: 'text-orange-400', bg: 'bg-orange-500/10' }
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
                            <h3 className={`text-2xl font-bold capitalize ${cat.color}`}>
                                {cat.id} <span className="text-white">Stack</span>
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
                                        {(cat.id === 'backend' || cat.id === 'infrastructure') && (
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

```

## src/sections/DetailedDocumentation.jsx

```javascript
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

```

