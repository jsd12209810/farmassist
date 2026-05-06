import React from 'react';
import Button from '../../ui/Button';
import Badge from '../../ui/Badge';
import Input from '../../ui/Input';

const RecommendationDisplay = ({ recommendation, sowingDate, setSowingDate, onStartOver, onCreateRecord, loading }) => {
    const getSuccessRateColor = (rate) => {
        if (rate >= 80) return '#10b981'; // Emerald-500
        if (rate >= 60) return '#f59e0b'; // Amber-500
        return '#ef4444'; // Red-500
    };

    return (
        <div className="animate-scale-up max-w-4xl mx-auto">
            <div className="glass-card overflow-hidden border-primary-500/30">
                <div className="p-8 border-b border-white/10 flex flex-col md:flex-row items-center justify-between gap-8 bg-gradient-to-r from-primary-500/10 to-transparent">
                    <div>
                        <h3 className="text-4xl font-main mb-3 text-gradient">{recommendation.crop.name}</h3>
                        <div className="flex gap-3">
                            <Badge variant="success">Recommended</Badge>
                            <Badge variant="info">{recommendation.crop.waterRequirement} Water</Badge>
                        </div>
                    </div>
                    
                    <div className="relative group">
                        <div className="absolute inset-0 bg-primary-500 blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
                        <div 
                            className="relative w-32 h-32 rounded-full border-[6px] border-white/5 flex flex-col items-center justify-center"
                            style={{ borderTopColor: getSuccessRateColor(recommendation.successRate) }}
                        >
                            <div className="text-3xl font-extrabold" style={{ color: getSuccessRateColor(recommendation.successRate) }}>{recommendation.successRate}%</div>
                            <div className="text-[9px] uppercase tracking-tighter text-primary-300/60 font-bold">Success Rate</div>
                        </div>
                    </div>
                </div>

                <div className="p-8 space-y-10">
                    <div className="p-6 bg-white/5 rounded-2xl border-l-4 border-primary-500 italic text-primary-100 text-lg leading-relaxed">
                        "{recommendation.recommendation}"
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {recommendation.factors.map((factor, index) => (
                            <div key={index} className="bg-black/20 p-5 rounded-2xl border border-white/5">
                                <h4 className="text-sm font-bold text-primary-300 uppercase tracking-widest mb-4">{factor.factor}</h4>
                                <div className="space-y-4">
                                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                                        <div 
                                            className="h-full bg-gradient-to-r from-primary-600 to-primary-400"
                                            style={{ width: `${factor.score}%` }}
                                        ></div>
                                    </div>
                                    <div className="flex justify-between text-xs">
                                        <div className="flex flex-col gap-1">
                                            <span className="text-primary-200/40">Current</span>
                                            <span className="font-bold">{factor.current}</span>
                                        </div>
                                        <div className="flex flex-col items-end gap-1">
                                            <span className="text-primary-200/40">Optimal</span>
                                            <span className="font-bold text-primary-400">{factor.optimal}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="bg-primary-900/20 p-8 rounded-2xl border border-primary-500/20">
                        <h4 className="text-lg font-main mb-6">Weather Summary (Next 7 Days)</h4>
                        <div className="grid grid-cols-3 gap-6">
                            {[
                                { icon: '🌡️', val: `${recommendation.weatherSummary.avgTemperature}°C`, lbl: 'Avg Temp' },
                                { icon: '🌧️', val: `${recommendation.weatherSummary.totalRainfall}mm`, lbl: 'Total Rain' },
                                { icon: '💧', val: `${recommendation.weatherSummary.avgHumidity}%`, lbl: 'Avg Humidity' }
                            ].map((stat, i) => (
                                <div key={i} className="flex flex-col items-center bg-black/30 p-4 rounded-xl">
                                    <span className="text-3xl mb-2">{stat.icon}</span>
                                    <span className="text-xl font-bold font-main">{stat.val}</span>
                                    <span className="text-[10px] text-primary-300/60 uppercase font-bold tracking-tighter">{stat.lbl}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="max-w-xs mx-auto space-y-3 pt-4 text-center">
                        <Input
                            label="Sowing Date"
                            type="date"
                            id="sowingDate"
                            className="text-center text-lg"
                            value={sowingDate}
                            onChange={(e) => setSowingDate(e.target.value)}
                        />
                    </div>
                </div>

                <div className="p-8 bg-black/20 flex gap-4">
                    <Button
                        variant="outline"
                        onClick={onStartOver}
                        className="flex-1 py-4"
                    >
                        Start Over
                    </Button>
                    <Button
                        onClick={onCreateRecord}
                        className="flex-1 py-4 shadow-xl shadow-primary-500/20"
                        loading={loading}
                    >
                        Register Record
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default RecommendationDisplay;
