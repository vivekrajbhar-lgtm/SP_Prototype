import React from 'react';
import { OptionsSection } from './OptionsSection';

interface NCDOptionsSectionProps {
    formData: any;
    onChange: (field: string, value: any) => void;
}

export const NCDOptionsSection: React.FC<NCDOptionsSectionProps> = ({ formData, onChange }) => {
    return (
        <div className="space-y-6">
            <h4 className="text-base font-bold text-slate-800 dark:text-white pb-2 border-b border-slate-200 dark:border-slate-700">
                Section 4: Options (Call/Put)
            </h4>
            <OptionsSection formData={formData} onChange={onChange} />
        </div>
    );
};
