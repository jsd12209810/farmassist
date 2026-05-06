import React from 'react';
import Button from '../ui/Button';

const DashboardNavbar = ({ user, handleLogout }) => {
    return (
        <nav className="fixed top-0 left-0 right-0 z-[60] glass-card m-4 p-4 border-white/5 backdrop-blur-2xl flex items-center justify-between shadow-2xl shadow-black/20">
            <div className="flex items-center gap-3">
                <div className="text-3xl filter drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]">🌾</div>
                <span className="text-2xl font-main font-bold tracking-tighter text-white">FarmAssist</span>
            </div>
            
            <div className="flex items-center gap-6">
                <div className="hidden md:flex items-center gap-3 px-4 py-2 bg-white/5 rounded-2xl border border-white/5">
                    <span className="text-xl text-primary-400">👋</span>
                    <div className="flex flex-col">
                        <span className="text-[10px] text-primary-300/40 font-bold uppercase tracking-widest leading-none mb-0.5">Farmer</span>
                        <span className="text-sm font-bold text-primary-50">{user?.name || 'User'}</span>
                    </div>
                </div>
                <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={handleLogout}
                    className="py-2.5 px-6 border-white/5 bg-white/5 hover:bg-red-500/20 hover:border-red-500/30 font-bold transition-all"
                >
                    Logout
                </Button>
            </div>
        </nav>
    );
};

export default DashboardNavbar;
