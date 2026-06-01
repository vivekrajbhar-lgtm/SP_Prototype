import React, { useState, useEffect, useMemo } from 'react';
import { Plus, Search, Trash2, Save, X } from 'lucide-react';
import { FixingLevelData, MarketDataMapping, ProductObservation, Status, ContractMapping, InitialFixingLevel, FinalFixingLevel, ObservationLevel, UnderlyingAsset } from '../../types';

interface FixingLevelMasterProps {
    fixingLevels: FixingLevelData[];
    onSaveFixingLevel: (data: Partial<FixingLevelData>) => void;
    marketDataMappings: MarketDataMapping[];
    onSaveMarketDataMapping: (data: Partial<MarketDataMapping>) => void;
    productObservations: ProductObservation[];
    onSaveProductObservation: (data: Partial<ProductObservation>) => void;
    activeTab: string;
    assets: UnderlyingAsset[];
}

export const FixingLevelMaster: React.FC<FixingLevelMasterProps> = ({
    fixingLevels = [],
    onSaveFixingLevel,
    marketDataMappings = [],
    onSaveMarketDataMapping,
    productObservations = [],
    onSaveProductObservation,
    activeTab,
    assets = []
}) => {
    const [currentTab, setCurrentTab] = useState(activeTab || 'fixingLevel');
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [isEditing, setIsEditing] = useState(false);

    // Sync tab with prop if it changes
    useEffect(() => {
        if (activeTab) {
            if (activeTab === 'search') setCurrentTab('fixingLevel');
            else setCurrentTab(activeTab);
        }
    }, [activeTab]);

    // Get current data based on tab
    const getCurrentData = () => {
        switch (currentTab) {
            case 'marketData':
                return marketDataMappings;
            case 'observation':
                return productObservations;
            case 'fixingLevel':
            default:
                return fixingLevels;
        }
    };

    const filteredData = useMemo(() => {
        const data = getCurrentData();
        if (!searchTerm) return data;
        return data.filter((item: any) =>
            Object.values(item).some(val =>
                String(val).toLowerCase().includes(searchTerm.toLowerCase())
            )
        );
    }, [currentTab, searchTerm, fixingLevels, marketDataMappings, productObservations]);

    const handleSelect = (item: any) => {
        setSelectedId(item.id);
        setIsEditing(true);
    };

    const handleAddNew = () => {
        setSelectedId('NEW');
        setIsEditing(true);
    };

    const handleClose = () => {
        setIsEditing(false);
        setSelectedId(null);
    };

    const renderSidebarItem = (item: any) => {
        let primaryText = '';
        let secondaryText = '';

        if (currentTab === 'fixingLevel') {
            primaryText = item.underlying || 'Unknown';
            secondaryText = item.valueDate || '';
        } else if (currentTab === 'marketData') {
            primaryText = item.underlying || 'Unknown';
            secondaryText = `${item.contractMapping?.length || 0} mappings`;
        } else if (currentTab === 'observation') {
            primaryText = item.productCode || 'Unknown';
            secondaryText = item.underlying || '';
        }

        return (
            <div
                key={item.id}
                onClick={() => handleSelect(item)}
                className={`px-4 py-3 cursor-pointer border-l-4 transition-colors ${selectedId === item.id
                    ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-500'
                    : 'border-transparent hover:bg-slate-50 dark:hover:bg-slate-700/50'
                    }`}
            >
                <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-medium text-blue-600 dark:text-blue-400 truncate">
                        {primaryText}
                    </p>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                    {secondaryText}
                </p>
            </div>
        );
    };

    const renderContent = () => {
        if (activeTab === 'search') {
            return <FixingLevelSearchView data={fixingLevels} />;
        }

        if (!isEditing) {
            return (
                <div className="flex flex-col items-center justify-center h-full text-slate-400 mt-20">
                    <p>Select an item to view/edit or click + to add new.</p>
                </div>
            );
        }

        switch (currentTab) {
            case 'marketData':
                return <MarketDataMappingForm selectedId={selectedId} data={marketDataMappings} onSave={onSaveMarketDataMapping} onClose={handleClose} assets={assets} />;
            case 'observation':
                return <ProductObservationForm selectedId={selectedId} data={productObservations} onSave={onSaveProductObservation} onClose={handleClose} assets={assets} />;
            case 'search':
                return <FixingLevelSearchView data={fixingLevels} />;
            case 'fixingLevel':
            default:
                return <FixingLevelForm selectedId={selectedId} data={fixingLevels} onSave={onSaveFixingLevel} onClose={handleClose} assets={assets} />;
        }
    };

    if (activeTab === 'search') {
        return <FixingLevelSearchView data={fixingLevels} />;
    }

    return (
        <div className="flex h-[calc(100vh-150px)] bg-slate-50 dark:bg-slate-900 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 shadow-sm">
            {/* Sidebar */}
            <div className="w-80 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 flex flex-col">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-800">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">
                        {currentTab === 'fixingLevel' ? 'Fixing Level Entry' :
                            currentTab === 'search' ? 'Fixing Level Search' :
                                currentTab === 'marketData' ? 'Market Data Mapping' :
                                    'Product Observation'}
                    </span>
                    <button onClick={handleAddNew} className="p-1.5 bg-blue-100 text-blue-600 rounded hover:bg-blue-200 dark:bg-blue-900 dark:text-blue-300 transition">
                        <Plus className="w-4 h-4" />
                    </button>
                </div>

                {/* View Selector Dropdown */}
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
                    <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">View</label>
                    <select
                        value={currentTab}
                        onChange={(e) => setCurrentTab(e.target.value)}
                        className="w-full p-2 text-sm border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                    >
                        <option value="fixingLevel">Fixing Level Entry</option>
                        <option value="search">Fixing Level Search</option>
                        <option value="marketData">Market Data Mapping</option>
                        <option value="observation">Product Observation</option>
                    </select>
                </div>

                {/* Search */}
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                        <input
                            type="text"
                            placeholder="Search..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-9 pr-4 py-2 text-sm border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>
                </div>

                {/* List */}
                <div className="flex-1 overflow-y-auto">
                    {filteredData.length > 0 ? (
                        <div className="divide-y divide-slate-200 dark:divide-slate-700">
                            {filteredData.map(renderSidebarItem)}
                        </div>
                    ) : (
                        <div className="p-4 text-center text-sm text-slate-500 dark:text-slate-400">
                            No items found.
                        </div>
                    )}
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 bg-white dark:bg-slate-800 flex flex-col overflow-y-auto">
                {renderContent()}
            </div>
        </div >
    );
};

