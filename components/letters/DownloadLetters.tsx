import React, { useState } from 'react';
import { Status } from '../../types';
import { Download, FileText } from 'lucide-react';

interface DownloadLetterData {
    id: string;
    typeOfLetter: string;
    authorizedSignatory: string;
    issuance: string;
    digitalSignature: boolean;
    status: Status;
}

interface DownloadLettersProps {
    issuers?: { id: string; name: string }[];
    products?: any[]; // Simplified for now, or import Product type
}

const DownloadLetters: React.FC<DownloadLettersProps> = ({ issuers = [], products = [] }) => {
    const [formData, setFormData] = useState<Partial<DownloadLetterData>>({
        typeOfLetter: 'Allotees',
        authorizedSignatory: '',
        issuance: '',
        digitalSignature: false
    });

    const letterTypes = [
        'Allotees',
        'Crystallization',
        'Mandate',
        'NSDLPAS',
        'NSDLReport',
        'Pas3',
        'Pas5',
        'CADecision',
        'Consolidated',
        'Generated'
    ];

    const authorizedSignatories = [
        'Company Secretary',
        'CFO',
        'CEO',
        'Authorised Signatory 1',
        'Authorised Signatory 2'
    ];

    const handleChange = (field: keyof DownloadLetterData, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleDownload = () => {
        if (!formData.typeOfLetter || !formData.authorizedSignatory || !formData.issuance) {
            alert('Please fill all required fields');
            return;
        }

        // Dummy Word Download Logic (.doc)
        const content = `
            <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
            <head><meta charset='utf-8'><title>${formData.typeOfLetter}</title></head>
            <body style="font-family: Arial, sans-serif;">
                <h1 style="text-align: center; color: #cc0000; text-decoration: underline;">${formData.typeOfLetter}</h1>
                <p><strong>To,</strong></p>
                <p>The Concerned Department,</p>
                <br/>
                <p>This is to certify that the issuance <strong>${formData.issuance}</strong> has been processed.</p>
                <p>Authorized Signatory: <strong>${formData.authorizedSignatory}</strong></p>
                <p>Digital Signature: <strong>${formData.digitalSignature ? 'Verified' : 'Not Requested'}</strong></p>
                <br/>
                <p>Date: ${new Date().toLocaleDateString()}</p>
                <br/>
                <br/>
                <p>_______________________</p>
                <p>(Authorized Signatory)</p>
            </body>
            </html>
        `;

        const blob = new Blob([content], { type: 'application/msword' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${formData.typeOfLetter.replace(/\s+/g, '_')}_Letter.doc`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);

        alert(`Downloading ${formData.typeOfLetter} Word document...`);
    };

    const inputClass = "block w-full text-sm rounded-md border border-slate-300 bg-white focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white p-2.5";
    const labelClass = "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2";

    return (
        <div className="flex h-[calc(100vh-150px)] bg-slate-50 dark:bg-slate-900 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 shadow-sm">
            {/* Main Content Form */}
            <div className="flex-1 bg-white dark:bg-slate-800 flex flex-col overflow-y-auto">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center sticky top-0 bg-white dark:bg-slate-800 z-10 h-[65px]">
                    <div className="flex items-center gap-2">
                        <div className="text-slate-400">
                            <span className="text-xl">≡</span>
                        </div>
                        <h2 className="text-lg font-semibold text-red-500 dark:text-red-400">Download Letter</h2>
                    </div>
                    <div className="flex space-x-2">
                        <button
                            onClick={handleDownload}
                            className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 shadow-sm flex items-center gap-2 transition-colors"
                        >
                            <Download className="w-4 h-4" /> Download Letter
                        </button>
                    </div>
                </div>

                <div className="p-8 max-w-5xl">
                    <div className="grid grid-cols-2 gap-8">
                        {/* Type Of Letter */}
                        <div className="col-span-1">
                            <label className={labelClass}>
                                Type Of Letter <span className="text-red-500">*</span>
                            </label>
                            <select
                                className={inputClass}
                                value={formData.typeOfLetter || ''}
                                onChange={(e) => handleChange('typeOfLetter', e.target.value)}
                            >
                                <option value="">Select Type</option>
                                {letterTypes.map(type => (
                                    <option key={type} value={type}>{type}</option>
                                ))}
                            </select>
                        </div>

                        {/* Authorized Signatory */}
                        <div className="col-span-1">
                            <label className={labelClass}>
                                Authorized Signatory <span className="text-red-500">*</span>
                            </label>
                            <select
                                className={inputClass}
                                value={formData.authorizedSignatory || ''}
                                onChange={(e) => handleChange('authorizedSignatory', e.target.value)}
                            >
                                <option value="">Select Signatory</option>
                                {authorizedSignatories.map(sig => (
                                    <option key={sig} value={sig}>{sig}</option>
                                ))}
                            </select>
                        </div>

                        {/* Issuance */}
                        <div className="col-span-1">
                            <label className={labelClass}>
                                Issuance
                            </label>
                            <select
                                className={inputClass}
                                value={formData.issuance || ''}
                                onChange={(e) => handleChange('issuance', e.target.value)}
                            >
                                <option value="">Select Issuance</option>
                                {products.map(product => (
                                    <option key={product.id} value={product.name}>
                                        {product.productCode} - {product.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Digital Signature Checkbox */}
                        <div className="col-span-1 flex items-end pb-2.5">
                            <label className="flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                                    checked={formData.digitalSignature || false}
                                    onChange={(e) => handleChange('digitalSignature', e.target.checked)}
                                />
                                <span className="ml-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                                    Digital Signature
                                </span>
                            </label>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DownloadLetters;
