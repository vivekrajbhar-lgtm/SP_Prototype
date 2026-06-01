import React from 'react';
import { TechInput, TechSelect } from '../TechComponents';

interface NCDRatingSectionProps {
    formData: any;
    onChange: (field: string, value: any) => void;
    ratingAgencies: any[];
    trustees: any[];
    dtdLimits: any[];
}

export const NCDRatingSection: React.FC<NCDRatingSectionProps> = ({ formData, onChange, ratingAgencies, trustees, dtdLimits }) => {
    return (
        <div className="space-y-6">
            <h4 className="text-base font-bold text-slate-800 dark:text-white pb-2 border-b border-slate-200 dark:border-slate-700">
                Section 3: DTD/Rating
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <TechSelect
                    label="Debenture Trustee Name"
                    name="trusteeId"
                    value={formData.trusteeId || ''}
                    onChange={(e) => onChange('trusteeId', e.target.value)}
                    options={trustees.map(t => t.name)}
                    required
                />

                <TechSelect
                    label="DTD Limit Code"
                    name="dtdLimitCode"
                    value={formData.dtdLimitCode || ''}
                    onChange={(e) => {
                        const code = e.target.value;
                        onChange('dtdLimitCode', code);
                        if (code) {
                            onChange('dtEffectiveDate', new Date().toISOString().split('T')[0]);
                        }
                    }}
                    options={dtdLimits?.filter(d => d.status === 'Active').map(dtd => dtd.limitCode) || []}
                />

                <TechInput
                    label="DT Effective Date"
                    name="dtEffectiveDate"
                    type="date"
                    value={formData.dtEffectiveDate || ''}
                    onChange={(e) => onChange('dtEffectiveDate', e.target.value)}
                    required
                />

                <TechInput
                    label="Available Limit of DTD"
                    name="availableDohLimit"
                    type="number"
                    value={formData.availableDohLimit || ''}
                    onChange={() => { }} // Read-only
                    disabled
                />



                <TechSelect
                    label="Rating Agency"
                    name="ratingAgency"
                    value={formData.ratingAgency || ''}
                    onChange={(e) => onChange('ratingAgency', e.target.value)}
                    options={ratingAgencies.map(ra => ra.name)}
                />

                <TechSelect
                    label="Rating"
                    name="rating"
                    value={formData.rating || ''}
                    onChange={(e) => onChange('rating', e.target.value)}
                    options={['AAA', 'AA+', 'AA', 'A+', 'A', 'BBB', 'BB', 'B', 'C', 'D']}
                />

                <TechInput
                    label="Available Rating Limit"
                    name="availableRatingLimit"
                    type="number"
                    value={formData.availableRatingLimit || ''}
                    onChange={(e) => onChange('availableRatingLimit', e.target.value)}
                />

                <TechSelect
                    label="Block CG Limit"
                    name="blockCgLimit"
                    value={formData.blockCgLimit || 'NO'}
                    onChange={(e) => onChange('blockCgLimit', e.target.value)}
                    options={['NO', 'YES']}
                />

                <TechInput
                    label="Block CG Remark"
                    name="blockCgRemark"
                    value={formData.blockCgRemark || ''}
                    onChange={(e) => onChange('blockCgRemark', e.target.value)}
                />

                <div className="lg:col-span-2">
                    <div className="flex items-center mb-1.5">
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-300 mr-2">Credit Rating Validation</span>
                        <div className="flex items-center">
                            <label htmlFor="creditRatingIsValid" className="flex items-center cursor-pointer">
                                <span className="text-sm mr-2 text-slate-600 dark:text-slate-400">Credit Rating is valid</span>
                                <input
                                    id="creditRatingIsValid"
                                    type="checkbox"
                                    checked={formData.creditRatingIsValid || false}
                                    onChange={e => onChange('creditRatingIsValid', e.target.checked)}
                                    className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                                />
                            </label>
                        </div>
                    </div>
                    <textarea
                        value={formData.creditRatingValidation || ''}
                        onChange={e => onChange('creditRatingValidation', e.target.value)}
                        rows={2}
                        className="bg-white dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-sm rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 block w-full p-2"
                        placeholder="Validation comments..."
                    />
                </div>
            </div>
        </div>
    );
};
