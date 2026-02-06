import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BrainCircuit, Sparkles, Menu } from 'lucide-react';

interface NavbarProps {
    onMenuClick?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onMenuClick }) => {
    const location = useLocation();
    const isActive = (path: string) => location.pathname.startsWith(path);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 h-16 border-b border-white/10 bg-bg/80 backdrop-blur-md">
            <div className="container mx-auto px-4 h-full flex items-center justify-between">
                <div className="flex items-center gap-4">
                    {onMenuClick && (
                        <button
                            onClick={onMenuClick}
                            className="p-1 md:hidden text-text-muted hover:text-primary transition-colors"
                        >
                            <Menu className="w-6 h-6" />
                        </button>
                    )}

                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="relative">
                            <BrainCircuit className="w-8 h-8 text-primary transition-transform group-hover:scale-110 duration-300" />
                            <Sparkles className="w-4 h-4 text-secondary absolute -top-1 -right-1 animate-pulse" />
                        </div>
                        <span className="text-xl font-bold tracking-tight">
                            AI<span className="text-gradient">Algo</span>
                        </span>
                    </Link>
                </div>

                <div className="hidden md:flex items-center gap-8">
                    {[
                        { name: 'Classical', path: '/classical' },
                        { name: 'Machine Learning', path: '/ml' },
                        { name: 'AI & Deep Learning', path: '/ai' },
                    ].map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`relative text-sm font-medium transition-colors hover:text-primary py-2
                                ${isActive(item.path) ? 'text-primary' : 'text-text-muted'}
                            `}
                        >
                            {item.name}
                            {isActive(item.path) && (
                                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
                            )}
                        </Link>
                    ))}
                </div>

                <div className="flex items-center gap-4">
                    <div className="hidden sm:block text-xs px-3 py-1 rounded-full border border-secondary/30 text-secondary bg-secondary/10 shadow-[0_0_10px_-3px_hsl(var(--color-secondary))]">
                        Beta v1.0
                    </div>
                </div>
            </div>
        </nav>
    );
};
