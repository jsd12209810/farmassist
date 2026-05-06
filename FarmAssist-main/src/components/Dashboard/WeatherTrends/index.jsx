import { useState, useEffect } from 'react';
import api from '../../../utils/api';
import Card from '../../ui/Card';
import Skeleton from '../../ui/Skeleton';
import TrendsHistoryChart from './TrendsHistoryChart';
import TrendsHistoryTable from './TrendsHistoryTable';

const WeatherTrends = ({ records }) => {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedLocation, setSelectedLocation] = useState(null);

    // Defensive mapping for locations
    const locations = Array.from(new Set(records
        .filter(r => r.location && (r.location.latitude || r.location.longitude))
        .map(r =>
            JSON.stringify({
                name: r.location?.name || 'Unknown Location',
                lat: r.location?.latitude,
                lon: r.location?.longitude
            })
        ))).map(l => JSON.parse(l));

    useEffect(() => {
        if (locations.length > 0 && !selectedLocation) {
            setSelectedLocation(locations[0]);
        }
    }, [records]);

    useEffect(() => {
        if (selectedLocation) {
            fetchHistory();
        } else {
            setLoading(false);
        }
    }, [selectedLocation]);

    const fetchHistory = async () => {
        setLoading(true);
        try {
            const response = await api.get('/weather/history', {
                params: {
                    lat: selectedLocation.lat,
                    lon: selectedLocation.lon
                }
            });
            if (response.data.success) {
                setHistory(response.data.data);
            }
        } catch (error) {
            console.error('Failed to fetch weather history:', error);
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleString('en-US', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    if (records.length === 0) {
        return (
            <Card className="p-12 text-center flex flex-col items-center gap-6 max-w-2xl mx-auto" animate>
                <div className="text-6xl animate-pulse">📈</div>
                <div>
                    <h3 className="text-2xl mb-2 font-main font-bold">No data available</h3>
                    <p className="text-primary-200/60 leading-relaxed">Add a sowing record first to start tracking weather trends for your location.</p>
                </div>
            </Card>
        );
    }

    return (
        <div className="max-w-6xl mx-auto space-y-8">
            <div className="flex flex-col gap-2">
                <h2 className="text-3xl font-main">Weather Trends</h2>
                <p className="text-primary-200/60">
                    Track historical weather snapshots for your farm locations
                </p>
            </div>

            <div className="max-w-md mx-auto space-y-3">
                <label className="block text-center text-sm font-bold text-primary-300 uppercase tracking-widest">Select Location</label>
                <select
                    className="w-full glass-input text-center appearance-none"
                    value={selectedLocation ? JSON.stringify(selectedLocation) : ''}
                    onChange={(e) => setSelectedLocation(JSON.parse(e.target.value))}
                >
                    {locations.map((loc, i) => (
                        <option key={i} value={JSON.stringify(loc)}>
                            {loc.name || `${loc.lat?.toFixed(2)}, ${loc.lon?.toFixed(2)}`}
                        </option>
                    ))}
                </select>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fade-in">
                    <Card className="p-8">
                        <Skeleton height="20px" width="40%" className="mb-8" />
                        <Skeleton height="200px" />
                    </Card>
                    <Card className="p-8">
                        <Skeleton height="20px" width="40%" className="mb-8" />
                        <Skeleton height="200px" />
                    </Card>
                    <div className="lg:col-span-2">
                        <Card className="p-0 overflow-hidden">
                            <div className="p-6 border-b border-white/10">
                                <Skeleton height="20px" width="100px" />
                            </div>
                            <div className="p-6 space-y-4">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="flex gap-4">
                                        <Skeleton height="40px" className="flex-1" />
                                        <Skeleton height="40px" className="flex-1" />
                                        <Skeleton height="40px" className="flex-1" />
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </div>
                </div>
            ) : history.length === 0 ? (
                <Card className="p-12 text-center text-primary-300/40 italic">
                    No historical data recorded for this location yet. History is automatically saved when you check current weather.
                </Card>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fade-in">
                    <TrendsHistoryChart 
                        title="Temperature History"
                        icon="🌡️"
                        data={history}
                        dataKey="temperature"
                        maxValue={50}
                        colorGradient="from-primary-600 to-primary-400"
                        unit="°C"
                        formatDate={formatDate}
                    />

                    <TrendsHistoryChart 
                        title="Humidity History"
                        icon="💧"
                        data={history}
                        dataKey="humidity"
                        maxValue={100}
                        colorGradient="from-blue-600 to-blue-400"
                        unit="%"
                        formatDate={formatDate}
                    />

                    <TrendsHistoryTable 
                        history={history}
                        formatDate={formatDate}
                    />
                </div>
            )}
        </div>
    );
};

export default WeatherTrends;
