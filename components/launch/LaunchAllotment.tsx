import React, { useState } from 'react';
import { Plus, Search, Trash2, Save } from 'lucide-react';
import { LaunchAllotmentData, Status, Address, HolderDetail, BankDetail, ClientDemat, Issuer, Product } from '../../types';

interface LaunchAllotmentProps {
    data: LaunchAllotmentData[];
    onSave: (data: Partial<LaunchAllotmentData>) => void;
    onDelete: (id: string) => void;
    issuers: Issuer[];
    products: Product[];
}

const LaunchAllotment: React.FC<LaunchAllotmentProps> = ({ data = [], onSave, onDelete, issuers = [], products = [] }) => {
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [formData, setFormData] = useState<Partial<LaunchAllotmentData>>({});
    const [isEditing, setIsEditing] = useState(false);

    const handleSelect = (item: LaunchAllotmentData) => {
        setSelectedId(item.id);
        setFormData({ ...item });
        setIsEditing(true);
    };

    const handleAddNew = () => {
        setSelectedId('NEW');
        setFormData({
            status: Status.ACTIVE,
            entity: 'NWIL',
            holders: [],
            addresses: [],
            dematDetails: [],
            bankDetails: []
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

    const handleChange = (field: keyof LaunchAllotmentData, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const filteredData = data.filter(item =>
        item.clientCode?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.entity?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="flex h-[calc(100vh-150px)] bg-slate-50 dark:bg-slate-900 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 shadow-sm">
            {/* Sidebar List */}
            <div className="w-1/4 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 flex flex-col">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-800">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">Allotment</span>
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
                            <div className="font-medium text-slate-900 dark:text-slate-200">{item.clientCode || 'Unknown Client'}</div>
                            <div className="text-xs text-slate-400">{item.product}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Main Content Form */}
            <div className="flex-1 bg-white dark:bg-slate-800 flex flex-col overflow-y-auto">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center sticky top-0 bg-white dark:bg-slate-800 z-10 h-[65px]">
                    <h2 className="text-lg font-semibold text-red-500">Allotment</h2>
                    {isEditing && (
                        <div className="flex space-x-2">
                            {selectedId !== 'NEW' && <button onClick={handleDeleteLocal} className="px-3 py-1.5 text-sm text-red-600 border border-red-200 rounded hover:bg-red-50"><Trash2 className="w-4 h-4 inline" /> Delete</button>}
                            <button onClick={handleSaveLocal} className="px-3 py-1.5 text-sm text-white bg-blue-600 rounded hover:bg-blue-700"><Save className="w-4 h-4 inline" /> Save</button>
                        </div>
                    )}
                </div>

                <div className="p-8 max-w-6xl space-y-8">
                    {isEditing ? (
                        <>
                            {/* Top Section */}
                            <div className="grid grid-cols-4 gap-4">
                                <div>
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
                                <div>
                                    <label className="block text-xs font-medium text-slate-500 mb-1">Product</label>
                                    <select
                                        className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600"
                                        value={formData.product || ''}
                                        onChange={e => handleChange('product', e.target.value)}
                                    >
                                        <option value="">Select Product</option>
                                        {products.map(p => <option key={p.id} value={p.productCode}>{p.productCode}</option>)}
                                    </select>
                                </div>
                                <div><label className="block text-xs font-medium text-slate-500 mb-1">Order Id</label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600" value={formData.orderId || ''} onChange={e => handleChange('orderId', e.target.value)} /></div>
                                <div><label className="block text-xs font-medium text-slate-500 mb-1">Client Code</label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600" value={formData.clientCode || ''} onChange={e => handleChange('clientCode', e.target.value)} /></div>
                            </div>

                            <div className="grid grid-cols-4 gap-4">
                                <div><label className="block text-xs font-medium text-slate-500 mb-1">First Name</label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600" value={formData.clientFirstName || ''} onChange={e => handleChange('clientFirstName', e.target.value)} /></div>
                                <div><label className="block text-xs font-medium text-slate-500 mb-1">Middle Name</label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600" value={formData.clientMiddleName || ''} onChange={e => handleChange('clientMiddleName', e.target.value)} /></div>
                                <div><label className="block text-xs font-medium text-slate-500 mb-1">Last Name</label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600" value={formData.clientLastName || ''} onChange={e => handleChange('clientLastName', e.target.value)} /></div>
                                <div><label className="block text-xs font-medium text-slate-500 mb-1">PAN</label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600" value={formData.clientPan || ''} onChange={e => handleChange('clientPan', e.target.value)} /></div>
                            </div>

                            <div><label className="block text-xs font-medium text-slate-500 mb-1">Client Type</label><input type="text" className="w-1/4 p-2 border rounded dark:bg-slate-900 dark:border-slate-600" value={formData.clientType || ''} onChange={e => handleChange('clientType', e.target.value)} /></div>

                            {/* Tables */}
                            <div className="border border-slate-200 dark:border-slate-700 rounded p-4">
                                <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2 border-b pb-2">Holder</h3>
                                <div className="bg-slate-50 p-2 text-center text-xs text-slate-400 border rounded">Holder Table (Mock) - No data to display</div>
                            </div>

                            <div className="border border-slate-200 dark:border-slate-700 rounded p-4">
                                <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2 border-b pb-2">Address</h3>
                                <div className="bg-slate-50 p-2 text-center text-xs text-slate-400 border rounded">Address Table (Mock) - No data to display</div>
                            </div>

                            <div className="border border-slate-200 dark:border-slate-700 rounded p-4">
                                <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2 border-b pb-2">Demat Details</h3>
                                <div className="bg-slate-50 p-2 text-center text-xs text-slate-400 border rounded">Demat Details Table (Mock) - No data to display</div>
                            </div>

                            <div className="border border-slate-200 dark:border-slate-700 rounded p-4">
                                <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2 border-b pb-2">Bank Details</h3>
                                <div className="bg-slate-50 p-2 text-center text-xs text-slate-400 border rounded">Bank Details Table (Mock) - No data to display</div>
                            </div>

                            {/* Footer Financials */}
                            <div className="grid grid-cols-4 gap-6 pt-4 border-t border-slate-200">
                                <div><label className="text-xs text-slate-500">Subscribed Amount</label><input type="text" className="w-full p-2 border rounded" value={formData.subscribedAmount || ''} onChange={e => handleChange('subscribedAmount', e.target.value)} /></div>
                                <div><label className="text-xs text-slate-500">Subscribed Units</label><input type="text" className="w-full p-2 border rounded" value={formData.subscribedUnits || ''} onChange={e => handleChange('subscribedUnits', e.target.value)} /></div>
                                <div><label className="text-xs text-slate-500">Placement Charges Amount</label><input type="text" className="w-full p-2 border rounded" value={formData.placementChargesAmount || ''} onChange={e => handleChange('placementChargesAmount', e.target.value)} /></div>
                                <div><label className="text-xs text-slate-500">Premium</label><input type="text" className="w-full p-2 border rounded" value={formData.premium || ''} onChange={e => handleChange('premium', e.target.value)} /></div>

                                <div><label className="text-xs text-slate-500">Discount</label><input type="text" className="w-full p-2 border rounded" value={formData.discount || ''} onChange={e => handleChange('discount', e.target.value)} /></div>
                                <div><label className="text-xs text-slate-500">Client Refund</label><input type="text" className="w-full p-2 border rounded" value={formData.clientRefund || ''} onChange={e => handleChange('clientRefund', e.target.value)} /></div>
                                <div><label className="text-xs text-slate-500">Allotted Amount</label><input type="text" className="w-full p-2 border rounded" value={formData.allottedAmount || ''} onChange={e => handleChange('allottedAmount', e.target.value)} /></div>
                                <div><label className="text-xs text-slate-500">Allotted Units</label><input type="text" className="w-full p-2 border rounded" value={formData.allottedUnits || ''} onChange={e => handleChange('allottedUnits', e.target.value)} /></div>
                            </div>
                        </>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full text-slate-400 mt-20">
                            <p>Select an allotment record to edit or click + to add new.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default LaunchAllotment;
