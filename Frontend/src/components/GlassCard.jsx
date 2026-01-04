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
