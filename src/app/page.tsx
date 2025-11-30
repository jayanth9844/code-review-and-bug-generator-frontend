'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Card from '@/components/Card';
import Button from '@/components/Button';
import {
    Search,
    Bug,
    BarChart3,
    Sparkles,
    Shield,
    Zap,
    ArrowRight,
} from 'lucide-react';

export default function HomePage() {
    const features = [
        {
            title: 'Analyze Code',
            description: 'Detect bugs, security vulnerabilities, and code smells with AI-powered analysis',
            icon: Search,
            href: '/analyze',
            gradient: 'from-blue-500 to-cyan-500',
        },
        {
            title: 'Inject Bugs',
            description: 'Test your code by intentionally injecting bugs for security and QA testing',
            icon: Bug,
            href: '/inject-bugs',
            gradient: 'from-red-500 to-pink-500',
        },
        {
            title: 'Code Metrics',
            description: 'Get comprehensive quality scores, security ratings, and issue distributions',
            icon: BarChart3,
            href: '/metrics',
            gradient: 'from-purple-500 to-indigo-500',
        },
    ];

    const stats = [
        { label: 'Issues Detected', value: '10K+', icon: Shield },
        { label: 'Code Analyzed', value: '100K+', icon: Sparkles },
        { label: 'Time Saved', value: '1000h+', icon: Zap },
    ];

    return (
        <div className="min-h-full">
            {/* Hero Section */}
            <section className="px-6 py-16 max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: 'spring' }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-glow-purple/50 mb-6"
                    >
                        <Sparkles className="w-4 h-4 text-glow-purple" />
                        <span className="text-sm text-slate-300">AI-Powered Code Analysis</span>
                    </motion.div>

                    <h1 className="text-6xl font-bold mb-6">
                        <span className="gradient-text">Elevate Your Code</span>
                        <br />
                        <span className="text-white">With AI Analysis</span>
                    </h1>

                    <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-8">
                        Detect bugs, security vulnerabilities, and code smells instantly.
                        Get actionable insights to improve your code quality.
                    </p>

                    <div className="flex items-center justify-center gap-4">
                        <Link href="/analyze">
                            <Button size="lg">
                                <Search className="w-5 h-5 mr-2" />
                                Start Analyzing
                            </Button>
                        </Link>
                        <Link href="/inject-bugs">
                            <Button variant="secondary" size="lg">
                                <Bug className="w-5 h-5 mr-2" />
                                Test with Bugs
                            </Button>
                        </Link>
                    </div>
                </motion.div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                    {stats.map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 + index * 0.1 }}
                            >
                                <Card className="text-center" hover>
                                    <Icon className="w-8 h-8 text-glow-purple mx-auto mb-3" />
                                    <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
                                    <p className="text-sm text-slate-400">{stat.label}</p>
                                </Card>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Features */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {features.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                            <motion.div
                                key={feature.title}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 + index * 0.1 }}
                            >
                                <Link href={feature.href}>
                                    <Card hover className="h-full group">
                                        <div className={`p-3 rounded-xl bg-gradient-to-r ${feature.gradient} w-fit mb-4`}>
                                            <Icon className="w-6 h-6 text-white" />
                                        </div>
                                        <h3 className="text-xl font-bold text-white mb-2 flex items-center justify-between">
                                            {feature.title}
                                            <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                                        </h3>
                                        <p className="text-slate-400">{feature.description}</p>
                                    </Card>
                                </Link>
                            </motion.div>
                        );
                    })}
                </div>
            </section>

            {/* How It Works */}
            <section className="px-6 py-16 max-w-7xl mx-auto border-t border-dark-border">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-4xl font-bold text-white mb-4">How It Works</h2>
                    <p className="text-slate-400 text-lg">Simple, fast, and powerful</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {[
                        { step: '1', title: 'Paste Code', desc: 'Add your code snippet' },
                        { step: '2', title: 'AI Analysis', desc: 'Our AI scans for issues' },
                        { step: '3', title: 'Get Results', desc: 'View detailed findings' },
                        { step: '4', title: 'Fix & Deploy', desc: 'Apply suggested fixes' },
                    ].map((item, index) => (
                        <motion.div
                            key={item.step}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card className="text-center">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-glow-purple to-glow-blue flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                                    {item.step}
                                </div>
                                <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                                <p className="text-sm text-slate-400">{item.desc}</p>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
}
