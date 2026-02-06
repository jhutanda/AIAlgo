import React, { useState } from 'react';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';
import { AnimatePresence, motion } from 'framer-motion';

export const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

    // Sidebar Data (moved from App.tsx or similar if needed, or we can keep it hardcoded for now as in original Sidebar)
    const algorithms = [
        { id: 'bubble', name: 'Bubble Sort', path: '/classical/bubble-sort' },
        // Add more as needed
    ];

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar onMenuClick={toggleSidebar} />
            <div className="flex flex-1 relative">
                {/* Desktop Sidebar */}
                <div className="hidden md:block">
                    <Sidebar title="Classical Algorithms" algorithms={algorithms} />
                </div>

                {/* Mobile Drawer */}
                <AnimatePresence>
                    {isSidebarOpen && (
                        <>
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onClick={() => setIsSidebarOpen(false)}
                                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
                            />
                            <motion.div
                                initial={{ x: '-100%' }}
                                animate={{ x: 0 }}
                                exit={{ x: '-100%' }}
                                transition={{ type: "spring", bounce: 0, duration: 0.4 }}
                                className="fixed top-0 left-0 bottom-0 w-64 bg-bg border-r border-white/10 z-50 md:hidden"
                            >
                                <Sidebar
                                    title="Classical Algorithms"
                                    algorithms={algorithms}
                                    isMobile={true}
                                    onClose={() => setIsSidebarOpen(false)}
                                />
                            </motion.div>
                        </>
                    )}
                </AnimatePresence>

                <main className="flex-1 w-full">
                    {children}
                </main>
            </div>
        </div>
    );
};
