'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CodeEditor from '@/components/CodeEditor';
import PipelineLoader from '@/components/PipelineLoader';
import ResultCard from '@/components/ResultCard';
import Button from '@/components/Button';
import Card from '@/components/Card';
import { analyzeCode } from '@/services/api';
import { CodeIssue } from '@/types/api.types';
import { Search, AlertCircle, CheckCircle, Sparkles, Filter } from 'lucide-react';

const SAMPLE_CODE = `def divide(a, b):
    return a / b

def get_user(username):
    query = "SELECT * FROM users WHERE name = '" + username + "'"
    return execute_query(query)

class UserManager:
    def __init__(self):
        self.users = []
    
    def add_user(self, user):
        self.users.append(user)`;

export default function AnalyzePage() {
    const [code, setCode] = useState(SAMPLE_CODE);
    const [issues, setIssues] = useState<CodeIssue[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [filterSeverity, setFilterSeverity] = useState<string>('all');

    const handleAnalyze = async () => {
        if (!code.trim()) {
            setError('Please enter some code to analyze');
            return;
        }

        setIsLoading(true);
        setError(null);
        setIssues([]);

        try {
            const result = await analyzeCode({ code, api_key: null });

            if (result.status === 'error') {
                setError(result.error_message || 'Analysis failed');
            } else {
                setIssues(result.issues);
            }
        } catch (err) {
            setError('Failed to analyze code. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const filteredIssues = filterSeverity === 'all'
        ? issues
        : issues.filter(issue => issue.severity === filterSeverity);

    const severityCounts = {
        Critical: issues.filter(i => i.severity === 'Critical').length,
        High: issues.filter(i => i.severity === 'High').length,
        Medium: issues.filter(i => i.severity === 'Medium').length,
        Low: issues.filter(i => i.severity === 'Low').length,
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
                    <div className="p-2 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500">
                        <Search className="w-6 h-6 text-white" />
                    </div>
                    <h1 className="text-4xl font-bold text-white">Analyze Code</h1>
                </div>
                <p className="text-slate-400 text-lg">
                    Detect bugs, security vulnerabilities, and code smells instantly
                </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Left: Code Editor */}
                <div className="space-y-4">
                    <Card>
                        <div className="mb-4">
                            <h2 className="text-xl font-semibold text-white mb-2 flex items-center gap-2">
                                <Sparkles className="w-5 h-5 text-glow-purple" />
                                Your Code
                            </h2>
                            <p className="text-sm text-slate-400">Paste your code below for analysis</p>
                        </div>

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
                                <Search className="w-5 h-5 mr-2" />
                                Analyze Code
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

                {/* Right: Results */}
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
                                            <h3 className="text-lg font-semibold text-red-400 mb-1">Analysis Error</h3>
                                            <p className="text-slate-300">{error}</p>
                                        </div>
                                    </div>
                                </Card>
                            </motion.div>
                        ) : issues.length > 0 ? (
                            <div key="results" className="space-y-4">
                                {/* Summary */}
                                <Card>
                                    <div className="flex items-center justify-between mb-4">
                                        <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                                            <CheckCircle className="w-5 h-5 text-glow-green" />
                                            Analysis Complete
                                        </h2>
                                        <span className="text-2xl font-bold text-glow-purple">
                                            {issues.length} {issues.length === 1 ? 'Issue' : 'Issues'}
                                        </span>
                                    </div>

                                    {/* Severity Filter */}
                                    <div className="flex items-center gap-2 mb-4">
                                        <Filter className="w-4 h-4 text-slate-400" />
                                        <div className="flex gap-2 flex-wrap">
                                            <button
                                                onClick={() => setFilterSeverity('all')}
                                                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${filterSeverity === 'all'
                                                        ? 'bg-glow-purple text-white'
                                                        : 'bg-dark-hover text-slate-400 hover:text-white'
                                                    }`}
                                            >
                                                All ({issues.length})
                                            </button>
                                            {Object.entries(severityCounts).map(([severity, count]) => (
                                                count > 0 && (
                                                    <button
                                                        key={severity}
                                                        onClick={() => setFilterSeverity(severity)}
                                                        className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${filterSeverity === severity
                                                                ? 'bg-glow-purple text-white'
                                                                : 'bg-dark-hover text-slate-400 hover:text-white'
                                                            }`}
                                                    >
                                                        {severity} ({count})
                                                    </button>
                                                )
                                            ))}
                                        </div>
                                    </div>
                                </Card>

                                {/* Issues List */}
                                <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
                                    {filteredIssues.map((issue, index) => (
                                        <ResultCard key={index} issue={issue} index={index} />
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <motion.div
                                key="empty"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                            >
                                <Card className="text-center py-12">
                                    <Search className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                                    <h3 className="text-xl font-semibold text-slate-400 mb-2">
                                        No Analysis Yet
                                    </h3>
                                    <p className="text-slate-500">
                                        Click "Analyze Code" to detect issues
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
