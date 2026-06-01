import React, { useState } from 'react';
import { Plus, Search, Edit2, Trash2, X, Save } from 'lucide-react';
import { LaunchOptionTypeMappingData, Status } from '../../types';
import { TechInput, TechSelect } from '../TechComponents';

interface LaunchOptionTypeMappingProps {
    data: LaunchOptionTypeMappingData[];
    onSave: (data: Partial<LaunchOptionTypeMappingData>) => void;
    onDelete: (id: string) => void;
}

const LaunchOptionTypeMapping: React.FC<LaunchOptionTypeMappingProps> = ({ data = [], onSave, onDelete }) => {
    const [viewMode, setViewMode] = useState<'list' | 'create' | 'edit'>('list');
    const [selectedItem, setSelectedItem] = useState<LaunchOptionTypeMappingData | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedProductType, setSelectedProductType] = useState('');
    const [formData, setFormData] = useState<Partial<LaunchOptionTypeMappingData>>({});

    const handleAddNew = () => {
        setFormData({ status: Status.ACTIVE, productType: selectedProductType });
        setViewMode('create');
    };

    const handleEdit = (item: LaunchOptionTypeMappingData) => {
        setSelectedItem(item);
        setFormData({ ...item });
        setViewMode('edit');
    };

    const handleSaveLocal = () => {
        if (!formData.systemField || !formData.mappingField) return;
        onSave(formData);
        setViewMode('list');
        setFormData({});
        setSelectedItem(null);
    };

    const filteredData = data.filter(item => {
        const matchesSearch = item.systemField?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.mappingField?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesProductType = selectedProductType ? item.productType === selectedProductType : true;
        return matchesSearch && matchesProductType;
    });

    if (viewMode === 'list') {
        return (
            <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Option Type Field Mapping</h2>
                    <button
                        onClick={handleAddNew}
                        className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
                    >
                        <Plus className="w-4 h-4 mr-2" />
                        Add New Mapping
                    </button>
                </div>

                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 mb-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
                        <div className="md:col-span-1">
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Select Product Type</label>
                            <select
                                value={selectedProductType}
                                onChange={(e) => setSelectedProductType(e.target.value)}
                                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                            >
                                <option value="">Select Product Type...</option>
                                <option value="MLD">MLD</option>
                                <option value="NCD">NCD</option>
                            </select>
                        </div>
                        <div className="md:col-span-1">
                            <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">Go</button>
                        </div>
                    </div>
                </div>

                <div className="mb-6 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="Search Mappings..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-slate-300 dark:border-slate-700 rounded-md bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                </div>

                <div className="bg-white dark:bg-slate-800 rounded-lg shadow overflow-hidden">
                    <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
                        <thead className="bg-slate-50 dark:bg-slate-700">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-300 uppercase tracking-wider">System Field</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-300 uppercase tracking-wider">Mapping Field</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-300 uppercase tracking-wider">Option Type</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-300 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 dark:text-slate-300 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white dark:bg-slate-800 divide-y divide-slate-200 dark:divide-slate-700">
                            {filteredData.map((item) => (
                                <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900 dark:text-white">{item.systemField}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400">{item.mappingField}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400">{item.optionType}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${item.status === Status.ACTIVE ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                            {item.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <button onClick={() => handleEdit(item)} className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300 mr-4">
                                            <Edit2 className="w-4 h-4" />
                                        </button>
                                        <button onClick={() => onDelete(item.id)} className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {filteredData.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="px-6 py-10 text-center text-slate-500 dark:text-slate-400">
                                        No mappings found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        );
    }

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
                    {viewMode === 'create' ? 'Add New Mapping' : 'Edit Mapping'}
                </h2>
                <button onClick={() => setViewMode('list')} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition">
                    <X className="w-6 h-6 text-slate-500" />
                </button>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 max-w-2xl mx-auto">
                <div className="grid grid-cols-1 gap-6">
                    <TechSelect
                        label="Product Type"
                        name="productType"
                        value={formData.productType || ''}
                        onChange={(e) => setFormData({ ...formData, productType: e.target.value})}
                        options={['MLD', 'NCD']}
                    />

                    <div className="grid grid-cols-2 gap-6">
                        <TechInput
                            label="System Field"
                            name="systemField"
                            value={formData.systemField || ''}
                            onChange={(e) => setFormData({ ...formData, systemField: e.target.value})}
                            placeholder="System Field"
                        />
                        <TechInput
                            label="Mapping Field"
                            name="mappingField"
                            value={formData.mappingField || ''}
                            onChange={(e) => setFormData({ ...formData, mappingField: e.target.value})}
                            placeholder="Mapping Field"
                        />
                    </div>

                    <TechSelect
                        label="Option Type"
                        name="optionType"
                        value={formData.optionType || ''}
                        onChange={(e) => setFormData({ ...formData, optionType: e.target.value})}
                        options={['Dropdown', 'Text', 'Number', 'Date']}
                    />

                    <TechSelect
                        label="Status"
                        name="status"
                        value={formData.status || ''}
                        onChange={(e) => setFormData({ ...formData, status: e.target.value as Status})}
                        options={Object.values(Status)}
                    />

                    <div className="flex justify-end space-x-4 pt-4 border-t border-slate-200 dark:border-slate-700 mt-2">
                        <button onClick={() => setViewMode('list')} className="px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-md text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition">
                            Cancel
                        </button>
                        <button onClick={handleSaveLocal} className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
                            <Save className="w-4 h-4 mr-2" />
                            Save Mapping
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LaunchOptionTypeMapping;
