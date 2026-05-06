import React from 'react';
import Badge from '../../ui/Badge';

const TrendsHistoryTable = ({ history, formatDate }) => {
    return (
        <div className="lg:col-span-2 glass-card overflow-hidden">
            <div className="p-6 border-b border-white/10 bg-white/5">
                <h3 className="text-lg font-main font-bold">Recent Snapshots</h3>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="text-[10px] uppercase tracking-widest text-primary-300/40">
                            <th className="p-6">Time</th>
                            <th className="p-6">Condition</th>
                            <th className="p-6">Temp</th>
                            <th className="p-6">Humidity</th>
                        </tr>
                    </thead>
                    <tbody className="divider-y divider-white/5">
                        {history.map((item, i) => (
                            <tr key={i} className="text-sm hover:bg-white/5 transition-colors border-t border-white/5">
                                <td className="p-6 font-medium">{formatDate(item.timestamp)}</td>
                                <td className="p-6"><Badge variant="success">{item.weatherCondition}</Badge></td>
                                <td className="p-6 font-bold">{item.temperature}°C</td>
                                <td className="p-6 text-primary-300">{item.humidity}%</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default TrendsHistoryTable;
