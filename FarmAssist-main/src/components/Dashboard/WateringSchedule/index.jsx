import { useState, useEffect } from 'react';
import api from '../../../utils/api';
import Card from '../../ui/Card';
import Skeleton from '../../ui/Skeleton';
import ScheduleRecordSelector from './ScheduleRecordSelector';
import CropStatsDetail from './CropStatsDetail';
import TimelineTaskItem from './TimelineTaskItem';

const WateringSchedule = ({ records, onUpdate }) => {
    const [selectedRecord, setSelectedRecord] = useState(null);
    const [loading, setLoading] = useState(false);
    const [showDetails, setShowDetails] = useState(false);

    useEffect(() => {
        if (selectedRecord) {
            const updatedRecord = records.find(r => r._id === selectedRecord._id);
            if (updatedRecord) {
                setSelectedRecord(updatedRecord);
            }
        }
    }, [records]);

    const handleRefreshSchedule = async (recordId) => {
        setLoading(true);
        try {
            const response = await api.post(`/sowing/${recordId}/refresh-schedule`);
            if (response.data.success) {
                alert('Watering schedule refreshed successfully!');
                onUpdate();
            }
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to refresh schedule');
        } finally {
            setLoading(false);
        }
    };

    const handleToggleWatered = async (date, currentStatus) => {
        if (!selectedRecord) return;
        try {
            const response = await api.put(`/sowing/${selectedRecord._id}/watering`, {
                date,
                watered: !currentStatus
            });
            if (response.data.success) {
                onUpdate();
            }
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to update watering status');
        }
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        if (date.toDateString() === today.toDateString()) return 'Today';
        if (date.toDateString() === tomorrow.toDateString()) return 'Tomorrow';
        return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    };

    const getWeatherIcon = (weather) => {
        const icons = { Clear: '☀️', Clouds: '☁️', Rain: '🌧️', Drizzle: '🌦️', Thunderstorm: '⛈️', Snow: '❄️', Mist: '🌫️', Fog: '🌫️' };
        return icons[weather] || '🌤️';
    };

    const activeRecords = records.filter(r => ['planned', 'sowed', 'growing'].includes(r.status));

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex flex-col gap-2">
                <h2 className="text-3xl font-main">Watering Schedule</h2>
                <p className="text-primary-200/60">
                    Smart watering recommendations based on weather forecasts
                </p>
            </div>

            {activeRecords.length === 0 ? (
                <Card className="p-12 text-center flex flex-col items-center gap-6" animate>
                    <div className="text-6xl animate-pulse">💧</div>
                    <div>
                        <h3 className="text-2xl mb-2 font-main font-bold">No active crops</h3>
                        <p className="text-primary-200/60 leading-relaxed">Create a sowing record to see watering schedules.</p>
                    </div>
                </Card>
            ) : (
                <div className="space-y-8 animate-fade-in">
                    <ScheduleRecordSelector 
                        activeRecords={activeRecords}
                        selectedRecord={selectedRecord}
                        onRecordSelect={setSelectedRecord}
                    />

                    {selectedRecord && (
                        <div className="space-y-8 animate-scale-up">
                            <CropStatsDetail 
                                selectedRecord={selectedRecord}
                                showDetails={showDetails}
                                setShowDetails={setShowDetails}
                                loading={loading}
                                onRefresh={handleRefreshSchedule}
                            />

                            <div className="space-y-4">
                                {loading && !selectedRecord.wateringSchedule?.length ? (
                                    <div className="space-y-4">
                                        {[1, 2, 3].map(i => (
                                            <Card key={i} className="p-6">
                                                <div className="flex gap-6 items-center">
                                                    <Skeleton height="40px" width="100px" />
                                                    <Skeleton height="60px" className="flex-1" />
                                                    <Skeleton height="40px" width="120px" />
                                                </div>
                                            </Card>
                                        ))}
                                    </div>
                                ) : selectedRecord.wateringSchedule && selectedRecord.wateringSchedule.length > 0 ? (
                                    <div className="space-y-4 relative">
                                        <div className="absolute left-8 md:left-24 top-0 bottom-0 w-px bg-gradient-to-b from-primary-500/0 via-primary-500/30 to-primary-500/0 hidden sm:block"></div>
                                        {selectedRecord.wateringSchedule.map((schedule, index) => (
                                            <TimelineTaskItem 
                                                key={index}
                                                schedule={schedule}
                                                onToggleWatered={handleToggleWatered}
                                                formatDate={formatDate}
                                                getWeatherIcon={getWeatherIcon}
                                            />
                                        ))}
                                    </div>
                                ) : (
                                    <Card className="p-12 text-center text-primary-300/40">
                                        No schedule available. Refresh to generate.
                                    </Card>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default WateringSchedule;
