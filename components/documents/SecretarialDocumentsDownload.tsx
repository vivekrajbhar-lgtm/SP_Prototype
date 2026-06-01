import React, { useState } from 'react';
import { Search, Download } from 'lucide-react';
import { SecretarialDocumentDownloadData, Issuer, Product } from '../../types';

interface SecretarialDocumentsDownloadProps {
    issuers?: Issuer[];
    products?: Product[];
}

const SecretarialDocumentsDownload: React.FC<SecretarialDocumentsDownloadProps> = ({ issuers = [], products = [] }) => {
    const [formData, setFormData] = useState<SecretarialDocumentDownloadData>({
        entity: '',
        issuance: '',
        documentType: '',
        authorizedSignatory: '',
        digitalSign: false
    });

    const handleChange = (field: keyof SecretarialDocumentDownloadData, value: string | boolean) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleDownload = () => {
        console.log('Downloading document with params:', formData);
        // Implement download logic here
    };

    return (
        <div className="p-6 bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 min-h-[calc(100vh-100px)]">
            <h2 className="text-2xl font-bold text-orange-500 mb-6">Secretarial Documents Download</h2>

            <div className="grid grid-cols-4 gap-6 mb-8">
                <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">Entity</label>
                    <input
                        type="text"
                        value={formData.entity}
                        onChange={(e) => handleChange('entity', e.target.value)}
                        className="w-full p-2 border rounded text-sm dark:bg-slate-900 dark:border-slate-600"
                        placeholder="Search Entity..."
                    />
                </div>
                <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">Issuance</label>
                    <select
                        value={formData.issuance}
                        onChange={(e) => handleChange('issuance', e.target.value)}
                        className="w-full p-2 border rounded text-sm dark:bg-slate-900 dark:border-slate-600"
                    >
                        <option value="">Select Product</option>
                        {products.map(p => <option key={p.id} value={p.productCode}>{p.productCode} - {p.securityName}</option>)}
                    </select>
                </div>
                <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">Document</label>
                    <select
                        value={formData.documentType}
                        onChange={(e) => handleChange('documentType', e.target.value)}
                        className="w-full p-2 border rounded text-sm dark:bg-slate-900 dark:border-slate-600"
                    >
                        <option value="">Select Document</option>
                        <option value="Type1">Document Type 1</option>
                        <option value="Type2">Document Type 2</option>
                    </select>
                </div>
                <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">Authorized Signatory</label>
                    <input
                        type="text"
                        value={formData.authorizedSignatory}
                        onChange={(e) => handleChange('authorizedSignatory', e.target.value)}
                        className="w-full p-2 border rounded text-sm dark:bg-slate-900 dark:border-slate-600"
                        placeholder="Search Signatory..."
                    />
                </div>
                <div className="flex items-end pb-2">
                    <label className="flex items-center space-x-2 cursor-pointer">
                        <input
                            type="checkbox"
                            checked={formData.digitalSign}
                            onChange={(e) => handleChange('digitalSign', e.target.checked)}
                            className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                        />
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Digital Sign</span>
                    </label>
                </div>
            </div>

            <div className="flex justify-end">
                <button
                    onClick={handleDownload}
                    className="flex items-center px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-medium text-sm transition-colors"
                >
                    <Download className="w-4 h-4 mr-2" /> Download
                </button>
            </div>

            <div className="mt-12 text-center text-slate-400">
                <p>Select criteria to download documents.</p>
            </div>
        </div>
    );
};

export default SecretarialDocumentsDownload;
