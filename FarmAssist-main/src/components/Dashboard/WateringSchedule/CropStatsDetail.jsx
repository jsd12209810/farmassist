import React from 'react';
import Card from '../../ui/Card';
import Button from '../../ui/Button';
import Badge from '../../ui/Badge';

const CropStatsDetail = ({ selectedRecord, showDetails, setShowDetails, loading, onRefresh }) => {
    if (!selectedRecord) return null;

    return (
        <Card className="overflow-hidden">
            <div className="p-6 border-b border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 bg-primary-500/5">
                <div className="flex items-center gap-5 text-center md:text-left">
                    <div className="text-4xl filter drop-shadow-[0_0_10px_rgba(16,185,129,0.3)]">🌱</div>
                    <div>
                        <h3 className="text-2xl font-main font-bold">{selectedRecord.cropName}</h3>
                        <div className="text-primary-300/60 text-sm flex items-center justify-center md:justify-start gap-1 mt-1">
                            <span>📍</span> {selectedRecord.location?.name || 'Your Location'}
                            <div className="ml-3 flex items-center gap-2 bg-white/5 px-2 py-0.5 rounded-lg border border-white/5">
                                <div className="w-1.5 h-1.5 rounded-full bg-primary-500 animate-pulse"></div>
                                <span className="text-[10px] font-bold uppercase tracking-widest text-primary-200">{selectedRecord.status}</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex gap-4">
                    <Button
                        variant="outline"
                        onClick={() => setShowDetails(!showDetails)}
                        className="py-2 border-white/20 text-xs px-4"
                    >
                        {showDetails ? 'Hide Stats' : '📈 View Stats'}
                    </Button>
                    <Button
                        onClick={() => onRefresh(selectedRecord._id)}
                        className="py-2 text-xs shadow-lg shadow-primary-500/20 px-4"
                        disabled={loading}
                        loading={loading}
                    >
                        Refresh
                    </Button>
                </div>
            </div>

            {showDetails && (
                <div className="p-8 bg-black/20 border-b border-white/5 animate-fade-in space-y-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {[
                            { label: 'Growth', val: `${selectedRecord.crop?.growthDuration || '--'} days` },
                            { label: 'Water Needs', val: selectedRecord.crop?.waterRequirement || 'Medium' },
                            { label: 'Sowing Date', val: selectedRecord.sowingDate ? new Date(selectedRecord.sowingDate).toLocaleDateString() : '--' },
                            { label: 'Harvest Date', val: selectedRecord.expectedHarvestDate ? new Date(selectedRecord.expectedHarvestDate).toLocaleDateString() : '--' }
                        ].map((item, i) => (
                            <div key={i} className="flex flex-col gap-1">
                                <span className="text-[10px] uppercase tracking-widest font-bold text-primary-300/40">{item.label}</span>
                                <span className="text-sm font-semibold text-primary-50">{item.val}</span>
                            </div>
                        ))}
                    </div>
                    {selectedRecord.crop?.optimalConditions && (
                        <div>
                            <h4 className="text-xs font-bold text-primary-300 uppercase tracking-widest mb-4">Optimal Range</h4>
                            <div className="flex flex-wrap gap-4">
                                <span className="bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-sm font-medium">🌡️ {selectedRecord.crop.optimalConditions.temperature.min}-{selectedRecord.crop.optimalConditions.temperature.max}°C</span>
                                <span className="bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-sm font-medium">💧 {selectedRecord.crop.optimalConditions.humidity.min}-{selectedRecord.crop.optimalConditions.humidity.max}% Hum</span>
                                <span className="bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-sm font-medium">🌧️ {selectedRecord.crop.optimalConditions.rainfall.min}-{selectedRecord.crop.optimalConditions.rainfall.max}mm Rain</span>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </Card>
    );
};

export default CropStatsDetail;
