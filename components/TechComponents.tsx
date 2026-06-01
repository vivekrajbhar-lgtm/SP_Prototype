import React from 'react';
import { UploadCloud } from 'lucide-react';

// Modern Dark Theme Input Field
export const TechInput = ({
    label,
    name,
    value,
    onChange,
    placeholder,
    type = "text",
    required = false,
    className = "",
    disabled = false,
    readOnly = false,
    step
}: {
    label: string;
    name: string;
    value: string | number;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    placeholder?: string;
    type?: string;
    required?: boolean;
    className?: string;
    disabled?: boolean;
    step?: string | number;
    readOnly?: boolean;
}) => (
    <div className={`flex flex-col gap-1 ${className}`}>
        <label className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 ml-1">
            {label} {required && <span className="text-blue-500">*</span>}
        </label>
        <input
            type={type}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            disabled={disabled}
            readOnly={readOnly}
            step={step}
            className="bg-white dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-sm rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 block w-full p-2 placeholder-slate-400 dark:placeholder-slate-600 transition-all duration-200 hover:border-slate-400 dark:hover:border-slate-600 disabled:opacity-50 disabled:cursor-not-allowed read-only:bg-slate-100 dark:read-only:bg-slate-800 read-only:cursor-not-allowed"
        />
    </div>
);

// Modern Dark Theme Select Dropdown
export const TechSelect = ({
    label,
    name,
    value,
    onChange,
    options,
    required = false,
    disabled = false
}: {
    label: string;
    name: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
    options: string[];
    required?: boolean;
    disabled?: boolean;
}) => (
    <div className="flex flex-col gap-1">
        <label className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 ml-1">
            {label} {required && <span className="text-blue-500">*</span>}
        </label>
        <select
            name={name}
            value={value}
            onChange={onChange}
            disabled={disabled}
            className="bg-white dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-sm rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 block w-full p-2 transition-all duration-200 hover:border-slate-400 dark:hover:border-slate-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
            <option value="" disabled>Select {label}</option>
            {options.map((opt: string) => (
                <option key={opt} value={opt}>{opt}</option>
            ))}
        </select>
    </div>
);

// Modern Dark Theme Textarea
export const TechTextarea = ({
    label,
    name,
    value,
    onChange,
    placeholder,
    required = false,
    rows = 3,
    disabled = false
}: {
    label: string;
    name: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
    placeholder?: string;
    required?: boolean;
    rows?: number;
    disabled?: boolean;
}) => (
    <div className="flex flex-col gap-1">
        <label className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 ml-1">
            {label} {required && <span className="text-blue-500">*</span>}
        </label>
        <textarea
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            rows={rows}
            disabled={disabled}
            className="bg-white dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-sm rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 block w-full p-2 placeholder-slate-400 dark:placeholder-slate-600 transition-all duration-200 hover:border-slate-400 dark:hover:border-slate-600 disabled:opacity-50 disabled:cursor-not-allowed resize-y"
        />
    </div>
);

// Modern Dark Theme File Upload
export const TechFileUpload = ({
    label,
    onFileChange
}: {
    label: string;
    onFileChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) => (
    <div className="flex flex-col gap-2">
        <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 ml-1">
            {label}
        </label>
        <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-slate-700 rounded-lg bg-[#0F172A]/50 hover:bg-[#0F172A] hover:border-blue-500 transition-all cursor-pointer group">
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <UploadCloud className="w-8 h-8 mb-3 text-slate-500 group-hover:text-blue-400 transition-colors" />
                <p className="text-sm text-slate-400 group-hover:text-slate-300">
                    <span className="font-semibold text-blue-500">Click to upload</span> or drag and drop
                </p>
                <p className="text-xs text-slate-600 mt-1">PDF, DOCX (MAX. 10MB)</p>
            </div>
            <input type="file" className="hidden" onChange={onFileChange} />
        </label>
    </div>
);

// Modern Dark Theme Date Input
export const DateInput: React.FC<{
    name: string;
    value?: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    disabled?: boolean;
    required?: boolean;
    className?: string;
}> = ({ name, value, onChange, disabled, required, className = "" }) => (
    <input
        type="date"
        name={name}
        value={value ? value.split('T')[0] : ''}
        onChange={onChange}
        disabled={disabled}
        required={required}
        className={`bg-white dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-sm rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 block w-full p-2 transition-all duration-200 hover:border-slate-400 dark:hover:border-slate-600 disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    />
);
