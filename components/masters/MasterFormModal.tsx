
import React, { useState, useEffect } from 'react';
import { XIcon } from '../icons';

export type FieldConfig<T> = {
    name: keyof T;
    label: string;
    type: 'text' | 'number' | 'email' | 'select' | 'textarea';
    options?: string[];
    required?: boolean;
};

interface MasterFormModalProps<T> {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    entity: Partial<T>;
    onSave: (entity: Partial<T>) => void;
    fieldsConfig: FieldConfig<T>[];
}

const MasterFormModal = <T extends {}>({ isOpen, onClose, title, entity, onSave, fieldsConfig }: MasterFormModalProps<T>) => {
    const [formData, setFormData] = useState<Partial<T>>(entity);

    useEffect(() => {
        setFormData(entity);
    }, [entity]);

    if (!isOpen) return null;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;

        let processedValue: string | number = value;
        if (type === 'number') {
            processedValue = value ? parseFloat(value) : '';
        }

        setFormData(prev => ({ ...prev, [name]: processedValue }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
        onClose();
    };

    const renderField = (field: FieldConfig<T>) => {
        const value = formData[field.name] as any || '';
        const commonClasses = "mt-1 block w-full pl-3 pr-10 py-2 text-base border border-slate-300 bg-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md dark:bg-slate-700 dark:border-slate-600 dark:text-white";

        switch (field.type) {
            case 'select':
                return (
                    <select id={field.name as string} name={field.name as string} value={value} onChange={handleChange} required={field.required} className={commonClasses}>
                        <option value="">Select {field.label}</option>
                        {field.options?.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                    </select>
                );
            case 'textarea':
                return <textarea id={field.name as string} name={field.name as string} value={value} onChange={handleChange} required={field.required} className={commonClasses} rows={3}></textarea>
            default:
                return <input type={field.type} id={field.name as string} name={field.name as string} value={value} onChange={handleChange} required={field.required} className={commonClasses} />
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center" aria-modal="true" role="dialog">
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg w-full max-w-lg mx-4 my-8 max-h-full overflow-y-auto">
                <div className="flex justify-between items-center p-6 border-b border-slate-200 dark:border-slate-700">
                    <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">{title}</h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                        <XIcon className="w-6 h-6" />
                    </button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                        {fieldsConfig.map(field => (
                            <div key={field.name as string} className={field.type === 'textarea' ? 'md:col-span-2' : ''}>
                                <label htmlFor={field.name as string} className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                                    {field.label} {field.required && <span className="text-red-500">*</span>}
                                </label>
                                {renderField(field)}
                            </div>
                        ))}
                    </div>
                    <div className="px-6 py-4 bg-slate-50 dark:bg-slate-700/50 flex justify-end space-x-3">
                        <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:bg-slate-600 dark:text-slate-200 dark:border-slate-500 dark:hover:bg-slate-500">
                            Cancel
                        </button>
                        <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                            Save
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default MasterFormModal;
