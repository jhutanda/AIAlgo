import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { AlgorithmLayout } from '../components/layout/AlgorithmLayout';
import { algorithms } from '../data/algorithms';
import { BubbleSortVisualizer } from '../components/visualizers/BubbleSortVisualizer';
import { motion } from 'framer-motion';
import { Clock, Database, Lightbulb, AlertTriangle, BookOpen, Bot } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { ChatModal } from '../components/ui/ChatModal';
import { useState } from 'react';

export const AlgorithmView: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [isChatOpen, setIsChatOpen] = useState(false);
    const data = algorithms[id || ''];

    if (!data) {
        return <Navigate to="/classical" replace />;
    }

    const sidebarData = [
        { id: 'bubble-sort', name: 'Bubble Sort', path: '/classical/bubble-sort' },
        // { id: 'merge-sort', name: 'Merge Sort', path: '/classical/merge-sort' }, 
    ];

    return (
        <AlgorithmLayout
            title={data.title}
            category={data.category}
            sidebarData={sidebarData}
        >
            <div className="space-y-12">
                {/* 1. Visualizer Section */}
                <section className="glass-panel p-6 min-h-[400px] flex flex-col relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--color-primary)/0.05)] to-transparent -z-10" />

                    <div className="absolute top-4 right-4 z-20">
                        <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => setIsChatOpen(true)}
                            className="bg-gradient-to-r from-pink-500 to-violet-600 border-none text-white hover:opacity-90 shadow-lg"
                        >
                            <Bot className="w-4 h-4 mr-2" /> Ask AI Teacher
                        </Button>
                    </div>

                    <div className="flex-1 flex items-center justify-center w-full">

                        {id === 'bubble-sort' ? (
                            <BubbleSortVisualizer />
                        ) : (
                            <div className="text-center z-10">
                                <p className="text-[hsl(var(--color-text-muted))] mb-4">Interactive Visualizer Coming Soon</p>
                                <div className="flex gap-2 justify-center">
                                    {[50, 80, 40, 90, 30].map((h, i) => (
                                        <div
                                            key={i}
                                            className="w-8 bg-[hsl(var(--color-primary))] rounded-t-sm opacity-80"
                                            style={{ height: h * 2 }}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}

                    </div>
                </section>

                {/* 2. Definition & Analogy */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="glass-panel p-6 border-l-4 border-l-[hsl(var(--color-primary))]"
                    >
                        <h3 className="flex items-center gap-2 text-lg font-bold mb-3 text-[hsl(var(--color-primary))]">
                            <BookOpen className="w-5 h-5" /> Definition
                        </h3>
                        <p className="text-[hsl(var(--color-text-muted))] leading-relaxed">
                            {data.definition}
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="glass-panel p-6 border-l-4 border-l-[hsl(var(--color-secondary))]"
                    >
                        <h3 className="flex items-center gap-2 text-lg font-bold mb-3 text-[hsl(var(--color-secondary))]">
                            <Lightbulb className="w-5 h-5" /> Real-Life Analogy
                        </h3>
                        <p className="text-[hsl(var(--color-text-muted))] leading-relaxed">
                            {data.analogy}
                        </p>
                    </motion.div>
                </div>

                {/* 3. Steps & Complexity */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-6">
                        <h3 className="text-xl font-bold mb-4">Step-by-Step Working</h3>
                        <div className="space-y-4">
                            {data.steps.map((step, index) => (
                                <div key={index} className="flex gap-4">
                                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[hsl(var(--color-surface))] border border-[hsl(var(--color-primary)/0.3)] flex items-center justify-center font-bold text-[hsl(var(--color-primary))]">
                                        {index + 1}
                                    </div>
                                    <p className="pt-1 text-[hsl(var(--color-text-muted))]">{step}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-6">
                        <h3 className="text-xl font-bold mb-4">Complexity</h3>
                        <div className="glass-panel p-5 space-y-4">
                            <div>
                                <div className="flex items-center gap-2 text-sm text-[hsl(var(--color-text-muted))] mb-1">
                                    <Clock className="w-4 h-4" /> Time Complexity
                                </div>
                                <div className="font-mono text-[hsl(var(--color-accent))]">{data.complexity.time}</div>
                            </div>
                            <div>
                                <div className="flex items-center gap-2 text-sm text-[hsl(var(--color-text-muted))] mb-1">
                                    <Database className="w-4 h-4" /> Space Complexity
                                </div>
                                <div className="font-mono text-[hsl(var(--color-secondary))]">{data.complexity.space}</div>
                            </div>
                        </div>

                        <div className="glass-panel p-5 border border-yellow-500/20 bg-yellow-500/5">
                            <h4 className="flex items-center gap-2 font-bold text-yellow-500 mb-2">
                                <AlertTriangle className="w-4 h-4" /> Common Mistakes
                            </h4>
                            <ul className="list-disc list-inside space-y-1 text-sm text-[hsl(var(--color-text-muted))]">
                                {data.commonMistakes.map((mistake, i) => (
                                    <li key={i}>{mistake}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
                <ChatModal
                    isOpen={isChatOpen}
                    onClose={() => setIsChatOpen(false)}
                    algorithmName={data.title}
                />
            </div>
        </AlgorithmLayout>
    );
};
