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
