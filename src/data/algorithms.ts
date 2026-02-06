export interface AlgorithmData {
    id: string;
    title: string;
    category: string;
    definition: string;
    analogy: string;
    steps: string[];
    complexity: {
        time: string;
        space: string;
    };
    realWorldUses: string[];
    whyLearn: string[];
    commonMistakes: string[];
    codeScale?: string; // pseudocode or snippet
}

export const algorithms: Record<string, AlgorithmData> = {
    'bubble-sort': {
        id: 'bubble-sort',
        title: 'Bubble Sort',
        category: 'Classical Algorithms',
        definition: 'A simple sorting algorithm that repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.',
        analogy: 'Think of air bubbles in water rising to the surface. The largest bubble (largest number) "floats" to the top (end of list) in each pass.',
        steps: [
            'Start at the beginning of the list.',
            'Compare the first two elements. If the first is greater than the second, swap them.',
            'Move to the next pair and repeat until the end of the list.',
            'After one full pass, the largest element is at the end.',
            'Repeat the process for the remaining elements until the list is sorted.'
        ],
        complexity: {
            time: 'O(n²) - Quadratic Time (Slow for large datasets)',
            space: 'O(1) - Constant Space (Sorts in-place)'
        },
        realWorldUses: [
            'Educational purposes to teach sorting logic.',
            'Computer graphics to detect very small errors in almost-sorted lists.',
            'Simple embedded systems where memory is extremely limited.'
        ],
        whyLearn: [
            'It represents the most basic concept of "sorting" via comparison.',
            'Helps understand nested loops and swapping logic.',
            'Great starting point before learning advanced algorithms like Merge Sort.'
        ],
        commonMistakes: [
            'Forgetting that the inner loop range decreases after each pass.',
            'Thinking it is efficient for large datasets (it is not!).',
            'Confusing existing sorted elements with unsorted ones.'
        ]
    }
};
