import React from 'react';
import Card from '../ui/Card';

const Gauge = ({ value, label, sublabel, colorClass }) => {
    const circumference = 2 * Math.PI * 30;
    const offset = circumference - (value / 100) * circumference;

    return (
        <div className="flex flex-col items-center">
            <div className="relative w-20 h-20 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                    <circle
                        cx="40"
                        cy="40"
                        r="30"
                        stroke="currentColor"
                        strokeWidth="5"
                        fill="transparent"
                        className="text-white/5"
                    />
                    <circle
                        cx="40"
                        cy="40"
                        r="30"
                        stroke="currentColor"
                        strokeWidth="5"
                        fill="transparent"
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        strokeLinecap="round"
                        className={`${colorClass} transition-all duration-1000 ease-out`}
                    />
                </svg>
                <div className="absolute flex flex-col items-center">
                    <span className="text-sm font-bold">{value}%</span>
                </div>
            </div>
            <span className="text-[10px] font-bold mt-2 uppercase tracking-widest text-primary-200/50">{label}</span>
            <span className="text-[8px] text-primary-400 font-bold">{sublabel}</span>
        </div>
    );
};

const SoilHealthHub = ({ cropName }) => {
    // Generate deterministic mock health data
    const seed = cropName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const n = 60 + (seed % 30);
    const p = 50 + (seed % 40);
    const k = 70 + (seed % 20);
    const ph = 6.4 + (seed % 10) / 10;

    return (
        <Card className="p-8">
            <h3 className="text-sm font-bold uppercase tracking-widest text-primary-400 mb-8 border-b border-white/5 pb-4">
                Soil Health Analysis
            </h3>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                <Gauge value={n} label="Nitrogen (N)" sublabel="Optimal" colorClass="text-blue-400" />
                <Gauge value={p} label="Phosphorus (P)" sublabel="Healthy" colorClass="text-purple-400" />
                <Gauge value={k} label="Potassium (K)" sublabel="Rich" colorClass="text-amber-400" />
                <Gauge value={Math.round((ph/14)*100)} label="Soil pH" sublabel={`${ph} pH`} colorClass="text-emerald-400" />
            </div>

            <div className="mt-8 p-4 bg-white/5 rounded-2xl border border-white/5">
                <p className="text-[10px] text-primary-200/50 leading-relaxed text-center font-medium italic">
                    Soil toxicity is undetectable. Nutrient balance is currently in the 90th percentile for {cropName} growth.
                </p>
            </div>
        </Card>
    );
};

export default SoilHealthHub;
