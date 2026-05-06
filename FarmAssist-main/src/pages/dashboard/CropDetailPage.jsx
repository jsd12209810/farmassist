import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../utils/api';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Skeleton from '../../components/ui/Skeleton';
import MarketInsights from '../../components/dashboard/MarketInsights';
import GrowthStageTracker from '../../components/dashboard/GrowthStageTracker';
import SoilHealthHub from '../../components/dashboard/SoilHealthHub';
import AIActionGuide from '../../components/dashboard/AIActionGuide';
import { generateCropReport } from '../../utils/reportGenerator';

const CropDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [record, setRecord] = useState(null);
    const [marketData, setMarketData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [marketLoading, setMarketLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, [id]);

    const fetchData = async () => {
        setLoading(true);
        try {
            const res = await api.get(`/sowing/${id}`);
            if (res.data.success) {
                const sowingRecord = res.data.data;
                setRecord(sowingRecord);
                if (sowingRecord.cropId) {
                    fetchMarketData(sowingRecord.cropId);
                }
            }
        } catch (error) {
            console.error('Failed to fetch crop detail:', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchMarketData = async (cropId) => {
        setMarketLoading(true);
        try {
            const res = await api.get(`/crops/${cropId}/market`);
            if (res.data.success) {
                setMarketData(res.data.data);
            }
        } catch (error) {
            console.error('Failed to fetch market data:', error);
        } finally {
            setMarketLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="space-y-8 animate-fade-in">
                <Skeleton height="40px" width="300px" />
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <Skeleton height="600px" className="lg:col-span-2" />
                    <Skeleton height="600px" />
                </div>
            </div>
        );
    }

    if (!record) {
        return (
            <Card className="p-20 text-center">
                <h2 className="text-2xl font-bold mb-4">Record not found</h2>
                <Button onClick={() => navigate('/dashboard/overview')}>Return to Overview</Button>
            </Card>
        );
    }

    return (
        <div className="space-y-10 animate-fade-in pb-20">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <button 
                        onClick={() => navigate('/dashboard/overview')}
                        className="text-xs font-bold text-primary-400 uppercase tracking-widest mb-4 flex items-center gap-2 hover:text-primary-300 transition-colors"
                    >
                        ← Back to Overview
                    </button>
                    <div className="flex items-center gap-4 mb-2">
                        <h1 className="text-4xl font-main font-bold text-white tracking-tight">
                            {record.cropName}
                        </h1>
                        <Badge variant="success" className="text-[10px] py-0.5 px-2">Active Growth</Badge>
                    </div>
                    <p className="text-primary-300/60 font-medium italic">
                        Field Location: {record.location?.name || `${record.location?.latitude.toFixed(4)}, ${record.location?.longitude.toFixed(4)}`}
                    </p>
                </div>
                
                <div className="flex gap-3">
                    <Button variant="outline" className="text-xs font-bold" onClick={() => navigate('/dashboard/watering')}>
                        Update Watering
                    </Button>
                    <Button 
                        className="text-xs font-bold shadow-lg shadow-primary-500/20"
                        onClick={() => generateCropReport(record, marketData)}
                    >
                        Download Report
                    </Button>
                </div>
            </div>

            {/* Top Row: Growth Stage */}
            <GrowthStageTracker 
                sowingDate={record.sowingDate} 
                expectedHarvestDate={record.expectedHarvestDate} 
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                {/* Left Column: Data & Analytics */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Soil Health Gauges */}
                    <SoilHealthHub cropName={record.cropName} />

                    {/* Bio-Description */}
                    <Card className="p-8 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-all">
                            <span className="text-8xl">🌿</span>
                        </div>
                        <h3 className="text-xl font-main font-bold mb-6 flex items-center gap-3">
                            <span className="text-2xl">📖</span> Crop Profile
                        </h3>
                        <p className="text-primary-100/80 leading-relaxed text-lg mb-8">
                            {record.description || 'No detailed description available for this sowing record. This variety is currently in its peak vegetative phase.'}
                        </p>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-white/5">
                            <div>
                                <div className="text-[10px] uppercase font-bold text-primary-400 tracking-widest mb-1">Growth Phase</div>
                                <div className="font-bold text-xs">Vegetative</div>
                            </div>
                            <div>
                                <div className="text-[10px] uppercase font-bold text-primary-400 tracking-widest mb-1">Water Need</div>
                                <div className="font-bold text-xs">Medium</div>
                            </div>
                            <div>
                                <div className="text-[10px] uppercase font-bold text-primary-400 tracking-widest mb-1">Intensity</div>
                                <div className="font-bold text-xs">Full Sun</div>
                            </div>
                            <div>
                                <div className="text-[10px] uppercase font-bold text-primary-400 tracking-widest mb-1">Estimated Yield</div>
                                <div className="font-bold text-xs">High</div>
                            </div>
                        </div>
                    </Card>

                    {/* Market Intelligence */}
                    <MarketInsights marketData={marketData} loading={marketLoading} />
                </div>

                {/* Right Column: AI Center & Snapshots */}
                <div className="space-y-8 h-full">
                    {/* AI Actions */}
                    <AIActionGuide record={record} />

                    {/* Cycle Statistics Summary */}
                    <Card className="p-6 bg-gradient-to-br from-primary-900/40 to-black/20">
                        <h4 className="text-sm font-bold uppercase tracking-widest text-primary-400 mb-6">Cycle Statistics</h4>
                        <div className="space-y-6">
                            <div className="flex justify-between items-center">
                                <span className="text-xs text-primary-300/60 font-medium font-bold uppercase">Planned Sowing</span>
                                <span className="text-sm font-bold">{new Date(record.sowingDate).toLocaleDateString()}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-xs text-primary-300/60 font-medium font-bold uppercase">Estimated Harvest</span>
                                <span className="text-sm font-bold">{new Date(record.expectedHarvestDate).toLocaleDateString()}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-xs text-primary-300/60 font-medium font-bold uppercase">Soil Analytics</span>
                                <span className="text-sm font-bold text-emerald-400 uppercase">Optimal</span>
                            </div>
                        </div>
                        <div className="mt-8 p-4 bg-white/5 rounded-2xl border border-white/5 text-center">
                            <div className="text-[10px] uppercase font-bold text-primary-400 tracking-widest mb-1">Days Remaining</div>
                            <div className="text-4xl font-main font-bold text-white">
                                {Math.ceil((new Date(record.expectedHarvestDate) - new Date()) / (1000 * 60 * 60 * 24))}
                            </div>
                            <div className="text-[8px] text-primary-300/40 font-bold uppercase tracking-tighter mt-1">Countdown to Harvest</div>
                        </div>
                    </Card>

                    {/* Notes */}
                    <Card className="p-6">
                        <h4 className="text-sm font-bold uppercase tracking-widest text-primary-400 mb-4">Farm Intelligence Notes</h4>
                        <div className="text-xs text-primary-200/50 leading-relaxed font-medium">
                            Automatic reminders are enabled for this crop. Market volatility has been detected in this region. 
                            <span className="text-primary-400 ml-1">Daily monitoring recommended.</span>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default CropDetailPage;
