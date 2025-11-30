'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CodeEditor from '@/components/CodeEditor';
import PipelineLoader from '@/components/PipelineLoader';
import Button from '@/components/Button';
import Card from '@/components/Card';
import { getCodeMetrics } from '@/services/api';
import { SummaryMetrics, IssueDistribution } from '@/types/api.types';
import { BarChart3, AlertCircle, Shield, Bug, Lightbulb, Zap, TrendingUp } from 'lucide-react';
import clsx from 'clsx';

const SAMPLE_CODE = `def process_data(data):
    result = []
    for item in data:
        result.append(item * 2)
    return result

class DataProcessor:
    def __init__(self):
        self.cache = {}
    
    def process(self, key, value):
        self.cache[key] = value
        return value`;

export default function MetricsPage() {
    const [code, setCode] = useState(SAMPLE_CODE);
    const [metrics, setMetrics] = useState<SummaryMetrics | null>(null);
    const [distribution, setDistribution] = useState<IssueDistribution | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleAnalyze = async () => {
        if (!code.trim()) {
            setError('Please enter some code');
            return;
        }

        setIsLoading(true);
        setError(null);
        setMetrics(null);
        setDistribution(null);

        try {
            const result = await getCodeMetrics({ code, api_key: null });

            if (result.status === 'error') {
                setError(result.error_message || 'Metrics analysis failed');
            } else {
                setMetrics(result.summary_metrics);
                setDistribution(result.issue_distribution);
            }
        } catch (err) {
            setError('Failed to get metrics. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const getScoreColor = (score: number) => {
        if (score >= 80) return 'text-green-400';
        if (score >= 60) return 'text-yellow-400';
        if (score >= 40) return 'text-orange-400';
        return 'text-red-400';
    };

    const getScoreGradient = (score: number) => {
        if (score >= 80) return 'from-green-500 to-emerald-500';
        if (score >= 60) return 'from-yellow-500 to-orange-400';
        if (score >= 40) return 'from-orange-500 to-red-400';
        return 'from-red-500 to-pink-500';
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
                    <div className="p-2 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500">
                        <BarChart3 className="w-6 h-6 text-white" />
                    </div>
                    <h1 className="text-4xl font-bold text-white">Code Metrics</h1>
                </div>
                <p className="text-slate-400 text-lg">
                    Get comprehensive quality scores, security ratings, and issue distributions
                </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Left: Code Editor */}
                <div className="space-y-4">
                    <Card>
                        <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                            <TrendingUp className="w-5 h-5 text-glow-purple" />
                            Your Code
                        </h2>

                        <CodeEditor
                            value={code}
                            onChange={setCode}
                            language="python"
                            height="500px"
                        />

                        <div className="mt-4 flex gap-3">
                            <Button
                                onClick={handleAnalyze}
                                isLoading={isLoading}
                                disabled={isLoading}
                                className="flex-1"
                            >
                                <BarChart3 className="w-5 h-5 mr-2" />
                                Get Metrics
                            </Button>
                            <Button
                                variant="secondary"
                                onClick={() => setCode(SAMPLE_CODE)}
                                disabled={isLoading}
                            >
                                Load Sample
                            </Button>
                        </div>
                    </Card>
                </div>

                {/* Right: Metrics */}
                <div className="space-y-4">
                    <AnimatePresence mode="wait">
                        {isLoading ? (
                            <PipelineLoader key="loader" isLoading={isLoading} />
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
                                            <h3 className="text-lg font-semibold text-red-400 mb-1">Metrics Error</h3>
                                            <p className="text-slate-300">{error}</p>
                                        </div>
                                    </div>
                                </Card>
                            </motion.div>
                        ) : metrics && distribution ? (
                            <div key="results" className="space-y-4">
                                {/* Summary Metrics */}
                                <Card>
                                    <h2 className="text-xl font-semibold text-white mb-6">Summary Metrics</h2>

                                    <div className="space-y-6">
                                        {/* Code Quality Score */}
                                        <div>
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="text-sm text-slate-400">Code Quality Score</span>
                                                <span className={clsx('text-2xl font-bold', getScoreColor(metrics.code_quality_score))}>
                                                    {metrics.code_quality_score}
                                                </span>
                                            </div>
                                            <div className="h-3 bg-dark-card rounded-full overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${metrics.code_quality_score}%` }}
                                                    transition={{ duration: 1, ease: 'easeOut' }}
                                                    className={clsx(
                                                        'h-full bg-gradient-to-r',
                                                        getScoreGradient(metrics.code_quality_score)
                                                    )}
                                                />
                                            </div>
                                        </div>

                                        {/* Security Rating */}
                                        <div>
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="text-sm text-slate-400">Security Rating</span>
                                                <span className={clsx('text-2xl font-bold', getScoreColor(metrics.security_rating))}>
                                                    {metrics.security_rating}
                                                </span>
                                            </div>
                                            <div className="h-3 bg-dark-card rounded-full overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${metrics.security_rating}%` }}
                                                    transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
                                                    className={clsx(
                                                        'h-full bg-gradient-to-r',
                                                        getScoreGradient(metrics.security_rating)
                                                    )}
                                                />
                                            </div>
                                        </div>

                                        {/* Bug Density & Critical Issues */}
                                        <div className="grid grid-cols-2 gap-4 pt-2">
                                            <div className="glass-strong p-4 rounded-lg text-center">
                                                <p className="text-sm text-slate-400 mb-1">Bug Density</p>
                                                <p className="text-3xl font-bold text-orange-400">{metrics.bug_density}</p>
                                            </div>
                                            <div className="glass-strong p-4 rounded-lg text-center">
                                                <p className="text-sm text-slate-400 mb-1">Critical Issues</p>
                                                <p className="text-3xl font-bold text-red-400">{metrics.critical_issue_count}</p>
                                            </div>
                                        </div>
                                    </div>
                                </Card>

                                {/* Issue Distribution */}
                                <Card>
                                    <h2 className="text-xl font-semibold text-white mb-6">Issue Distribution</h2>

                                    <div className="space-y-4">
                                        {/* Security Vulnerabilities */}
                                        <motion.div
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.1 }}
                                            className="flex items-center gap-3"
                                        >
                                            <div className="p-2 bg-red-500/20 rounded-lg">
                                                <Shield className="w-5 h-5 text-red-400" />
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex items-center justify-between mb-1">
                                                    <span className="text-sm text-slate-300">Security Vulnerabilities</span>
                                                    <span className="text-sm font-bold text-red-400">
                                                        {distribution.security_vulnerabilities}
                                                    </span>
                                                </div>
                                                <div className="h-2 bg-dark-card rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-gradient-to-r from-red-500 to-pink-500"
                                                        style={{ width: `${Math.min((distribution.security_vulnerabilities / 10) * 100, 100)}%` }}
                                                    />
                                                </div>
                                            </div>
                                        </motion.div>

                                        {/* Code Smells */}
                                        <motion.div
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.2 }}
                                            className="flex items-center gap-3"
                                        >
                                            <div className="p-2 bg-yellow-500/20 rounded-lg">
                                                <Bug className="w-5 h-5 text-yellow-400" />
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex items-center justify-between mb-1">
                                                    <span className="text-sm text-slate-300">Code Smells</span>
                                                    <span className="text-sm font-bold text-yellow-400">
                                                        {distribution.code_smells}
                                                    </span>
                                                </div>
                                                <div className="h-2 bg-dark-card rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-gradient-to-r from-yellow-500 to-orange-400"
                                                        style={{ width: `${Math.min((distribution.code_smells / 10) * 100, 100)}%` }}
                                                    />
                                                </div>
                                            </div>
                                        </motion.div>

                                        {/* Best Practices */}
                                        <motion.div
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.3 }}
                                            className="flex items-center gap-3"
                                        >
                                            <div className="p-2 bg-blue-500/20 rounded-lg">
                                                <Lightbulb className="w-5 h-5 text-blue-400" />
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex items-center justify-between mb-1">
                                                    <span className="text-sm text-slate-300">Best Practices</span>
                                                    <span className="text-sm font-bold text-blue-400">
                                                        {distribution.best_practices}
                                                    </span>
                                                </div>
                                                <div className="h-2 bg-dark-card rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-gradient-to-r from-blue-500 to-cyan-400"
                                                        style={{ width: `${Math.min((distribution.best_practices / 10) * 100, 100)}%` }}
                                                    />
                                                </div>
                                            </div>
                                        </motion.div>

                                        {/* Performance Issues */}
                                        <motion.div
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.4 }}
                                            className="flex items-center gap-3"
                                        >
                                            <div className="p-2 bg-purple-500/20 rounded-lg">
                                                <Zap className="w-5 h-5 text-purple-400" />
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex items-center justify-between mb-1">
                                                    <span className="text-sm text-slate-300">Performance Issues</span>
                                                    <span className="text-sm font-bold text-purple-400">
                                                        {distribution.performance_issues}
                                                    </span>
                                                </div>
                                                <div className="h-2 bg-dark-card rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-gradient-to-r from-purple-500 to-indigo-500"
                                                        style={{ width: `${Math.min((distribution.performance_issues / 10) * 100, 100)}%` }}
                                                    />
                                                </div>
                                            </div>
                                        </motion.div>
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
                                    <BarChart3 className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                                    <h3 className="text-xl font-semibold text-slate-400 mb-2">
                                        No Metrics Yet
                                    </h3>
                                    <p className="text-slate-500">
                                        Click "Get Metrics" to analyze code quality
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
