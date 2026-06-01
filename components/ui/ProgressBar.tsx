import React from 'react';

interface ProgressBarProps {
    label: string;
    value: number;
    max: number;
    color: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ label, value, max, color }) => {
    const percentage = (value / max) * 100;

    return (
        <div className="mb-6">
            <div className="flex justify-between items-end mb-2">
                <span className="text-sm font-medium text-slate-700">{label}</span>
                <span className="text-sm font-bold text-slate-900">
                    {value} Cr <span className="text-slate-400 font-normal">/ {max} Cr</span>
                </span>
            </div>
            <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                <div
                    className={`h-full rounded-full transition-all duration-1000 ${color}`}
                    style={{ width: `${percentage}%` }}
                ></div>
            </div>
        </div>
    );
};

export default ProgressBar;
