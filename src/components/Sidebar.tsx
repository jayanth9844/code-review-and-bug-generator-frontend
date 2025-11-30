'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import {
    LayoutDashboard,
    Search,
    Bug,
    BarChart3,
    FileCode,
    LucideIcon,
} from 'lucide-react';
import clsx from 'clsx';

interface NavItem {
    name: string;
    href: string;
    icon: LucideIcon;
}

const navItems: NavItem[] = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Analyze Code', href: '/analyze', icon: Search },
    { name: 'Inject Bugs', href: '/inject-bugs', icon: Bug },
    { name: 'Metrics', href: '/metrics', icon: BarChart3 },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <div className="glass-strong h-screen w-64 border-r border-dark-border flex flex-col">
            {/* Logo */}
            <div className="p-6 border-b border-dark-border">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="p-2 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 glow-purple">
                        <FileCode className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold gradient-text">CodeGuard</h1>
                        <p className="text-xs text-slate-400">AI Code Analyzer</p>
                    </div>
                </Link>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-2">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    const Icon = item.icon;

                    return (
                        <Link key={item.href} href={item.href}>
                            <motion.div
                                whileHover={{ x: 4 }}
                                className={clsx(
                                    'flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200',
                                    isActive
                                        ? 'bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border border-glow-purple/50 text-white'
                                        : 'hover:bg-dark-hover text-slate-300 hover:text-white border border-transparent'
                                )}
                            >
                                <Icon className={clsx('w-5 h-5', isActive && 'text-glow-purple')} />
                                <span className="font-medium">{item.name}</span>
                                {isActive && (
                                    <motion.div
                                        layoutId="activeNav"
                                        className="ml-auto w-1.5 h-1.5 rounded-full bg-glow-purple"
                                    />
                                )}
                            </motion.div>
                        </Link>
                    );
                })}
            </nav>

            {/* Footer */}
            <div className="p-4 border-t border-dark-border">
                <div className="glass rounded-lg p-3">
                    <p className="text-xs text-slate-400 mb-1">Backend Status</p>
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-sm text-slate-300">Connected</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
