'use client';

import { Search } from 'lucide-react';

export default function TopNav() {
    return (
        <div className="glass-strong border-b border-dark-border sticky top-0 z-10 backdrop-blur-xl">
            <div className="max-w-7xl mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    {/* Search Bar */}
                    <div className="flex-1 max-w-md">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Search issues, bugs, metrics..."
                                className="w-full pl-10 pr-4 py-2 bg-dark-card border border-dark-border rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:border-glow-purple transition-colors"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
