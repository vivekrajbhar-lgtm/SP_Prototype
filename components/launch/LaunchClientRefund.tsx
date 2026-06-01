import React, { useState } from 'react';
import { Plus, Search, Trash2, Save, Edit2 } from 'lucide-react';
import { LaunchClientRefundData, Status, RefundDetail, Product } from '../../types';

interface LaunchClientRefundProps {
    data: LaunchClientRefundData[];
    onSave: (data: Partial<LaunchClientRefundData>) => void;
    onDelete: (id: string) => void;
    products: Product[];
}

const LaunchClientRefund: React.FC<LaunchClientRefundProps> = ({ data = [], onSave, onDelete, products = [] }) => {
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [formData, setFormData] = useState<Partial<LaunchClientRefundData>>({});
    const [isEditing, setIsEditing] = useState(false);

    const handleSelect = (item: LaunchClientRefundData) => {
        setSelectedId(item.id);
        setFormData({ ...item });
        setIsEditing(true);
    };

    const handleAddNew = () => {
        setSelectedId('NEW');
        setFormData({
            status: Status.ACTIVE,
            productCode: '',
            refundDetails: []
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

    const handleChange = (field: keyof LaunchClientRefundData, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));

        // Auto-fetch details when product code is selected
        if (field === 'productCode' && value) {
            // Simulate auto-fetching refund details based on product code
            // In a real app, this would call an API
            const mockDetails: RefundDetail[] = [
                {
                    id: 'AUTO1',
                    subscriptionOrderId: `SUB-${value}-001`,
                    clientCode: 'CLI001',
                    clientName: 'Auto Client',
                    distributorCode: 'DIST001',
                    distributorName: 'Auto Distributor',
                    applicationAmount: '500000',
                    debentures: '500',
                    effectiveIssuePrice: '1000',
                    allotmentValue: '500000',
                    refundAmount: '0',
                    refundUtr: '',
                    bankName: 'HDFC Bank',
                    accountNumber: '1234567890',
                    ifsc: 'HDFC0001',
                    status: Status.ACTIVE
                }
            ];
            setFormData(prev => ({ ...prev, refundDetails: mockDetails }));
        }
    };

    // Quick Add Detail (just simulating rows for now since manual entry UI wasn't explicitly detailed in main view, 
    // but the grid exists. We'll add a dummy row adder for function.)
    const handleAddDummyDetail = () => {
        const newDetail: RefundDetail = {
            id: Date.now().toString(),
            subscriptionOrderId: 'SUB' + Math.floor(Math.random() * 1000),
            clientCode: 'CLI001',
            clientName: 'Test Client',
            distributorCode: 'DIST001',
            distributorName: 'Test Distributor',
            applicationAmount: '100000',
            debentures: '100',
            effectiveIssuePrice: '1000',
            allotmentValue: '100000',
            refundAmount: '0',
            refundUtr: '',
            bankName: 'Dummy Bank',
            accountNumber: '1234567890',
            ifsc: 'DUMMY001',
            status: Status.ACTIVE
        };
        handleChange('refundDetails', [...(formData.refundDetails || []), newDetail]);
    };

    const handleRemoveDetail = (id: string) => {
        const updated = (formData.refundDetails || []).filter(d => d.id !== id);
        handleChange('refundDetails', updated);
    };

    const filteredData = data.filter(item =>
        item.productCode?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="flex h-[calc(100vh-150px)] bg-slate-50 dark:bg-slate-900 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 shadow-sm">
            {/* Sidebar List */}
            <div className="w-1/4 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 flex flex-col">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-800">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">Client Refunds</span>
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
                        </div>
                    ))}
                </div>
            </div>

            {/* Main Content Form */}
            <div className="flex-1 bg-white dark:bg-slate-800 flex flex-col overflow-y-auto relative">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center sticky top-0 bg-white dark:bg-slate-800 z-10 h-[65px]">
                    <h2 className="text-lg font-semibold text-red-500">Client Refund</h2>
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
                            <div>
                                <label className="block text-xs font-medium text-slate-500 mb-1">Product Code</label>
                                <select
                                    className="w-1/3 p-2 border rounded dark:bg-slate-900 dark:border-slate-600"
                                    value={formData.productCode || ''}
                                    onChange={e => handleChange('productCode', e.target.value)}
                                >
                                    <option value="">Select Product</option>
                                    {products.map(p => <option key={p.id} value={p.productCode}>{p.productCode}</option>)}
                                </select>
                            </div>

                            {/* Refund Details Grid - No Add Button, Auto-populated */}
                            <div className="mt-6">
                                <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">Refund Details (Auto-fetched)</h3>
                                <div className="border rounded-lg overflow-hidden dark:border-slate-700 overflow-x-auto">
                                    <table className="w-full text-sm text-left whitespace-nowrap">
                                        <thead className="bg-slate-100 dark:bg-slate-900 text-slate-500">
                                            <tr>
                                                <th className="p-3">Subscription Order ID</th>
                                                <th className="p-3">Client Code</th>
                                                <th className="p-3">Client Name</th>
                                                <th className="p-3">Distributor Code</th>
                                                <th className="p-3">Distributor Name</th>
                                                <th className="p-3">Application Amount</th>
                                                <th className="p-3">Debentures</th>
                                                <th className="p-3">Effective Issue Price</th>
                                                <th className="p-3">Allotment Value</th>
                                                <th className="p-3">Refund Amount</th>
                                                <th className="p-3">Refund UTR</th>
                                                <th className="p-3 w-10"></th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                                            {(formData.refundDetails || []).length > 0 ? (
                                                formData.refundDetails?.map((detail) => (
                                                    <tr key={detail.id} className="hover:bg-slate-50 dark:hover:bg-slate-800">
                                                        <td className="p-3">{detail.subscriptionOrderId}</td>
                                                        <td className="p-3">{detail.clientCode}</td>
                                                        <td className="p-3">{detail.clientName}</td>
                                                        <td className="p-3">{detail.distributorCode}</td>
                                                        <td className="p-3">{detail.distributorName}</td>
                                                        <td className="p-3">{detail.applicationAmount}</td>
                                                        <td className="p-3">{detail.debentures}</td>
                                                        <td className="p-3">{detail.effectiveIssuePrice}</td>
                                                        <td className="p-3">{detail.allotmentValue}</td>
                                                        <td className="p-3">{detail.refundAmount}</td>
                                                        <td className="p-3">{detail.refundUtr}</td>
                                                        <td className="p-3">
                                                            <button onClick={() => handleRemoveDetail(detail.id)} className="text-red-500 hover:text-red-700"><Trash2 className="w-4 h-4" /></button>
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan={12} className="p-8 text-center text-slate-400">No data to display.</td>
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
            </div>
        </div>
    );
};

export default LaunchClientRefund;
