import React from 'react';
import { motion } from 'framer-motion';
import { Sidebar } from './Sidebar';

interface AlgorithmLayoutProps {
    title: string;
    category: string;
    children: React.ReactNode;
    sidebarData: { id: string; name: string; path: string }[];
}

export const AlgorithmLayout: React.FC<AlgorithmLayoutProps> = ({
    title,
    category,
    children,
    sidebarData
}) => {
    return (
        <div className="flex pt-16 min-h-screen">
            <Sidebar title={category} algorithms={sidebarData} />

            <main className="flex-1 p-6 md:p-8 overflow-y-auto h-[calc(100vh-4rem)]">
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-8"
                    >
                        <div className="text-sm text-[hsl(var(--color-text-muted))] mb-2 flex items-center gap-2">
                            <span>{category}</span>
                            <span className="text-[hsl(var(--color-surface))]">/</span>
                            <span className="text-[hsl(var(--color-primary))]">{title}</span>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-[hsl(var(--color-text-muted))]">
                            {title}
                        </h1>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.1 }}
                    >
                        {children}
                    </motion.div>
                </div>
            </main>
        </div>
    );
};
