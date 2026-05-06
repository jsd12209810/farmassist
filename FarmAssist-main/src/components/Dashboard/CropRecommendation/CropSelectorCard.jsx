import React from 'react';
import Card from '../../ui/Card';
import Badge from '../../ui/Badge';
import Skeleton from '../../ui/Skeleton';

const CropSelectorCard = ({ crops, selectedCrop, onCropSelect, loading }) => {
    if (loading && crops.length === 0) {
        return (
            <Card className="p-8">
                <Skeleton height="1.5rem" width="150px" className="mb-6" />
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                    {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="p-6 bg-white/5 border border-white/5 rounded-2xl text-center space-y-4">
                            <Skeleton circle height="4rem" width="4rem" className="mx-auto" />
                            <Skeleton height="1rem" width="60%" className="mx-auto" />
                            <Skeleton height="0.5rem" width="40%" className="mx-auto" />
                            <div className="pt-2 border-t border-white/5 space-y-2">
                                <Skeleton height="1.5rem" width="100%" />
                                <Skeleton height="0.5rem" width="30%" className="mx-auto" />
                            </div>
                        </div>
                    ))}
                </div>
            </Card>
        );
    }

    return (
        <Card className="p-8">
            <h3 className="text-xl mb-6 font-main font-bold flex items-center gap-3">
                <span className="bg-primary-500 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">1</span>
                Select a Crop
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {crops.map((crop) => (
                    <div
                        key={crop._id}
                        className={`p-6 bg-white/5 border rounded-2xl cursor-pointer transition-all text-center group ${
                            selectedCrop === crop._id 
                            ? 'bg-primary-500/20 border-primary-500 shadow-lg shadow-primary-500/20' 
                            : 'border-white/5 hover:border-primary-500/30 hover:bg-white/10'
                        }`}
                        onClick={() => onCropSelect(crop._id)}
                    >
                        <div className="text-4xl mb-4 group-hover:scale-110 transition-transform filter drop-shadow-[0_0_8px_rgba(16,185,129,0.3)]">🌱</div>
                        <h4 className="font-bold mb-1">{crop.name}</h4>
                        <p className="text-xs text-primary-300/50 mb-4">{crop.scientificName}</p>
                        <div className="flex flex-col gap-2 pt-2 border-t border-white/5">
                            <Badge variant={
                                crop.waterRequirement === 'High' ? 'info' : 
                                crop.waterRequirement === 'Medium' ? 'warning' : 'success'
                            }>
                                {crop.waterRequirement} Water
                            </Badge>
                            <span className="text-[10px] text-primary-200/60 font-bold">{crop.growthDuration} days</span>
                        </div>
                    </div>
                ))}
            </div>
        </Card>
    );
};

export default CropSelectorCard;

