import React from 'react';

const TrendsHistoryChart = ({ title, icon, data, dataKey, maxValue, colorGradient, unit, formatDate }) => {
    return (
        <div className="glass-card p-8">
            <h3 className="text-lg font-main mb-8 flex items-center gap-3 font-bold">
                <span className="text-2xl">{icon}</span> {title} ({unit})
            </h3>
            <div className="h-64 flex items-end justify-between gap-2 px-2 overflow-x-auto pb-4 custom-scrollbar">
                {data.map((item, i) => (
                    <div key={i} className="flex flex-col items-center gap-3 group min-w-[40px]">
                        <div 
                            className="relative w-8 bg-white/5 rounded-t-lg transition-all hover:bg-white/10 overflow-hidden" 
                            style={{ height: `${(item[dataKey] / maxValue) * 100}%` }}
                        >
                            <div className={`absolute inset-x-0 bottom-0 bg-gradient-to-t ${colorGradient} h-full`}></div>
                            <div className="absolute top-2 inset-x-0 text-[10px] text-center font-bold text-white drop-shadow-md">
                                {item[dataKey]}{unit === '°C' ? '°' : unit}
                            </div>
                        </div>
                        <span className="text-[8px] uppercase tracking-tighter text-primary-300/40 rotate-45 mt-4 whitespace-nowrap origin-left">
                            {formatDate(item.timestamp)}
                        </span>
                    </div>
                )).reverse()}
            </div>
        </div>
    );
};

export default TrendsHistoryChart;
