import { useState } from 'react';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Card from '../ui/Card';

const LocationPicker = ({ onLocationSelect }) => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [manualMode, setManualMode] = useState(false);
    const [manualLocation, setManualLocation] = useState({
        latitude: '',
        longitude: '',
        name: ''
    });

    const handleAutoDetect = () => {
        if (!navigator.geolocation) {
            setError('Geolocation is not supported by your browser');
            return;
        }

        setLoading(true);
        setError('');

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const { latitude, longitude } = position.coords;

                // Try to get location name using reverse geocoding (optional)
                try {
                    const location = {
                        latitude,
                        longitude,
                        name: `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`
                    };

                    onLocationSelect(location);
                    setLoading(false);
                } catch (err) {
                    setError('Failed to get location details');
                    setLoading(false);
                }
            },
            (error) => {
                setLoading(false);
                switch (error.code) {
                    case error.PERMISSION_DENIED:
                        setError('Location permission denied. Please enable location access.');
                        break;
                    case error.POSITION_UNAVAILABLE:
                        setError('Location information unavailable.');
                        break;
                    case error.TIMEOUT:
                        setError('Location request timed out.');
                        break;
                    default:
                        setError('An unknown error occurred.');
                }
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0
            }
        );
    };

    const handleManualSubmit = (e) => {
        e.preventDefault();

        const lat = parseFloat(manualLocation.latitude);
        const lon = parseFloat(manualLocation.longitude);

        if (isNaN(lat) || isNaN(lon)) {
            setError('Please enter valid coordinates');
            return;
        }

        if (lat < -90 || lat > 90) {
            setError('Latitude must be between -90 and 90');
            return;
        }

        if (lon < -180 || lon > 180) {
            setError('Longitude must be between -180 and 180');
            return;
        }

        onLocationSelect({
            latitude: lat,
            longitude: lon,
            name: manualLocation.name || `${lat.toFixed(4)}, ${lon.toFixed(4)}`
        });
    };

    return (
        <div className="p-6 max-w-lg mx-auto">
            {error && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-300 p-4 rounded-xl flex items-center gap-3 mb-6 animate-shake">
                    <span className="text-xl">⚠️</span>
                    <span className="text-sm font-medium">{error}</span>
                </div>
            )}

            {!manualMode ? (
                <div className="text-center">
                    <div className="text-6xl mb-6 filter drop-shadow-[0_0_15px_rgba(16,185,129,0.4)]">📍</div>
                    <h4 className="text-2xl font-main mb-3 font-bold">Detect Your Location</h4>
                    <p className="text-primary-200/60 mb-8 leading-relaxed">
                        Allow us to detect your current location for accurate weather predictions
                    </p>
                    <div className="flex flex-col gap-3">
                        <Button
                            onClick={handleAutoDetect}
                            className="py-4 shadow-xl shadow-primary-500/20"
                            loading={loading}
                        >
                            Use Current Location
                        </Button>
                        <Button
                            variant="outline"
                            onClick={() => setManualMode(true)}
                            className="py-4 border-white/5 bg-white/5"
                        >
                            Enter Location Manually
                        </Button>
                    </div>
                </div>
            ) : (
                <div className="animate-fade-in">
                    <h4 className="text-2xl font-main mb-8 text-center">Enter Location Manually</h4>
                    <form onSubmit={handleManualSubmit} className="space-y-6">
                        <Input
                            label="Location Name (Optional)"
                            type="text"
                            id="locationName"
                            placeholder="e.g., My Farm, Delhi"
                            value={manualLocation.name}
                            onChange={(e) =>
                                setManualLocation({ ...manualLocation, name: e.target.value })
                            }
                        />

                        <div className="grid grid-cols-2 gap-4">
                            <Input
                                label="Latitude *"
                                type="number"
                                id="latitude"
                                placeholder="e.g., 28.7041"
                                step="any"
                                value={manualLocation.latitude}
                                onChange={(e) =>
                                    setManualLocation({ ...manualLocation, latitude: e.target.value })
                                }
                                required
                            />

                            <Input
                                label="Longitude *"
                                type="number"
                                id="longitude"
                                placeholder="e.g., 77.1025"
                                step="any"
                                value={manualLocation.longitude}
                                onChange={(e) =>
                                    setManualLocation({ ...manualLocation, longitude: e.target.value })
                                }
                                required
                            />
                        </div>

                        <div className="flex gap-4 pt-4">
                            <Button
                                variant="outline"
                                onClick={() => setManualMode(false)}
                                className="flex-1 py-4 border-white/5 bg-white/5"
                            >
                                Back
                            </Button>
                            <Button type="submit" className="flex-1 py-4">
                                Confirm
                            </Button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
};

export default LocationPicker;
