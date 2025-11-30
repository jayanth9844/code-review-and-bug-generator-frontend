'use client';

import { motion } from 'framer-motion';
import {
    Sparkles,
    Search,
    Cpu,
    Layers,
    Zap,
    CheckCircle,
    LucideIcon
} from 'lucide-react';
import { useEffect, useState, useRef } from 'react';

interface PipelineStep {
    id: number;
    label: string;
    icon: LucideIcon;
}

interface PipelineLoaderProps {
    isLoading: boolean;
    steps?: PipelineStep[];
}

const defaultSteps: PipelineStep[] = [
    { id: 1, label: 'Thinking', icon: Sparkles },
    { id: 2, label: 'Understanding Code', icon: Search },
    { id: 3, label: 'Extracting Signals', icon: Layers },
    { id: 4, label: 'Running Analysis Engine', icon: Cpu },
    { id: 5, label: 'Generating Insights', icon: Zap },
    { id: 6, label: 'Finalizing Output', icon: CheckCircle },
];

export default function PipelineLoader({ isLoading, steps = defaultSteps }: PipelineLoaderProps) {
    const [currentStep, setCurrentStep] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const pauseStepRef = useRef<number>(0);
    const hasCompletedRef = useRef(false);

    useEffect(() => {
        if (!isLoading) {
            setCurrentStep(0);
            setIsPaused(false);
            hasCompletedRef.current = false;
            return;
        }

        // Pick a random step (2-4) to pause at while waiting for API
        if (pauseStepRef.current === 0) {
            pauseStepRef.current = Math.floor(Math.random() * 3) + 2; // Random between 2-4
        }

        let interval: NodeJS.Timeout;

        // Start the animation
        interval = setInterval(() => {
            setCurrentStep((prev) => {
                // If we've reached the pause step and haven't completed, pause here
                if (prev === pauseStepRef.current && !hasCompletedRef.current) {
                    setIsPaused(true);
                    return prev; // Stay at this step
                }

                // Continue to next step
                if (prev < steps.length - 1) {
                    return prev + 1;
                }
                return prev; // Stay at last step
            });
        }, hasCompletedRef.current ? 300 : 2000); // Fast after completion, slow before

        return () => clearInterval(interval);
    }, [isLoading, steps.length]);

    // When loading becomes false, quickly complete remaining steps
    useEffect(() => {
        if (!isLoading && isPaused && currentStep < steps.length - 1) {
            hasCompletedRef.current = true;
            setIsPaused(false);

            // Quickly animate through remaining steps
            const completeSteps = () => {
                let step = currentStep;
                const rapidInterval = setInterval(() => {
                    step++;
                    setCurrentStep(step);
                    if (step >= steps.length - 1) {
                        clearInterval(rapidInterval);
                        // Reset after a moment
                        setTimeout(() => {
                            pauseStepRef.current = 0;
                        }, 500);
                    }
                }, 300); // Fast completion
            };

            completeSteps();
        }
    }, [isLoading, isPaused, currentStep, steps.length]);

    if (!isLoading && currentStep === 0) return null;

    const CurrentIcon = steps[currentStep].icon;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="glass-strong rounded-2xl p-8 max-w-md mx-auto"
        >
            {/* Main Animation */}
            <div className="flex flex-col items-center space-y-6">
                {/* Animated Icon */}
                <motion.div
                    key={currentStep}
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                    className="relative"
                >
                    <div className={`absolute inset-0 bg-gradient-to-r from-glow-purple to-glow-blue rounded-full blur-xl opacity-50 ${isPaused ? 'animate-glow-pulse' : ''}`} />
                    <div className="relative bg-dark-card p-6 rounded-full border border-dark-border">
                        <CurrentIcon className="w-12 h-12 text-glow-purple" strokeWidth={1.5} />
                    </div>
                </motion.div>

                {/* Step Label */}
                <motion.div
                    key={`label-${currentStep}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-center"
                >
                    <p className="text-xl font-semibold text-glow-purple mb-1">
                        {steps[currentStep].label}
                    </p>
                    <p className="text-sm text-slate-400">
                        Step {currentStep + 1} of {steps.length}
                        {isPaused && <span className="ml-2 text-yellow-400">⏳ Processing...</span>}
                    </p>
                </motion.div>

                {/* Progress Bar */}
                <div className="w-full bg-dark-card rounded-full h-2 overflow-hidden">
                    <motion.div
                        className="h-full bg-gradient-to-r from-glow-purple to-glow-blue"
                        initial={{ width: '0%' }}
                        animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                        transition={{ duration: 0.5 }}
                    />
                </div>

                {/* All Steps Preview */}
                <div className="flex flex-wrap justify-center gap-2 w-full">
                    {steps.map((step, index) => {
                        const StepIcon = step.icon;
                        const isActive = index === currentStep;
                        const isPast = index < currentStep;

                        return (
                            <motion.div
                                key={step.id}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{
                                    opacity: isActive ? 1 : isPast ? 0.6 : 0.3,
                                    scale: isActive ? 1.1 : 1,
                                }}
                                className={`
                  flex items-center gap-2 px-3 py-1.5 rounded-full border
                  ${isActive ? 'border-glow-purple bg-glow-purple/10' : 'border-dark-border bg-dark-card/50'}
                `}
                            >
                                <StepIcon
                                    className={`w-4 h-4 ${isActive ? 'text-glow-purple' : 'text-slate-400'}`}
                                    strokeWidth={1.5}
                                />
                                <span className={`text-xs ${isActive ? 'text-white font-medium' : 'text-slate-400'}`}>
                                    {step.label}
                                </span>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </motion.div>
    );
}
