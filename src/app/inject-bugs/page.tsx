'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CodeEditor from '@/components/CodeEditor';
import PipelineLoader from '@/components/PipelineLoader';
import Button from '@/components/Button';
import Card from '@/components/Card';
import { injectBugs } from '@/services/api';
import { InjectedBug } from '@/types/api.types';
import { Bug, AlertCircle, Settings, Zap } from 'lucide-react';

const SAMPLE_CODE = `def add(a, b):
    return a + b

def multiply(x, y):
    result = x * y
    return result

class Calculator:
    def divide(self, a, b):
        return a / b`;

const BUG_TYPES = [
    'Security Vulnerability',
    'SQL Injection',
    'Cross-Site Scripting (XSS)',
    'Buffer Overflow',
    'Memory Leak',
    'Division by Zero',
    'Null Pointer Dereference',
    'Race Condition',
    'Path Traversal',
    'Command Injection',
];

export default function InjectBugsPage() {
    const [code, setCode] = useState(SAMPLE_CODE);
    const [buggyCode, setBuggyCode] = useState('');
    const [bugs, setBugs] = useState<InjectedBug[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Form state
    const [bugType, setBugType] = useState('Security Vulnerability');
    const [severity, setSeverity] = useState(5);
    const [numBugs, setNumBugs] = useState(2);

    const handleInject = async () => {
        if (!code.trim()) {
            setError('Please enter some code');
            return;
        }

        setIsLoading(true);
        setError(null);
        setBuggyCode('');
        setBugs([]);

        try {
            const result = await injectBugs({
                code,
                bug_type: bugType,
                severity_level: severity,
                num_bugs: numBugs,
                api_key: null,
            });

            if (result.status === 'error') {
                setError(result.error_message || 'Bug injection failed');
            } else {
                setBuggyCode(result.buggy_code);
                setBugs(result.bugs_injected);
            }
        } catch (err) {
            setError('Failed to inject bugs. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-full px-6 py-8 max-w-7xl mx-auto">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-lg bg-gradient-to-r from-red-500 to-pink-500">
                        <Bug className="w-6 h-6 text-white" />
                    </div>
                    <h1 className="text-4xl font-bold text-white">Inject Bugs</h1>
                </div>
                <p className="text-slate-400 text-lg">
                    Test your code by intentionally injecting bugs for security and QA testing
                </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left: Original Code */}
                <div className="lg:col-span-1 space-y-4">
                    <Card>
                        <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                            <Zap className="w-5 h-5 text-glow-blue" />
                            Original Code
                        </h2>

                        <CodeEditor
                            value={code}
                            onChange={setCode}
                            language="python"
                            height="400px"
                        />

                        {/* Settings */}
                        <div className="mt-6 space-y-4">
                            <div className="flex items-center gap-2 text-white font-semibold mb-3">
                                <Settings className="w-5 h-5 text-glow-purple" />
                                Configuration
                            </div>

                            {/* Bug Type */}
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">
                                    Bug Type
                                </label>
                                <select
                                    value={bugType}
                                    onChange={(e) => setBugType(e.target.value)}
                                    className="w-full px-3 py-2 bg-dark-card border border-dark-border rounded-lg text-slate-200 focus:outline-none focus:border-glow-purple transition-colors"
                                >
                                    {BUG_TYPES.map((type) => (
                                        <option key={type} value={type}>
                                            {type}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Severity Level */}
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">
                                    Severity Level: {severity} {severity >= 9 ? '(Extreme)' : severity >= 7 ? '(Critical)' : severity >= 5 ? '(High)' : severity >= 3 ? '(Medium)' : '(Low)'}
                                </label>
                                <input
                                    type="range"
                                    min="1"
                                    max="10"
                                    value={severity}
                                    onChange={(e) => setSeverity(Number(e.target.value))}
                                    className="w-full accent-glow-purple"
                                />
                                <div className="flex justify-between text-xs text-slate-500 mt-1">
                                    <span>Low</span>
                                    <span>Extreme</span>
                                </div>
                            </div>

                            {/* Number of Bugs */}
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">
                                    Number of Bugs: {numBugs}
                                </label>
                                <input
                                    type="range"
                                    min="1"
                                    max="10"
                                    value={numBugs}
                                    onChange={(e) => setNumBugs(Number(e.target.value))}
                                    className="w-full accent-glow-purple"
                                />
                                <div className="flex justify-between text-xs text-slate-500 mt-1">
                                    <span>1</span>
                                    <span>10</span>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 flex gap-3">
                            <Button
                                onClick={handleInject}
                                isLoading={isLoading}
                                disabled={isLoading}
                                variant="danger"
                                className="flex-1"
                            >
                                <Bug className="w-5 h-5 mr-2" />
                                Inject Bugs
                            </Button>
                            <Button
                                variant="secondary"
                                onClick={() => setCode(SAMPLE_CODE)}
                                disabled={isLoading}
                            >
                                Reset
                            </Button>
                        </div>
                    </Card>
                </div>

                {/* Right: Results */}
                <div className="lg:col-span-2 space-y-4">
                    <AnimatePresence mode="wait">
                        {isLoading ? (
                            <PipelineLoader
                                key="loader"
                                isLoading={isLoading}
                                steps={[
                                    { id: 1, label: 'Analyzing Code Structure', icon: Zap },
                                    { id: 2, label: 'Identifying Injection Points', icon: Settings },
                                    { id: 3, label: 'Generating Bugs', icon: Bug },
                                    { id: 4, label: 'Injecting Vulnerabilities', icon: AlertCircle },
                                    { id: 5, label: 'Finalizing Code', icon: Settings },
                                ]}
                            />
                        ) : error ? (
                            <motion.div
                                key="error"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                            >
                                <Card className="bg-red-500/10 border-red-500/50">
                                    <div className="flex items-start gap-3">
                                        <AlertCircle className="w-6 h-6 text-red-400 mt-1" />
                                        <div>
                                            <h3 className="text-lg font-semibold text-red-400 mb-1">Injection Error</h3>
                                            <p className="text-slate-300">{error}</p>
                                        </div>
                                    </div>
                                </Card>
                            </motion.div>
                        ) : buggyCode ? (
                            <div key="results" className="space-y-4">
                                {/* Buggy Code */}
                                <Card>
                                    <h2 className="text-xl font-semibold text-white mb-4 flex items-center justify-between">
                                        <span className="flex items-center gap-2">
                                            <Bug className="w-5 h-5 text-red-400" />
                                            Buggy Code
                                        </span>
                                        <span className="text-sm text-red-400 font-normal">
                                            {bugs.length} {bugs.length === 1 ? 'bug' : 'bugs'} injected
                                        </span>
                                    </h2>

                                    <CodeEditor
                                        value={buggyCode}
                                        onChange={() => { }}
                                        language="python"
                                        height="500px"
                                        readOnly
                                    />
                                </Card>

                                {/* Bug Details */}
                                <Card>
                                    <h3 className="text-lg font-semibold text-white mb-4">Injected Bugs</h3>
                                    <div className="space-y-3">
                                        {bugs.map((bug, index) => (
                                            <motion.div
                                                key={index}
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: index * 0.1 }}
                                                className="glass-strong p-4 rounded-lg border border-red-500/30"
                                            >
                                                <div className="flex items-start gap-3">
                                                    <div className="p-2 bg-red-500/20 rounded-lg">
                                                        <Bug className="w-5 h-5 text-red-400" />
                                                    </div>
                                                    <div className="flex-1">
                                                        <div className="flex items-center gap-2 mb-2">
                                                            <h4 className="font-semibold text-white">{bug.type}</h4>
                                                            <span className="text-xs px-2 py-0.5 rounded-full bg-dark-hover text-slate-400 border border-dark-border">
                                                                Line {bug.line_number}
                                                            </span>
                                                        </div>
                                                        <p className="text-sm text-slate-300">{bug.description}</p>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </Card>
                            </div>
                        ) : (
                            <motion.div
                                key="empty"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                            >
                                <Card className="text-center py-16">
                                    <Bug className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                                    <h3 className="text-xl font-semibold text-slate-400 mb-2">
                                        No Bugs Injected Yet
                                    </h3>
                                    <p className="text-slate-500">
                                        Configure settings and click Inject Bugs to start testing
                                    </p>
                                </Card>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
