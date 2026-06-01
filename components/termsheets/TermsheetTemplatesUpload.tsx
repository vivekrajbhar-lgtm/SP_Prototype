import React, { useState } from 'react';
import { Search, Upload, Download, Save, X, Plus } from 'lucide-react';
import { TermsheetTemplateData, Status, Issuer } from '../../types';

interface TermsheetTemplatesUploadProps {
    data?: TermsheetTemplateData[];
    onSave?: (data: Partial<TermsheetTemplateData>) => void;
    issuers?: Issuer[];
}

const TermsheetTemplatesUpload: React.FC<TermsheetTemplatesUploadProps> = ({ data = [], onSave, issuers = [] }) => {
    const [formData, setFormData] = useState<Partial<TermsheetTemplateData>>({});
    const [fileName, setFileName] = useState<string>('');

    const handleChange = (field: keyof TermsheetTemplateData, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setFileName(e.target.files[0].name);
            setFormData(prev => ({ ...prev, fileName: e.target.files![0].name }));
        }
    };

    const handleSaveLocal = () => {
        if (onSave) {
            onSave(formData);
            setFormData({});
            setFileName('');
        }
    };

    return (
        <div className="p-6 bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 min-h-[calc(100vh-100px)] flex flex-col">
            <h2 className="text-2xl font-bold text-orange-500 mb-6">Termsheet Templates Uploads</h2>

            {/* Form Section */}
            <div className="grid grid-cols-4 gap-6 mb-8">
                <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">Issuer Name <span className="text-red-500">*</span></label>
                    <select
                        value={formData.issuerName || ''}
                        onChange={(e) => handleChange('issuerName', e.target.value)}
                        className="w-full p-2 border rounded text-sm dark:bg-slate-900 dark:border-slate-600"
                    >
                        <option value="">Select Issuer</option>
                        {issuers.map(i => (
                            <option key={i.id} value={i.name}>{i.name}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">Termsheet Part <span className="text-red-500">*</span></label>
                    <select
                        value={formData.termsheetPart || ''}
                        onChange={(e) => handleChange('termsheetPart', e.target.value)}
                        className="w-full p-2 border rounded text-sm dark:bg-slate-900 dark:border-slate-600"
                    >
                        <option value="">Select</option>
                        <option value="Main">Main</option>
                        <option value="Summary">Summary</option>
                        <option value="GID">GID</option>
                    </select>
                </div>
                <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">Product Type <span className="text-red-500">*</span></label>
                    <select
                        value={formData.productType || ''}
                        onChange={(e) => handleChange('productType', e.target.value)}
                        className="w-full p-2 border rounded text-sm dark:bg-slate-900 dark:border-slate-600"
                    >
                        <option value="">Select</option>
                        <option value="MLD">MLD</option>
                        <option value="NCD">NCD</option>
                    </select>
                </div>
                <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">Listing Status <span className="text-red-500">*</span></label>
                    <select
                        value={formData.listingStatus || ''}
                        onChange={(e) => handleChange('listingStatus', e.target.value)}
                        className="w-full p-2 border rounded text-sm dark:bg-slate-900 dark:border-slate-600"
                    >
                        <option value="">Select</option>
                        <option value="Listed">Listed</option>
                        <option value="Unlisted">Unlisted</option>
                    </select>
                </div>

                <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">Type of Security <span className="text-red-500">*</span></label>
                    <select
                        value={formData.securityType || ''}
                        onChange={(e) => handleChange('securityType', e.target.value)}
                        className="w-full p-2 border rounded text-sm dark:bg-slate-900 dark:border-slate-600"
                    >
                        <option value="">Select</option>
                        <option value="Secured">Secured</option>
                        <option value="Unsecured">Unsecured</option>
                    </select>
                </div>
                <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">Type of Debenture <span className="text-red-500">*</span></label>
                    <select
                        value={formData.debentureType || ''}
                        onChange={(e) => handleChange('debentureType', e.target.value)}
                        className="w-full p-2 border rounded text-sm dark:bg-slate-900 dark:border-slate-600"
                    >
                        <option value="">Select</option>
                        <option value="Principal Protected">Principal Protected</option>
                        <option value="Non Principal Protected">Non Principal Protected</option>
                    </select>
                </div>
                <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">NCD Type</label>
                    <select
                        value={formData.ncdType || ''}
                        onChange={(e) => handleChange('ncdType', e.target.value)}
                        className="w-full p-2 border rounded text-sm dark:bg-slate-900 dark:border-slate-600"
                    >
                        <option value="">Select</option>
                        <option value="TypeA">Type A</option>
                        <option value="TypeB">Type B</option>
                    </select>
                </div>
                <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">Coupon Type</label>
                    <select
                        value={formData.couponType || ''}
                        onChange={(e) => handleChange('couponType', e.target.value)}
                        className="w-full p-2 border rounded text-sm dark:bg-slate-900 dark:border-slate-600"
                    >
                        <option value="">Select</option>
                        <option value="Fixed">Fixed</option>
                        <option value="Floating">Floating</option>
                    </select>
                </div>

                <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">DTD <span className="text-red-500">*</span></label>
                    <input
                        type="text"
                        value={formData.dtd || ''}
                        onChange={(e) => handleChange('dtd', e.target.value)}
                        className="w-full p-2 border rounded text-sm dark:bg-slate-900 dark:border-slate-600"
                    />
                </div>
                <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">Rating Agency</label>
                    <input
                        type="text"
                        value={formData.ratingAgency || ''}
                        onChange={(e) => handleChange('ratingAgency', e.target.value)}
                        className="w-full p-2 border rounded text-sm dark:bg-slate-900 dark:border-slate-600"
                    />
                </div>
                <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">Option Type</label>
                    <input
                        type="text"
                        value={formData.optionType || ''}
                        onChange={(e) => handleChange('optionType', e.target.value)}
                        className="w-full p-2 border rounded text-sm dark:bg-slate-900 dark:border-slate-600"
                    />
                </div>
                <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">Upload Template</label>
                    <div className="flex">
                        <label className="flex items-center px-4 py-2 bg-white border border-slate-300 rounded-l cursor-pointer hover:bg-slate-50 text-sm dark:bg-slate-700 dark:border-slate-600">
                            <Upload className="w-4 h-4 mr-2" />
                            <span>Choose File</span>
                            <input type='file' className="hidden" onChange={handleFileChange} />
                        </label>
                        <input
                            type="text"
                            readOnly
                            value={fileName}
                            placeholder="No file chosen"
                            className="flex-1 p-2 border-y border-r rounded-r bg-slate-50 text-slate-500 text-sm dark:bg-slate-800 dark:border-slate-600"
                        />
                    </div>
                </div>
            </div>

            {/* Template History Grid */}
            <div className="mt-8 border rounded-lg overflow-hidden dark:border-slate-700 flex-1">
                <div className="bg-slate-100 dark:bg-slate-700 px-4 py-2 border-b border-slate-200 dark:border-slate-600 font-semibold text-sm text-slate-700 dark:text-slate-200">
                    Template History
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 dark:bg-slate-900 text-slate-500 font-medium border-b dark:border-slate-700">
                            <tr>
                                <th className="p-3">File Name</th>
                                <th className="p-3 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                            {data.length > 0 ? (
                                data.map(item => (
                                    <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-800">
                                        <td className="p-3">{item.fileName}</td>
                                        <td className="p-3 text-right">
                                            <button className="text-blue-600 hover:text-blue-800 font-medium text-xs">Download</button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={2} className="p-8 text-center text-slate-400">No records found</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default TermsheetTemplatesUpload;
