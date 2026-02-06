import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Bot, User } from 'lucide-react';
import { Button } from './Button';

interface ChatModalProps {
    isOpen: boolean;
    onClose: () => void;
    algorithmName: string;
}

export const ChatModal: React.FC<ChatModalProps> = ({ isOpen, onClose, algorithmName }) => {
    const [messages, setMessages] = useState<{ role: 'ai' | 'user'; text: string }[]>([
        { role: 'ai', text: `Hi! I'm your AI Tutor. Ask me anything about ${algorithmName}!` }
    ]);
    const [input, setInput] = useState('');

    const handleSend = () => {
        if (!input.trim()) return;

        // Add user message
        const userMsg = input;
        setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
        setInput('');

        // Simulate AI response
        setTimeout(() => {
            let aiResponse = "That's a great question! I'm currently in simulated mode, but typically I would explain the logic in detail, providing mathematical proofs or Python code examples.";

            if (userMsg.toLowerCase().includes('complexity')) {
                aiResponse = `The time complexity of ${algorithmName} is generally O(n²), making it inefficient for large datasets.`;
            } else if (userMsg.toLowerCase().includes('why')) {
                aiResponse = `${algorithmName} is fundamental because it teaches the basic concept of comparing and swapping, which is building block for more complex logic.`;
            }

            setMessages(prev => [...prev, { role: 'ai', text: aiResponse }]);
        }, 1000);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        onClick={onClose}
                    />

                    <motion.div
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        className="w-full max-w-lg bg-[hsl(var(--color-surface))] border border-[hsl(var(--color-primary)/0.3)] rounded-xl shadow-2xl overflow-hidden relative z-10 flex flex-col max-h-[600px]"
                    >
                        {/* Header */}
                        <div className="p-4 border-b border-[var(--glass-border)] flex items-center justify-between bg-[hsl(var(--color-bg))]">
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-[hsl(var(--color-primary)/0.2)] flex items-center justify-center">
                                    <Bot className="w-5 h-5 text-[hsl(var(--color-primary))]" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-sm">AI Teacher</h3>
                                    <p className="text-xs text-[hsl(var(--color-secondary))]">Powered by Gemini</p>
                                </div>
                            </div>
                            <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-full transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Chat Area */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[hsl(var(--color-bg)/0.5)]">
                            {messages.map((msg, idx) => (
                                <div key={idx} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'ai' ? 'bg-[hsl(var(--color-primary)/0.2)]' : 'bg-[hsl(var(--color-surface))]'}`}>
                                        {msg.role === 'ai' ? <Bot className="w-4 h-4 text-[hsl(var(--color-primary))]" /> : <User className="w-4 h-4" />}
                                    </div>
                                    <div className={`p-3 rounded-2xl text-sm max-w-[80%] ${msg.role === 'ai'
                                            ? 'bg-[hsl(var(--color-surface))] border border-[var(--glass-border)] text-gray-200 rounded-tl-none'
                                            : 'bg-[hsl(var(--color-primary))] text-black rounded-tr-none'
                                        }`}>
                                        {msg.text}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Input Area */}
                        <div className="p-4 border-t border-[var(--glass-border)] bg-[hsl(var(--color-bg))]">
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                    placeholder="Ask a question..."
                                    className="flex-1 bg-[hsl(var(--color-surface))] border border-[var(--glass-border)] rounded-full px-4 text-sm focus:outline-none focus:border-[hsl(var(--color-primary))]"
                                />
                                <Button size="sm" onClick={handleSend} className="rounded-full w-10 h-10 p-0 flex items-center justify-center">
                                    <Send className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};
