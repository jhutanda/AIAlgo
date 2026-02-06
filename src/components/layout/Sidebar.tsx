import React from 'react';
import { NavLink } from 'react-router-dom';
import { X } from 'lucide-react';

interface Algorithm {
    id: string;
    name: string;
    path: string;
    icon?: React.ElementType;
}

interface SidebarProps {
    title: string;
    algorithms: Algorithm[];
    isMobile?: boolean;
    onClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ title, algorithms, isMobile, onClose }) => {
    return (
        <aside className={`
            ${isMobile ? 'w-full h-full' : 'w-64 h-[calc(100vh-4rem)] sticky top-16 border-r border-white/10 hidden md:flex'}
            bg-bg/50 backdrop-blur-sm flex-col overflow-y-auto
        `}>
            <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xs font-bold text-primary uppercase tracking-widest">
                        {title}
                    </h2>
                    {isMobile && onClose && (
                        <button onClick={onClose} className="p-1 text-text-muted hover:text-white">
                            <X className="w-5 h-5" />
                        </button>
                    )}
                </div>

                <div className="space-y-1">
                    {algorithms.map((algo) => (
                        <NavLink
                            key={algo.id}
                            to={algo.path}
                            onClick={onClose}
                            className={({ isActive }) => `
                                flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200
                                ${isActive
                                    ? 'bg-primary/10 text-primary border border-primary/20 shadow-[0_0_15px_-5px_hsl(var(--color-primary))]'
                                    : 'text-text-muted hover:text-white hover:bg-white/5'
                                }
                            `}
                        >
                            <span className={`w-1.5 h-1.5 rounded-full transition-colors ${window.location.pathname === algo.path ? 'bg-primary shadow-[0_0_8px_hsl(var(--color-primary))]' : 'bg-white/20'
                                }`} />
                            {algo.name}
                        </NavLink>
                    ))}
                </div>
            </div>

            <div className="p-6 border-t border-white/10 mx-4 mt-auto">
                <div className="p-4 rounded-xl bg-gradient-to-br from-secondary/5 to-transparent border border-secondary/20 relative overflow-hidden group">
                    <div className="absolute inset-0 bg-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <p className="text-xs text-secondary font-bold mb-1 relative z-10 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
                        PRO TIP
                    </p>
                    <p className="text-xs text-text-muted relative z-10">
                        Drag blocks to understand the logic flow!
                    </p>
                </div>
            </div>
        </aside>
    );
};
