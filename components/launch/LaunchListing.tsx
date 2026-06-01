import React, { useState } from 'react';
import { Plus, Search, Trash2, Save } from 'lucide-react';
import { LaunchListingData, Status, Issuer, Product } from '../../types';

interface LaunchListingProps {
    data: LaunchListingData[];
    onSave: (data: Partial<LaunchListingData>) => void;
    onDelete: (id: string) => void;
    issuers: Issuer[];
    products: Product[];
}

const LaunchListing: React.FC<LaunchListingProps> = ({ data = [], onSave, onDelete, issuers = [], products = [] }) => {
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [formData, setFormData] = useState<Partial<LaunchListingData>>({});
    const [isEditing, setIsEditing] = useState(false);

    const handleSelect = (item: LaunchListingData) => {
        setSelectedId(item.id);
        setFormData({ ...item });
        setIsEditing(true);
    };

    const handleAddNew = () => {
        setSelectedId('NEW');
        setFormData({
            status: Status.ACTIVE,
            entity: 'NWIL',
            exchange: 'BSE',
            furtherIssuancesAllowed: false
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

    const handleChange = (field: keyof LaunchListingData, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const filteredData = data.filter(item =>
        item.isin?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.entity?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="flex h-[calc(100vh-150px)] bg-slate-50 dark:bg-slate-900 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 shadow-sm">
            {/* Sidebar List */}
            <div className="w-1/4 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 flex flex-col">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-800">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">Listing</span>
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
                            <div className="font-medium text-slate-900 dark:text-slate-200">{item.isin || 'Unknown ISIN'}</div>
                            <div className="text-xs text-slate-400">{item.exchange}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Main Content Form */}
            <div className="flex-1 bg-white dark:bg-slate-800 flex flex-col overflow-y-auto">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center sticky top-0 bg-white dark:bg-slate-800 z-10 h-[65px]">
                    <h2 className="text-lg font-semibold text-red-500">Listing</h2>
                    {isEditing && (
                        <div className="flex space-x-2">
                            {selectedId !== 'NEW' && <button onClick={handleDeleteLocal} className="px-3 py-1.5 text-sm text-red-600 border border-red-200 rounded hover:bg-red-50"><Trash2 className="w-4 h-4 inline" /> Delete</button>}
                            <button onClick={handleSaveLocal} className="px-3 py-1.5 text-sm text-white bg-blue-600 rounded hover:bg-blue-700"><Save className="w-4 h-4 inline" /> Save</button>
                        </div>
                    )}
                </div>

                <div className="p-8 max-w-6xl space-y-8">
                    {isEditing ? (
                        <div className="grid grid-cols-2 gap-x-12 gap-y-6">
                            {/* Left Column */}
                            <div className="space-y-4">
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
                                <div><label className="block text-xs font-medium text-slate-500 mb-1">Temp ISIN</label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600" value={formData.tempIsin || ''} onChange={e => handleChange('tempIsin', e.target.value)} /></div>
                                <div><label className="block text-xs font-medium text-slate-500 mb-1">Scrip Id</label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600" value={formData.scripId || ''} onChange={e => handleChange('scripId', e.target.value)} /></div>
                                <div><label className="block text-xs font-medium text-slate-500 mb-1">Allotment Date</label><input type="date" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600" value={formData.allotmentDate || ''} onChange={e => handleChange('allotmentDate', e.target.value)} /></div>
                            </div>

                            {/* Right Column */}
                            <div className="space-y-4">
                                <div className="flex items-center gap-4">
                                    <div className="flex-1"><label className="block text-xs font-medium text-slate-500 mb-1">Issuance <span className="text-red-500">*</span></label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600" value={formData.issuance || ''} onChange={e => handleChange('issuance', e.target.value)} /></div>
                                    <div className="mt-6"><label className="flex items-center text-sm"><input type="checkbox" className="mr-2" checked={formData.furtherIssuancesAllowed || false} onChange={e => handleChange('furtherIssuancesAllowed', e.target.checked)} /> Further Issuances Allowed</label></div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div><label className="block text-xs font-medium text-slate-500 mb-1">Listing Date</label><input type="date" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600" value={formData.listingDate || ''} onChange={e => handleChange('listingDate', e.target.value)} /></div>
                                    <div><label className="block text-xs font-medium text-slate-500 mb-1">Exchange</label><select className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600" value={formData.exchange || ''} onChange={e => handleChange('exchange', e.target.value)}><option value="BSE">BSE</option><option value="NSE">NSE</option></select></div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div><label className="block text-xs font-medium text-slate-500 mb-1">Group</label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600" value={formData.group || ''} onChange={e => handleChange('group', e.target.value)} /></div>
                                    <div><label className="block text-xs font-medium text-slate-500 mb-1">Symbol</label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600" value={formData.symbol || ''} onChange={e => handleChange('symbol', e.target.value)} /></div>
                                </div>
                                <div><label className="block text-xs font-medium text-slate-500 mb-1">Redemption Date</label><input type="date" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600" value={formData.redemptionDate || ''} onChange={e => handleChange('redemptionDate', e.target.value)} /></div>
                            </div>

                            {/* Full Width Fields */}
                            <div className="col-span-2 grid grid-cols-2 gap-12">
                                <div><label className="block text-xs font-medium text-slate-500 mb-1">ISIN</label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600" value={formData.isin || ''} onChange={e => handleChange('isin', e.target.value)} /></div>
                                <div><label className="block text-xs font-medium text-slate-500 mb-1">Link For Updation</label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600" value={formData.linkForUpdation || ''} onChange={e => handleChange('linkForUpdation', e.target.value)} /></div>
                            </div>
                            <div className="col-span-2 grid grid-cols-2 gap-12">
                                <div></div> {/* Empty Left */}
                                <div><label className="block text-xs font-medium text-slate-500 mb-1">Series</label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600" value={formData.series || ''} onChange={e => handleChange('series', e.target.value)} /></div>
                            </div>

                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full text-slate-400 mt-20">
                            <p>Select a listing record to edit or click + to add new.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default LaunchListing;
