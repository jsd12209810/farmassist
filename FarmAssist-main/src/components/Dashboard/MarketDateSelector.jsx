import React from 'react';

const MarketDateSelector = ({ selectedOffset, onOffsetChange }) => {
    const dates = [
        { label: 'Today', offset: 0 },
        { label: 'Tomorrow', offset: 1 },
        { label: 'Day 2', offset: 2 },
        { label: 'Day 3', offset: 3 }
    ];

    return (
        <div className="flex items-center gap-2 p-1.5 glass-card bg-black/20 w-fit mx-auto border-white/5 backdrop-blur-3xl shadow-xl shadow-black/20 mb-8">
            {dates.map((date) => (
                <button
                    key={date.offset}
                    onClick={() => onOffsetChange(date.offset)}
                    className={`
                        px-6 py-2 rounded-xl text-xs font-bold transition-all
                        ${selectedOffset === date.offset
                            ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/40 scale-105'
                            : 'text-primary-200/50 hover:bg-white/5 hover:text-white'
                        }
                    `}
                >
                    {date.label}
                </button>
            ))}
        </div>
    );
};

export default MarketDateSelector;
