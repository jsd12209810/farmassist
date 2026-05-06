import React from 'react';
import Button from '../../ui/Button';

const TimelineTaskItem = ({ schedule, onToggleWatered, formatDate, getWeatherIcon }) => {
    return (
        <div
            className={`relative flex flex-col sm:flex-row items-center gap-6 p-6 rounded-2xl transition-all border ${schedule.recommended
                    ? 'bg-primary-500/10 border-primary-500/30 shadow-xl shadow-primary-500/5'
                    : 'bg-white/5 border-white/5'
                } ${schedule.watered ? 'opacity-50 grayscale select-none' : ''}`}
        >
            <div className="flex flex-col items-center sm:w-32">
                <div className={`px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest mb-1 ${schedule.date.split('T')[0] === new Date().toISOString().split('T')[0]
                        ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30'
                        : 'bg-white/10 text-primary-100'
                    }`}>
                    {formatDate(schedule.date)}
                </div>
                <div className="text-[10px] text-primary-300/40 font-mono">
                    {new Date(schedule.date).toLocaleDateString()}
                </div>
            </div>

            <div className="flex-1 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
                <div className="flex items-center gap-6">
                    <span className="text-4xl filter drop-shadow-md">
                        {getWeatherIcon(schedule.weatherCondition)}
                    </span>
                    <div>
                        <div className="font-bold flex items-center gap-2">
                            {schedule.weatherCondition}
                            {schedule.recommended && <span className="text-[9px] bg-primary-500/20 text-primary-400 px-2 py-0.5 rounded uppercase tracking-tighter">Recommended</span>}
                        </div>
                        <div className="flex gap-4 text-[11px] text-primary-300/60 font-medium mt-1">
                            <span>🌡️ {schedule.temperature?.toFixed(1)}°C</span>
                            <span>💧 {typeof schedule.humidity === 'number' ? schedule.humidity : '--'}%</span>
                            {schedule.rainfall > 0 && <span className="text-blue-400">🌧️ {schedule.rainfall.toFixed(1)}mm</span>}
                        </div>
                    </div>
                </div>

                <div className="max-w-xs text-xs italic text-primary-200/50 px-6 py-2 bg-black/20 rounded-xl border border-white/5">
                    "{schedule.reason || 'Optimal conditions'}"
                </div>
            </div>

            <div className="sm:w-40 flex justify-end">
                {schedule.recommended && (
                    <Button
                        onClick={() => onToggleWatered(schedule.date, schedule.watered)}
                        variant={schedule.watered ? 'outline' : 'primary'}
                        className="w-full py-3 text-xs"
                    >
                        {schedule.watered ? '✓ Completed' : '💧 Water Now'}
                    </Button>
                )}
            </div>
        </div>
    );
};

export default TimelineTaskItem;
