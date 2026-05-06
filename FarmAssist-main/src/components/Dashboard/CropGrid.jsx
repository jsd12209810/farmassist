import React from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Badge from '../ui/Badge';
import Skeleton from '../ui/Skeleton';

const getStatusVariant = (status) => {
    switch (status) {
        case 'growing': return 'success';
        case 'sowed': return 'info';
        case 'planned': return 'warning';
        case 'harvested': return 'secondary';
        default: return 'info';
    }
};

const CropGrid = ({ loading, records, onActionClick }) => {
    const navigate = useNavigate();

    if (loading) {
        return (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                    <Card key={i} className="p-6">
                        <div className="flex justify-between mb-6">
                            <div className="space-y-2 flex-1 mr-4">
                                <Skeleton height="1.5rem" width="60%" />
                                <Skeleton height="0.75rem" width="40%" />
                            </div>
                            <Skeleton height="1.5rem" width="60px" />
                        </div>
                        <Skeleton height="100px" className="mb-4" />
                        <Skeleton height="20px" width="100%" />
                    </Card>
                ))}
            </div>
        );
    }

    if (!records || records.length === 0) {
        return (
            <Card className="p-12 text-center flex flex-col items-center gap-6 max-w-2xl mx-auto" animate>
                <div className="text-6xl animate-bounce">🌾</div>
                <div>
                    <h3 className="text-2xl mb-2 font-main font-bold">No active crops detected</h3>
                    <p className="text-primary-200/60 leading-relaxed max-w-md">
                        Start by generating a smart crop recommendation based on your location and regional weather patterns.
                    </p>
                </div>
                <Button onClick={onActionClick} className="px-8 shadow-xl shadow-primary-500/20">
                    Get Smart Recommendation
                </Button>
            </Card>
        );
    }

    // Helper to calculate maturity
    const calculateMaturity = (sowingDate, harvestDate) => {
        const start = new Date(sowingDate).getTime();
        const end = new Date(harvestDate).getTime();
        const now = Date.now();
        
        if (now >= end) return 100;
        if (now <= start) return 0;
        
        const total = end - start;
        const progress = now - start;
        return Math.round((progress / total) * 100);
    };

    const getDaysLeft = (harvestDate) => {
        const diff = new Date(harvestDate).getTime() - Date.now();
        const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
        return days > 0 ? days : 0;
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 animate-fade-in mb-20">
            {records.map((record) => {
                const maturity = calculateMaturity(record.sowingDate, record.expectedHarvestDate);
                const daysLeft = getDaysLeft(record.expectedHarvestDate);
                
                return (
                    <Card 
                        key={record._id} 
                        onClick={() => navigate(`/dashboard/crop/${record._id}`)}
                        className="hover:border-primary-500/50 transition-all group overflow-hidden p-6 relative cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
                    >
                        <div className="absolute top-0 right-0 p-3 opacity-5 group-hover:opacity-10 transition-opacity">
                            <span className="text-4xl">🌱</span>
                        </div>

                        <div className="flex items-start justify-between mb-6">
                            <div>
                                <h3 className="text-xl text-primary-50 group-hover:text-primary-400 transition-colors font-main font-bold">
                                    {record.cropName}
                                </h3>
                                <p className="text-xs text-primary-300/60 flex items-center gap-1 mt-1 font-bold italic">
                                    📍 {record.location?.name || `${record.location?.latitude?.toFixed(2)}, ${record.location?.longitude?.toFixed(2)}`}
                                </p>
                            </div>
                            <Badge variant={getStatusVariant(record.status)} className="shadow-lg">
                                {record.status}
                            </Badge>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 bg-black/20 p-4 rounded-xl border border-white/5 mb-6 relative z-10">
                            <div className="flex flex-col gap-0.5">
                                <span className="text-[9px] uppercase tracking-wider text-primary-400 font-bold">Sown Date</span>
                                <span className="text-xs font-bold text-primary-100 italic">
                                    {new Date(record.sowingDate).toLocaleDateString()}
                                </span>
                            </div>
                            <div className="flex flex-col gap-0.5">
                                <span className="text-[9px] uppercase tracking-wider text-primary-400 font-bold">Harvest Est.</span>
                                <span className="text-xs font-bold text-primary-100 italic">
                                    {new Date(record.expectedHarvestDate).toLocaleDateString()}
                                </span>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <div className="flex justify-between text-[10px] items-center font-bold uppercase tracking-[0.1em] text-primary-400">
                                <span className="flex items-center gap-2">
                                    <span className="animate-pulse">⏳</span> Maturity Forecast
                                </span>
                                <span>{maturity}%</span>
                            </div>
                            <div className="h-2 bg-white/5 rounded-full overflow-hidden border border-white/5">
                                <div 
                                    className="h-full bg-gradient-to-r from-primary-600 via-primary-500 to-primary-300 shadow-[0_0_12px_rgba(16,185,129,0.4)] transition-all duration-[2000ms] ease-out relative"
                                    style={{ width: `${maturity}%` }}
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 animate-shimmer scale-y-150"></div>
                                </div>
                            </div>
                            <div className="flex justify-between items-center pt-1">
                                <span className="text-[9px] text-primary-300/40 uppercase font-bold tracking-widest">Growth Cycle</span>
                                <span className="text-[10px] text-primary-50 font-bold">
                                    {daysLeft > 0 ? `${daysLeft} Days to Harvest` : 'Ready for Harvest!'}
                                </span>
                            </div>
                        </div>
                    </Card>
                );
            })}
        </div>
    );
};

export default CropGrid;
