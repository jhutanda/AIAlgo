import React from 'react';
import { motion } from 'framer-motion';
import type { HTMLMotionProps } from 'framer-motion';

interface ButtonProps extends HTMLMotionProps<"button"> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
    variant = 'primary',
    size = 'md',
    children,
    className = '',
    ...props
}) => {
    const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none disabled:opacity-50 disabled:pointer-events-none rounded-xl active:scale-95';

    const variants = {
        primary: 'bg-primary text-bg hover:bg-primary/90 shadow-[0_0_20px_-5px_hsl(var(--color-primary))] hover:shadow-[0_0_25px_-5px_hsl(var(--color-primary))]',
        secondary: 'bg-secondary text-bg hover:bg-secondary/90 shadow-[0_0_20px_-5px_hsl(var(--color-secondary))] hover:shadow-[0_0_25px_-5px_hsl(var(--color-secondary))]',
        outline: 'border border-primary/50 text-primary hover:bg-primary/10 hover:border-primary',
        ghost: 'text-text-muted hover:text-white hover:bg-white/5'
    };

    const sizes = {
        sm: 'h-8 px-3 text-sm',
        md: 'h-10 px-5 py-2.5',
        lg: 'h-12 px-8 text-lg'
    };

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
            {...props}
        >
            {children}
        </motion.button>
    );
};
