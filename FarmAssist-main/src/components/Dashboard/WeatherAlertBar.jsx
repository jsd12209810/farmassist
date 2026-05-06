import React, { useState, useEffect } from 'react';
import api from '../../utils/api';

const WeatherAlertBar = () => {
    const [alert, setAlert] = useState(null);

    useEffect(() => {
        // In a real app, this would use current location from context
        // For demonstration, we'll check Coimbatore coordinates
        checkWeatherAlerts(11.1087, 77.0055);
    }, []);

    const checkWeatherAlerts = async (lat, lon) => {
        try {
            const response = await api.get('/weather/current', {
                params: { lat, lon }
            });
            
            if (response.data.success) {
                const weather = response.data.data;
                
                if (weather.temperature > 35) {
                    setAlert({
                        type: 'heat',
                        icon: '🔥',
                        title: 'Heatwave Warning',
                        message: `Critical temperatures detected (${weather.temperature}°C). Increase watering frequency to protect root systems.`,
                        color: 'from-orange-500/20 to-red-500/20',
                        border: 'border-red-500/30'
                    });
                } else if (weather.rain > 5) {
                    setAlert({
                        type: 'storm',
                        icon: '⛈️',
                        title: 'Heavy Rainfall Alert',
                        message: `Significant precipitation forecast (${weather.rain}mm). Pause scheduled irrigation and ensure drainage is clear.`,
                        color: 'from-blue-500/20 to-indigo-500/20',
                        border: 'border-blue-500/30'
                    });
                } else if (weather.humidity < 30) {
                    setAlert({
                        type: 'dry',
                        icon: '🏜️',
                        title: 'Low Humidity Alert',
                        message: `Very dry conditions (${weather.humidity}%). Transpiration rates are high; monitor soil moisture closely.`,
                        color: 'from-amber-500/20 to-orange-500/20',
                        border: 'border-amber-500/30'
                    });
                }
            }
        } catch (error) {
            console.error('Failed to check alerts:', error);
        }
    };

    if (!alert) return null;

    return (
        <div className={`glass-card p-4 border animate-bounce-slow mb-6 ${alert.color} ${alert.border} backdrop-blur-xl flex items-center gap-4`}>
            <div className="text-3xl animate-pulse">{alert.icon}</div>
            <div className="flex-1">
                <div className="flex items-center gap-2">
                    <span className="font-main font-bold text-sm tracking-tight">{alert.title}</span>
                    <span className="text-[8px] bg-white/10 px-1.5 py-0.5 rounded-full uppercase font-bold tracking-tighter">Live Monitor</span>
                </div>
                <p className="text-xs text-primary-100/70 mt-0.5 leading-relaxed">{alert.message}</p>
            </div>
            <button 
                onClick={() => setAlert(null)}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
                ✕
            </button>
        </div>
    );
};

export default WeatherAlertBar;
