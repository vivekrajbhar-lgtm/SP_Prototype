import React from 'react';
import { TechInput, TechSelect } from '../TechComponents';

interface NCDRatingSectionProps {
    formData: any;
    onChange: (field: string, value: any) => void;
    ratingAgencies: any[];
    dtdLimits?: any[];
}

export const NCDRatingSection: React.FC<NCDRatingSectionProps> = ({ formData, onChange, ratingAgencies, dtdLimits = [] }) => {
    return (
        <div className="space-y-4">
            <h4 className="text-base font-bold text-slate-800 dark:text-white pb-2 border-b border-slate-200 dark:border-slate-700">
                Rating Information
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <TechSelect
                    label="Credit Rating"
                    name="creditRating"
                    value={formData.creditRating || ''}
                    onChange={(e) => onChange('creditRating', e.target.value)}
                    options={['AAA', 'AA+', 'AA', 'AA-', 'A+', 'A', 'A-', 'BBB+', 'BBB', 'BBB-']}
                />

                <TechSelect
                    label="Debenture Type"
                    name="debentureType"
                    value={formData.debentureType || ''}
                    onChange={(e) => onChange('debentureType', e.target.value)}
                    options={['Secured', 'Unsecured', 'Subordinated']}
                />

                <TechSelect
                    label="Rating Agency"
                    name="ratingAgency"
                    value={formData.ratingAgency || ''}
                    onChange={(e) => onChange('ratingAgency', e.target.value)}
                    options={ratingAgencies.map(ra => ra.name)}
                />

                <TechSelect
                    label="DOH Limit Code"
                    name="dohLimitCode"
                    value={formData.dohLimitCode || ''}
                    onChange={(e) => onChange('dohLimitCode', e.target.value)}
                    options={dtdLimits.map((l: any) => l.limitId || l.code)}
                />

                <TechInput
                    label="DOH Amount"
                    name="dohAmount"
                    type="number"
                    value={formData.dohAmount || ''}
                    onChange={(e) => onChange('dohAmount', e.target.value)}
                />

                <TechInput
                    label="Available Amount"
                    name="availableAmount"
                    type="number"
                    value={formData.availableAmount || ''}
                    onChange={(e) => onChange('availableAmount', e.target.value)}
                    disabled
                />

                <div className="flex items-center gap-4">
                    <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                        <input
                            type="checkbox"
                            checked={formData.creditRatCheckBox || false}
                            onChange={(e) => onChange('creditRatCheckBox', e.target.checked)}
                            className="rounded border-slate-300 dark:border-slate-600"
                        />
                        Credit Rating Verified
                    </label>

                    <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                        <input
                            type="checkbox"
                            checked={formData.dualCreditCheckBox || false}
                            onChange={(e) => onChange('dualCreditCheckBox', e.target.checked)}
                            className="rounded border-slate-300 dark:border-slate-600"
                        />
                        Dual Credit Rating
                    </label>
                </div>
            </div>
        </div>
    );
};

interface NCDOptionsSectionProps {
    formData: any;
    onChange: (field: string, value: any) => void;
}

export const NCDOptionsSection: React.FC<NCDOptionsSectionProps> = ({ formData, onChange }) => {
    const showCallOptions = formData.optionType === 'Call' || formData.optionType === 'Both';
    const showPutOptions = formData.optionType === 'Put' || formData.optionType === 'Both';

    return (
        <div className="space-y-4">
            <h4 className="text-base font-bold text-slate-800 dark:text-white pb-2 border-b border-slate-200 dark:border-slate-700">
                Call/Put Options
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <TechSelect
                    label="Option Type"
                    name="optionType"
                    value={formData.optionType || ''}
                    onChange={(e) => onChange('optionType', e.target.value)}
                    options={['None', 'Call', 'Put', 'Both']}
                    required
                />
            </div>

            {showCallOptions && (
                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-700">
                    <h5 className="text-sm font-semibold text-blue-800 dark:text-blue-300 mb-3">Call Option Details</h5>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <TechInput
                            label="Call Option Date"
                            name="callOptionDate"
                            type="date"
                            value={formData.callOptionDate || ''}
                            onChange={(e) => onChange('callOptionDate', e.target.value)}
                        />

                        <TechSelect
                            label="Call Premium Type"
                            name="callPremiumType"
                            value={formData.callPremiumType || ''}
                            onChange={(e) => onChange('callPremiumType', e.target.value)}
                            options={['Percentage', 'Premium', 'Discount']}
                        />

                        <TechInput
                            label="Call Premium Value"
                            name="callPremiumValue"
                            type="number"
                            value={formData.callPremiumValue || ''}
                            onChange={(e) => onChange('callPremiumValue', e.target.value)}
                            placeholder="Enter value"
                        />

                        <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 col-span-full">
                            <input
                                type="checkbox"
                                checked={formData.callOptionCheckBox || false}
                                onChange={(e) => onChange('callOptionCheckBox', e.target.checked)}
                                className="rounded border-slate-300 dark:border-slate-600"
                            />
                            Enable Call Option
                        </label>
                    </div>
                </div>
            )}

            {showPutOptions && (
                <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-700">
                    <h5 className="text-sm font-semibold text-purple-800 dark:text-purple-300 mb-3">Put Option Details</h5>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <TechInput
                            label="Put Option Date"
                            name="putOptionDate"
                            type="date"
                            value={formData.putOptionDate || ''}
                            onChange={(e) => onChange('putOptionDate', e.target.value)}
                        />

                        <TechSelect
                            label="Put Premium Type"
                            name="putPremiumType"
                            value={formData.putPremiumType || ''}
                            onChange={(e) => onChange('putPremiumType', e.target.value)}
                            options={['Percentage', 'Premium', 'Discount']}
                        />

                        <TechInput
                            label="Put Premium Value"
                            name="putPremiumValue"
                            type="number"
                            value={formData.putPremiumValue || ''}
                            onChange={(e) => onChange('putPremiumValue', e.target.value)}
                            placeholder="Enter value"
                        />

                        <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 col-span-full">
                            <input
                                type="checkbox"
                                checked={formData.putOptionCheckBox || false}
                                onChange={(e) => onChange('putOptionCheckBox', e.target.checked)}
                                className="rounded border-slate-300 dark:border-slate-600"
                            />
                            Enable Put Option
                        </label>
                    </div>
                </div>
            )}
        </div>
    );
};
