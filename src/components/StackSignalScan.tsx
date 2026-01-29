"use client";

import { useState } from "react";
import Link from 'next/link';

export default function StackSignalScan() {
    const [step, setStep] = useState(1);
    const [score, setScore] = useState(0);

    const handleAnswer = (isYes: boolean) => {
        if (isYes) setScore(score + 1);

        if (step < 2) {
            setStep(step + 1);
        } else {
            setStep(3); // Result step
        }
    };

    const reset = () => {
        setStep(1);
        setScore(0);
    }

    return (
        <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-6 md:p-8 max-w-lg mx-auto">
            {step === 1 && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
                    <h3 className="text-xl font-bold text-slate-blue mb-4">Diagnostic Check (1/2)</h3>
                    <p className="text-charcoal text-lg mb-8">
                        Is your HRIS technically live, but daily operations still run through tickets, spreadsheets, and manual workarounds?
                    </p>
                    <div className="flex gap-4">
                        <button
                            onClick={() => handleAnswer(true)}
                            className="flex-1 bg-slate-blue text-white font-bold py-3 px-4 rounded hover:bg-opacity-90 transition-all"
                        >
                            Yes
                        </button>
                        <button
                            onClick={() => handleAnswer(false)}
                            className="flex-1 bg-gray-200 text-charcoal font-bold py-3 px-4 rounded hover:bg-gray-300 transition-all"
                        >
                            No
                        </button>
                    </div>
                </div>
            )}

            {step === 2 && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
                    <h3 className="text-xl font-bold text-slate-blue mb-4">Diagnostic Check (2/2)</h3>
                    <p className="text-charcoal text-lg mb-8">
                        Is there unclear ownership between HR Operations, HR IT, and Payroll, leading to broken handoffs?
                    </p>
                    <div className="flex gap-4">
                        <button
                            onClick={() => handleAnswer(true)}
                            className="flex-1 bg-slate-blue text-white font-bold py-3 px-4 rounded hover:bg-opacity-90 transition-all"
                        >
                            Yes
                        </button>
                        <button
                            onClick={() => handleAnswer(false)}
                            className="flex-1 bg-gray-200 text-charcoal font-bold py-3 px-4 rounded hover:bg-gray-300 transition-all"
                        >
                            No
                        </button>
                    </div>
                </div>
            )}

            {step === 3 && (
                <div className="text-center animate-in fade-in zoom-in duration-300">
                    {score > 0 ? (
                        <>
                            <div className="text-accent-clay font-bold text-lg uppercase tracking-wide mb-2">
                                Operational Reset Recommended
                            </div>
                            <h3 className="text-2xl font-bold text-slate-blue mb-4">
                                Your Operational Clarity Score is Low
                            </h3>
                            <p className="text-gray-600 mb-6">
                                You are experiencing classic "Human Middleware" symptoms. The technology is working, but the operating model is broken.
                            </p>
                            <Link
                                href="/contact"
                                className="inline-block w-full bg-accent-clay text-white font-bold py-3 px-6 rounded hover:bg-opacity-90 transition-all shadow-md mb-4"
                            >
                                Book StackSignal Call
                            </Link>
                        </>
                    ) : (
                        <>
                            <h3 className="text-2xl font-bold text-sage-green mb-4">
                                You seem to be on track!
                            </h3>
                            <p className="text-gray-600 mb-6">
                                Your answers suggest your operational foundations are healthy. If you still have specific concerns about AI or scaling, we can help.
                            </p>
                            <Link
                                href="/contact"
                                className="inline-block w-full border-2 border-slate-blue text-slate-blue font-bold py-3 px-6 rounded hover:bg-slate-blue hover:text-white transition-all mb-4"
                            >
                                Contact for AI Audit
                            </Link>
                        </>
                    )}

                    <button onClick={reset} className="text-gray-400 text-sm hover:text-charcoal underline">
                        Start Over
                    </button>
                </div>
            )}
        </div>
    );
}
