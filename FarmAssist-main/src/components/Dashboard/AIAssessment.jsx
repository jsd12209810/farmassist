import React from 'react';
import Card from '../ui/Card';

const AIAssessment = ({ records }) => {
    // Calculate Sustainability Score
    const calculateScore = () => {
        if (!records || records.length === 0) return 0;
        
        let totalScheduled = 0;
        let totalWatered = 0;
        
        records.forEach(record => {
            if (record.wateringSchedule) {
                record.wateringSchedule.forEach(item => {
                    if (item.recommended) {
                        totalScheduled++;
                        if (item.watered) totalWatered++;
                    }
                });
            }
        });
        
        if (totalScheduled === 0) return 90; // Default baseline
        return Math.round((totalWatered / totalScheduled) * 100);
    };

    const score = calculateScore();
    const getScoreColor = (val) => {
        if (val > 80) return 'text-emerald-400';
        if (val > 50) return 'text-amber-400';
        return 'text-red-400';
    };

    return (
        <Card className="p-8 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="text-6xl text-primary-500">🧠</span>
            </div>
            
            <div className="flex flex-col md:flex-row items-center gap-10">
                <div className="relative w-40 h-40 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                        <circle
                            cx="80"
                            cy="80"
                            r="70"
                            stroke="currentColor"
                            strokeWidth="12"
                            fill="transparent"
                            className="text-white/5"
                        />
                        <circle
                            cx="80"
                            cy="80"
                            r="70"
                            stroke="currentColor"
                            strokeWidth="12"
                            fill="transparent"
                            strokeDasharray={440}
                            strokeDashoffset={440 - (440 * score) / 100}
                            strokeLinecap="round"
                            className={`${getScoreColor(score)} transition-all duration-1000 ease-out`}
                        />
                    </svg>
                    <div className="absolute flex flex-col items-center">
                        <span className="text-4xl font-main font-bold">{score}%</span>
                        <span className="text-[10px] uppercase tracking-widest text-primary-300/40 font-bold">Health Score</span>
                    </div>
                </div>

                <div className="flex-1 space-y-6 text-center md:text-left">
                    <div>
                        <h3 className="text-2xl font-main font-bold mb-2">AI Sustainability Assessment</h3>
                        <p className="text-primary-200/60 text-sm leading-relaxed max-w-md">
                            Your farm's efficiency is calculated based on how closely you follow the smart watering recommendations.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                        <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                            <div className="text-[10px] text-primary-400 font-bold uppercase tracking-wider mb-1">Status</div>
                            <div className="font-bold text-sm">
                                {score > 80 ? '🌱 Excellent' : score > 50 ? '⚠️ Moderate' : '❌ Critical'}
                            </div>
                        </div>
                        <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                            <div className="text-[10px] text-primary-400 font-bold uppercase tracking-wider mb-1">Adherence</div>
                            <div className="font-bold text-sm">{score}% Compliance</div>
                        </div>
                        <div className="p-4 bg-white/5 rounded-2xl border border-white/5 hidden lg:block">
                            <div className="text-[10px] text-primary-400 font-bold uppercase tracking-wider mb-1">Next Milestone</div>
                            <div className="font-bold text-sm">Harvest Prep</div>
                        </div>
                    </div>
                </div>
            </div>
        </Card>
    );
};

export default AIAssessment;
