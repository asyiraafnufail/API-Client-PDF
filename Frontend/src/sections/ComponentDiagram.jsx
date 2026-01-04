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
