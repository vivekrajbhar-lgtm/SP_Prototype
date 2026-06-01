import React, { useState } from 'react';
import { Plus, Search, Trash2, Save, X } from 'lucide-react';
import { LaunchOptionTypeMappingData, Status, CustomField } from '../../types';

interface LaunchOptionTypeFieldMappingProps {
    data: LaunchOptionTypeMappingData[];
    onSave: (data: Partial<LaunchOptionTypeMappingData>) => void;
    onDelete: (id: string) => void;
}

const LaunchOptionTypeFieldMapping: React.FC<LaunchOptionTypeFieldMappingProps> = ({ data = [], onSave, onDelete }) => {
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [formData, setFormData] = useState<Partial<LaunchOptionTypeMappingData>>({});
    const [isEditing, setIsEditing] = useState(false);
    const [showCustomFieldModal, setShowCustomFieldModal] = useState(false);
    const [newCustomField, setNewCustomField] = useState<Partial<CustomField>>({});

    const handleSelect = (item: LaunchOptionTypeMappingData) => {
        setSelectedId(item.id);
        setFormData({ ...item });
        setIsEditing(true);
    };

    const handleAddNew = () => {
        setSelectedId('NEW');
        setFormData({
            status: Status.ACTIVE,
            optionType: '',
            optionTypesFields: '',
            customFields: []
        });
        setIsEditing(true);
    };

    const handleSaveLocal = () => {
        onSave(formData);
        setFormData({});
        setIsEditing(false);
        setSelectedId(null);
    };

    const handleDeleteLocal = () => {
        if (selectedId && selectedId !== 'NEW') {
            onDelete(selectedId);
            setSelectedId(null);
            setFormData({});
            setIsEditing(false);
        }
    };

    const handleChange = (field: keyof LaunchOptionTypeMappingData, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleAddCustomField = () => {
        if (newCustomField.fieldName && newCustomField.fieldValue) {
            const updatedCustomFields = [...(formData.customFields || []), { ...newCustomField, id: Date.now().toString() } as CustomField];
            handleChange('customFields', updatedCustomFields);
            setNewCustomField({});
            setShowCustomFieldModal(false);
        }
    };

    const handleRemoveCustomField = (id: string | undefined) => {
        if (!id) return;
        const updatedCustomFields = (formData.customFields || []).filter(f => f.id !== id);
        handleChange('customFields', updatedCustomFields);
    };

    const filteredData = data.filter(item =>
        item.optionType?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="flex h-[calc(100vh-150px)] bg-slate-50 dark:bg-slate-900 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 shadow-sm">
            {/* Sidebar List */}
            <div className="w-1/4 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 flex flex-col">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-800">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">Option Type Mappings</span>
                    <button onClick={handleAddNew} className="p-1.5 bg-blue-100 text-blue-600 rounded hover:bg-blue-200 transition"><Plus className="w-4 h-4" /></button>
                </div>
                <div className="p-4 border-b border-slate-200 dark:border-slate-700">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                        <input type="text" placeholder="Search..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-9 pr-4 py-2 text-sm border rounded-md dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {filteredData.map(item => (
                        <div key={item.id} onClick={() => handleSelect(item)}
                            className={`px-4 py-3 cursor-pointer text-sm border-l-4 transition-colors ${selectedId === item.id ? 'bg-blue-50 border-blue-500' : 'border-transparent hover:bg-slate-50'}`}>
                            <div className="font-medium text-slate-900 dark:text-slate-200">{item.optionType || 'Unknown Type'}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Main Content Form */}
            <div className="flex-1 bg-white dark:bg-slate-800 flex flex-col overflow-y-auto relative">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center sticky top-0 bg-white dark:bg-slate-800 z-10 h-[65px]">
                    <h2 className="text-lg font-semibold text-red-500">Option Type Field Mapping</h2>
                    {isEditing && (
                        <div className="flex space-x-2">
                            {selectedId !== 'NEW' && <button onClick={handleDeleteLocal} className="px-3 py-1.5 text-sm text-red-600 border border-red-200 rounded hover:bg-red-50"><Trash2 className="w-4 h-4 inline" /> Delete</button>}
                            <button onClick={handleSaveLocal} className="px-3 py-1.5 text-sm text-white bg-blue-600 rounded hover:bg-blue-700"><Save className="w-4 h-4 inline" /> Save</button>
                        </div>
                    )}
                </div>

                <div className="p-8 max-w-6xl space-y-8">
                    {isEditing ? (
                        <div className="space-y-6">
                            <div className="grid grid-cols-2 gap-12">
                                <div><label className="block text-xs font-medium text-slate-500 mb-1">Option Type <span className="text-red-500">*</span></label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600" value={formData.optionType || ''} onChange={e => handleChange('optionType', e.target.value)} /></div>
                                <div><label className="block text-xs font-medium text-slate-500 mb-1">Option Types Fields</label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600" value={formData.optionTypesFields || ''} onChange={e => handleChange('optionTypesFields', e.target.value)} /></div>
                            </div>

                            {/* Custom Type Fields Table */}
                            <div>
                                <div className="flex justify-between items-center mb-2">
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Custom Type Fields</label>
                                    <button onClick={() => setShowCustomFieldModal(true)} className="p-1 bg-gray-100 dark:bg-slate-700 rounded hover:bg-gray-200"><Plus className="w-4 h-4" /></button>
                                </div>
                                <div className="border rounded-lg overflow-hidden dark:border-slate-700">
                                    <table className="w-full text-sm text-left">
                                        <thead className="bg-slate-100 dark:bg-slate-900 text-slate-500">
                                            <tr>
                                                <th className="p-3">Field Name</th>
                                                <th className="p-3">Field Value</th>
                                                <th className="p-3 w-10"></th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                                            {(formData.customFields || []).length > 0 ? (
                                                formData.customFields?.map((field, idx) => (
                                                    <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800">
                                                        <td className="p-3">{field.fieldName}</td>
                                                        <td className="p-3">{field.fieldValue}</td>
                                                        <td className="p-3"><button onClick={() => handleRemoveCustomField(field.id)} className="text-red-500 hover:text-red-700"><Trash2 className="w-4 h-4" /></button></td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan={3} className="p-4 text-center text-slate-400">No data to display.</td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full text-slate-400 mt-20">
                            <p>Select a mapping to edit or click + to add new.</p>
                        </div>
                    )}
                </div>

                {/* Modal for Custom Field */}
                {showCustomFieldModal && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-50">
                        <div className="bg-white dark:bg-slate-800 rounded-lg p-6 w-96 shadow-xl">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="font-semibold text-lg dark:text-white">Custom Field Mapper</h3>
                                <button onClick={() => setShowCustomFieldModal(false)}><X className="w-5 h-5" /></button>
                            </div>
                            <div className="space-y-4">
                                <div><label className="block text-xs font-medium text-slate-500 mb-1">Field Name <span className="text-red-500">*</span></label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600" value={newCustomField.fieldName || ''} onChange={e => setNewCustomField(prev => ({ ...prev, fieldName: e.target.value }))} /></div>
                                <div><label className="block text-xs font-medium text-slate-500 mb-1">Field Value</label><textarea className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600" value={newCustomField.fieldValue || ''} onChange={e => setNewCustomField(prev => ({ ...prev, fieldValue: e.target.value }))} /></div>
                                <div className="flex justify-end pt-4">
                                    <button onClick={handleAddCustomField} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Add</button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default LaunchOptionTypeFieldMapping;
