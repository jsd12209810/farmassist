import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../../utils/api';
import CropSelectorCard from './CropSelectorCard';
import LocationSetupCard from './LocationSetupCard';
import RecommendationDisplay from './RecommendationDisplay';
import RegistrationSuccessModal from './RegistrationSuccessModal';

const CropRecommendation = ({ onRecordCreated }) => {
    const [crops, setCrops] = useState([]);
    const [selectedCrop, setSelectedCrop] = useState('');
    const [location, setLocation] = useState(null);
    const [sowingDate, setSowingDate] = useState(new Date().toISOString().split('T')[0]);
    const [recommendation, setRecommendation] = useState(null);
    const [loading, setLoading] = useState(false);
    const [initialLoading, setInitialLoading] = useState(true);
    const [error, setError] = useState('');
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [step, setStep] = useState(1); // 1-2: Selection flow, 3: View recommendation
    const locationRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        fetchCrops();
    }, []);

    const fetchCrops = async () => {
        setInitialLoading(true);
        try {
            const response = await api.get('/crops');
            if (response.data.success) {
                setCrops(response.data.data);
            }
        } catch (error) {
            console.error('Failed to fetch crops:', error);
            setError('Failed to load crops');
        } finally {
            setInitialLoading(false);
        }
    };

    const handleCropSelect = (cropId) => {
        setSelectedCrop(cropId);
        if (step === 1) setStep(2);
        
        setTimeout(() => {
            locationRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
    };

    const handleGetRecommendation = async () => {
        if (!selectedCrop || !location) {
            setError('Please select a crop and location');
            return;
        }

        setLoading(true);
        setError('');

        try {
            const response = await api.post('/crops/recommend', {
                cropId: selectedCrop,
                latitude: location.latitude,
                longitude: location.longitude
            });

            if (response.data.success) {
                setRecommendation(response.data);
                setStep(3);
            }
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to get recommendation');
        } finally {
            setLoading(false);
        }
    };

    const handleCreateRecord = async () => {
        setLoading(true);
        setError('');

        try {
            const response = await api.post('/sowing', {
                cropId: selectedCrop,
                latitude: location.latitude,
                longitude: location.longitude,
                locationName: location.name,
                sowingDate,
                status: 'planned'
            });

            if (response.data.success) {
                setShowSuccessModal(true);
                setSelectedCrop('');
                setLocation(null);
                setRecommendation(null);
                setStep(1);
                if (onRecordCreated) onRecordCreated();
                
                // Add a small delay before navigating to overview so they see the modal
                setTimeout(() => {
                    navigate('/dashboard/overview');
                }, 2000);
            }
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to create record');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-6xl mx-auto space-y-8">
            <div className="flex flex-col gap-2">
                <h2 className="text-3xl font-main text-white">Crop Recommendation</h2>
                <p className="text-primary-200/60 font-medium">
                    Get personalized crop recommendations based on weather predictions
                </p>
            </div>

            {error && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-300 p-4 rounded-xl flex items-center gap-3 animate-shake">
                    <span className="text-xl">⚠️</span>
                    <span className="text-sm font-medium">{error}</span>
                </div>
            )}

            {step < 3 && (
                <div className="flex flex-col gap-8">
                    <CropSelectorCard 
                        crops={crops} 
                        selectedCrop={selectedCrop} 
                        onCropSelect={handleCropSelect} 
                        loading={initialLoading}
                    />

                    <div className="relative py-8 flex items-center justify-center pointer-events-none">
                        <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
                        <div className="relative bg-primary-950 px-4 py-2 rounded-full border border-white/10 text-xl animate-bounce">⬇️</div>
                    </div>

                    <LocationSetupCard 
                        selectedCrop={selectedCrop}
                        location={location}
                        setLocation={setLocation}
                        onGetRecommendation={handleGetRecommendation}
                        loading={loading}
                        locationRef={locationRef}
                    />
                </div>
            )}

            {step === 3 && recommendation && (
                <RecommendationDisplay 
                    recommendation={recommendation}
                    sowingDate={sowingDate}
                    setSowingDate={setSowingDate}
                    onStartOver={() => {
                        setStep(1);
                        setRecommendation(null);
                    }}
                    onCreateRecord={handleCreateRecord}
                    loading={loading}
                />
            )}

            {showSuccessModal && (
                <RegistrationSuccessModal onClose={() => setShowSuccessModal(false)} />
            )}
        </div>
    );
};

export default CropRecommendation;
