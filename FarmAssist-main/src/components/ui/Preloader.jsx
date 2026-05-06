import React, { useState, useEffect } from 'react';

const Preloader = ({ onComplete }) => {
    const [progress, setProgress] = useState(0);
    const [status, setStatus] = useState('Initializing FarmAssist...');
    const [fadeOut, setFadeOut] = useState(false);

    const statuses = [
        'Connecting to Satellite...',
        'Syncing Soil Data...',
        'Analyzing Market Trends...',
        'Optimizing Irrigation...',
        'Finalizing Dashboard...'
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setTimeout(() => {
                        setFadeOut(true);
                        setTimeout(onComplete, 800); // Wait for fade animation
                    }, 500);
                    return 100;
                }
                
                // Speed up the loading feel
                const step = Math.random() * 15;
                const next = Math.min(prev + step, 100);
                
                // Update text based on progress
                const statusIndex = Math.floor((next / 101) * statuses.length);
                setStatus(statuses[statusIndex]);
                
                return next;
            });
        }, 150);

        return () => clearInterval(interval);
    }, [onComplete]);

    return (
        <div className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-primary-950 transition-all duration-1000 ease-in-out ${fadeOut ? 'opacity-0 scale-110 pointer-events-none' : 'opacity-100'}`}>
            {/* Ambient background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary-500/10 blur-[120px] rounded-full"></div>
            
            <div className="relative flex flex-col items-center gap-12">
                {/* Logo Section */}
                <div className="relative flex flex-col items-center">
                    <div className="text-8xl mb-4 animate-bounce-slow">🌾</div>
                    <h1 className="text-4xl font-main font-bold text-white tracking-tighter flex items-center gap-2">
                        Farm<span className="text-primary-400">Assist</span>
                    </h1>
                    <div className="h-[2px] w-12 bg-primary-500/50 mt-2 rounded-full"></div>
                </div>

                {/* Progress Section */}
                <div className="w-64 space-y-4">
                    <div className="flex justify-between items-end">
                        <span className="text-[10px] uppercase font-bold text-primary-400 tracking-[0.2em] animate-pulse">
                            {status}
                        </span>
                        <span className="text-xs font-main text-white/50">{Math.round(progress)}%</span>
                    </div>
                    
                    <div className="h-[4px] w-full bg-white/5 rounded-full overflow-hidden border border-white/5 p-[1px]">
                        <div 
                            className="h-full bg-gradient-to-r from-primary-600 to-primary-400 rounded-full transition-all duration-300 ease-out shadow-[0_0_15px_rgba(34,197,94,0.3)]"
                            style={{ width: `${progress}%` }}
                        ></div>
                    </div>
                </div>
            </div>

            {/* Footer Tag */}
            <div className="absolute bottom-12 text-[10px] uppercase font-bold text-white/10 tracking-[0.5em]">
                Elite Agricultural OS v1.0
            </div>
        </div>
    );
};

export default Preloader;
