import React from 'react';
import Card from '../ui/Card';

const MarketInsights = ({ marketData, loading }) => {
    if (loading) {
        return (
            <Card className="p-8">
                <div className="h-40 bg-white/5 animate-pulse rounded-xl"></div>
            </Card>
        );
    }

    if (!marketData) return null;

    const { currentPrice, priceChange, percentageChange, trend, currency, unit, analysis } = marketData;

    return (
        <div className="space-y-6">
            <h3 className="text-xl font-main font-bold flex items-center gap-3">
                <span className="text-2xl">📈</span> Market Intelligence
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-6 bg-primary-500/5 border-primary-500/10">
                    <div className="text-[10px] uppercase font-bold text-primary-400 tracking-widest mb-1">Current Price</div>
                    <div className="text-3xl font-main font-bold">
                        {currency}{currentPrice}
                        <span className="text-sm font-sub ml-1 text-primary-300/60">/{unit}</span>
                    </div>
                    <div className={`text-xs font-bold mt-2 flex items-center gap-1 ${priceChange >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                        {priceChange >= 0 ? '▲' : '▼'} {Math.abs(percentageChange)}% 
                        <span className="text-primary-300/40 font-medium ml-1">vs yesterday</span>
                    </div>
                </Card>

                <Card className="p-6">
                    <div className="text-[10px] uppercase font-bold text-primary-400 tracking-widest mb-1">Market Sentiment</div>
                    <div className="text-xl font-bold">{analysis.marketSentiment}</div>
                    <div className="text-xs text-primary-300/60 mt-2 italic font-medium">
                        "{analysis.recommendation}"
                    </div>
                </Card>

                <Card className="p-6">
                    <div className="text-[10px] uppercase font-bold text-primary-400 tracking-widest mb-1">Volatility</div>
                    <div className="text-xl font-bold">{analysis.volatility}</div>
                    <div className="text-xs text-primary-300/60 mt-2 font-medium">
                        Risk Level: {analysis.volatility === 'High' ? '⚠️ Elevated' : '✅ Stable'}
                    </div>
                </Card>
            </div>

            <Card className="p-8 overflow-hidden relative group">
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <h4 className="text-sm font-bold text-primary-50">Price Trend (10-Day)</h4>
                        <p className="text-[10px] text-primary-300/50">Simulated market price fluctuations</p>
                    </div>
                    <div className="flex items-center gap-4 text-[10px] font-bold">
                        <div className="flex items-center gap-1.5 text-primary-400">
                            <div className="w-2 h-2 rounded-full bg-primary-500"></div> History
                        </div>
                        <div className="flex items-center gap-1.5 text-blue-400">
                            <div className="w-2 h-2 rounded-full bg-blue-500 border border-white/20"></div> Forecast
                        </div>
                    </div>
                </div>

                <div className="h-48 flex items-end justify-between gap-2">
                    {trend.map((point, i) => {
                        const height = (point.price / 120) * 100; // Normalize against max expected price
                        return (
                            <div key={i} className="flex-1 flex flex-col items-center gap-2 group/bar">
                                <div className="relative w-full">
                                    <div 
                                        className={`w-full rounded-t-sm transition-all duration-700 ease-out group-hover/bar:brightness-125
                                            ${point.isForecast 
                                                ? 'bg-gradient-to-t from-blue-600/40 to-blue-400/60 border-t border-blue-400/30 border-dashed' 
                                                : 'bg-gradient-to-t from-primary-600/40 to-primary-400/60'
                                            }`}
                                        style={{ height: `${height}%`, minHeight: '4px' }}
                                    ></div>
                                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover/bar:opacity-100 transition-opacity whitespace-nowrap bg-black/80 px-2 py-1 rounded text-[8px] border border-white/10 z-20">
                                        {currency}{point.price}
                                    </div>
                                </div>
                                <span className={`text-[8px] font-bold ${point.isForecast ? 'text-blue-400/50' : 'text-primary-300/30'}`}>
                                    {point.date.split('-')[2]}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </Card>
        </div>
    );
};

export default MarketInsights;
