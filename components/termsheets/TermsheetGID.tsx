import React, { useState } from 'react';
import { TermsheetGIDData, Status } from '../../types';
import { Save, Plus, Trash2, Eye } from 'lucide-react';

interface TermsheetGIDProps {
    data: TermsheetGIDData[];
    onSave: (data: Partial<TermsheetGIDData>) => void;
    onDelete: (id: string) => void;
    issuers?: { id: string; name: string }[];
}

const TermsheetGID: React.FC<TermsheetGIDProps> = ({ data, onSave, onDelete, issuers = [] }) => {
    const [isFormVisible, setIsFormVisible] = useState(false);
    const [editingItem, setEditingItem] = useState<Partial<TermsheetGIDData> | null>(null);

    // Get current date and time
    const getCurrentDate = () => new Date().toISOString().split('T')[0];
    const getCurrentTime = () => new Date().toLocaleTimeString('en-US', { hour12: true, hour: '2-digit', minute: '2-digit' });

    const [formData, setFormData] = useState<Partial<TermsheetGIDData>>({
        entity: '',
        gidDate: getCurrentDate(),
        inPrincipalApprovalDate: '',
        gidGeneratedBy: 'System',
        gidGenerationTime: getCurrentTime(),
        expiryDate: '',
        authorizedSignatory: '',
        status: Status.ACTIVE
    });

    const handleAddNew = () => {
        setFormData({
            entity: '',
            gidDate: getCurrentDate(),
            inPrincipalApprovalDate: '',
            gidGeneratedBy: 'System',
            gidGenerationTime: getCurrentTime(),
            expiryDate: '',
            authorizedSignatory: '',
            status: Status.ACTIVE
        });
        setEditingItem(null);
        setIsFormVisible(true);
    };

    const handleEdit = (item: TermsheetGIDData) => {
        setFormData(item);
        setEditingItem(item);
        setIsFormVisible(true);
    };

    const handleSave = () => {
        onSave(formData);
        setIsFormVisible(false);
        setFormData({});
    };

    const handleCancel = () => {
        setIsFormVisible(false);
        setFormData({});
        setEditingItem(null);
    };

    const handleChange = (field: keyof TermsheetGIDData, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const inputClass = "block w-full text-sm rounded-md border border-slate-300 bg-white focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white p-2";
    const labelClass = "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1";

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-slate-800 dark:text-white">GID (General Information Document)</h2>
                {!isFormVisible && (
                    <button
                        onClick={handleAddNew}
                        className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                    >
                        <Plus className="w-4 h-4 mr-2" />
                        Add New GID
                    </button>
                )}
            </div>

            {isFormVisible ? (
                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
                    <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">
                        {editingItem ? 'Edit GID' : 'Create New GID'}
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className={labelClass}>Entity <span className="text-red-500">*</span></label>
                            <select
                                className={inputClass}
                                value={formData.entity || ''}
                                onChange={(e) => handleChange('entity', e.target.value)}
                            >
                                <option value="">Select Entity</option>
                                {issuers.map(issuer => (
                                    <option key={issuer.id} value={issuer.name}>{issuer.name}</option>
                                ))
                                }
                            </select>
                        </div>

                        <div>
                            <label className={labelClass}>GID Date <span className="text-red-500">*</span></label>
                            <input
                                type="date"
                                className={inputClass}
                                value={formData.gidDate || ''}
                                onChange={(e) => handleChange('gidDate', e.target.value)}
                            />
                        </div>

                        <div>
                            <label className={labelClass}>In-Principal Approval Date <span className="text-red-500">*</span></label>
                            <input
                                type="date"
                                className={inputClass}
                                value={formData.inPrincipalApprovalDate || ''}
                                onChange={(e) => handleChange('inPrincipalApprovalDate', e.target.value)}
                            />
                        </div>

                        <div>
                            <label className={labelClass}>GID Generated By</label>
                            <input
                                type="text"
                                className={inputClass}
                                value={formData.gidGeneratedBy || ''}
                                onChange={(e) => handleChange('gidGeneratedBy', e.target.value)}
                                placeholder="System"
                            />
                        </div>

                        <div>
                            <label className={labelClass}>GID Generation Time</label>
                            <input
                                type="text"
                                className={inputClass}
                                value={formData.gidGenerationTime || ''}
                                onChange={(e) => handleChange('gidGenerationTime', e.target.value)}
                                placeholder="System time"
                            />
                        </div>

                        <div>
                            <label className={labelClass}>Expiry Date</label>
                            <input
                                type="date"
                                className={inputClass}
                                value={formData.expiryDate || ''}
                                onChange={(e) => handleChange('expiryDate', e.target.value)}
                            />
                        </div>

                        <div className="col-span-2">
                            <label className={labelClass}>Authorized Signatory <span className="text-red-500">*</span></label>
                            <input
                                type="text"
                                className={inputClass}
                                value={formData.authorizedSignatory || ''}
                                onChange={(e) => handleChange('authorizedSignatory', e.target.value)}
                                placeholder="Enter authorized signatory"
                            />
                        </div>
                    </div>

                    <div className="flex justify-end space-x-3 mt-6">
                        <button
                            onClick={handleCancel}
                            className="px-4 py-2 bg-slate-200 text-slate-700 rounded-md hover:bg-slate-300"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleSave}
                            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 inline-flex items-center"
                        >
                            <Save className="w-4 h-4 mr-2" />
                            Save
                        </button>
                    </div>
                </div>
            ) : (
                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="text-xs uppercase bg-slate-50 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                                <tr>
                                    <th className="px-6 py-3">Entity</th>
                                    <th className="px-6 py-3">GID Date</th>
                                    <th className="px-6 py-3">Approval Date</th>
                                    <th className="px-6 py-3">Generated By</th>
                                    <th className="px-6 py-3">Authorized Signatory</th>
                                    <th className="px-6 py-3">Status</th>
                                    <th className="px-6 py-3 text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data.map((item) => (
                                    <tr key={item.id} className="border-b dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700">
                                        <td className="px-6 py-4 font-medium">{item.entity}</td>
                                        <td className="px-6 py-4">{item.gidDate}</td>
                                        <td className="px-6 py-4">{item.inPrincipalApprovalDate}</td>
                                        <td className="px-6 py-4">{item.gidGeneratedBy}</td>
                                        <td className="px-6 py-4">{item.authorizedSignatory}</td>
                                        <td className="px-6 py-4">
                                            <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">
                                                {item.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <div className="flex justify-center space-x-2">
                                                <button
                                                    onClick={() => handleEdit(item)}
                                                    className="text-blue-600 hover:text-blue-800"
                                                    title="Edit"
                                                >
                                                    <Eye className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => onDelete(item.id)}
                                                    className="text-red-600 hover:text-red-800"
                                                    title="Delete"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {data.length === 0 && (
                                    <tr>
                                        <td colSpan={7} className="px-6 py-8 text-center text-slate-500">
                                            No GID records found. Click "Add New GID" to create one.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TermsheetGID;
