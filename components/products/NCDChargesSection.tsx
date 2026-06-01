import React from 'react';
import { ChargesGrid } from './NCDGrids';

interface NCDChargesSectionProps {
    formData: any;
    onChange: (field: string, value: any) => void;
}

export const NCDChargesSection: React.FC<NCDChargesSectionProps> = ({ formData, onChange }) => {
    return (
        <div className="space-y-6">
            <h4 className="text-base font-bold text-slate-800 dark:text-white pb-2 border-b border-slate-200 dark:border-slate-700">
                Section 5: Charges
            </h4>

            <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
                <ChargesGrid
                    data={formData.ncdCharges || []}
                    onChange={(data) => onChange('ncdCharges', data)}
                />
            </div>

            <div className="flex justify-end pt-2">
                <div className="bg-blue-50 dark:bg-blue-900/20 px-4 py-2 rounded-lg border border-blue-100 dark:border-blue-800">
                    <span className="text-sm text-slate-600 dark:text-slate-400 mr-2">Total Charges:</span>
                    <span className="font-bold text-slate-800 dark:text-white">
                        {(formData.ncdCharges || []).reduce((sum: number, row: any) => sum + (parseFloat(row.amount) || 0), 0).toFixed(2)}
                    </span>
                </div>
            </div>
        </div>
    );
};
