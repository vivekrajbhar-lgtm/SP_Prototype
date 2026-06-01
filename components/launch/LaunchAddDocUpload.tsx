import React, { useState } from 'react';
import { Plus, Search, Trash2, Save, Upload } from 'lucide-react';
import { AdditionalDocumentUpload, Status, Issuer } from '../../types';

interface LaunchAddDocUploadProps {
    uploads: AdditionalDocumentUpload[];
    onSave: (data: Partial<AdditionalDocumentUpload>) => void;
    onDelete: (id: string) => void;
    issuers: Issuer[];
    products: any[];
}

const LaunchAddDocUpload: React.FC<LaunchAddDocUploadProps> = ({ uploads = [], onSave, onDelete, issuers = [], products = [] }) => {
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [formData, setFormData] = useState<Partial<AdditionalDocumentUpload>>({});
    const [isEditing, setIsEditing] = useState(false);

    const handleSelect = (item: AdditionalDocumentUpload) => {
        setSelectedId(item.id);
        setFormData({ ...item });
        setIsEditing(true);
    };

    const handleAddNew = () => {
        setSelectedId('NEW');
        setFormData({
            termsheetAdditionalFileType: '',
            entity: 'NUVA02', // Default from screenshot
            productCode: '',
            remarks: '',
            uploadPath: '',
            status: Status.ACTIVE
        });
        setIsEditing(true);
    };

    const handleSaveLocal = () => {
        if (!formData.termsheetAdditionalFileType) return; // Basic validation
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

    const filteredData = uploads.filter(item =>
        item.termsheetAdditionalFileType?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.entity?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="flex h-[calc(100vh-150px)] bg-slate-50 dark:bg-slate-900 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 shadow-sm">
            {/* Sidebar List */}
            <div className="w-1/4 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 flex flex-col">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-800">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">Documents</span>
                    <button
                        onClick={handleAddNew}
                        className="p-1.5 bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300 rounded hover:bg-blue-200 dark:hover:bg-blue-800 transition"
                        title="Add New Document"
                    >
                        <Plus className="w-4 h-4" />
                    </button>
                </div>

                <div className="p-4 border-b border-slate-200 dark:border-slate-700">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                        <input
                            type="text"
                            placeholder="Search..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-9 pr-4 py-2 text-sm border border-slate-300 dark:border-slate-600 rounded-md bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto">
                    {filteredData.map(item => (
                        <div
                            key={item.id}
                            onClick={() => handleSelect(item)}
                            className={`px-4 py-3 cursor-pointer text-sm border-l-4 transition-colors ${selectedId === item.id
                                ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-500 text-blue-700 dark:text-blue-300 font-medium'
                                : 'border-transparent text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700/50'
                                }`}
                        >
                            <div className="font-medium">{item.termsheetAdditionalFileType || 'Untitled Doc'}</div>
                            <div className="text-xs text-slate-400">{item.entity}</div>
                        </div>
                    ))}
                    {filteredData.length === 0 && (
                        <div className="p-4 text-center text-xs text-slate-400 dark:text-slate-500 italic">
                            No documents found
                        </div>
                    )}
                </div>
            </div>

            {/* Main Content Form */}
            <div className="flex-1 bg-white dark:bg-slate-800 flex flex-col overflow-y-auto">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center sticky top-0 bg-white dark:bg-slate-800 z-10 h-[65px]">
                    <div className="flex items-center gap-2">
                        <div className="text-slate-400">
                            <span className="text-xl">≡</span>
                        </div>
                        <h2 className="text-lg font-semibold text-red-500 dark:text-red-400">Additional Document Upload Detail</h2>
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

                <div className="p-8 max-w-5xl">
                    {isEditing ? (
                        <div className="grid grid-cols-2 gap-8">
                            {/* Row 1 */}
                            <div className="col-span-1">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">
                                    Termsheet Additional File Type <span className="text-red-500">*</span>
                                </label>
                                <select
                                    value={formData.termsheetAdditionalFileType || ''}
                                    onChange={(e) => setFormData({ ...formData, termsheetAdditionalFileType: e.target.value })}
                                    className="w-full p-2 border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                                >
                                    <option value="">Select File Type</option>
                                    <option value="ApplicationForm">ApplicationForm</option>
                                    <option value="Declaration">Declaration</option>
                                    <option value="AnnexureQuaterly">AnnexureQuaterly</option>
                                    <option value="AnnexureDaily">AnnexureDaily</option>
                                    <option value="DeclarationGid">DeclarationGid</option>
                                    <option value="AnnexureGid">AnnexureGid</option>
                                    <option value="RtaDocument">RtaDocument</option>
                                    <option value="AnnexureToKID">AnnexureToKID</option>
                                </select>
                            </div>
                            <div className="col-span-1">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">
                                    Entity
                                </label>
                                <select
                                    value={formData.entity || ''}
                                    onChange={(e) => setFormData({ ...formData, entity: e.target.value })}
                                    className="w-full p-2 border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                                >
                                    <option value="">Select Entity</option>
                                    {issuers.map(i => (
                                        <option key={i.id} value={i.name}>{i.name}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="col-span-1">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">
                                    Product Code <span className="text-red-500">*</span>
                                </label>
                                <select
                                    value={formData.productCode || ''}
                                    onChange={(e) => setFormData({ ...formData, productCode: e.target.value })}
                                    className="w-full p-2 border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                                >
                                    <option value="">Select Product Code</option>
                                    {products.map(p => (
                                        <option key={p.id} value={p.productCode}>{p.productCode}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="col-span-1">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">
                                    Remarks
                                </label>
                                <textarea
                                    value={formData.remarks || ''}
                                    onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
                                    rows={2}
                                    className="w-full p-2 border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                                />
                            </div>
                            <div className="col-span-1">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">
                                    Upload
                                </label>
                                <div className="border border-slate-300 dark:border-slate-700 rounded flex items-center p-1 bg-white dark:bg-slate-900">
                                    <input
                                        type="text"
                                        placeholder="No file chosen"
                                        value={formData.uploadPath || ''}
                                        readOnly
                                        className="flex-1 p-1 bg-transparent border-none text-slate-500 text-sm"
                                    />
                                    <button className="text-orange-500 hover:text-orange-600 p-1">
                                        <div className="w-6 h-6 bg-orange-100 rounded flex items-center justify-center">
                                            <Upload className="w-4 h-4" />
                                        </div>
                                    </button>
                                </div>
                            </div>

                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full text-slate-400 mt-20">
                            <p>Select a document to edit or click + to add new.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default LaunchAddDocUpload;
