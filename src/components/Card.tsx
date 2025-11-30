'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

interface CardProps {
    children: ReactNode;
    className?: string;
    hover?: boolean;
    glow?: boolean;
}

export default function Card({ children, className, hover = false, glow = false }: CardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={hover ? { y: -4, transition: { duration: 0.2 } } : {}}
            className={clsx(
                'glass rounded-2xl p-6 border border-dark-border',
                hover && 'hover:border-glow-purple/50 cursor-pointer',
                glow && 'glow-purple',
                className
            )}
        >
            {children}
        </motion.div>
    );
}
