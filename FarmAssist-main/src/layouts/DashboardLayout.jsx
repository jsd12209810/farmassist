import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import DashboardNavbar from '../components/dashboard/DashboardNavbar';
import DashboardSubNav from '../components/dashboard/DashboardSubNav';

const DashboardLayout = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    // Centralized Dashboard Data State
    const [sowingRecords, setSowingRecords] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchSowingRecords();
    }, []);

    const fetchSowingRecords = async () => {
        setLoading(true);
        try {
            const response = await api.get('/sowing');
            if (response.data.success) {
                setSowingRecords(response.data.data);
            }
        } catch (error) {
            console.error('Failed to fetch sowing records:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        const result = await logout();
        if (result.success) {
            navigate('/login');
        }
    };

    const tabs = [
        { id: 'overview', path: '/dashboard/overview', icon: '📊', label: 'Overview' },
        { id: 'recommendation', path: '/dashboard/recommendation', icon: '⏳', label: 'New Crop' },
        { id: 'watering', path: '/dashboard/watering', icon: '💧', label: 'Watering' },
        { id: 'trends', path: '/dashboard/trends', icon: '📈', label: 'Weather Trends' }
    ];

    return (
        <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 text-white font-sub">
            {/* Background Decorations */}
            <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary-500/20 rounded-full blur-[120px] animate-pulse"></div>
            <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent-500/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }}></div>

            <DashboardNavbar user={user} handleLogout={handleLogout} />

            <div className="max-w-7xl mx-auto px-8 pb-24 pt-48">
                <DashboardSubNav tabs={tabs} />

                {/* Nested Route Injection */}
                <main className="animate-fade-in focus:outline-none pt-4">
                    <Outlet context={{ sowingRecords, loading, fetchSowingRecords }} />
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
