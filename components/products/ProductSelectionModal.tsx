import React, { useState } from 'react';
import { Product } from '../../types';
import { SearchIcon, XIcon, CheckCircleIcon } from '../icons';

interface ProductSelectionModalProps {
    isOpen: boolean;
    onClose: () => void;
    products: Product[];
    onSelect: (product: Product) => void;
}

export const ProductSelectionModal: React.FC<ProductSelectionModalProps> = ({ isOpen, onClose, products, onSelect }) => {
    const [searchTerm, setSearchTerm] = useState('');

    if (!isOpen) return null;

    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.productCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.isin?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-4xl max-h-[80vh] flex flex-col border border-slate-200 dark:border-slate-700 animate-in fade-in zoom-in duration-200">

                {/* Header */}
                <div className="flex justify-between items-center p-6 border-b border-slate-200 dark:border-slate-700">
                    <div>
                        <h3 className="text-xl font-bold text-slate-800 dark:text-white">Select Parent Product</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Choose an existing product for Further Issuance</p>
                    </div>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
                        <XIcon className="w-6 h-6" />
                    </button>
                </div>

                {/* Search */}
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
                    <div className="relative">
                        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search by Product Name, Code, or ISIN..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-slate-800 dark:text-slate-100 placeholder-slate-400"
                            autoFocus
                        />
                    </div>
                </div>

                {/* List */}
                <div className="flex-1 overflow-y-auto p-4">
                    {filteredProducts.length > 0 ? (
                        <div className="grid grid-cols-1 gap-3">
                            {filteredProducts.map(product => (
                                <div
                                    key={product.id}
                                    onClick={() => onSelect(product)}
                                    className="group flex items-center justify-between p-4 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-md cursor-pointer transition-all duration-200"
                                >
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-1">
                                            <span className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                                {product.productCode}
                                            </span>
                                            <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${product.status === 'Issued' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                                                    product.status === 'Draft' ? 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-400' :
                                                        'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                                                }`}>
                                                {product.status}
                                            </span>
                                        </div>
                                        <h4 className="text-base font-medium text-slate-700 dark:text-slate-200 mb-1">{product.name}</h4>
                                        <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                                            {product.isin && <span>ISIN: {product.isin}</span>}
                                            <span>Size: {(product.issueSize / 10000000).toFixed(2)} Cr</span>
                                            <span>Maturity: {product.redemptionDate || 'N/A'}</span>
                                        </div>
                                    </div>
                                    <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                                        <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-full">
                                            <CheckCircleIcon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full text-slate-500 dark:text-slate-400 py-12">
                            <SearchIcon className="w-12 h-12 mb-3 opacity-20" />
                            <p>No products found matching "{searchTerm}"</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
