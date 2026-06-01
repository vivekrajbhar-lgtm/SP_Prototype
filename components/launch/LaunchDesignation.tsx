import React, { useState, useEffect } from 'react';
import { Plus, Search, Trash2, Save } from 'lucide-react';
import { Designation, Status } from '../../types';
import { TechInput, TechTextarea } from '../TechComponents';

interface LaunchDesignationProps {
    designations: Designation[];
    onSave: (data: Partial<Designation>) => void;
    onDelete: (id: string) => void;
}

const LaunchDesignation: React.FC<LaunchDesignationProps> = ({ designations = [], onSave, onDelete }) => {
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [formData, setFormData] = useState<Partial<Designation>>({});
    const [isEditing, setIsEditing] = useState(false);

    // Filter designations
    const filteredDesignations = designations.filter(item =>
        item.designationName?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Select an item or reset form
    const handleSelect = (item: Designation) => {
        setSelectedId(item.id);
        setFormData({ ...item });
        setIsEditing(true);
    };

    const handleAddNew = () => {
        setSelectedId('NEW');
        setFormData({
            status: Status.ACTIVE,
            code: `DES-${Date.now()}`,
            designationName: '',
            remarks: ''
        });
        setIsEditing(true);
    };

    const handleSaveLocal = () => {
        if (!formData.designationName) return;
        onSave(formData);
        // Do not reset ID immediately to allow continued editing or view
        if (selectedId === 'NEW') {
            // Correctly handle the transition from NEW to saved
            setFormData({}); // Clear form
            setIsEditing(false); // Go back to list
            setSelectedId(null);
        } else {
            setIsEditing(false); // Or stay editing? User might want to edit more. Let's close for now as per standard.
            setSelectedId(null);
        }
    };

    const handleDeleteLocal = () => {
        if (selectedId && selectedId !== 'NEW') {
            onDelete(selectedId);
            setSelectedId(null);
            setFormData({});
            setIsEditing(false);
        }
    };

    return (
        <div className="flex h-[calc(100vh-150px)] bg-slate-50 dark:bg-slate-900 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 shadow-sm">
            {/* Sidebar List */}
            <div className="w-1/4 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 flex flex-col">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-800">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">Designation</span>
                    <button
                        onClick={handleAddNew}
                        className="p-1.5 bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300 rounded hover:bg-blue-200 dark:hover:bg-blue-800 transition"
                        title="Add New Designation"
                    >
                        <Plus className="w-4 h-4" />
                    </button>
                </div>

                <div className="p-4 border-b border-slate-200 dark:border-slate-700">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                        <input
                            type="text"
                            placeholder="Type here to search..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-9 pr-4 py-2 text-sm border border-slate-300 dark:border-slate-600 rounded-md bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto">
                    {filteredDesignations.map(item => (
                        <div
                            key={item.id}
                            onClick={() => handleSelect(item)}
                            className={`px-4 py-3 cursor-pointer text-sm border-l-4 transition-colors ${selectedId === item.id
                                ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-500 text-blue-700 dark:text-blue-300 font-medium'
                                : 'border-transparent text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700/50'
                                }`}
                        >
                            {item.designationName}
                        </div>
                    ))}
                    {filteredDesignations.length === 0 && (
                        <div className="p-4 text-center text-xs text-slate-400 dark:text-slate-500 italic">
                            No designations found
                        </div>
                    )}
                </div>
            </div>

            {/* Main Content Form */}
            <div className="flex-1 bg-white dark:bg-slate-800 flex flex-col">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center h-[65px]">
                    <div className="flex items-center gap-2">
                        <div className="text-slate-400">
                            <span className="text-xl">≡</span> {/* Hamburger icon simulation if needed, or just decoration */}
                        </div>
                        <h2 className="text-lg font-semibold text-red-500 dark:text-red-400">Designation</h2>
                    </div>
                    {isEditing && (
                        <div className="flex space-x-2">
                            {selectedId !== 'NEW' && (
                                <button
                                    onClick={handleDeleteLocal}
                                    className="px-3 py-1.5 text-sm text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/30 rounded border border-red-200 dark:border-red-800 transition flex items-center gap-1"
                                >
                                    <Trash2 className="w-4 h-4" /> Delete
                                </button>
                            )}
                            <button
                                onClick={handleSaveLocal}
                                className="px-3 py-1.5 text-sm text-white bg-blue-600 hover:bg-blue-700 rounded shadow-sm transition flex items-center gap-1"
                            >
                                <Save className="w-4 h-4" /> Save
                            </button>
                        </div>
                    )}
                </div>

                <div className="p-8 max-w-3xl">
                    {isEditing ? (
                        <div className="grid grid-cols-2 gap-8">
                            <div className="col-span-1">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">
                                    Designation Name <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="designationName"
                                    value={formData.designationName || ''}
                                    onChange={(e) => setFormData({ ...formData, designationName: e.target.value })}
                                    placeholder="Enter Designation"
                                    className="w-full p-2 border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                                />
                            </div>
                            <div className="col-span-1">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">
                                    Remarks
                                </label>
                                <textarea
                                    name="remarks"
                                    value={formData.remarks || ''}
                                    onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
                                    placeholder="Enter Remarks"
                                    rows={1}
                                    className="w-full p-2 border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                                />
                            </div>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full text-slate-400 mt-20">
                            <p>Select a designation to edit or click + to add new.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default LaunchDesignation;
