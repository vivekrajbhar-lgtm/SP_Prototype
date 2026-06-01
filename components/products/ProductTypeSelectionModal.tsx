import React from 'react';
import { Building2, FileBarChart } from 'lucide-react';
import { ProductType } from '../../types';

interface ProductTypeSelectionModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSelectType: (type: ProductType) => void;
}

export const ProductTypeSelectionModal: React.FC<ProductTypeSelectionModalProps> = ({
    isOpen,
    onClose,
    onSelectType
}) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl p-8 w-full max-w-2xl border border-slate-200 dark:border-slate-700">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 text-center">Select Product Type</h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-8 text-center">Choose the type of product you want to create</p>

                <div className="grid grid-cols-2 gap-6">
                    {/* MLD Option */}
                    <button
                        onClick={() => onSelectType(ProductType.MLD)}
                        className="group relative p-6 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-2 border-blue-200 dark:border-blue-700 rounded-xl hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-xl transition-all duration-300"
                    >
                        <div className="flex flex-col items-center text-center space-y-4">
                            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                <Building2 className="w-8 h-8 text-white" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">MLD</h3>
                                <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Market Linked Debenture</p>
                            </div>
                            <p className="text-xs text-slate-600 dark:text-slate-400">Structured product linked to market indices</p>
                        </div>
                    </button>

                    {/* NCD Option */}
                    <button
                        onClick={() => onSelectType(ProductType.NCD)}
                        className="group relative p-6 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:from-purple-800/20 border-2 border-purple-200 dark:border-purple-700 rounded-xl hover:border-purple-500 dark:hover:border-purple-500 hover:shadow-xl transition-all duration-300"
                    >
                        <div className="flex flex-col items-center text-center space-y-4">
                            <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                <FileBarChart className="w-8 h-8 text-white" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">NCD</h3>
                                <p className="text-sm font-medium text-purple-600 dark:text-purple-400">Non-Convertible Debenture</p>
                            </div>
                            <p className="text-xs text-slate-600 dark:text-slate-400">Fixed income debt instrument</p>
                        </div>
                    </button>
                </div>

                <div className="mt-8 flex justify-center">
                    <button
                        onClick={onClose}
                        className="px-6 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-lg transition-colors"
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
};
