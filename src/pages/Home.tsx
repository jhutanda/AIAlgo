import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Box, Cpu, Share2 } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const Home: React.FC = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1 }
    };

    return (
        <div className="relative min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center overflow-hidden pt-16">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[hsl(var(--color-primary)/0.15)] rounded-full blur-[100px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[hsl(var(--color-secondary)/0.15)] rounded-full blur-[100px]" />
            </div>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="container mx-auto px-4 text-center z-10"
            >
                <motion.div variants={itemVariants} className="mb-6 inline-block">
                    <span className="px-4 py-2 rounded-full border border-[hsl(var(--color-primary)/0.3)] bg-[hsl(var(--color-primary)/0.1)] text-[hsl(var(--color-primary))] text-sm font-medium">
                        🚀 The Future of Learning Algorithms
                    </span>
                </motion.div>

                <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
                    Learn Algorithms by <br />
                    <span className="text-gradient">Playing & Exploring</span>
                </motion.h1>

                <motion.p variants={itemVariants} className="text-xl text-[hsl(var(--color-text-muted))] mb-10 max-w-2xl mx-auto leading-relaxed">
                    Experience a new way to understand Logic, ML, and AI. Drag, drop, and watch algorithms come to life with intuitive visualizations and AI-powered explanations.
                </motion.p>

                <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center gap-4 mb-20">
                    <Button size="lg" className="group">
                        Start Learning <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                    <Button variant="outline" size="lg">
                        View Algorithm List
                    </Button>
                </motion.div>

                {/* Feature/Category Cards */}
                <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                    {[
                        {
                            title: 'Classical Algorithms',
                            desc: 'Sorting, Searching, Graphs, and Dynamic Programming.',
                            icon: Box,
                            color: 'text-purple-400'
                        },
                        {
                            title: 'Machine Learning',
                            desc: 'Regression, Classification, clustering and more.',
                            icon: Share2,
                            color: 'text-cyan-400'
                        },
                        {
                            title: 'Deep Learning & AI',
                            desc: 'Neural Networks, CNNs, Transformers & GPT models.',
                            icon: Cpu,
                            color: 'text-pink-400'
                        }
                    ].map((card, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -5 }}
                            className="glass-panel p-8 text-left group hover:border-[hsl(var(--color-primary)/0.5)] transition-colors cursor-pointer"
                        >
                            <div className={`w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mb-4 group-hover:bg-[hsl(var(--color-primary)/0.2)] transition-colors`}>
                                <card.icon className={`w-6 h-6 ${card.color}`} />
                            </div>
                            <h3 className="text-xl font-bold mb-2">{card.title}</h3>
                            <p className="text-[hsl(var(--color-text-muted))]">{card.desc}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>
        </div>
    );
};
