'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { CodeIssue } from '@/types/api.types';
import { AlertTriangle, Bug, Shield, Lightbulb, ChevronDown, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import clsx from 'clsx';

interface ResultCardProps {
    issue: CodeIssue;
    index: number;
}

export default function ResultCard({ issue, index }: ResultCardProps) {
    const [isExpanded, setIsExpanded] = useState(false);
    const [copied, setCopied] = useState(false);

    const getSeverityColor = (severity: string) => {
        switch (severity) {
            case 'Critical':
                return 'from-red-500 to-pink-500';
            case 'High':
                return 'from-orange-500 to-red-400';
            case 'Medium':
                return 'from-yellow-500 to-orange-400';
            case 'Low':
                return 'from-blue-500 to-cyan-400';
            default:
                return 'from-gray-500 to-slate-400';
        }
    };

    const getTypeIcon = (type: string) => {
        switch (type) {
            case 'Bug':
                return <Bug className="w-5 h-5" />;
            case 'Security':
                return <Shield className="w-5 h-5" />;
            case 'Best Practice':
                return <Lightbulb className="w-5 h-5" />;
            default:
                return <AlertTriangle className="w-5 h-5" />;
        }
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(issue.suggestedFix);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass rounded-xl overflow-hidden border border-dark-border hover:border-glow-purple/50 transition-colors"
        >
            {/* Header */}
            <div
                className="p-4 cursor-pointer"
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3 flex-1">
                        {/* Type Icon */}
                        <div className="mt-1 text-glow-purple">
                            {getTypeIcon(issue.type)}
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-2 flex-wrap">
                                <h3 className="text-lg font-semibold text-white">{issue.title}</h3>
                                {issue.lineNumber && (
                                    <span className="text-xs px-2 py-0.5 rounded-full bg-dark-hover text-slate-400 border border-dark-border">
                                        Line {issue.lineNumber}
                                    </span>
                                )}
                            </div>

                            <div className="flex items-center gap-2 flex-wrap">
                                {/* Severity Badge */}
                                <span
                                    className={clsx(
                                        'px-3 py-1 rounded-full text-xs font-semibold text-white',
                                        `bg-gradient-to-r ${getSeverityColor(issue.severity)}`
                                    )}
                                >
                                    {issue.severity}
                                </span>

                                {/* Type Badge */}
                                <span className="px-3 py-1 rounded-full text-xs font-medium bg-dark-hover text-slate-300 border border-dark-border">
                                    {issue.type}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Expand Icon */}
                    <motion.div
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        <ChevronDown className="w-5 h-5 text-slate-400" />
                    </motion.div>
                </div>
            </div>

            {/* Expandable Content */}
            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                    >
                        <div className="px-4 pb-4 space-y-4 border-t border-dark-border pt-4">
                            {/* Description */}
                            <div>
                                <h4 className="text-sm font-semibold text-glow-blue mb-2">Description</h4>
                                <p className="text-slate-300 text-sm leading-relaxed">{issue.description}</p>
                            </div>

                            {/* Suggested Fix */}
                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <h4 className="text-sm font-semibold text-glow-green">Suggested Fix</h4>
                                    <button
                                        onClick={handleCopy}
                                        className="flex items-center gap-1 px-2 py-1 rounded-md hover:bg-dark-hover text-slate-400 hover:text-white transition-colors text-xs"
                                    >
                                        {copied ? (
                                            <>
                                                <Check className="w-3 h-3" />
                                                Copied!
                                            </>
                                        ) : (
                                            <>
                                                <Copy className="w-3 h-3" />
                                                Copy
                                            </>
                                        )}
                                    </button>
                                </div>
                                <pre className="bg-dark-card p-3 rounded-lg text-sm text-slate-200 overflow-x-auto border border-dark-border">
                                    <code>{issue.suggestedFix}</code>
                                </pre>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
