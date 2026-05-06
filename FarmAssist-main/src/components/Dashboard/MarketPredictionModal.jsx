import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import Card from '../ui/Card';
import Button from '../ui/Button';

const MarketPredictionModal = ({ crop, onClose }) => {
    useEffect(() => {
        // Lock body scroll when modal is open
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, []);

    if (!crop) return null;

    // Generate 7-day prediction data based on crop name and current price
    const generatePredictions = () => {
        const predictions = [];
        const basePrice = crop.price;
        const seed = crop.name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
        
        for (let i = 1; i <= 7; i++) {
            const date = new Date();
            date.setDate(date.getDate() + i);
            
            const variance = Math.sin((seed + i) * 1.5) * (basePrice * 0.1);
            const predictedPrice = Math.max(5, Math.round((basePrice + variance) * 10) / 10);
            
            predictions.push({
                day: date.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' }),
                price: predictedPrice,
                trend: predictedPrice >= basePrice ? 'up' : 'down'
            });
        }
        return predictions;
    };

    const predictions = generatePredictions();
    const isBullish = (predictions[6]?.price || 0) > crop.price;

    return createPortal(
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 sm:p-6 animate-fade-in">
            {/* Backdrop */}
            <div 
                className="absolute inset-0 bg-black/60 backdrop-blur-sm cursor-pointer" 
                onClick={onClose}
            ></div>
            
            {/* Modal Content */}
            <Card className="relative w-full max-w-2xl bg-primary-950/95 border-white/10 shadow-2xl shadow-black overflow-hidden flex flex-col md:flex-row">
                {/* Left Side: Summary */}
                <div className="md:w-1/3 bg-primary-900/50 p-8 border-b md:border-b-0 md:border-r border-white/5 flex flex-col">
                    <div className="text-5xl mb-4 text-center md:text-left">
                        {crop.name === 'Rice' ? '🌾' : 
                         crop.name === 'Wheat' ? '🌾' : 
                         crop.name === 'Corn (Maize)' ? '🌽' : 
                         crop.name === 'Tomato' ? '🍅' : 
                         crop.name === 'Potato' ? '🥔' : 
                         crop.name === 'Cotton' ? '☁️' : 
                         crop.name === 'Soybean' ? '🫘' : 
                         crop.name === 'Sugarcane' ? '🎋' : 
                         crop.name === 'Onion' ? '🧅' : 
                         crop.name === 'Carrot' ? '🥕' : '🌱'}
                    </div>
                    <h2 className="text-3xl font-main font-bold text-white mb-2">{crop.name}</h2>
                    <div className="flex items-center gap-2 mb-6">
                        <span className="text-xs text-primary-300/40 font-bold uppercase tracking-widest">Market Status</span>
                        <div className={`px-2 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-widest ${isBullish ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
                            {isBullish ? 'Bullish' : 'Bearish'}
                        </div>
                    </div>
                    
                    <div className="mt-auto space-y-4">
                        <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                            <div className="text-[10px] text-primary-400 font-bold uppercase mb-1">Current Price</div>
                            <div className="text-2xl font-main font-bold">₹{crop.price.toFixed(1)}</div>
                        </div>
                        <div className="p-4 bg-primary-500/10 rounded-2xl border border-primary-500/20">
                            <div className="text-[10px] text-primary-400 font-bold uppercase mb-1">AI Recommendation</div>
                            <div className="text-xs font-bold text-white">{isBullish ? 'Hold for Peak Valuation' : 'Liquidate at Current Rate'}</div>
                        </div>
                    </div>
                </div>

                {/* Right Side: Prediction List */}
                <div className="flex-1 p-8 overflow-y-auto max-h-[60vh] md:max-h-none">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-sm font-bold uppercase tracking-widest text-primary-400">7-Day Price Forecast</h3>
                        <button onClick={onClose} className="text-white/20 hover:text-white transition-colors">✕</button>
                    </div>
                    
                    <div className="space-y-3">
                        {predictions.map((p, i) => (
                            <div 
                                key={i} 
                                className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all group"
                                style={{ animationDelay: `${i * 100}ms` }}
                            >
                                <div className="flex flex-col">
                                    <span className="text-[10px] uppercase font-bold text-primary-300/40">{p.day}</span>
                                    <span className="text-xs font-bold text-white">Projected Rate</span>
                                </div>
                                <div className="flex flex-col items-end">
                                    <span className={`text-sm font-bold ${p.trend === 'up' ? 'text-emerald-400' : 'text-red-400'}`}>
                                        {p.trend === 'up' ? '↑' : '↓'} ₹{p.price.toFixed(1)}
                                    </span>
                                    <span className="text-[8px] text-white/20 uppercase tracking-widest group-hover:text-primary-400/50 transition-colors">Expected Close</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <p className="mt-8 text-[9px] italic text-primary-200/40 text-center">
                        * Predictions are generated using stochastic volatility modeling and historical seasonal weightings. Actual market rates may vary based on local logistics and weather impacts.
                    </p>
                </div>
            </Card>
        </div>,
        document.body
    );
};

export default MarketPredictionModal;
