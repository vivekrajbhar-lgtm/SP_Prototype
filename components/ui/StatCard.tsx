import React from 'react';
import { ArrowUpRight, ArrowDownRight, LucideIcon } from 'lucide-react';

interface StatCardProps {
    title: string;
    value: string;
    subtext: string;
    trend?: 'up' | 'down' | 'neutral';
    trendValue?: string;
    icon: LucideIcon;
    colorClass: string;
}

const StatCard: React.FC<StatCardProps> = ({
    title,
    value,
    subtext,
    trend,
    trendValue,
    icon: Icon,
    colorClass
}) => (
    <div className="modern-card p-6 flex items-start justify-between relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
        <div className="relative z-10 flex-1">
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1">{title}</p>
            <h3 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">{value}</h3>

            <div className="flex items-center gap-2">
                {trend && trend !== 'neutral' && trendValue && (
                    <span className={`
                        flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full
                        ${trend === 'up'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-700'}
                    `}>
                        {trend === 'up' ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                        {trendValue}
                    </span>
                )}
                <span className="text-slate-400 dark:text-slate-500 text-xs">{subtext}</span>
            </div>
        </div>

        <div className={`p-3 rounded-xl ${colorClass} bg-opacity-10`}>
            <Icon size={24} className={colorClass.replace('bg-', 'text-')} />
        </div>
    </div>
);

export default StatCard;
