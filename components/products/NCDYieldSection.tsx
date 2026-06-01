import React, { useEffect } from 'react';
import { TechInput } from '../TechComponents';

interface NCDYieldSectionProps {
    formData: any;
    onChange: (field: string, value: any) => void;
}

export const NCDYieldSection: React.FC<NCDYieldSectionProps> = ({ formData, onChange }) => {

    // Placeholder for yield calculation logic
    useEffect(() => {
        // Example: If we had a formula, we'd apply it here.
        // For now, it's manual or calculated elsewhere.
    }, [formData]);

    return (
        <div className="space-y-6">
            <h4 className="text-base font-bold text-slate-800 dark:text-white pb-2 border-b border-slate-200 dark:border-slate-700">
                Section 6: Yield
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <TechInput
                    label="Final Yield (%)"
                    name="finalYield"
                    type="number"
                    value={formData.finalYield || ''}
                    onChange={(e) => onChange('finalYield', e.target.value)}
                    placeholder="Enter yield %"
                />
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg text-sm text-slate-500 dark:text-slate-400 italic">
                Yield calculation logic pending final formula confirmation.
            </div>
        </div>
    );
};
