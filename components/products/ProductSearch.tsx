import React, { useMemo, useState } from 'react';
import { Product, ProductStatus, Issuer } from '../../types';
import { CheckCircleIcon, XIcon, EyeIcon } from '../icons';

interface IssuanceAcceptanceProps {
    products: Product[];
    issuers: Issuer[];
    onSaveProduct: (p: Partial<Product>) => void;
    onViewProduct: (p: Product) => void;
}

const StatusTag: React.FC<{ status: ProductStatus }> = ({ status }) => {
    const statusClasses: Record<ProductStatus, string> = {
        [ProductStatus.DRAFT]: "bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300",
        [ProductStatus.PENDING_APPROVAL]: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
        [ProductStatus.APPROVED]: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
        [ProductStatus.REJECTED]: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
        [ProductStatus.ISSUED]: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
        [ProductStatus.MATURED]: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300",
    };
    return <span className={`px-2.5 py-0.5 text-xs font-medium rounded-full ${statusClasses[status]}`}>{status}</span>;
}

// Approval levels configuration
const APPROVAL_LEVELS = [
    'Level 1',
    'Level 2',
    'Level 3',
    'Level 4',
    'Level 5',
    'Level 6',
    'Level 7'
];

// Smaller input and label classes
const inputClass = "block w-full text-xs rounded-md border border-slate-300 bg-white focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white px-2 py-1.5";
const labelClass = "block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1";

