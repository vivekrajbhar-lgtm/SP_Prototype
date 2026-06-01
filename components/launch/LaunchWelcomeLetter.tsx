import React, { useState } from 'react';
import { Plus, Search, Trash2, Save, X, Edit2 } from 'lucide-react';
import { LaunchWelcomeLetterData, Status, WelcomeLetterDetail, Product, Issuer } from '../../types';

interface LaunchWelcomeLetterProps {
    data: LaunchWelcomeLetterData[];
    onSave: (data: Partial<LaunchWelcomeLetterData>) => void;
    onDelete: (id: string) => void;
    products: Product[];
    issuers: Issuer[];
}

const LaunchWelcomeLetter: React.FC<LaunchWelcomeLetterProps> = ({ data = [], onSave, onDelete, products = [], issuers = [] }) => {
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [formData, setFormData] = useState<Partial<LaunchWelcomeLetterData>>({});
    const [isEditing, setIsEditing] = useState(false);

    // Modal State
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [detailForm, setDetailForm] = useState<Partial<WelcomeLetterDetail>>({});

    const handleSelect = (item: LaunchWelcomeLetterData) => {
        setSelectedId(item.id);
        setFormData({ ...item });
        setIsEditing(true);
        setShowDetailModal(false);
    };

    const handleAddNew = () => {
        setSelectedId('NEW');
        setFormData({
            status: Status.ACTIVE,
            entity: 'NWIL',
            issuance: '',
            allotmentDate: '',
            traded: false,
            details: []
        });
        setIsEditing(true);
        setShowDetailModal(false);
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

    const handleChange = (field: keyof LaunchWelcomeLetterData, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    // Detail Modal Handlers
    const handleAddDetail = () => {
        setDetailForm({ id: Date.now().toString() }); // New ID
        setShowDetailModal(true);
    };

    const handleEditDetail = (detail: WelcomeLetterDetail) => {
        setDetailForm({ ...detail });
        setShowDetailModal(true);
    };

    const handleSaveDetail = () => {
        if (!detailForm.clientName) return; // Basic validation

        const updatedDetails = [...(formData.details || [])];
        const existingIndex = updatedDetails.findIndex(d => d.id === detailForm.id);

        if (existingIndex >= 0) {
            updatedDetails[existingIndex] = detailForm as WelcomeLetterDetail;
        } else {
            updatedDetails.push({ ...detailForm, id: Date.now().toString() } as WelcomeLetterDetail);
        }

        handleChange('details', updatedDetails);
        setShowDetailModal(false);
        setDetailForm({});
    };

    const handleDeleteDetail = (id: string) => {
        const updatedDetails = (formData.details || []).filter(d => d.id !== id);
        handleChange('details', updatedDetails);
    };

    const filteredData = data.filter(item =>
        item.issuance?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.entity?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="flex h-[calc(100vh-150px)] bg-slate-50 dark:bg-slate-900 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 shadow-sm">
            {/* Sidebar List */}
            <div className="w-1/4 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 flex flex-col">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-800">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">Welcome Letters</span>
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
                            <div className="font-medium text-slate-900 dark:text-slate-200">{item.issuance || 'Unknown Issuance'}</div>
                            <div className="text-xs text-slate-400">{item.entity}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Main Content Form */}
            <div className="flex-1 bg-white dark:bg-slate-800 flex flex-col overflow-y-auto relative">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center sticky top-0 bg-white dark:bg-slate-800 z-10 h-[65px]">
                    <h2 className="text-lg font-semibold text-red-500">Welcome Letter</h2>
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
                            {/* Header Fields */}
                            <div className="grid grid-cols-4 gap-6 items-end">
                                <div className="col-span-1">
                                    <label className="block text-xs font-medium text-slate-500 mb-1">Entity</label>
                                    <select
                                        className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600"
                                        value={formData.entity || ''}
                                        onChange={e => handleChange('entity', e.target.value)}
                                    >
                                        <option value="">Select Entity</option>
                                        {issuers.map(i => <option key={i.id} value={i.name}>{i.name}</option>)}
                                    </select>
                                </div>
                                <div className="col-span-1">
                                    <label className="block text-xs font-medium text-slate-500 mb-1">
                                        Issuance <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600"
                                        value={formData.issuance || ''}
                                        onChange={e => handleChange('issuance', e.target.value)}
                                    >
                                        <option value="">Select Product</option>
                                        {products.map(p => <option key={p.id} value={p.productCode}>{p.productCode}</option>)}
                                    </select>
                                </div>
                                <div className="col-span-1"><label className="block text-xs font-medium text-slate-500 mb-1">Allotment Date</label><input type="date" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600" value={formData.allotmentDate || ''} onChange={e => handleChange('allotmentDate', e.target.value)} /></div>
                                <div className="col-span-1 flex items-center mb-2"><label className="flex items-center text-sm"><input type="checkbox" className="mr-2" checked={formData.traded || false} onChange={e => handleChange('traded', e.target.checked)} /> Traded</label></div>
                            </div>

                            {/* Details Grid */}
                            <div>
                                <div className="flex justify-between items-center mb-2">
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Welcome Letter Details</label>
                                    <button onClick={handleAddDetail} className="p-1 bg-gray-100 dark:bg-slate-700 rounded hover:bg-gray-200"><Plus className="w-4 h-4" /></button>
                                </div>
                                <div className="border rounded-lg overflow-hidden dark:border-slate-700 overflow-x-auto">
                                    <table className="w-full text-sm text-left whitespace-nowrap">
                                        <thead className="bg-slate-100 dark:bg-slate-900 text-slate-500">
                                            <tr>
                                                <th className="p-3">Distributor Name</th>
                                                <th className="p-3">Distributor Code</th>
                                                <th className="p-3">Client Name</th>
                                                <th className="p-3">Client Code</th>
                                                <th className="p-3">Client PAN</th>
                                                <th className="p-3">AUM</th>
                                                <th className="p-3">Email Id</th>
                                                <th className="p-3">Password Protected</th>
                                                <th className="p-3">Mail Status</th>
                                                <th className="p-3 w-20">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                                            {(formData.details || []).length > 0 ? (
                                                formData.details?.map((detail) => (
                                                    <tr key={detail.id} className="hover:bg-slate-50 dark:hover:bg-slate-800">
                                                        <td className="p-3">{detail.distributorName}</td>
                                                        <td className="p-3">{detail.distributorCode}</td>
                                                        <td className="p-3">{detail.clientName}</td>
                                                        <td className="p-3">{detail.clientCode}</td>
                                                        <td className="p-3">{detail.clientPan}</td>
                                                        <td className="p-3">{detail.aum}</td>
                                                        <td className="p-3">{detail.emailId}</td>
                                                        <td className="p-3">{detail.passwordProtected ? 'Yes' : 'No'}</td>
                                                        <td className="p-3">{detail.mailStatus}</td>
                                                        <td className="p-3 flex space-x-2">
                                                            <button onClick={() => handleEditDetail(detail)} className="text-blue-600 hover:text-blue-800"><Edit2 className="w-4 h-4" /></button>
                                                            <button onClick={() => handleDeleteDetail(detail.id)} className="text-red-500 hover:text-red-700"><Trash2 className="w-4 h-4" /></button>
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan={10} className="p-8 text-center text-slate-400">No data to display.</td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full text-slate-400 mt-20">
                            <p>Select a record to edit or click + to add new.</p>
                        </div>
                    )}
                </div>

                {/* Detail Modal */}
                {showDetailModal && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-50">
                        <div className="bg-white dark:bg-slate-800 rounded-lg p-6 w-[800px] shadow-xl max-h-[90vh] overflow-y-auto">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="font-semibold text-lg dark:text-white text-orange-500">Welcome Letter Details</h3>
                                <button onClick={() => setShowDetailModal(false)}><X className="w-5 h-5" /></button>
                            </div>
                            <div className="grid grid-cols-3 gap-6">
                                <div><label className="block text-xs font-medium text-slate-500 mb-1">Distributor Name <span className="text-red-500">*</span></label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600" value={detailForm.distributorName || ''} onChange={e => setDetailForm(prev => ({ ...prev, distributorName: e.target.value }))} /></div>
                                <div><label className="block text-xs font-medium text-slate-500 mb-1">Distributor Code</label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600" value={detailForm.distributorCode || ''} onChange={e => setDetailForm(prev => ({ ...prev, distributorCode: e.target.value }))} /></div>
                                <div><label className="block text-xs font-medium text-slate-500 mb-1">Client Name <span className="text-red-500">*</span></label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600" value={detailForm.clientName || ''} onChange={e => setDetailForm(prev => ({ ...prev, clientName: e.target.value }))} /></div>
                                <div><label className="block text-xs font-medium text-slate-500 mb-1">Client Code</label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600" value={detailForm.clientCode || ''} onChange={e => setDetailForm(prev => ({ ...prev, clientCode: e.target.value }))} /></div>
                                <div><label className="block text-xs font-medium text-slate-500 mb-1">Client PAN</label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600" value={detailForm.clientPan || ''} onChange={e => setDetailForm(prev => ({ ...prev, clientPan: e.target.value }))} /></div>
                                <div><label className="block text-xs font-medium text-slate-500 mb-1">AUM</label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600" value={detailForm.aum || ''} onChange={e => setDetailForm(prev => ({ ...prev, aum: e.target.value }))} /></div>
                                <div><label className="block text-xs font-medium text-slate-500 mb-1">Email Id <span className="text-red-500">*</span></label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600" value={detailForm.emailId || ''} onChange={e => setDetailForm(prev => ({ ...prev, emailId: e.target.value }))} /></div>
                                <div className="flex items-end mb-2"><label className="flex items-center text-sm"><input type="checkbox" className="mr-2" checked={detailForm.passwordProtected || false} onChange={e => setDetailForm(prev => ({ ...prev, passwordProtected: e.target.checked }))} /> Password Protected</label></div>
                                <div><label className="block text-xs font-medium text-slate-500 mb-1">Mail Status</label><select className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600" value={detailForm.mailStatus || ''} onChange={e => setDetailForm(prev => ({ ...prev, mailStatus: e.target.value }))}><option value="">Select</option><option value="Sent">Sent</option><option value="Pending">Pending</option></select></div>
                            </div>
                            <div className="flex justify-end pt-8 space-x-2">
                                <button onClick={() => setShowDetailModal(false)} className="px-4 py-2 border rounded text-slate-600 hover:bg-slate-50">Cancel</button>
                                <button onClick={handleSaveDetail} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Add</button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default LaunchWelcomeLetter;