// --- Sub-Forms ---

const FixingLevelForm = ({ selectedId, data, onSave, onClose, assets }: any) => {
    const selected = selectedId === 'NEW' ? {} : data.find((d: any) => d.id === selectedId) || {};
    const [formData, setFormData] = useState(selected);

    useEffect(() => {
        setFormData(selectedId === 'NEW' ? { underlying: '', valueDate: new Date().toISOString().split('T')[0], level: 0 } : selected);
    }, [selectedId]);

    const handleSave = () => {
        onSave(formData);
        onClose();
    };

    return (
        <>
            <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center sticky top-0 bg-white dark:bg-slate-800 z-10">
                <h2 className="text-lg font-semibold text-slate-800 dark:text-white">Fixing Level Entry</h2>
                <div className="flex gap-2">
                    <button onClick={onClose} className="px-3 py-1.5 text-sm border border-slate-300 dark:border-slate-600 rounded hover:bg-slate-50 dark:hover:bg-slate-700">
                        <X className="w-4 h-4 inline" /> Cancel
                    </button>
                    <button onClick={handleSave} className="px-3 py-1.5 text-sm text-white bg-blue-600 rounded hover:bg-blue-700">
                        <Save className="w-4 h-4 inline" /> Save
                    </button>
                </div>
            </div>
            <div className="p-8 space-y-4 max-w-2xl">
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Underlying <span className="text-red-500">*</span></label>
                    <select className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded dark:bg-slate-900 dark:text-white" value={formData.underlying || ''} onChange={e => setFormData({ ...formData, underlying: e.target.value })}>
                        <option value="">Select Underlying</option>
                        {assets?.map((asset: any) => (
                            <option key={asset.id} value={asset.name}>{asset.name}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Value Date <span className="text-red-500">*</span></label>
                    <input type="date" className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded dark:bg-slate-900 dark:text-white" value={formData.valueDate || ''} onChange={e => setFormData({ ...formData, valueDate: e.target.value })} />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Level <span className="text-red-500">*</span></label>
                    <input type="number" step="0.01" className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded dark:bg-slate-900 dark:text-white" value={formData.level || 0} onChange={e => setFormData({ ...formData, level: parseFloat(e.target.value) })} />
                </div>
            </div>
        </>
    );
};

const MarketDataMappingForm = ({ selectedId, data, onSave, onClose, assets }: any) => {
    const selected = selectedId === 'NEW' ? {} : data.find((d: any) => d.id === selectedId) || {};
    const [formData, setFormData] = useState(selected);

    useEffect(() => {
        setFormData(selectedId === 'NEW' ? { underlying: '', contractMapping: [] } : selected);
    }, [selectedId]);

    const addContract = () => {
        setFormData({ ...formData, contractMapping: [...(formData.contractMapping || []), { dataSource: '', instrumentSummary: '' }] });
    };

    const updateContract = (index: number, field: string, value: string) => {
        const updated = [...(formData.contractMapping || [])];
        updated[index] = { ...updated[index], [field]: value };
        setFormData({ ...formData, contractMapping: updated });
    };

    const removeContract = (index: number) => {
        const updated = [...(formData.contractMapping || [])];
        updated.splice(index, 1);
        setFormData({ ...formData, contractMapping: updated });
    };

    return (
        <>
            <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center sticky top-0 bg-white dark:bg-slate-800 z-10">
                <h2 className="text-lg font-semibold text-slate-800 dark:text-white">Market Data Mapping</h2>
                <div className="flex gap-2">
                    <button onClick={onClose} className="px-3 py-1.5 text-sm border border-slate-300 dark:border-slate-600 rounded hover:bg-slate-50 dark:hover:bg-slate-700">
                        <X className="w-4 h-4 inline" /> Cancel
                    </button>
                    <button onClick={() => { onSave(formData); onClose(); }} className="px-3 py-1.5 text-sm text-white bg-blue-600 rounded hover:bg-blue-700">
                        <Save className="w-4 h-4 inline" /> Save
                    </button>
                </div>
            </div>
            <div className="p-8 space-y-4 max-w-3xl">
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Underlying <span className="text-red-500">*</span></label>
                    <select className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded dark:bg-slate-900 dark:text-white" value={formData.underlying || ''} onChange={e => setFormData({ ...formData, underlying: e.target.value })}>
                        <option value="">Select Underlying</option>
                        {assets?.map((asset: any) => (
                            <option key={asset.id} value={asset.name}>{asset.name}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <div className="flex justify-between items-center mb-2">
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Contract Mappings</label>
                        <button onClick={addContract} type="button" className="text-blue-500 text-sm hover:underline flex items-center gap-1">
                            <Plus className="w-4 h-4" /> Add Mapping
                        </button>
                    </div>
                    <div className="space-y-2">
                        {formData.contractMapping?.map((cm: any, idx: number) => (
                            <div key={idx} className="flex gap-2 items-center">
                                <input placeholder="Data Source" className="flex-1 p-2 border border-slate-300 dark:border-slate-600 rounded dark:bg-slate-900 dark:text-white text-sm" value={cm.dataSource} onChange={e => updateContract(idx, 'dataSource', e.target.value)} />
                                <input placeholder="Instrument Summary" className="flex-1 p-2 border border-slate-300 dark:border-slate-600 rounded dark:bg-slate-900 dark:text-white text-sm" value={cm.instrumentSummary} onChange={e => updateContract(idx, 'instrumentSummary', e.target.value)} />
                                <button onClick={() => removeContract(idx)} className="text-red-500 p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded">
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
};

const ProductObservationForm = ({ selectedId, data, onSave, onClose, assets }: any) => {
    const selected = selectedId === 'NEW' ? {} : data.find((d: any) => d.id === selectedId) || {};
    const [formData, setFormData] = useState(selected);

    useEffect(() => {
        setFormData(selectedId === 'NEW' ? { productCode: '', underlying: '', initialFixingLevels: [], finalFixingLevels: [], observationLevels: [] } : selected);
    }, [selectedId]);

    const handleAddInitial = () => {
        setFormData({ ...formData, initialFixingLevels: [...(formData.initialFixingLevels || []), { date: '', level: 0 }] });
    };

    const handleAddFinal = () => {
        setFormData({ ...formData, finalFixingLevels: [...(formData.finalFixingLevels || []), { date: '', level: 0 }] });
    };

    const updateInitial = (axis: number, field: string, value: string | number) => {
        const updated = [...(formData.initialFixingLevels || [])];
        updated[axis] = { ...updated[axis], [field]: value };
        setFormData({ ...formData, initialFixingLevels: updated });
    };

    const updateFinal = (axis: number, field: string, value: string | number) => {
        const updated = [...(formData.finalFixingLevels || [])];
        updated[axis] = { ...updated[axis], [field]: value };
        setFormData({ ...formData, finalFixingLevels: updated });
    };

    const removeInitial = (idx: number) => {
        const updated = [...(formData.initialFixingLevels || [])];
        updated.splice(idx, 1);
        setFormData({ ...formData, initialFixingLevels: updated });
    };

    const removeFinal = (idx: number) => {
        const updated = [...(formData.finalFixingLevels || [])];
        updated.splice(idx, 1);
        setFormData({ ...formData, finalFixingLevels: updated });
    };

    return (
        <>
            <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center sticky top-0 bg-white dark:bg-slate-800 z-10">
                <h2 className="text-lg font-semibold text-slate-800 dark:text-white">Product Observation</h2>
                <div className="flex gap-2">
                    <button onClick={onClose} className="px-3 py-1.5 text-sm border border-slate-300 dark:border-slate-600 rounded hover:bg-slate-50 dark:hover:bg-slate-700">
                        <X className="w-4 h-4 inline" /> Cancel
                    </button>
                    <button onClick={() => { onSave(formData); onClose(); }} className="px-3 py-1.5 text-sm text-white bg-blue-600 rounded hover:bg-blue-700">
                        <Save className="w-4 h-4 inline" /> Save
                    </button>
                </div>
            </div>
            <div className="p-8 space-y-6 max-w-4xl">
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Product Code <span className="text-red-500">*</span></label>
                        <select className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded dark:bg-slate-900 dark:text-white" value={formData.productCode || ''} onChange={e => setFormData({ ...formData, productCode: e.target.value })}>
                            <option value="">Select Product Code</option>
                            <option value="PRD001">PRD001</option>
                            <option value="PRD002">PRD002</option>
                            <option value="PRD003">PRD003</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Underlying <span className="text-red-500">*</span></label>
                        <select className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded dark:bg-slate-900 dark:text-white" value={formData.underlying || ''} onChange={e => setFormData({ ...formData, underlying: e.target.value })}>
                            <option value="">Select Underlying</option>
                            {assets?.map((asset: any) => (
                                <option key={asset.id} value={asset.name}>{asset.name}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Initial Fixing Table */}
                    <div className="border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
                        <div className="bg-slate-50 dark:bg-slate-800 p-3 flex justify-between items-center border-b border-slate-200 dark:border-slate-700">
                            <h4 className="font-medium text-slate-700 dark:text-slate-200">Initial Fixing Levels</h4>
                            <button onClick={handleAddInitial} type="button" className="text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 p-1 rounded"><Plus className="w-4 h-4" /></button>
                        </div>
                        <table className="w-full text-sm">
                            <thead className="bg-slate-50 dark:bg-slate-700">
                                <tr>
                                    <th className="p-2 text-left text-xs font-semibold text-slate-500 dark:text-slate-400">Date</th>
                                    <th className="p-2 text-left text-xs font-semibold text-slate-500 dark:text-slate-400">Level</th>
                                    <th className="p-2 w-10"></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                                {formData.initialFixingLevels?.map((item: any, idx: number) => (
                                    <tr key={idx}>
                                        <td className="p-2"><input type="date" className="w-full bg-transparent border-slate-300 dark:border-slate-600 rounded p-1 text-xs" value={item.date} onChange={e => updateInitial(idx, 'date', e.target.value)} /></td>
                                        <td className="p-2"><input type="number" step="0.01" className="w-full bg-transparent border-slate-300 dark:border-slate-600 rounded p-1 text-xs" value={item.level} onChange={e => updateInitial(idx, 'level', parseFloat(e.target.value))} /></td>
                                        <td className="p-2 text-center"><button onClick={() => removeInitial(idx)} className="text-red-400 hover:text-red-600"><Trash2 className="w-3 h-3" /></button></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Final Fixing Table */}
                    <div className="border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
                        <div className="bg-slate-50 dark:bg-slate-800 p-3 flex justify-between items-center border-b border-slate-200 dark:border-slate-700">
                            <h4 className="font-medium text-slate-700 dark:text-slate-200">Final Fixing Levels</h4>
                            <button onClick={handleAddFinal} type="button" className="text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 p-1 rounded"><Plus className="w-4 h-4" /></button>
                        </div>
                        <table className="w-full text-sm">
                            <thead className="bg-slate-50 dark:bg-slate-700">
                                <tr>
                                    <th className="p-2 text-left text-xs font-semibold text-slate-500 dark:text-slate-400">Date</th>
                                    <th className="p-2 text-left text-xs font-semibold text-slate-500 dark:text-slate-400">Level</th>
                                    <th className="p-2 w-10"></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                                {formData.finalFixingLevels?.map((item: any, idx: number) => (
                                    <tr key={idx}>
                                        <td className="p-2"><input type="date" className="w-full bg-transparent border-slate-300 dark:border-slate-600 rounded p-1 text-xs" value={item.date} onChange={e => updateFinal(idx, 'date', e.target.value)} /></td>
                                        <td className="p-2"><input type="number" step="0.01" className="w-full bg-transparent border-slate-300 dark:border-slate-600 rounded p-1 text-xs" value={item.level} onChange={e => updateFinal(idx, 'level', parseFloat(e.target.value))} /></td>
                                        <td className="p-2 text-center"><button onClick={() => removeFinal(idx)} className="text-red-400 hover:text-red-600"><Trash2 className="w-3 h-3" /></button></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    );
};

const FixingLevelSearchView = ({ data }: { data: FixingLevelData[] }) => {
    const [filters, setFilters] = useState({ underlying: '', dateFrom: '', dateTo: '' });

    const filteredData = useMemo(() => {
        return data.filter(item => {
            const matchesUnderlying = !filters.underlying || item.underlying?.toLowerCase().includes(filters.underlying.toLowerCase());
            const matchesDateFrom = !filters.dateFrom || item.valueDate >= filters.dateFrom;
            const matchesDateTo = !filters.dateTo || item.valueDate <= filters.dateTo;
            return matchesUnderlying && matchesDateFrom && matchesDateTo;
        });
    }, [data, filters]);

    const inputClass = "w-full p-2 border border-slate-300 dark:border-slate-600 rounded dark:bg-slate-900 dark:text-white text-sm focus:ring-blue-500 focus:border-blue-500";
    const labelClass = "block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1";

    return (
        <div className="flex flex-col h-full bg-slate-50 dark:bg-slate-900">
            {/* Search Header */}
            <div className="p-4 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 shadow-sm">
                <div className="flex items-center space-x-2 text-slate-500 mb-4 text-sm">
                    {/* Breadcrumbs if needed */}
                </div>

                <div className="grid grid-cols-4 gap-4 items-end">
                    <div>
                        <label className={labelClass}>Underlying</label>
                        <div className="relative">
                            <input type="text" className={inputClass} placeholder="Select Underlying..." value={filters.underlying} onChange={e => setFilters({ ...filters, underlying: e.target.value })} />
                            <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                        </div>
                    </div>
                    <div>
                        <label className={labelClass}>From Date</label>
                        <input type="date" className={inputClass} value={filters.dateFrom} onChange={e => setFilters({ ...filters, dateFrom: e.target.value })} />
                    </div>
                    <div>
                        <label className={labelClass}>To Date</label>
                        <input type="date" className={inputClass} value={filters.dateTo} onChange={e => setFilters({ ...filters, dateTo: e.target.value })} />
                    </div>
                    {/* Reset Button */}
                    <div>
                        <button onClick={() => setFilters({ underlying: '', dateFrom: '', dateTo: '' })} className="px-4 py-2 bg-slate-200 text-slate-700 rounded hover:bg-slate-300 text-sm">
                            Reset
                        </button>
                    </div>
                </div>
            </div>

            {/* Results Table */}
            <div className="flex-1 p-6 overflow-hidden">
                <div className="mb-2 font-semibold text-slate-700 dark:text-slate-200">Fixing Level Data</div>
                <div className="bg-white dark:bg-slate-800 rounded-lg shadow border border-slate-200 dark:border-slate-700 flex flex-col h-full">
                    <div className="flex-1 overflow-auto">
                        <table className="w-full text-sm text-left relative">
                            <thead className="bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-semibold sticky top-0 z-10 shadow-sm">
                                <tr>
                                    <th className="p-3 border-b border-slate-200 dark:border-slate-600 whitespace-nowrap">Underlying</th>
                                    <th className="p-3 border-b border-slate-200 dark:border-slate-600 whitespace-nowrap">Value Date</th>
                                    <th className="p-3 border-b border-slate-200 dark:border-slate-600 whitespace-nowrap">Level</th>
                                </tr>
                                {/* Search Row Mock */}
                                <tr className="bg-slate-50 dark:bg-slate-800">
                                    <th className="p-1 border-b dark:border-slate-600"><div className="relative"><Search className="absolute left-2 top-2 w-3 h-3 text-slate-400" /><input className="w-full pl-6 p-1 text-xs border rounded" placeholder="Search" /></div></th>
                                    <th className="p-1 border-b dark:border-slate-600"><div className="relative"><Search className="absolute left-2 top-2 w-3 h-3 text-slate-400" /><input className="w-full pl-6 p-1 text-xs border rounded" placeholder="Search" /></div></th>
                                    <th className="p-1 border-b dark:border-slate-600"><div className="relative"><Search className="absolute left-2 top-2 w-3 h-3 text-slate-400" /><input className="w-full pl-6 p-1 text-xs border rounded" placeholder="Search" /></div></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                                {filteredData.length > 0 ? (
                                    filteredData.map(item => (
                                        <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50">
                                            <td className="p-3 whitespace-nowrap">{item.underlying}</td>
                                            <td className="p-3 whitespace-nowrap">{item.valueDate}</td>
                                            <td className="p-3 whitespace-nowrap">{item.level}</td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={3} className="p-8 text-center text-slate-500 dark:text-slate-400 text-lg">
                                            No data to display.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};
