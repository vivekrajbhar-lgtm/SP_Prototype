import React, { useState } from 'react';
import { Plus, Search, Trash2, Save, X, Upload } from 'lucide-react';
import { CouponEntryData, Status, Product } from '../../types';

interface CouponEntryProps {
    data: CouponEntryData[];
    onSave: (data: Partial<CouponEntryData>) => void;
    onDelete: (id: string) => void;
    products: Product[];
}

const CouponEntry: React.FC<CouponEntryProps> = ({ data = [], onSave, onDelete, products = [] }) => {
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [formData, setFormData] = useState<Partial<CouponEntryData>>({});
    const [isEditing, setIsEditing] = useState(false);

    const handleSelect = (item: CouponEntryData) => {
        setSelectedId(item.id);
        setFormData({ ...item });
        setIsEditing(true);
    };

    const handleAddNew = () => {
        setSelectedId('NEW');
        setFormData({
            status: Status.ACTIVE,
            productCode: '',
            systemGenerated: false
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

    const handleChange = (field: keyof CouponEntryData, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const filteredData = data.filter(item =>
        item.productCode?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="flex h-[calc(100vh-150px)] bg-slate-50 dark:bg-slate-900 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 shadow-sm">
            {/* Sidebar List */}
            <div className="w-1/4 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 flex flex-col">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-800">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">Coupon Entries</span>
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
                            <div className="font-medium text-slate-900 dark:text-slate-200">{item.productCode || 'Unknown Product'}</div>
                            <div className="text-xs text-slate-400">{item.optionType}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Main Content Form */}
            <div className="flex-1 bg-white dark:bg-slate-800 flex flex-col overflow-y-auto relative">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center sticky top-0 bg-white dark:bg-slate-800 z-10 h-[65px]">
                    <h2 className="text-lg font-semibold text-orange-500">Coupon Entry</h2>
                    {isEditing && (
                        <div className="flex space-x-2">
                            {selectedId !== 'NEW' && <button onClick={handleDeleteLocal} className="px-3 py-1.5 text-sm text-red-600 border border-red-200 rounded hover:bg-red-50"><Trash2 className="w-4 h-4 inline" /> Delete</button>}
                            <button onClick={handleSaveLocal} className="px-3 py-1.5 text-sm text-white bg-blue-600 rounded hover:bg-blue-700"><Save className="w-4 h-4 inline" /> Save</button>
                        </div>
                    )}
                </div>

                <div className="p-8 max-w-6xl space-y-8">
                    {isEditing ? (
                        <div className="grid grid-cols-3 gap-6">
                            <div>
                                <label className="block text-xs font-medium text-slate-500 mb-1">Product Code <span className="text-red-500">*</span></label>
                                <select
                                    className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600"
                                    value={formData.productCode || ''}
                                    onChange={e => handleChange('productCode', e.target.value)}
                                >
                                    <option value="">Select Product</option>
                                    {products.map(p => <option key={p.id} value={p.productCode}>{p.productCode}</option>)}
                                </select>
                            </div>
                            <div><label className="block text-xs font-medium text-slate-500 mb-1">Face Value</label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600" value={formData.faceValue || ''} onChange={e => handleChange('faceValue', e.target.value)} /></div>
                            <div><label className="block text-xs font-medium text-slate-500 mb-1">Issue Size</label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600" value={formData.issueSize || ''} onChange={e => handleChange('issueSize', e.target.value)} /></div>

                            <div><label className="block text-xs font-medium text-slate-500 mb-1">Allotment Date</label><input type="date" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600" value={formData.allotmentDate || ''} onChange={e => handleChange('allotmentDate', e.target.value)} /></div>
                            <div><label className="block text-xs font-medium text-slate-500 mb-1">Redemption Date</label><input type="date" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600" value={formData.redemptionDate || ''} onChange={e => handleChange('redemptionDate', e.target.value)} /></div>
                            <div><label className="block text-xs font-medium text-slate-500 mb-1">Option Type</label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600" value={formData.optionType || ''} onChange={e => handleChange('optionType', e.target.value)} /></div>

                            <div><label className="block text-xs font-medium text-slate-500 mb-1">Early Redemption Date</label><input type="date" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600" value={formData.earlyRedemptionDate || ''} onChange={e => handleChange('earlyRedemptionDate', e.target.value)} /></div>
                            <div><label className="block text-xs font-medium text-slate-500 mb-1">Payoff Value (Rs.)</label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600" value={formData.payoffValue || ''} onChange={e => handleChange('payoffValue', e.target.value)} /></div>
                            <div><label className="block text-xs font-medium text-slate-500 mb-1">IRR (%)</label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600" value={formData.irr || ''} onChange={e => handleChange('irr', e.target.value)} /></div>

                            <div><label className="block text-xs font-medium text-slate-500 mb-1">System Generated Payoff Value (Rs.)</label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600" value={formData.systemGeneratedPayoffValue || ''} onChange={e => handleChange('systemGeneratedPayoffValue', e.target.value)} /></div>
                            <div className="flex items-center"><label className="flex items-center text-sm"><input type="checkbox" className="mr-2" checked={formData.systemGenerated || false} onChange={e => handleChange('systemGenerated', e.target.checked)} /> System Generated</label></div>
                            <div>
                                <label className="block text-xs font-medium text-slate-500 mb-1">Remarks</label>
                                <div className="flex space-x-2">
                                    <input
                                        type="text"
                                        className="flex-1 p-2 border rounded dark:bg-slate-900 dark:border-slate-600"
                                        value={formData.remarks || ''}
                                        onChange={e => handleChange('remarks', e.target.value)}
                                    />
                                    <button
                                        className="px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 flex items-center space-x-1"
                                        title="Upload Document"
                                    >
                                        <Upload className="w-4 h-4" />
                                        <span className="text-xs">Upload</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full text-slate-400 mt-20">
                            <p>Select a coupon entry to edit or click + to add new.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CouponEntry;
