import React from 'react';
import Card from '../ui/Card';

const GrowthStageTracker = ({ sowingDate, expectedHarvestDate }) => {
    const stages = [
        { id: 'sowing', label: 'Sowing', icon: '🌱' },
        { id: 'germination', label: 'Germination', icon: '🌿' },
        { id: 'vegetative', label: 'Vegetative', icon: '🏡' },
        { id: 'flowering', label: 'Flowering', icon: '🌸' },
        { id: 'harvest', label: 'Harvest', icon: '🚜' }
    ];

    const calculateCurrentStageIndex = () => {
        const start = new Date(sowingDate).getTime();
        const end = new Date(expectedHarvestDate).getTime();
        const now = Date.now();
        const total = end - start;
        const elapsed = now - start;
        const progress = elapsed / total;

        if (progress <= 0) return 0;
        if (progress <= 0.2) return 1;
        if (progress <= 0.6) return 2;
        if (progress <= 0.9) return 3;
        return 4;
    };

    const currentStage = calculateCurrentStageIndex();

    return (
        <Card className="p-8">
            <h3 className="text-sm font-bold uppercase tracking-widest text-primary-400 mb-8 border-b border-white/5 pb-4">
                Growth Lifecycle Tracking
            </h3>
            
            <div className="relative flex justify-between">
                {/* Connector Line */}
                <div className="absolute top-5 left-0 right-0 h-0.5 bg-white/5 z-0">
                    <div 
                        className="h-full bg-primary-500 transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(34,197,94,0.5)]" 
                        style={{ width: `${(currentStage / (stages.length - 1)) * 100}%` }}
                    ></div>
                </div>

                {stages.map((stage, index) => {
                    const isCompleted = index < currentStage;
                    const isActive = index === currentStage;
                    
                    return (
                        <div key={stage.id} className="relative z-10 flex flex-col items-center group">
                            <div className={`
                                w-10 h-10 rounded-full flex items-center justify-center text-sm transition-all duration-500
                                ${isCompleted ? 'bg-primary-500 text-white' : 
                                  isActive ? 'bg-primary-400 text-white ring-4 ring-primary-500/20 animate-pulse' : 
                                  'bg-primary-900 border border-white/10 text-primary-300/30'}
                            `}>
                                {isCompleted ? '✓' : stage.icon}
                            </div>
                            <span className={`
                                mt-4 text-[10px] font-bold uppercase tracking-tighter transition-colors
                                ${isActive ? 'text-primary-400' : isCompleted ? 'text-primary-200' : 'text-primary-300/20'}
                            `}>
                                {stage.label}
                            </span>
                            
                            {isActive && (
                                <div className="absolute -top-12 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary-500 text-white text-[8px] font-bold rounded-lg whitespace-nowrap animate-bounce shadow-lg shadow-primary-500/30">
                                    CURRENT PHASE
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </Card>
    );
};

export default GrowthStageTracker;
