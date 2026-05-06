import React from 'react';
import Card from '../ui/Card';

const AIActionGuide = ({ record }) => {
    const actions = [
        {
            id: 'fert',
            icon: '🍱',
            title: 'Fertilizer Input',
            task: 'Apply Nitrogen-rich top dressing.',
            status: 'Next 48 Hours',
            style: 'bg-blue-500/10 border-blue-500/20 text-blue-400'
        },
        {
            id: 'pest',
            icon: '🔍',
            title: 'Pest Monitoring',
            task: 'Inspect lower leaves for aphids.',
            status: 'Daily Routine',
            style: 'bg-purple-500/10 border-purple-500/20 text-purple-400'
        },
        {
            id: 'prune',
            icon: '✂️',
            title: 'Pruning / Maintenance',
            task: 'Clear secondary weeds near base.',
            status: 'Recommended',
            style: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
        }
    ];

    return (
        <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-widest text-primary-400 mb-6 flex items-center gap-2">
                <span className="text-xl">🤖</span> AI Action Center
            </h3>
            
            <div className="grid grid-cols-1 gap-4">
                {actions.map((action) => (
                    <Card key={action.id} className={`p-4 border group hover:brightness-110 transition-all ${action.style}`}>
                        <div className="flex gap-4 items-start">
                            <span className="text-3xl group-hover:scale-110 transition-transform">{action.icon}</span>
                            <div>
                                <h4 className="text-xs font-bold uppercase tracking-wider mb-1 text-white">{action.title}</h4>
                                <p className="text-xs opacity-70 font-medium mb-2">{action.task}</p>
                                <div className="text-[9px] font-bold uppercase tracking-widest bg-white/10 w-fit px-2 py-0.5 rounded-full">
                                    {action.status}
                                </div>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
            
            <Card className="p-4 bg-primary-500/5 border-primary-500/10">
                <div className="text-[10px] font-bold text-primary-400 uppercase tracking-widest mb-1">Expert Tip</div>
                <p className="text-[10px] italic text-primary-200/50">
                    Maintain soil moisture between 65-70% for optimal glucose sequestration during this growth phase.
                </p>
            </Card>
        </div>
    );
};

export default AIActionGuide;