const ProductSearch: React.FC<IssuanceAcceptanceProps> = ({ products, issuers, onSaveProduct, onViewProduct }) => {
    // Search field states
    const [productCode, setProductCode] = useState('');
    const [issuerName, setIssuerName] = useState('');
    const [distributor, setDistributor] = useState('');
    const [underlying, setUnderlying] = useState('');
    const [issuerOpenDate, setIssuerOpenDate] = useState('');
    const [issuerCloseDate, setIssuerCloseDate] = useState('');
    const [productType, setProductType] = useState('');
    const [optionType, setOptionType] = useState('');
    const [allotmentDateFrom, setAllotmentDateFrom] = useState('');
    const [allotmentDateTo, setAllotmentDateTo] = useState('');
    const [finalFixingDateFrom, setFinalFixingDateFrom] = useState('');
    const [finalFixingDateTo, setFinalFixingDateTo] = useState('');
    const [listingStatus, setListingStatus] = useState('');
    const [termsheetType, setTermsheetType] = useState('');

    const handleReset = () => {
        setProductCode('');
        setIssuerName('');
        setDistributor('');
        setUnderlying('');
        setIssuerOpenDate('');
        setIssuerCloseDate('');
        setProductType('');
        setOptionType('');
        setAllotmentDateFrom('');
        setAllotmentDateTo('');
        setFinalFixingDateFrom('');
        setFinalFixingDateTo('');
        setListingStatus('');
        setTermsheetType('');
    };

    const handleExportToExcel = () => {
        alert('Export to Excel functionality will be implemented');
    };

    const filteredProducts = useMemo(() => {
        return products.filter(p => {
            // Filter by product code
            if (productCode && !p.productCode.toLowerCase().includes(productCode.toLowerCase())) {
                return false;
            }

            // Filter by issuer name
            if (issuerName) {
                const issuer = issuers.find(i => i.id === p.issuerId);
                if (!issuer || !issuer.name.toLowerCase().includes(issuerName.toLowerCase())) {
                    return false;
                }
            }

            // Filter by distributor (if available in product data)
            if (distributor && p.distributor && !p.distributor.toLowerCase().includes(distributor.toLowerCase())) {
                return false;
            }

            // Filter by underlying (if available in product data)
            if (underlying && p.underlying && !p.underlying.toLowerCase().includes(underlying.toLowerCase())) {
                return false;
            }

            // Filter by product type
            if (productType && p.productType !== productType) {
                return false;
            }

            // Filter by option type (if available in product data)
            if (optionType && p.optionType && p.optionType !== optionType) {
                return false;
            }

            // Filter by listing status (if available in product data)
            if (listingStatus && p.listingStatus && p.listingStatus !== listingStatus) {
                return false;
            }

            // Filter by termsheet type (if available in product data)
            if (termsheetType && p.termsheetType && p.termsheetType !== termsheetType) {
                return false;
            }

            // Date range filters can be added here when date fields are available in Product type

            return true;
        });
    }, [products, productCode, issuerName, distributor, underlying, productType, optionType, listingStatus, termsheetType, issuers]);

    const getIssuerName = (issuerId?: string) => {
        if (!issuerId) return 'N/A';
        return issuers.find(i => i.id === issuerId)?.name || 'Unknown Issuer';
    };
    return (
        <div className="space-y-4">
            <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100">Product Search Dashboard</h1>

            {/* Search Panel */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-4">
                <div className="flex items-center mb-3">
                    <svg className="w-4 h-4 mr-2 text-slate-600 dark:text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-100">Search Product</h2>
                </div>

                <div className="grid grid-cols-4 gap-3 mb-4">
                    {/* Row 1 */}
                    <div>
                        <label className={labelClass}>Product Code *</label>
                        <input
                            type="text"
                            className={inputClass}
                            value={productCode}
                            onChange={(e) => setProductCode(e.target.value)}
                            placeholder="Enter product code"
                        />
                    </div>
                    <div>
                        <label className={labelClass}>Issuer Name</label>
                        <input
                            type="text"
                            className={inputClass}
                            value={issuerName}
                            onChange={(e) => setIssuerName(e.target.value)}
                            placeholder="Search issuer"
                        />
                    </div>
                    <div>
                        <label className={labelClass}>Distributor</label>
                        <select className={inputClass} value={distributor} onChange={(e) => setDistributor(e.target.value)}>
                            <option value="">Select</option>
                            <option value="Distributor1">Distributor 1</option>
                            <option value="Distributor2">Distributor 2</option>
                        </select>
                    </div>
                    <div>
                        <label className={labelClass}>Underlying</label>
                        <select className={inputClass} value={underlying} onChange={(e) => setUnderlying(e.target.value)}>
                            <option value="">Select</option>
                            <option value="NIFTY">NIFTY</option>
                            <option value="BANKNIFTY">BANK NIFTY</option>
                        </select>
                    </div>

                    {/* Row 2 */}
                    <div>
                        <label className={labelClass}>Issuer Open Date</label>
                        <input
                            type="date"
                            className={inputClass}
                            value={issuerOpenDate}
                            onChange={(e) => setIssuerOpenDate(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className={labelClass}>Issuer Close Date</label>
                        <input
                            type="date"
                            className={inputClass}
                            value={issuerCloseDate}
                            onChange={(e) => setIssuerCloseDate(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className={labelClass}>Product Type</label>
                        <select className={inputClass} value={productType} onChange={(e) => setProductType(e.target.value)}>
                            <option value="">Select</option>
                            <option value="PPN">PPN</option>
                            <option value="Market Linked">Market Linked</option>
                        </select>
                    </div>
                    <div>
                        <label className={labelClass}>Option Type</label>
                        <select className={inputClass} value={optionType} onChange={(e) => setOptionType(e.target.value)}>
                            <option value="">Select</option>
                            <option value="Call">Call</option>
                            <option value="Put">Put</option>
                        </select>
                    </div>

                    {/* Row 3 */}
                    <div>
                        <label className={labelClass}>Allotment Date From</label>
                        <input
                            type="date"
                            className={inputClass}
                            value={allotmentDateFrom}
                            onChange={(e) => setAllotmentDateFrom(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className={labelClass}>Allotment Date To</label>
                        <input
                            type="date"
                            className={inputClass}
                            value={allotmentDateTo}
                            onChange={(e) => setAllotmentDateTo(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className={labelClass}>Final/Fixing Date From</label>
                        <input
                            type="date"
                            className={inputClass}
                            value={finalFixingDateFrom}
                            onChange={(e) => setFinalFixingDateFrom(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className={labelClass}>Final/Fixing Date To</label>
                        <input
                            type="date"
                            className={inputClass}
                            value={finalFixingDateTo}
                            onChange={(e) => setFinalFixingDateTo(e.target.value)}
                        />
                    </div>

                    {/* Row 4 */}
                    <div>
                        <label className={labelClass}>Listing Status</label>
                        <select className={inputClass} value={listingStatus} onChange={(e) => setListingStatus(e.target.value)}>
                            <option value="">Select</option>
                            <option value="Listed">Listed</option>
                            <option value="Unlisted">Unlisted</option>
                        </select>
                    </div>
                    <div>
                        <label className={labelClass}>Termsheet Type</label>
                        <select className={inputClass} value={termsheetType} onChange={(e) => setTermsheetType(e.target.value)}>
                            <option value="">Select</option>
                            <option value="Type1">Type 1</option>
                            <option value="Type2">Type 2</option>
                        </select>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end space-x-3">
                    <button
                        onClick={handleReset}
                        className="px-4 py-2 bg-slate-500 text-white rounded hover:bg-slate-600 font-medium"
                    >
                        Reset
                    </button>
                    <button
                        onClick={handleExportToExcel}
                        className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 font-medium"
                    >
                        Export to Excel
                    </button>
                    <button
                        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-medium"
                    >
                        Search
                    </button>
                </div>
            </div>

            {/* Results Table */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700">
                    <h2 className="text-base font-bold text-slate-800 dark:text-slate-100">Search Result</h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        {filteredProducts.length > 0
                            ? `Showing ${filteredProducts.length} product${filteredProducts.length > 1 ? 's' : ''}`
                            : 'No products found matching the search criteria'}
                    </p>
                </div>
                <div className="overflow-x-auto">
                    {filteredProducts.length > 0 ? (
                        <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
                            <thead className="text-xs text-slate-700 uppercase bg-slate-50 dark:bg-slate-700 dark:text-slate-300">
                                <tr>
                                    <th className="px-4 py-2 font-semibold tracking-wider">Product Code</th>
                                    <th className="px-4 py-2 font-semibold tracking-wider">Issuer</th>
                                    <th className="px-4 py-2 font-semibold tracking-wider">KID Ref No</th>
                                    <th className="px-4 py-2 font-semibold tracking-wider">Underlying</th>
                                    <th className="px-4 py-2 font-semibold tracking-wider">Option Type</th>
                                    {['Level 1', 'Level 2', 'Level 3', 'Level 4', 'Level 5', 'Level 6', 'Level 7'].map((level) => (
                                        <th key={level} className="px-2 py-2 text-center font-semibold tracking-wider text-xs">{level}</th>
                                    ))}
                                    <th className="px-4 py-2 font-semibold tracking-wider">Status</th>
                                    <th className="px-4 py-2 font-semibold tracking-wider text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredProducts.map((p, index) => {
                                    // Mock approval status for demonstration
                                    const approvalStatus = [
                                        Math.random() > 0.3 ? 'approved' : 'pending',
                                        Math.random() > 0.4 ? 'approved' : 'pending',
                                        Math.random() > 0.5 ? 'approved' : 'pending',
                                        Math.random() > 0.6 ? 'approved' : 'pending',
                                        Math.random() > 0.7 ? 'approved' : 'pending',
                                        'pending',
                                        'pending'
                                    ];

                                    return (
                                        <tr key={p.id} className={`border-b dark:border-slate-700 ${index % 2 === 0 ? 'bg-white dark:bg-slate-800' : 'bg-slate-50 dark:bg-slate-800/50'} hover:bg-slate-100 dark:hover:bg-slate-700`}>
                                            <td className="px-4 py-3 font-mono text-slate-800 dark:text-slate-200 text-xs">{p.productCode}</td>
                                            <td className="px-4 py-3 text-xs">{getIssuerName(p.issuerId)}</td>
                                            <td className="px-4 py-3 text-xs">{p.kidReferenceNo || 'N/A'}</td>
                                            <td className="px-4 py-3 text-xs">{p.underlying || 'N/A'}</td>
                                            <td className="px-4 py-3 text-xs">{p.optionType || 'N/A'}</td>
                                            {approvalStatus.map((status, idx) => (
                                                <td key={idx} className="px-2 py-3 text-center">
                                                    {status === 'approved' ? (
                                                        <div className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-green-100 dark:bg-green-900" title="Approved">
                                                            <CheckCircleIcon className="w-4 h-4 text-green-600 dark:text-green-300" />
                                                        </div>
                                                    ) : status === 'rejected' ? (
                                                        <div className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-red-100 dark:bg-red-900" title="Rejected">
                                                            <XIcon className="w-4 h-4 text-red-600 dark:text-red-300" />
                                                        </div>
                                                    ) : (
                                                        <div className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-yellow-100 dark:bg-yellow-900" title="Pending">
                                                            <svg className="w-4 h-4 text-yellow-600 dark:text-yellow-300" fill="currentColor" viewBox="0 0 20 20">
                                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                                                            </svg>
                                                        </div>
                                                    )}
                                                </td>
                                            ))}
                                            <td className="px-4 py-3 text-xs"><StatusTag status={p.status} /></td>
                                            <td className="px-4 py-3 text-right">
                                                <button
                                                    onClick={() => onViewProduct(p)}
                                                    className="p-1.5 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors"
                                                    title="View Details"
                                                >
                                                    <EyeIcon className="w-4 h-4" />
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    ) : (
                        <div className="text-center p-8 text-slate-500 dark:text-slate-400">
                            <p>No records found</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductSearch;
