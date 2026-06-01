import React from 'react';
import { DateInput, TechInput } from '../TechComponents';
import { PlusIcon, XIcon } from '../icons';
import { Product } from '../../types';

interface OptionsSectionProps {
    formData: Partial<Product>;
    onChange: (field: string, value: any) => void;
    inputStyles?: string;
}

const DEFAULT_INPUT_STYLES = "mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white";

export const OptionsSection: React.FC<OptionsSectionProps> = ({ formData, onChange, inputStyles = DEFAULT_INPUT_STYLES }) => {

    // Helper handlers specific to options logic
    const handleAddCallOptionDate = () => {
        const currentDates = formData.callOptionDates || [];
        onChange('callOptionDates', [...currentDates, { id: Date.now().toString(), optionDate: '', irrOnIssuePrice: 0 }]);
    };

    const handleRemoveCallOptionDate = () => {
        const currentDates = formData.callOptionDates || [];
        if (currentDates.length > 0) {
            onChange('callOptionDates', currentDates.slice(0, -1));
        }
    };

    const handleAddPutOptionDate = () => {
        const currentDates = formData.putOptionDates || [];
        onChange('putOptionDates', [...currentDates, { id: Date.now().toString(), optionDate: '', irrOnIssuePrice: 0 }]);
    };

    const handleRemovePutOptionDate = () => {
        const currentDates = formData.putOptionDates || [];
        if (currentDates.length > 0) {
            onChange('putOptionDates', currentDates.slice(0, -1));
        }
    };

    const FormField: React.FC<{ label: string; children: React.ReactNode; required?: boolean; className?: string }> = ({ label, children, required, className }) => (
        <div className={className}>
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1 block ml-1">
                {label} {required && <span className="text-blue-500">*</span>}
            </label>
            {children}
        </div>
    );

    return (
        <div className="space-y-6">
            <FormField label="Select Options" required>
                <select value={formData.optionsSelection || 'None'} onChange={e => onChange('optionsSelection', e.target.value)} className={inputStyles}>
                    <option>None</option>
                    <option>Both</option>
                    <option>Call</option>
                    <option>Put</option>
                </select>
            </FormField>

            {(formData.optionsSelection === 'Both' || formData.optionsSelection === 'Call') && (
                <>
                    <div className="border-t border-slate-200 dark:border-slate-700 pt-4 mt-4">
                        <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-4">Call Option Details</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            <FormField label="Call Option Date" required>
                                <DateInput name="callOptionDate" value={formData.callOptionDate} onChange={e => onChange('callOptionDate', e.target.value)} />
                            </FormField>
                            <FormField label="Call Option Remarks" className="md:col-span-2">
                                <textarea value={formData.callOptionRemarks || ''} onChange={e => onChange('callOptionRemarks', e.target.value)} className={inputStyles} rows={1} placeholder="None, except..." />
                            </FormField>
                            <FormField label="Call Notification Time">
                                <textarea value={formData.callNotificationTime || ''} onChange={e => onChange('callNotificationTime', e.target.value)} className={inputStyles} rows={1} placeholder="Not Applicable" />
                            </FormField>

                            <FormField label="Call Option Type">
                                <select value={formData.callOptionType || ''} onChange={e => onChange('callOptionType', e.target.value)} className={inputStyles}>
                                    <option>Par</option>
                                    <option>Premium</option>
                                    <option>Discount</option>
                                </select>
                            </FormField>
                            <FormField label="Call Option Price Remark" className="md:col-span-2">
                                <textarea value={formData.callOptionPriceRemark || ''} onChange={e => onChange('callOptionPriceRemark', e.target.value)} className={inputStyles} rows={1} />
                            </FormField>
                            <div className="flex items-center pt-6">
                                <input type="checkbox" checked={formData.callOptionYield || false} onChange={e => onChange('callOptionYield', e.target.checked)} className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                                <label className="ml-2 text-sm text-slate-700 dark:text-slate-300">Call Option Yield</label>
                            </div>
                            <FormField label="Call Option Date Text">
                                <input type="text" value={formData.callOptionDateText || ''} onChange={e => onChange('callOptionDateText', e.target.value)} className={inputStyles} />
                            </FormField>
                        </div>

                        <div className="mt-4 rounded-lg border border-slate-200 dark:border-slate-700">
                            <div className="flex justify-between items-center p-2 bg-slate-50 dark:bg-slate-700/50 rounded-t-lg">
                                <h4 className="font-semibold text-slate-700 dark:text-slate-200 text-sm">Call List of dates</h4>
                                <div className="flex items-center">
                                    <button type="button" onClick={handleAddCallOptionDate} className="p-1 text-slate-500 hover:text-slate-700 dark:hover:text-slate-200"><PlusIcon className="w-4 h-4" /></button>
                                    <button type="button" onClick={handleRemoveCallOptionDate} className="p-1 text-slate-500 hover:text-slate-700 dark:hover:text-slate-200"><XIcon className="w-4 h-4" /></button>
                                </div>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <thead className="text-xs text-slate-700 uppercase bg-slate-50 dark:bg-slate-700 dark:text-slate-300">
                                        <tr>
                                            <th className="p-2 font-semibold text-left">Option Date</th>
                                            <th className="p-2 font-semibold text-left">Options IRR On Issue Price</th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-slate-800 dark:text-slate-100">
                                        {(formData.callOptionDates || []).map((item, index) => (
                                            <tr key={item.id} className="border-t border-slate-200 dark:border-slate-700">
                                                <td className="p-2"><DateInput name="optionDate" value={item.optionDate} onChange={e => {
                                                    const newDates = [...(formData.callOptionDates || [])];
                                                    newDates[index].optionDate = e.target.value;
                                                    onChange('callOptionDates', newDates);
                                                }} /></td>
                                                <td className="p-2"><input type="number" step="0.01" value={item.irrOnIssuePrice} onChange={e => {
                                                    const newDates = [...(formData.callOptionDates || [])];
                                                    newDates[index].irrOnIssuePrice = parseFloat(e.target.value);
                                                    onChange('callOptionDates', newDates);
                                                }} className={inputStyles} /></td>
                                            </tr>
                                        ))}
                                        {(!formData.callOptionDates || formData.callOptionDates.length === 0) && (
                                            <tr><td colSpan={2} className="p-4 text-center text-slate-500">No records found</td></tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </>
            )}

            {(formData.optionsSelection === 'Both' || formData.optionsSelection === 'Put') && (
                <>
                    <div className="border-t border-slate-200 dark:border-slate-700 pt-4 mt-4">
                        <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-4">Put Option Details</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            <FormField label="Put Option Date" required>
                                <DateInput name="putOptionDate" value={formData.putOptionDate} onChange={e => onChange('putOptionDate', e.target.value)} />
                            </FormField>
                            <FormField label="Put Option Remarks" className="md:col-span-2">
                                <textarea value={formData.putOptionRemarks || ''} onChange={e => onChange('putOptionRemarks', e.target.value)} className={inputStyles} rows={1} placeholder="None" />
                            </FormField>
                            <FormField label="Put Notification Time">
                                <textarea value={formData.putNotificationTime || ''} onChange={e => onChange('putNotificationTime', e.target.value)} className={inputStyles} rows={1} placeholder="Not Applicable" />
                            </FormField>

                            <FormField label="Put Option Type">
                                <select value={formData.putOptionType || ''} onChange={e => onChange('putOptionType', e.target.value)} className={inputStyles}>
                                    <option>Par</option>
                                    <option>Premium</option>
                                    <option>Discount</option>
                                </select>
                            </FormField>
                            <FormField label="Put Option Price Remark" className="md:col-span-2">
                                <textarea value={formData.putOptionPriceRemark || ''} onChange={e => onChange('putOptionPriceRemark', e.target.value)} className={inputStyles} rows={1} />
                            </FormField>
                            <div className="flex items-center pt-6">
                                <input type="checkbox" checked={formData.putOptionYield || false} onChange={e => onChange('putOptionYield', e.target.checked)} className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                                <label className="ml-2 text-sm text-slate-700 dark:text-slate-300">Put Option Yield</label>
                            </div>
                            <FormField label="Put Option Date Text">
                                <input type="text" value={formData.putOptionDateText || ''} onChange={e => onChange('putOptionDateText', e.target.value)} className={inputStyles} />
                            </FormField>
                        </div>

                        <div className="mt-4 rounded-lg border border-slate-200 dark:border-slate-700">
                            <div className="flex justify-between items-center p-2 bg-slate-50 dark:bg-slate-700/50 rounded-t-lg">
                                <h4 className="font-semibold text-slate-700 dark:text-slate-200 text-sm">Put List of dates</h4>
                                <div className="flex items-center">
                                    <button type="button" onClick={handleAddPutOptionDate} className="p-1 text-slate-500 hover:text-slate-700 dark:hover:text-slate-200"><PlusIcon className="w-4 h-4" /></button>
                                    <button type="button" onClick={handleRemovePutOptionDate} className="p-1 text-slate-500 hover:text-slate-700 dark:hover:text-slate-200"><XIcon className="w-4 h-4" /></button>
                                </div>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <thead className="text-xs text-slate-700 uppercase bg-slate-50 dark:bg-slate-700 dark:text-slate-300">
                                        <tr>
                                            <th className="p-2 font-semibold text-left">Option Date</th>
                                            <th className="p-2 font-semibold text-left">Options IRR On Issue Price</th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-slate-800 dark:text-slate-100">
                                        {(formData.putOptionDates || []).map((item, index) => (
                                            <tr key={item.id} className="border-t border-slate-200 dark:border-slate-700">
                                                <td className="p-2"><DateInput name="optionDate" value={item.optionDate} onChange={e => {
                                                    const newDates = [...(formData.putOptionDates || [])];
                                                    newDates[index].optionDate = e.target.value;
                                                    onChange('putOptionDates', newDates);
                                                }} /></td>
                                                <td className="p-2"><input type="number" step="0.01" value={item.irrOnIssuePrice} onChange={e => {
                                                    const newDates = [...(formData.putOptionDates || [])];
                                                    newDates[index].irrOnIssuePrice = parseFloat(e.target.value);
                                                    onChange('putOptionDates', newDates);
                                                }} className={inputStyles} /></td>
                                            </tr>
                                        ))}
                                        {(!formData.putOptionDates || formData.putOptionDates.length === 0) && (
                                            <tr><td colSpan={2} className="p-4 text-center text-slate-500">No records found</td></tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};
