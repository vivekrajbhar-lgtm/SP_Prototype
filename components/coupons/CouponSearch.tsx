import React, { useState } from 'react';
import { Search, RotateCcw, Download } from 'lucide-react';
import { CouponSearchData, Status } from '../../types';

interface CouponSearchProps {
    data: CouponSearchData[];
    products?: any[];
    assets?: any[];
}

const CouponSearch: React.FC<CouponSearchProps> = ({ data = [], products = [], assets = [] }) => {
    const safeProducts = products || [];
    const safeAssets = assets || [];
    const safeData = data || [];

    const [filters, setFilters] = useState({
        productCode: '',
        underlying: '',
        optionType: '',
        status: ''
    });

    const optionTypes = Array.from(new Set(safeProducts.map(p => p?.optionType).filter(Boolean)));


    const handleFilterChange = (field: string, value: string) => {
        setFilters(prev => ({ ...prev, [field]: value }));
    };

    const handleReset = () => {
        setFilters({
            productCode: '',
            underlying: '',
            optionType: '',
            status: ''
        });
    };

    const filteredData = safeData.filter(item => {
        return (
            (!filters.productCode || item?.product?.toLowerCase().includes(filters?.productCode?.toLowerCase())) &&
            (!filters.underlying || item?.underlying?.toLowerCase().includes(filters?.underlying?.toLowerCase())) &&
            (!filters.optionType || item?.optionType?.toLowerCase().includes(filters?.optionType?.toLowerCase())) &&
            (!filters.status || item?.status === filters.status)
        );
    });


    return (
        <div className="p-6">
            <h2 className="text-2xl font-bold text-orange-500 mb-6">Coupon Search</h2>

            {/* Filters */}
            <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 mb-6">
                <div className="grid grid-cols-4 gap-4 mb-4">
                    <div>
                        <label className="block text-xs font-medium text-slate-500 mb-1">Product Code</label>
                        <select
                            className="w-full p-2 border rounded text-sm dark:bg-slate-900 dark:border-slate-600"
                            value={filters.productCode}
                            onChange={e => handleFilterChange('productCode', e.target.value)}
                        >
                            <option value="">Select</option>
                            {safeProducts.map(p => (
                                <option key={p.id} value={p.productCode}>{p.productCode}</option>
                            ))}

                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-slate-500 mb-1">Underlying</label>
                        <select
                            className="w-full p-2 border rounded text-sm dark:bg-slate-900 dark:border-slate-600"
                            value={filters.underlying}
                            onChange={e => handleFilterChange('underlying', e.target.value)}
                        >
                            <option value="">Select</option>
                            {safeAssets.map(a => (
                                <option key={a.id} value={a.name}>{a.name}</option>
                            ))}

                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-slate-500 mb-1">Option Type</label>
                        <select
                            className="w-full p-2 border rounded text-sm dark:bg-slate-900 dark:border-slate-600"
                            value={filters.optionType}
                            onChange={e => handleFilterChange('optionType', e.target.value)}
                        >
                            <option value="">Select</option>
                            {optionTypes.map(ot => (
                                <option key={ot} value={ot}>{ot}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-slate-500 mb-1">Status</label>
                        <select className="w-full p-2 border rounded text-sm dark:bg-slate-900 dark:border-slate-600"
                            value={filters.status} onChange={e => handleFilterChange('status', e.target.value)}>
                            <option value="">Select</option>
                            <option value={Status.ACTIVE}>Active</option>
                            <option value={Status.INACTIVE}>Inactive</option>
                        </select>
                    </div>
                </div>
                <div className="flex justify-center space-x-2">
                    <button className="flex items-center px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-medium text-sm">
                        <Search className="w-4 h-4 mr-2" /> SEARCH
                    </button>
                    <button onClick={handleReset} className="flex items-center px-6 py-2 bg-slate-500 text-white rounded hover:bg-slate-600 font-medium text-sm">
                        <RotateCcw className="w-4 h-4 mr-2" /> RESET
                    </button>
                </div>
            </div>

            {/* Grid */}
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
                <div className="bg-slate-50 dark:bg-slate-700 px-4 py-2 border-b border-slate-200 dark:border-slate-600 flex justify-between items-center">
                    <span className="font-semibold text-sm text-slate-700 dark:text-slate-200">Coupon Entries</span>
                    <button className="text-blue-600 hover:text-blue-800"><Download className="w-4 h-4" /></button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left whitespace-nowrap">
                        <thead className="bg-slate-100 dark:bg-slate-900 text-slate-500 font-medium">
                            <tr>
                                <th className="p-3 border-b dark:border-slate-700">Product</th>
                                <th className="p-3 border-b dark:border-slate-700">Underlying</th>
                                <th className="p-3 border-b dark:border-slate-700">Option Type</th>
                                <th className="p-3 border-b dark:border-slate-700">Payoff</th>
                                <th className="p-3 border-b dark:border-slate-700">System Payoff</th>
                                <th className="p-3 border-b dark:border-slate-700">IRR (%)</th>
                                <th className="p-3 border-b dark:border-slate-700">Early Redemption Date</th>
                                <th className="p-3 border-b dark:border-slate-700">Discount Rate (%)</th>
                                <th className="p-3 border-b dark:border-slate-700">Discounted Entries</th>
                                <th className="p-3 border-b dark:border-slate-700">Days</th>
                                <th className="p-3 border-b dark:border-slate-700">Rate (%)</th>
                                <th className="p-3 border-b dark:border-slate-700">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                            {filteredData.length > 0 ? (
                                filteredData.map((item) => (
                                    <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-800">
                                        <td className="p-3">{item.product}</td>
                                        <td className="p-3">{item.underlying}</td>
                                        <td className="p-3">{item.optionType}</td>
                                        <td className="p-3">{item.payoff}</td>
                                        <td className="p-3">{item.systemPayoff}</td>
                                        <td className="p-3">{item.irr}</td>
                                        <td className="p-3">{item.earlyRedemptionDate}</td>
                                        <td className="p-3">{item.discountRate}</td>
                                        <td className="p-3">{item.discountedEntries}</td>
                                        <td className="p-3">{item.days}</td>
                                        <td className="p-3">{item.rate}</td>
                                        <td className="p-3">
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${item.status === Status.ACTIVE ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                {item.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={12} className="p-8 text-center text-slate-400">No records found</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default CouponSearch;
