import React from 'react';
import Card from '../ui/Card';

const generateMockSnapshots = (offset) => {
    const crops = ['Rice', 'Sugarcane', 'Corn (Maize)', 'Tomato', 'Potato', 'Cotton', 'Soybean', 'Wheat', 'Onion', 'Carrot'];
    return crops.map((name, i) => {
        const basePrice = 20 + (i * 15);
        const daySeed = (i + offset) * 1.5;
        const price = Math.round((basePrice + Math.sin(daySeed) * 5) * 10) / 10;
        const prevPrice = Math.round((basePrice + Math.sin(daySeed - 0.5) * 5) * 10) / 10;
        const change = Math.round((price - prevPrice) * 10) / 10;

        return {
            id: `mock-${i}`,
            name,
            price,
            change,
            trend: change >= 0 ? 'up' : 'down'
        };
    });
};

const MarketBoard = ({ snapshots, loading, dateOffset = 0, onCropClick }) => {
    const displayData = (snapshots && snapshots.length > 0) ? snapshots : generateMockSnapshots(dateOffset);

    if (loading) {
        return (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {[1, 2, 3, 4, 5].map(i => (
                    <Card key={i} className="p-4 space-y-3">
                        <div className="flex justify-between">
                            <div className="w-8 h-8 rounded-full bg-white/5 animate-pulse"></div>
                            <div className="w-12 h-4 bg-white/5 animate-pulse rounded"></div>
                        </div>
                        <div className="w-20 h-6 bg-white/5 animate-pulse rounded"></div>
                    </Card>
                ))}
            </div>
        );
    }

    if (!displayData || displayData.length === 0) return null;

    return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 animate-fade-in">
            {displayData.map((snap) => (
                <Card 
                    key={snap.id} 
                    onClick={() => onCropClick && onCropClick(snap)}
                    className="p-4 hover:border-primary-500/30 transition-all group relative overflow-hidden cursor-pointer hover:scale-[1.02] active:scale-95"
                >
                    <div className="flex justify-between items-start mb-2">
                        <div className="text-[20px] filter drop-shadow-sm group-hover:scale-110 transition-transform">
                            {snap.name === 'Rice' ? '🌾' : 
                             snap.name === 'Wheat' ? '🌾' : 
                             snap.name === 'Corn (Maize)' ? '🌽' : 
                             snap.name === 'Tomato' ? '🍅' : 
                             snap.name === 'Potato' ? '🥔' : 
                             snap.name === 'Cotton' ? '☁️' : 
                             snap.name === 'Soybean' ? '🫘' : 
                             snap.name === 'Sugarcane' ? '🎋' : 
                             snap.name === 'Onion' ? '🧅' : 
                             snap.name === 'Carrot' ? '🥕' : '🌱'}
                        </div>
                        <div className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${snap.change >= 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
                            {snap.change >= 0 ? '+' : ''}{snap.change}
                        </div>
                    </div>
                    
                    <div>
                        <h4 className="text-[10px] uppercase tracking-widest text-primary-300/40 font-bold mb-0.5 truncate">{snap.name}</h4>
                        <div className="text-lg font-main font-bold">
                            ₹{snap.price.toFixed(1)}
                            <span className="text-[8px] text-primary-400/30 ml-1">/kg</span>
                        </div>
                    </div>
                    
                    {/* Sparkline decoration */}
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/5">
                        <div className={`h-full opacity-30 ${snap.change >= 0 ? 'bg-emerald-500' : 'bg-red-500'}`} style={{ width: '40%' }}></div>
                    </div>
                </Card>
            ))}
        </div>
    );
};

export default MarketBoard;
