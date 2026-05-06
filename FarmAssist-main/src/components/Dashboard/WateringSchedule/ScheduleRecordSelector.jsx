import React, { useState, useRef, useEffect } from 'react';
import Card from '../../ui/Card';

const ScheduleRecordSelector = ({ activeRecords, selectedRecord, onRecordSelect }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSelect = (record) => {
        onRecordSelect(record);
        setIsOpen(false);
    };

    return (
        <div className="max-w-md mx-auto relative" ref={dropdownRef}>
            <label className="block text-center text-[10px] font-bold text-primary-400 uppercase tracking-[0.2em] mb-4">
                Select Your Crop
            </label>
            
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className={`w-full group flex items-center justify-between px-6 py-4 rounded-2xl border transition-all duration-300 ${
                    isOpen 
                    ? 'bg-primary-500/10 border-primary-500/50 shadow-lg shadow-primary-500/10' 
                    : 'bg-white/5 border-white/10 hover:border-white/20'
                }`}
            >
                <div className="flex items-center gap-4 text-left">
                    <span className="text-2xl filter drop-shadow-[0_0_8px_rgba(16,185,129,0.3)]">
                        {selectedRecord ? '🌱' : '🔍'}
                    </span>
                    <div>
                        <div className={`text-xs font-bold uppercase tracking-widest ${selectedRecord ? 'text-primary-400' : 'text-primary-300/40'}`}>
                            {selectedRecord ? 'Active Sowing' : 'Selection'}
                        </div>
                        <div className="text-primary-50 font-main font-bold truncate">
                            {selectedRecord 
                                ? `${selectedRecord.cropName} - ${selectedRecord.location?.name || 'My Farm'}`
                                : 'Choose a crop to view schedule'}
                        </div>
                    </div>
                </div>
                <div className={`text-primary-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                    </svg>
                </div>
            </button>

            {/* Dropdown Menu */}
            {isOpen && (
                <div className="absolute top-full left-0 right-0 mt-3 z-[60] animate-scale-up origin-top">
                    <Card className="overflow-hidden border-white/10 shadow-2xl shadow-black/50 backdrop-blur-3xl p-2 bg-primary-950/90">
                        <div className="max-h-64 overflow-y-auto custom-scrollbar">
                            {activeRecords.length === 0 ? (
                                <div className="p-6 text-center text-primary-300/40 italic text-sm">
                                    No active crops found
                                </div>
                            ) : (
                                <div className="space-y-1">
                                    {activeRecords.map((record) => (
                                        <button
                                            key={record._id}
                                            onClick={() => handleSelect(record)}
                                            className={`w-full flex items-center gap-4 p-4 rounded-xl transition-all ${
                                                selectedRecord?._id === record._id
                                                ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/20'
                                                : 'text-primary-100 hover:bg-white/10'
                                            }`}
                                        >
                                            <span className="text-2xl">🌱</span>
                                            <div className="text-left">
                                                <div className={`text-sm font-bold ${selectedRecord?._id === record._id ? 'text-white' : 'text-primary-50'}`}>
                                                    {record.cropName}
                                                </div>
                                                <div className={`text-[10px] mt-0.5 ${selectedRecord?._id === record._id ? 'text-white/70' : 'text-primary-400/60 font-medium'}`}>
                                                    📍 {record.location?.name || `${record.location?.latitude?.toFixed(2)}, ${record.location?.longitude?.toFixed(2)}`}
                                                </div>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </Card>
                </div>
            )}
        </div>
    );
};

export default ScheduleRecordSelector;
