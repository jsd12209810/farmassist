import React from 'react';
import Card from '../../ui/Card';
import Button from '../../ui/Button';
import LocationPicker from '../LocationPicker';

const LocationSetupCard = ({ selectedCrop, location, setLocation, onGetRecommendation, loading, locationRef }) => {
    return (
        <div 
            ref={locationRef} 
            className={`transition-all duration-700 ${!selectedCrop ? 'opacity-30 blur-sm pointer-events-none scale-95' : 'animate-slide-up'}`}
        >
            <Card className="p-8 bg-primary-900/10">
                <div className="flex items-center gap-3 mb-8">
                    <span className="bg-primary-500 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shadow-lg shadow-primary-500/30">2</span>
                    <h3 className="text-xl font-main font-bold">Set Your Location</h3>
                </div>
                
                <LocationPicker onLocationSelect={setLocation} />
                
                {location && (
                    <div className="mt-8 p-6 bg-primary-500/10 border border-primary-500/30 rounded-2xl flex items-center gap-4 animate-scale-up">
                        <span className="text-3xl">📍</span>
                        <div>
                            <p className="text-xs text-primary-300 uppercase font-bold tracking-widest">Selected Location</p>
                            <p className="text-lg font-medium">{location.name || `${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)}`}</p>
                        </div>
                    </div>
                )}

                <div className="mt-10 flex justify-end">
                    <Button
                        onClick={onGetRecommendation}
                        className="px-10 py-4 text-lg shadow-2xl shadow-primary-500/40"
                        disabled={!location || !selectedCrop}
                        loading={loading}
                    >
                        Get Recommendation
                    </Button>
                </div>
            </Card>
        </div>
    );
};

export default LocationSetupCard;
