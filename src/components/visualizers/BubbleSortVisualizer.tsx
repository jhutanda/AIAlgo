import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, RotateCcw, StepForward } from 'lucide-react';
import { Button } from '../ui/Button';

export const BubbleSortVisualizer: React.FC = () => {
    const [array, setArray] = useState<number[]>([]);
    const [sorting, setSorting] = useState(false);
    const [completed, setCompleted] = useState(false);
    const [activeIndices, setActiveIndices] = useState<number[]>([]);
    const [sortedIndices, setSortedIndices] = useState<number[]>([]);

    // Refs for loop control
    const sortingRef = useRef(false);
    const pausedRef = useRef(false);
    const delayMs = 300;

    // Initialize random array
    const resetArray = () => {
        const newArray = Array.from({ length: 10 }, () => Math.floor(Math.random() * 50) + 10);
        setArray(newArray);
        setSortedIndices([]);
        setActiveIndices([]);
        setCompleted(false);
        setSorting(false);
        sortingRef.current = false;
        pausedRef.current = false;
    };

    useEffect(() => {
        resetArray();
        return () => {
            sortingRef.current = false;
        };
    }, []);

    const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

    const bubbleSort = async () => {
        if (sortingRef.current) return;
        sortingRef.current = true;
        setSorting(true);

        const arr = [...array];
        const n = arr.length;

        for (let i = 0; i < n - 1; i++) {
            let swapped = false;
            for (let j = 0; j < n - i - 1; j++) {
                if (!sortingRef.current) return; // Stop if reset

                // Highlight
                setActiveIndices([j, j + 1]);
                await sleep(delayMs);

                if (arr[j] > arr[j + 1]) {
                    // Swap
                    [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                    setArray([...arr]);
                    swapped = true;
                    await sleep(delayMs);
                }
            }
            // Element at n-i-1 is sorted
            setSortedIndices((prev) => [...prev, n - i - 1]);

            if (!swapped) {
                break;
            }
        }

        // Fill remaining
        const allIndices = Array.from({ length: n }, (_, i) => i);
        setSortedIndices(allIndices);
        setActiveIndices([]);
        setCompleted(true);
        setSorting(false);
        sortingRef.current = false;
    };

    return (
        <div className="flex flex-col items-center gap-8 w-full">
            {/* Bars Container */}
            <div className="h-[300px] flex items-end justify-center gap-2 w-full max-w-2xl px-4">
                <AnimatePresence>
                    {array.map((value, idx) => {
                        const isActive = activeIndices.includes(idx);
                        const isSorted = sortedIndices.includes(idx);

                        let bgClass = 'bg-[hsl(var(--color-primary)/0.6)]';
                        if (isActive) bgClass = 'bg-[hsl(var(--color-accent))] shadow-[0_0_15px_hsl(var(--color-accent)/0.5)]';
                        if (isSorted) bgClass = 'bg-[hsl(var(--color-secondary))] shadow-[0_0_10px_hsl(var(--color-secondary)/0.5)]';

                        return (
                            <motion.div
                                key={`${idx}-${value}`} // Use index to keep position stable but animate height/color
                                layout
                                initial={{ height: 0, opacity: 0 }}
                                animate={{
                                    height: `${(value / 60) * 100}%`,
                                    opacity: 1,
                                }}
                                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                                className={`w-10 rounded-t-md relative group ${bgClass} transition-colors duration-200`}
                            >
                                <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-[hsl(var(--color-text-muted))]">
                                    {value}
                                </span>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </div>

            {/* Controls */}
            <div className="flex gap-4 p-4 glass-panel rounded-full">
                <Button
                    variant="outline"
                    size="md"
                    onClick={resetArray}
                    disabled={sorting && !completed}
                >
                    <RotateCcw className="w-4 h-4 mr-2" /> Reset
                </Button>

                {!sorting && !completed && (
                    <Button onClick={bubbleSort}>
                        <Play className="w-4 h-4 mr-2" /> Start Sorting
                    </Button>
                )}

                {sorting && (
                    <Button variant="secondary" disabled>
                        <StepForward className="w-4 h-4 mr-2 animate-pulse" /> Sorting...
                    </Button>
                )}

                {completed && (
                    <div className="px-4 py-2 text-[hsl(var(--color-secondary))] font-bold flex items-center gap-2">
                        ✅ Sorted!
                    </div>
                )}
            </div>

            <div className="w-full max-w-md text-center text-sm text-[hsl(var(--color-text-muted))]">
                <p>The algorithm compares adjacent elements (highlighted in pink) and swaps them if they are in the wrong order. Green bars are sorted.</p>
            </div>
        </div>
    );
};
