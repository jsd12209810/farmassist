import React, { useState, useEffect } from 'react';
import { useOutletContext, useNavigate } from 'react-router-dom';
import api from '../../utils/api';
import CropGrid from '../../components/dashboard/CropGrid';
import AIAssessment from '../../components/dashboard/AIAssessment';
import WeatherAlertBar from '../../components/dashboard/WeatherAlertBar';
import MarketBoard from '../../components/dashboard/MarketBoard';
import MarketDateSelector from '../../components/dashboard/MarketDateSelector';
import MarketPredictionModal from '../../components/dashboard/MarketPredictionModal';

const OverviewPage = () => {
    const { sowingRecords, loading } = useOutletContext();
    const navigate = useNavigate();
    
    const [marketSnapshots, setMarketSnapshots] = useState([]);
    const [marketLoading, setMarketLoading] = useState(true);
    const [dateOffset, setDateOffset] = useState(0);
    const [selectedMarketCrop, setSelectedMarketCrop] = useState(null);

    useEffect(() => {
        fetchDailyMarket();
    }, [dateOffset]);

    const fetchDailyMarket = async () => {
        setMarketLoading(true);
        try {
            const response = await api.get('/crops/market/daily', {
                params: { dayOffset: dateOffset }
            });
            if (response.data.success) {
                setMarketSnapshots(response.data.data);
            }
        } catch (error) {
            console.error('Failed to fetch daily market:', error);
        } finally {
            setMarketLoading(false);
        }
    };

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Real-time Monitoring */}
            <WeatherAlertBar />

            <div className="flex flex-col gap-2">
                <h2 className="text-3xl font-main text-white">Dashboard Overview</h2>
                <p className="text-primary-200/60 font-medium">
                    Real-time analysis and management of your agricultural portfolio
                </p>
            </div>
            
            {/* Interactive Market Insights */}
            <div className="pt-4 space-y-4">
                <div className="flex items-center justify-between">
                    <h3 className="text-xl font-main font-bold flex items-center gap-2">
                        <span className="text-2xl">🌍</span> Live Market Board
                    </h3>
                    <div className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-[8px] font-bold uppercase tracking-widest text-emerald-400 animate-pulse">
                        Live Exchange
                    </div>
                </div>
                
                <MarketDateSelector 
                    selectedOffset={dateOffset} 
                    onOffsetChange={setDateOffset} 
                />
                
                <MarketBoard 
                    snapshots={marketSnapshots} 
                    loading={marketLoading} 
                    dateOffset={dateOffset}
                    onCropClick={setSelectedMarketCrop}
                />
            </div>

            {/* Market Prediction Modal */}
            {selectedMarketCrop && (
                <MarketPredictionModal 
                    crop={selectedMarketCrop} 
                    onClose={() => setSelectedMarketCrop(null)} 
                />
            )}

            {/* AI Insights Panel */}
            {!loading && <AIAssessment records={sowingRecords} />}

            <div className="pt-8 border-t border-white/5">
                <div className="flex items-center justify-between mb-8">
                    <h3 className="text-xl font-main font-bold">Your Active Crops</h3>
                    <div className="px-4 py-1.5 bg-primary-500/10 border border-primary-500/20 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] text-primary-400">
                        Live Tracking
                    </div>
                </div>
                
                <CropGrid 
                    loading={loading} 
                    records={sowingRecords} 
                    onActionClick={() => navigate('/dashboard/recommendation')} 
                />
            </div>
        </div>
    );
};

export default OverviewPage;
