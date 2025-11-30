'use client';

import Editor from '@monaco-editor/react';
import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import Button from './Button';

interface CodeEditorProps {
    value: string;
    onChange: (value: string) => void;
    language?: string;
    height?: string;
    readOnly?: boolean;
}

export default function CodeEditor({
    value,
    onChange,
    language = 'python',
    height = '400px',
    readOnly = false,
}: CodeEditorProps) {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(value);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="glass rounded-xl overflow-hidden border border-dark-border">
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-2 bg-dark-card border-b border-dark-border">
                <div className="flex items-center gap-2">
                    <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-500/80" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                        <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    </div>
                    <span className="text-sm text-slate-400 ml-2">code</span>
                </div>

                <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleCopy}
                    className="!py-1"
                >
                    {copied ? (
                        <>
                            <Check className="w-4 h-4 mr-1" />
                            Copied!
                        </>
                    ) : (
                        <>
                            <Copy className="w-4 h-4 mr-1" />
                            Copy
                        </>
                    )}
                </Button>
            </div>

            {/* Editor */}
            <Editor
                height={height}
                language={language}
                value={value}
                onChange={(val) => onChange(val || '')}
                theme="vs-dark"
                options={{
                    minimap: { enabled: value.length > 500 },
                    fontSize: 14,
                    lineNumbers: 'on',
                    roundedSelection: false,
                    scrollBeyondLastLine: false,
                    readOnly: readOnly,
                    automaticLayout: true,
                    tabSize: 2,
                    wordWrap: 'on',
                    fontFamily: "'Fira Code', 'Courier New', monospace",
                    fontLigatures: true,
                    padding: { top: 16, bottom: 16 },
                    smoothScrolling: true,
                    cursorBlinking: 'smooth',
                    cursorSmoothCaretAnimation: 'on',
                }}
            />
        </div>
    );
}
