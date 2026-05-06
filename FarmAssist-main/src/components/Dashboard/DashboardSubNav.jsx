import React from 'react';
import { NavLink } from 'react-router-dom';

const DashboardSubNav = ({ tabs }) => {
    return (
        <div className="fixed top-[108px] left-0 right-0 z-50 flex flex-wrap items-center justify-center gap-2 p-1.5 glass-card bg-black/20 w-fit mx-auto border-white/5 backdrop-blur-3xl shadow-xl shadow-black/20">
            {tabs.map((tab) => (
                <NavLink
                    key={tab.id}
                    to={tab.path}
                    className={({ isActive }) => `
                        flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all 
                        ${isActive
                            ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/40 scale-105'
                            : 'text-primary-200/50 hover:bg-white/5 hover:text-white'
                        }
                    `}
                >
                    <span className="text-lg">{tab.icon}</span>
                    {tab.label}
                </NavLink>
            ))}
        </div>
    );
};

export default DashboardSubNav;
