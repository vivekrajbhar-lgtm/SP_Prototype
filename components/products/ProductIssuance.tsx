
import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { Product, ProductStatus, Issuer, Trustee, UnderlyingAsset, AuditEntry, RatingLimit, TrusteeLimit, BRLimit, SRLimit, ProductScenario, ProductType, RatingAgency, ProductRating, DistributorDetail, TrailCommissionItem, DTDLimit, TermsheetHistoryEntry, DigitalStripLeg } from '../../types';
import { PlusIcon, PencilIcon, UploadIcon, CheckCircleIcon, XIcon, ShieldCheckIcon, DocumentTextIcon, CheckBadgeIcon, CalculatorIcon, CalendarIcon, FileTextIcon, ChartPieIcon, SparklesIcon, ClipboardListIcon, BanknotesIcon, CubeIcon, TrashIcon, EyeIcon, DuplicateIcon } from '../icons';
import { Briefcase, FileText, Shield, ClipboardList, CheckCircle2, Circle, ChevronRight, ArrowLeft, Save, X as CloseIcon, Building2, FileBarChart, Download, MoreVertical } from 'lucide-react';
import { TechInput, TechSelect, TechTextarea, TechFileUpload, DateInput } from '../TechComponents';
import { DeleteConfirmationModal } from '../masters/DeleteConfirmationModal';
import { ProductTypeSelectionModal } from './ProductTypeSelectionModal';
import { ProductSelectionModal } from './ProductSelectionModal';
import { NCDRatingSection } from './NCDRatingSection';
import { NCDOptionsSection } from './NCDOptionsSection';
import { NCDChargesSection } from './NCDChargesSection';
import { NCDYieldSection } from './NCDYieldSection';
import { NCDProductSection } from './NCDProductSection';
import { NCDIssuanceSection } from './NCDIssuanceSection';
import { TradeScreen } from './TradeScreen';
import { OptionsSection } from './OptionsSection';
import { toWords } from '../utils';


// --- Reusable Components ---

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

const Stepper: React.FC<{ steps: string[]; currentStep: number; onStepClick: (step: number) => void; getStepStatus: (step: number) => 'complete' | 'incomplete' | 'current' | 'pending' }> = ({ steps, currentStep, onStepClick, getStepStatus }) => {
    return (
        <div className="pb-8 bg-slate-50 dark:bg-[#1E293B] rounded-xl p-6 border border-slate-200 dark:border-slate-700/50">
            <nav aria-label="Progress">
                <ol role="list" className="flex items-center justify-between gap-4">
                    {steps.map((step, stepIdx) => {
                        const status = getStepStatus(stepIdx);
                        let bgColor = 'bg-slate-200 dark:bg-slate-700 border-slate-300 dark:border-slate-600';
                        let textColor = 'text-slate-600 dark:text-slate-400';
                        let icon = <span className={`text-sm font-bold ${status === 'current' ? 'text-white' : textColor}`}>{stepIdx + 1}</span>;

                        if (status === 'complete') {
                            bgColor = 'bg-green-500 border-green-400 shadow-[0_0_10px_rgba(34,197,94,0.3)]';
                            icon = <CheckCircle2 className="h-5 w-5 text-white" />;
                            textColor = 'text-green-600 dark:text-green-400';
                        } else if (status === 'incomplete') {
                            bgColor = 'bg-orange-500 border-orange-400 shadow-[0_0_10px_rgba(249,115,22,0.3)]';
                            icon = <span className="text-sm font-bold text-white">{stepIdx + 1}</span>;
                            textColor = 'text-orange-600 dark:text-orange-400';
                        } else if (status === 'current') {
                            bgColor = 'bg-blue-600 border-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.5)] ring-2 ring-blue-400/20';
                            textColor = 'text-blue-600 dark:text-blue-400';
                        }

                        return (
                            <li key={step} className="relative flex-1">
                                <div className="flex flex-col items-center group cursor-pointer" onClick={() => onStepClick(stepIdx)}>
                                    <div className={`h-10 w-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 border-2 ${bgColor}`}>
                                        {icon}
                                    </div>
                                    <span className={`mt-2 text-xs font-semibold transition-colors duration-200 ${textColor} text-center`}>{step}</span>
                                </div>
                                {stepIdx !== steps.length - 1 && (
                                    <div className="absolute top-5 left-[60%] w-[80%] h-0.5 bg-slate-300 dark:bg-slate-700" aria-hidden="true"></div>
                                )}
                            </li>
                        );
                    })}
                </ol>
            </nav>
        </div>
    );
};

const FormField: React.FC<{ label: string; children: React.ReactNode; required?: boolean; className?: string }> = ({ label, children, required, className }) => (
    <div className={className}>
        <label className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1 block ml-1">
            {label} {required && <span className="text-blue-500">*</span>}
        </label>
        {children}
    </div>
);



const FormSection: React.FC<{ title: string; children: React.ReactNode; className?: string }> = ({ title, children, className }) => (
    <div className={`space-y-3 p-4 bg-white dark:bg-[#1E293B] rounded-xl shadow-lg border border-slate-200 dark:border-slate-700/50 relative overflow-hidden ${className}`}>
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500 opacity-50"></div>
        <h4 className="text-base font-bold text-slate-800 dark:text-white pb-2 border-b border-slate-200 dark:border-slate-700">{title}</h4>
        {children}
    </div>
);


const InfoTable: React.FC<{
    title: string;
    columns: { header: string; accessor: string; }[];
    data: any[];
    onEdit?: (item: any) => void;
    onAdd?: () => void;
    onRemove?: () => void;
}> = ({ title, columns, data, onEdit, onAdd, onRemove }) => {
    return (
        <div className="rounded-lg border border-slate-200 dark:border-slate-700">
            <div className="flex justify-between items-center p-2 bg-slate-50 dark:bg-slate-700/50 rounded-t-lg">
                <h4 className="font-semibold text-slate-700 dark:text-slate-200 text-sm">{title}</h4>
                <div className="flex items-center">
                    {onAdd && <button type="button" onClick={onAdd} className="p-1 text-slate-500 hover:text-slate-700 dark:hover:text-slate-200"><PlusIcon className="w-4 h-4" /></button>}
                    {onRemove && <button type="button" onClick={onRemove} className="p-1 text-slate-500 hover:text-slate-700 dark:hover:text-slate-200">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 12H4" /></svg>
                    </button>}
                </div>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead className="text-xs text-slate-700 uppercase bg-slate-50 dark:bg-slate-700 dark:text-slate-300">
                        <tr>
                            {columns.map(col => <th key={col.header} className="px-4 py-2 font-semibold text-left">{col.header}</th>)}
                            {onEdit && <th className="px-4 py-2 font-semibold text-right">Edit</th>}
                        </tr>
                    </thead>
                    <tbody className="text-slate-800 dark:text-slate-100">
                        {data && data.length > 0 ? data.map((row, rowIndex) => (
                            <tr key={row.id || rowIndex} className={`border-t border-slate-200 dark:border-slate-700 ${rowIndex % 2 !== 0 ? 'bg-slate-50 dark:bg-slate-800/50' : ''}`}>
                                {columns.map(col => <td key={col.accessor} className="p-4 align-top">{row[col.accessor]}</td>)}
                                {onEdit && <td className="p-4 text-right"><button type="button" onClick={() => onEdit(row)} className="text-blue-500"><PencilIcon className="w-4 h-4 inline" /></button></td>}
                            </tr>
                        )) : (
                            <tr><td colSpan={columns.length + (onEdit ? 1 : 0)} className="p-4 text-center text-slate-500 border-t border-slate-200 dark:border-slate-700">No records found</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
};


const inputStyles = "bg-white dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-sm rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 block w-full p-2 placeholder-slate-400 dark:placeholder-slate-600 transition-all duration-200 hover:border-slate-400 dark:hover:border-slate-600 disabled:opacity-50 disabled:cursor-not-allowed";


interface ProductIssuanceProps {
    issuanceType?: 'Primary' | 'Further';
    products: Product[];
    onSaveProduct: (p: Partial<Product>) => void;
    issuers: Issuer[];
    trustees: Trustee[];
    assets: UnderlyingAsset[];
    ratingLimits: RatingLimit[];
    trusteeLimits: TrusteeLimit[];
    brLimits: BRLimit[];
    srLimits: SRLimit[];
    ratingAgencies: RatingAgency[];
    dtdLimits?: DTDLimit[]; // For DTD/DOH limit code dropdowns
    distributors: DistributorDetail[];
    selectedProduct?: Product;
    isReadOnly?: boolean;
}

// --- Date & Holiday Helpers ---

const MOCKED_HOLIDAYS = [
    '2025-01-26', // Republic Day (falls on Sunday, good test case)
    '2025-08-15', // Independence Day (Friday)
    '2025-10-02', // Gandhi Jayanti (Thursday)
    '2025-10-21', // A random Tuesday for testing (Diwali example)
    '2025-12-25', // Christmas (Thursday)
];

const isBusinessDay = (date: Date): boolean => {
    const day = date.getDay();
    if (day === 0 || day === 6) { // Sunday or Saturday
        return false;
    }
    // Format date to YYYY-MM-DD using local timezone parts to avoid UTC conversion issues
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const dayOfMonth = String(date.getDate()).padStart(2, '0');
    const dateString = `${year}-${month}-${dayOfMonth}`;

    if (MOCKED_HOLIDAYS.includes(dateString)) {
        return false;
    }
    return true;
};

const getNextBusinessDay = (date: Date): Date => {
    let nextDay = new Date(date);
    // Loop until we find a business day
    while (!isBusinessDay(nextDay)) {
        nextDay.setDate(nextDay.getDate() + 1);
    }
    return nextDay;
};




const MultiSelectUnderlying: React.FC<{
    assets: UnderlyingAsset[];
    selectedWeightage: { id: string; underlying: string; securityWeightage: number }[];
    onSelectionChange: (newWeightage: { id: string; underlying: string; securityWeightage: number }[]) => void;
}> = ({ assets, selectedWeightage, onSelectionChange }) => {
    const [isOpen, setIsOpen] = useState(false);
    const selectedUnderlyingNames = new Set(selectedWeightage.map(s => s.underlying));

    const handleToggle = (asset: UnderlyingAsset) => {
        let newWeightage;
        if (selectedUnderlyingNames.has(asset.name)) {
            newWeightage = selectedWeightage.filter(s => s.underlying !== asset.name);
        } else {
            const maxId = selectedWeightage.reduce((max, item) => {
                const idNum = parseInt(item.id.replace('uw', ''), 10);
                return idNum > max ? idNum : max;
            }, 0);
            newWeightage = [...selectedWeightage, { id: `uw${maxId + 1}`, underlying: asset.name, securityWeightage: selectedWeightage.length === 0 ? 100 : 0 }];
        }
        onSelectionChange(newWeightage);
    };

    return (
        <div className="relative">
            <button type="button" onClick={() => setIsOpen(!isOpen)} className={`${inputStyles} text-left flex justify-between items-center`}>
                <span>{selectedWeightage.length > 0 ? `${selectedWeightage.length} selected` : 'Select Underlying(s)'}</span>
                <svg className="w-4 h-4 text-slate-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
            </button>
            {isOpen && (
                <div className="absolute z-10 w-full mt-1 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-md shadow-lg max-h-60 overflow-y-auto">
                    {assets.map(asset => (
                        <label key={asset.id} className="flex items-center px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer">
                            <input type="checkbox" checked={selectedUnderlyingNames.has(asset.name)} onChange={() => handleToggle(asset)} className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                            <span className="ml-2 text-slate-700 dark:text-slate-200">{asset.name}</span>
                        </label>
                    ))}
                </div>
            )}
        </div>
    );
};

// ISIN Modal Component
const ISINModal: React.FC<{
    isOpen: boolean;
    product: Product | null;
    onClose: () => void;
    onSave: (product: Product, isin: string) => void;
}> = ({ isOpen, product, onClose, onSave }) => {
    const [isinValue, setIsinValue] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        if (product && isOpen) {
            setIsinValue(product.isin || '');
            setError('');
        }
    }, [product, isOpen]);

    const validateISIN = (isin: string): boolean => {
        // ISIN format: 2 letters (country code) + 9 alphanumeric + 1 check digit
        if (!isin) return true; // Allow empty
        const isinRegex = /^[A-Z]{2}[A-Z0-9]{9}[0-9]$/;
        return isinRegex.test(isin);
    };

    const handleSave = () => {
        if (!product) return;

        const trimmedISIN = isinValue.trim().toUpperCase();

        if (trimmedISIN && !validateISIN(trimmedISIN)) {
            setError('Invalid ISIN format. Expected format: 2 letters + 9 alphanumeric + 1 digit (e.g., INE123A01012)');
            return;
        }

        onSave(product, trimmedISIN);
        onClose();
    };

    if (!isOpen || !product) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl max-w-md w-full mx-4">
                <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-700">
                    <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">
                        {product.isin ? 'Edit ISIN' : 'Add ISIN'}
                    </h3>
                </div>
                <div className="p-6 space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                            Product Code
                        </label>
                        <input
                            type="text"
                            value={product.productCode || 'N/A'}
                            disabled
                            className={`${inputStyles} bg-slate-100 dark:bg-slate-700`}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                            Product Name
                        </label>
                        <input
                            type="text"
                            value={product.name || 'N/A'}
                            disabled
                            className={`${inputStyles} bg-slate-100 dark:bg-slate-700`}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                            ISIN <span className="text-xs text-slate-500">(Format: XX000000000X)</span>
                        </label>
                        <input
                            type="text"
                            value={isinValue}
                            onChange={(e) => {
                                setIsinValue(e.target.value.toUpperCase());
                                setError('');
                            }}
                            placeholder="e.g., INE123A01012"
                            maxLength={12}
                            className={`${inputStyles} ${error ? 'border-red-500' : ''}`}
                            autoFocus
                        />
                        {error && (
                            <p className="mt-1 text-sm text-red-600 dark:text-red-400">{error}</p>
                        )}
                    </div>
                </div>
                <div className="px-6 py-4 bg-slate-50 dark:bg-slate-700/50 border-t border-slate-200 dark:border-slate-700 flex justify-end space-x-3">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-md hover:bg-slate-50 dark:hover:bg-slate-700 focus:outline-none"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSave}
                        className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md focus:outline-none"
                    >
                        Save
                    </button>
                </div>
            </div>
        </div>
    );
};



const ProductIssuance: React.FC<ProductIssuanceProps> = (props) => {
    const { issuanceType = 'Primary', selectedProduct: propSelectedProduct, isReadOnly = false } = props;
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(propSelectedProduct || null);

    useEffect(() => {
        if (propSelectedProduct) {
            setSelectedProduct(propSelectedProduct);
            setCurrentStep(0);
            if (isReadOnly) setViewMode(true);
        }
    }, [propSelectedProduct, isReadOnly]);

    const [currentStep, setCurrentStep] = useState(0);
    const [initialFixingConfig, setInitialFixingConfig] = useState({ count: 4, frequency: 'monthly' as 'monthly' | 'quarterly' | 'annually' });
    const [finalFixingConfig, setFinalFixingConfig] = useState({ count: 4, frequency: 'monthly' as 'monthly' | 'quarterly' | 'annually' });
    const [viewMode, setViewMode] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [productToDelete, setProductToDelete] = useState<Product | null>(null);
    const [activeActionMenu, setActiveActionMenu] = useState<string | null>(null);

    // ISIN Modal State
    const [isISINModalOpen, setIsISINModalOpen] = useState(false);
    const [isSelectionModalOpen, setIsSelectionModalOpen] = useState(false);
    const [selectedProductForISIN, setSelectedProductForISIN] = useState<Product | null>(null);

    // Initial check for Further Issuance
    const [hasDismissedSelectionModal, setHasDismissedSelectionModal] = useState(false);

    // Initial check for Further Issuance - Removed auto-open as per user request
    // useEffect(() => {
    //     if (props.issuanceType === 'Further' && selectedProduct === null && !hasDismissedSelectionModal) {
    //         setIsSelectionModalOpen(true);
    //     }
    // }, [props.issuanceType, selectedProduct, hasDismissedSelectionModal]);

    // Product Type Selection Modal State
    const [isProductTypeModalOpen, setIsProductTypeModalOpen] = useState(false);
    const [selectedProductType, setSelectedProductType] = useState<'MLD' | 'NCD' | null>(null);



    const getNextProductCode = (code: string): string => {
        const match = code.match(/(\d+)$/);
        if (match) {
            const num = parseInt(match[1]);
            const prefix = code.slice(0, match.index);
            return `${prefix}${num + 1}`;
        } else {
            return `${code}1`;
        }
    };

    const handleParentProductSelect = (parentProduct: Product) => {
        // Clone the product but reset specific fields
        const newProduct: Product = {
            ...parentProduct,
            id: '', // New ID will be generated on save
            productCode: '', // Will be generated on submission
            parentProductCode: parentProduct.productCode, // Store Parent Code for Suffix logic
            financialYear: parentProduct.financialYear, // Inherit FY from parent for consistency
            status: ProductStatus.DRAFT,
            readyForApproval: false, // Reset authorization flags for new issuance
            issuanceType: 'Further', // Tag as Further Issuance
            isin: '', // Clear ISIN for new issuance
            createdAt: new Date().toISOString(),
            createdBy: 'admin', // Should be current user
            modifiedAt: new Date().toISOString(),
            modifiedBy: 'admin',
            auditTrail: [{
                timestamp: new Date().toISOString(),
                user: 'admin',
                action: `Further Issuance created from ${parentProduct.productCode}`
            }]
        };

        setSelectedProduct(newProduct);
        setCurrentStep(0);
        setIsSelectionModalOpen(false);
    };

    const generateProductCode = useCallback((product: Partial<Product>): string => {
        const { issuers, products: allProducts } = props;

        // Validation for required fields
        if (!product.issuerId || !product.typeOfDebenture) {
            return '';
        }

        // 1. Entity
        const issuer = issuers.find(i => i.id === product.issuerId);
        const entityCode = issuer?.issuerCode ? issuer.issuerCode.toUpperCase() : 'NWFL';

        // 2. Product
        const productTypeStr = product.typeOfDebenture === 'MarketLinkedDebenture' ? 'MLD' : 'NCD';

        // Further Issuance Logic (Suffix)
        if (product.issuanceType === 'Further' && product.parentProductCode) {
            // Find all existing suffixes for this parent code
            const parentCode = product.parentProductCode;
            let maxSuffixChar = 64; // '@' (Before 'A')

            allProducts.forEach(p => {
                if (p.productCode && p.productCode.startsWith(parentCode) && p.productCode !== parentCode) {
                    const suffixPart = p.productCode.replace(parentCode + '/', '');
                    if (suffixPart.length === 1) {
                        const charCode = suffixPart.charCodeAt(0);
                        if (charCode > maxSuffixChar) maxSuffixChar = charCode;
                    }
                }
            });

            // If maxSuffixChar is still 64, it means no suffixes exist yet (First Further Issuance -> A)
            // If maxSuffixChar is 65 (A), next is B.
            const nextSuffix = String.fromCharCode(maxSuffixChar + 1);
            return `${parentCode}/${nextSuffix}`;
        }

        // Fresh Issuance Logic

        // 3. Financial Year (Must be selected)
        if (!product.financialYear) return '';
        const financialYear = product.financialYear;

        // 4. Sequence
        let maxSeq = 0;

        allProducts.forEach(p => {
            // Filter: Same Issuer, Same Product Type, Same FY
            if (p.issuerId === product.issuerId &&
                p.productCode &&
                p.financialYear === financialYear &&
                // Map DB type to Code type for comparison
                ((p.typeOfDebenture === 'MarketLinkedDebenture' && productTypeStr === 'MLD') ||
                    (p.typeOfDebenture === 'NonConvertibleDebenture' && productTypeStr === 'NCD'))
            ) {
                // Check structure: ENT/PROD/FY/SEQ...
                const parts = p.productCode.split('/');
                // Standard format: [ENT, PROD, FY, SEQ] -> Length 4
                // Further issuance: [ENT, PROD, FY, SEQ, SUFFIX] -> Length 5
                // We only care about the SEQ part (index 3) to increment.
                if (parts.length >= 4) {
                    const seqNum = parseInt(parts[3], 10);
                    if (!isNaN(seqNum) && seqNum > maxSeq) {
                        maxSeq = seqNum;
                    }
                }
            }
        });

        const nextSeq = maxSeq + 1;
        const sequenceStr = String(nextSeq).padStart(2, '0');

        // Format: ENTITY / PRODUCT / FY / SEQUENCE
        return `${entityCode}/${productTypeStr}/${financialYear}/${sequenceStr}`;

    }, [props.issuers, props.products]);

    const handleSelectProduct = (product: Product) => {
        setViewMode(false);
        setSelectedProduct(product);
        setCurrentStep(0);
    };

    const handleViewProduct = (product: Product) => {
        setViewMode(true);
        setSelectedProduct(product);
        setCurrentStep(0);
    };

    const handleDeleteProduct = (product: Product) => {
        setProductToDelete(product);
        setIsDeleteModalOpen(true);
    };

    const confirmDeleteProduct = () => {
        if (productToDelete) {
            // Note: Need to add onDeleteProduct prop to actually delete
            // For now just close the modal
            console.log('Delete product:', productToDelete.id);
        }
        setIsDeleteModalOpen(false);
        setProductToDelete(null);
    };

    const handleCreateNew = () => {
        if (issuanceType === 'Further') {
            setHasDismissedSelectionModal(false); // Reset dismissal so it opens
            setIsSelectionModalOpen(true);
        } else {
            setIsProductTypeModalOpen(true);
        }
    };

    const handleProductTypeSelection = (type: ProductType) => {
        setSelectedProductType(type);
        setIsProductTypeModalOpen(false);
        // Open the form with the selected product type
        const today = new Date().toISOString().split('T')[0];
        const newProduct: Partial<Product> = {
            name: '',
            status: ProductStatus.DRAFT,
            type: type,
            typeOfDebenture: type === ProductType.MLD ? 'MarketLinkedDebenture' : 'NonConvertibleDebenture',
            complianceChecks: { dtdLimit: false, brsrLimit: false, resourcePolicy: false, isinLimit: false, nonEbpLimit: false, trusteeLimit: false, ratingLimit: false },
            scenarios: [],
            auditTrail: [{ timestamp: new Date().toISOString(), user: 'System', action: `${issuanceType} Issuance Draft Created (${type})` }],
            typeOfPlacementMemorandum: 'Private placement',
            underwriters: 'Not Applicable',
            launchDate: today,
            underlyingWeightage: [],
            redemptionValueFormula: "Face Value * (1 + Coupon)",
            couponScenarios: [{ id: 'cs1', coupon: '', scenario: '' }],
            marketingName: 'AWE',
            faceValue: 100000,
            effectiveIssuePrice: 100000,
            minApplicationSize: type === ProductType.MLD ? 10000000 : 1000000,
            multiplesOf: 100000,
            redemptionValue: 100000,
            fundsSettlement: 'RTGS',
            capitalProtection: type === ProductType.MLD ? 100 : undefined,
            otherRatings: [],
            distributorDetails: [],
            trailCommissions: [],
            rateType: type === ProductType.NCD ? 'Fixed' : undefined,
            biddingPlatform: type === ProductType.NCD ? 'EBP' : undefined,
            exchangeSelection: type === ProductType.NCD ? 'BSE' : undefined,
        };
        setSelectedProduct(newProduct as Product);
        setCurrentStep(0);
    };

    // Computed value to check if current product is NCD
    const isNCDProduct = useMemo(() => {
        return selectedProduct?.typeOfDebenture === 'NonConvertibleDebenture';
    }, [selectedProduct?.typeOfDebenture]);

    const mldAssets = useMemo(() => {
        const screenshotUnderlyings = [
            "Nifty 50 Index",
            "Near Month Future of GOLD on MCX",
            "Nifty Midcap Select Index",
            "G-Sec",
            "Bank Nifty Index"
        ];

        const predefined = screenshotUnderlyings.map((name, index) => ({
            id: `pre-mld-${index}`,
            name,
            assetCode: name.toUpperCase().replace(/\s+/g, '_'),
            assetClass: 'Equity' as any,
            currency: 'INR' as any,
            status: 'Active' as any,
            createdAt: new Date().toISOString(),
            modifiedAt: new Date().toISOString(),
            createdBy: 'admin',
            modifiedBy: 'admin'
        }));

        const existingNames = new Set(predefined.map(p => p.name));
        const extras = props.assets.filter(a => !existingNames.has(a.name));

        return [...predefined, ...extras];
    }, [props.assets]);

    const handleProductChange = (field: keyof Product, value: any) => {
        if (selectedProduct) {
            setSelectedProduct(prev => prev ? { ...prev, [field]: value } : null);
        }
    };

    const handleAddOtherRating = () => {
        if (selectedProduct) {
            const current = selectedProduct.otherRatings || [];
            handleProductChange('otherRatings', [...current, { agency: '', rating: '' }]);
        }
    };

    const handleRemoveOtherRating = (index: number) => {
        if (selectedProduct) {
            const current = selectedProduct.otherRatings || [];
            const updated = current.filter((_, i) => i !== index);
            handleProductChange('otherRatings', updated);
        }
    };

    const handleOtherRatingChange = (index: number, field: keyof ProductRating, value: string) => {
        if (selectedProduct) {
            const current = selectedProduct.otherRatings || [];
            const updated = current.map((item, i) => i === index ? { ...item, [field]: value } : item);
            handleProductChange('otherRatings', updated);
        }
    };

    // Effect for all chained calculations
    useEffect(() => {
        if (!selectedProduct || isNCDProduct) return; // Skip for NCD

        const updates: Partial<Product> = {};

        // Date-based calculations
        const { allotmentDate, redemptionDate } = selectedProduct;
        if (allotmentDate && redemptionDate) {
            const allotment = new Date(allotmentDate);
            const redemption = new Date(redemptionDate);
            if (!isNaN(allotment.getTime()) && !isNaN(redemption.getTime())) {
                const tenorInDays = Math.round((redemption.getTime() - allotment.getTime()) / (1000 * 60 * 60 * 24));
                if (selectedProduct.tenorInDays !== tenorInDays) updates.tenorInDays = tenorInDays;
                if (selectedProduct.tenorFromDeemedDateOfAllotment !== tenorInDays) updates.tenorFromDeemedDateOfAllotment = tenorInDays;

                const record = new Date(redemption);
                record.setDate(record.getDate() - 15);
                const recordDateStr = record.toISOString().split('T')[0];
                if (selectedProduct.recordDate !== recordDateStr) updates.recordDate = recordDateStr;
            }
        }

        // Price-based calculations
        const { effectiveIssuePrice, redemptionValue, faceValue } = selectedProduct;
        if (effectiveIssuePrice !== undefined) {
            let newIssueType = 'AtPar';
            if (effectiveIssuePrice < 100000) newIssueType = 'AtDiscount';
            else if (effectiveIssuePrice > 100000) newIssueType = 'AtPremium';
            if (selectedProduct.issueType !== newIssueType) updates.issueType = newIssueType;
        }

        if (redemptionValue !== undefined && faceValue !== undefined) {
            let newRedemptionType = 'AT PAR';
            if (redemptionValue < faceValue) newRedemptionType = 'At Discount';
            else if (redemptionValue > faceValue) newRedemptionType = 'At Premium';
            if (selectedProduct.redemptionType !== newRedemptionType) updates.redemptionType = newRedemptionType;
        }

        // Name-based calculations
        const { typeOfSecurity } = selectedProduct;
        if (typeOfSecurity) {
            const newInstrumentName = `${typeOfSecurity} Redeemable Non-convertible Debenture`;
            if (selectedProduct.instrumentName !== newInstrumentName) updates.instrumentName = newInstrumentName;
        }

        // MLD Product Name Auto-Generation Logic
        if (allotmentDate && redemptionDate && selectedProduct.optionType) {
            const allotment = new Date(allotmentDate);
            const redemption = new Date(redemptionDate);

            if (!isNaN(allotment.getTime()) && !isNaN(redemption.getTime())) {
                const tenorInMonths = Math.round(((redemption.getFullYear() - allotment.getFullYear()) * 12 + (redemption.getMonth() - allotment.getMonth())));
                const tenureStr = `${tenorInMonths}M`;
                const {
                    optionType,
                    productTypeDetail,
                    lowerStrike,
                    higherStrike,
                    participationRate: pr,
                    digitalStrike: ds,
                    digitalCoupon: dc,
                    downsideBarrierStrike: db,
                    decayMultiple: dm,
                    strike,
                    barrier,
                    rebateCoupon: rc,
                    maxCoupon,
                    fixedCoupon: fc
                } = selectedProduct;

                let newProductName = '';

                if (productTypeDetail === 'Non Principal Protected') {
                    // Scenario: Non principle protected
                    newProductName = `${tenureStr}-${optionType}-(${lowerStrike || 0}%-${higherStrike || 0}%)-(${pr || 0}% PR) DS ${ds || 0}% DC ${dc || 0}% DB ${db || 0}% DM ${dm || 0}`;
                } else if (productTypeDetail === 'Principal Protected') {
                    // Scenarios for Principal Protected
                    switch (optionType) {
                        case 'Spread':
                            newProductName = `${tenureStr}-Spread-(${lowerStrike || 0}%-${higherStrike || 0}%)-(${pr || 0}% PR) DS ${ds || 0}% DC ${dc || 0}%`;
                            break;
                        case 'Digital':
                            newProductName = `${tenureStr}-Digital-${ds || 0}% Barrier - ${dc || 0}% Coupon`;
                            break;
                        case 'Digitals Strip':
                            newProductName = `${tenureStr}-Digitals Strip-[${lowerStrike || 0}%-${higherStrike || 0}%] ${maxCoupon || 0}% Max Coupon`;
                            break;
                        case 'Uncapped PR':
                            newProductName = `${tenureStr}-Uncapped PR-(${strike || 0}%) - ${pr || 0}% PR`;
                            break;
                        case 'Knockout':
                            newProductName = `${tenureStr}-Knockout-(${strike || 0}%) - ${pr || 0}% PR - ${barrier || 0}% Barrier - ${rc || 0}% RC`;
                            break;
                        case 'Fixed + PR Capped':
                            newProductName = `${tenureStr}-Fixed + PR Capped - ${fc || 0}% Fixed [${lowerStrike || 0}%-${higherStrike || 0}%]-(${pr || 0}% PR) DS ${ds || 0}% DC ${dc || 0}%`;
                            break;
                        case 'Autocallable':
                            newProductName = `${tenureStr}-Autocallable`;
                            break;
                        case 'AutoLock':
                            newProductName = `${tenureStr}-AutoLock ${barrier || 0}% Barrier ${dc || 0}% Coupon`;
                            break;
                        default:
                            // Fallback for other MLD types
                            newProductName = `${tenureStr}-${optionType}-(0-${pr || 0})F`;
                    }
                }

                if (newProductName && selectedProduct.name !== newProductName) {
                    updates.name = newProductName;
                }
            }
        }

        // Fixing Level Descriptions - MLD Only
        const underlyingsSelected = selectedProduct.underlyingWeightage?.map(uw => uw.underlying).filter(Boolean).join(", ") || "Nifty 50 Index";
        const newInitialDesc = `Average of Official Closing Level(s) of "${underlyingsSelected}" as on Initial Fixing Date(s)`;
        const newFinalDesc = `Average of Official Closing Level(s) of "${underlyingsSelected}" as on Final Fixing Date(s)`;

        if (selectedProduct.initialFixingLevelDescription !== newInitialDesc) updates.initialFixingLevelDescription = newInitialDesc;
        if (selectedProduct.finalFixingLevelDescription !== newFinalDesc) updates.finalFixingLevelDescription = newFinalDesc;

        if (Object.keys(updates).length > 0) {
            setSelectedProduct(prev => prev ? { ...prev, ...updates } : null);
        }

    }, [
        selectedProduct?.allotmentDate, selectedProduct?.redemptionDate, selectedProduct?.effectiveIssuePrice,
        selectedProduct?.redemptionValue, selectedProduct?.faceValue, selectedProduct?.typeOfSecurity,
        selectedProduct?.optionType, selectedProduct?.productTypeDetail, selectedProduct?.participationRate,
        selectedProduct?.lowerStrike, selectedProduct?.higherStrike, selectedProduct?.digitalStrike,
        selectedProduct?.digitalCoupon, selectedProduct?.downsideBarrierStrike, selectedProduct?.decayMultiple,
        selectedProduct?.strike, selectedProduct?.barrier, selectedProduct?.rebateCoupon,
        selectedProduct?.maxCoupon, selectedProduct?.fixedCoupon, selectedProduct?.underlyingWeightage
    ]);


    useEffect(() => {
        if (selectedProduct && selectedProduct.issueSize) {
            handleProductChange('issueSizeInWords', toWords(selectedProduct.issueSize));
        } else if (selectedProduct && selectedProduct.issueSize === 0) {
            handleProductChange('issueSizeInWords', 'Zero only');
        }
    }, [selectedProduct?.issueSize]);

    useEffect(() => {
        if (selectedProduct?.optionType) {
            const { optionType } = selectedProduct;
            let assetType = '';
            if (['All Weather Equity', 'Participation', 'Barrier', 'Digital'].includes(optionType)) {
                assetType = 'Equity';
            } else if (optionType === 'Fixed Income Note') {
                assetType = 'Debt';
            } else if (optionType === 'Commodity Linked Note') {
                assetType = 'Gold';
            }
            if (assetType) {
                handleProductChange('assetType', assetType);
            }
        }
    }, [selectedProduct?.optionType]);

    useEffect(() => {
        if (selectedProduct?.underlyingWeightage && selectedProduct.underlyingWeightage.length > 0) {
            const underlyingNames = selectedProduct.underlyingWeightage.map(w => w.underlying).join(', ');
            const initialDesc = `Average of Official Closing Level(s) of "${underlyingNames}" as on Initial Fixing Date(s)`;
            const finalDesc = `Average of Official Closing Level(s) of "${underlyingNames}" as on Final Fixing Date(s)`;

            if (selectedProduct.initialFixingLevelDescription !== initialDesc) {
                handleProductChange('initialFixingLevelDescription', initialDesc);
            }
            if (selectedProduct.finalFixingLevelDescription !== finalDesc) {
                handleProductChange('finalFixingLevelDescription', finalDesc);
            }
        } else if (selectedProduct) {
            if (selectedProduct.initialFixingLevelDescription !== '') {
                handleProductChange('initialFixingLevelDescription', '');
            }
            if (selectedProduct.finalFixingLevelDescription !== '') {
                handleProductChange('finalFixingLevelDescription', '');
            }
        }
    }, [selectedProduct?.underlyingWeightage]);

    // Auto-fetch DOH and Rating Limits
    useEffect(() => {
        if (!selectedProduct) return;

        // DOH Limit Fetch
        if (selectedProduct.dohLimitCode) {
            const dtd = props.dtdLimits?.find(d => d.dohLimitCode === selectedProduct.dohLimitCode && d.status === 'Active');
            if (dtd && dtd.availableDohLimit !== undefined && dtd.availableDohLimit !== selectedProduct.availableDohLimit) {
                handleProductChange('availableDohLimit', dtd.availableDohLimit);
            }
        }

        // Ratings Limit Fetch (Mock)
        if (selectedProduct.rating) {
            let limit = 0;
            switch (selectedProduct.rating) {
                case 'AAA': limit = 500; break;
                case 'AA+': limit = 300; break;
                case 'AA': limit = 200; break;
                case 'A+': limit = 100; break;
                default: limit = 50;
            }
            if (selectedProduct.availableRatingLimit !== limit) {
                handleProductChange('availableRatingLimit', limit);
            }
        }

    }, [selectedProduct?.dohLimitCode, selectedProduct?.rating, props.dtdLimits]);

    // Auto-generate removed. Code is generated on Final Submission.
    useEffect(() => {
        // Optional: We can still preview the code if we want, but user asked for "Generate Code" on submission/button.
        // Leaving empty for now to avoid overwriting manual edits/logic.
    }, []);

    // Manual Cashflow Calculation Handler
    const handleCalculateCashflow = () => {
        if (!selectedProduct || !isNCDProduct) return;
        const { redemptionDate, couponPayoutFrequency, allotmentDate, issueSize, rate } = selectedProduct;

        if (!allotmentDate || !redemptionDate || !couponPayoutFrequency || ['None', 'On Maturity'].includes(couponPayoutFrequency)) {
            alert("Please fill in Allotment Date, Redemption Date, and Frequency first.");
            return;
        }

        const start = new Date(allotmentDate);
        const end = new Date(redemptionDate);
        const iSize = parseFloat(issueSize as any) || 0;
        const rRate = parseFloat(rate as any) || 0;

        if (isNaN(start.getTime()) || isNaN(end.getTime())) {
            alert("Invalid Dates provided.");
            return;
        }

        // Helper to add frequency
        const addFrequency = (d: Date, freq: string): Date => {
            const n = new Date(d);
            if (freq === 'Monthly') n.setMonth(n.getMonth() + 1);
            else if (freq === 'Quarterly') n.setMonth(n.getMonth() + 3);
            else if (freq === 'Semi Annual') n.setMonth(n.getMonth() + 6);
            else if (freq === 'Annual') n.setDate(n.getDate() + 365); // User requested 365 days logic
            return n;
        };

        const payouts = [];
        let curr = new Date(start);
        // Move curr to first coupon date immediately?
        // Usually, if start is allotment, the first coupon date is start + freq.
        // The previous logic started with `curr = start` but for loop condition `curr <= end`
        // If we mimic strict schedule, first coupon is Allotment + Frequency.

        // Let's ensure curr starts at first coupon date, not allotment date
        curr = addFrequency(curr, couponPayoutFrequency);

        let idCounter = 1;

        // Determine start of first period for day count
        let prevDate = new Date(start); // allotmentDate

        let loops = 0;
        while (curr <= end && loops < 100) {
            loops++;

            // Record Date = -15 days
            const rec = new Date(curr);
            rec.setDate(rec.getDate() - 15);

            // Calculation Date = Next Coupon Date
            const calc = addFrequency(curr, couponPayoutFrequency);

            // Day Count
            let diffDays = 0;
            if (!isNaN(prevDate.getTime())) {
                const diffTime = Math.abs(curr.getTime() - prevDate.getTime());
                diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            }

            // Payoff Value Calculation: IssueSize * Rate% * (NoOfDays / 365)
            // Rate% means Rate/100
            let payoffVal = 0;
            if (iSize > 0 && rRate > 0 && diffDays > 0) {
                payoffVal = iSize * (rRate / 100) * (diffDays / 365);
            }

            payouts.push({
                id: `cp_gen_${Date.now()}_${idCounter++}`, // Unique ID
                couponDate: curr.toISOString().split('T')[0],
                recordDate: rec.toISOString().split('T')[0],
                calculationDate: calc.toISOString().split('T')[0],
                payoffValue: payoffVal.toFixed(2), // 2 decimals
                noOfDays: diffDays
            });

            prevDate = new Date(curr);
            curr = addFrequency(curr, couponPayoutFrequency);
        }

        handleProductChange('couponPayouts', payouts);
    };

    const generateFixingDates = (startDateStr: string | undefined, count: number, frequency: 'monthly' | 'quarterly' | 'annually', dateName: string): string => {
        if (!startDateStr) return `Please set a ${dateName} first.`;

        const dates: string[] = [];
        const startDate = new Date(startDateStr);
        if (isNaN(startDate.getTime())) return `Invalid ${dateName}.`;

        const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const formatDate = (d: Date) => `${String(d.getDate()).padStart(2, '0')}-${monthNames[d.getMonth()]}-${d.getFullYear()}`;

        const getLastTuesdayOfMonth = (year: number, month: number): Date => {
            const lastDay = new Date(year, month + 1, 0);
            const daysToSubtract = (lastDay.getDay() - 2 + 7) % 7;
            const lastTuesday = new Date(lastDay);
            lastTuesday.setDate(lastDay.getDate() - daysToSubtract);
            return lastTuesday;
        };

        const monthIncrement = { monthly: 1, quarterly: 3, annually: 12 }[frequency];

        for (let i = 0; i < count; i++) {
            if (i === 0) {
                dates.push(formatDate(startDate));
            } else {
                const targetMonthDate = new Date(startDate);
                targetMonthDate.setMonth(startDate.getMonth() + i * monthIncrement);

                const lastTuesday = getLastTuesdayOfMonth(targetMonthDate.getFullYear(), targetMonthDate.getMonth());
                const businessDay = getNextBusinessDay(lastTuesday);
                dates.push(formatDate(businessDay));
            }
        }
        return dates.join(' ');
    };

    const handleGenerateInitialFixingDates = () => {
        const dates = generateFixingDates(selectedProduct?.initialFixingDate, initialFixingConfig.count, initialFixingConfig.frequency, 'Initial Fixing Date');
        handleProductChange('initialFixingDates', dates);
    };

    const handleGenerateFinalFixingDates = () => {
        const dates = generateFixingDates(selectedProduct?.finalFixingDate, finalFixingConfig.count, finalFixingConfig.frequency, 'Final Fixing Date');
        handleProductChange('finalFixingDates', dates);
    };

    const handleAddObservationSeries = () => {
        if (selectedProduct) {
            const newSeries = { id: `os${Date.now()}`, seriesName: '', observationDate: '' };
            handleProductChange('observationSeries', [...(selectedProduct.observationSeries || []), newSeries]);
        }
    };

    const handleRemoveObservationSeries = () => {
        if (selectedProduct?.observationSeries && selectedProduct.observationSeries.length > 0) {
            const newSeries = selectedProduct.observationSeries.slice(0, -1);
            handleProductChange('observationSeries', newSeries);
        }
    };

    const handleObservationSeriesChange = (index: number, field: string, value: string) => {
        if (selectedProduct && selectedProduct.observationSeries) {
            const updatedSeries = [...selectedProduct.observationSeries];
            (updatedSeries[index] as any)[field] = value;
            handleProductChange('observationSeries', updatedSeries);
        }
    };
    const handleAutocallLegChange = (index: number, field: string, value: any) => {
        if (selectedProduct && selectedProduct.autocallLegs) {
            const updatedLegs = [...selectedProduct.autocallLegs];
            (updatedLegs[index] as any)[field] = value;
            handleProductChange('autocallLegs', updatedLegs);
        }
    };

    // --- Digital Strip Handlers ---
    const handleAddDigitalStripLeg = () => {
        if (!selectedProduct) return;
        const currentLegs = selectedProduct.digitalStripLegs || [];
        const newLeg: DigitalStripLeg = {
            id: `DSL-${Date.now()}`,
            sequenceId: currentLegs.length + 1,
            lowerBound: 0,
            higherBound: 0,
            coupon: 0
        };
        handleProductChange('digitalStripLegs', [...currentLegs, newLeg]);
    };

    const handleRemoveDigitalStripLeg = () => {
        if (!selectedProduct || !selectedProduct.digitalStripLegs || selectedProduct.digitalStripLegs.length === 0) return;
        const newLegs = [...selectedProduct.digitalStripLegs];
        newLegs.pop();
        handleProductChange('digitalStripLegs', newLegs);
    };

    const handleDigitalStripLegChange = (index: number, field: keyof DigitalStripLeg, value: any) => {
        if (!selectedProduct || !selectedProduct.digitalStripLegs) return;
        const newLegs = [...selectedProduct.digitalStripLegs];
        newLegs[index] = { ...newLegs[index], [field]: value };
        handleProductChange('digitalStripLegs', newLegs);
    };

    const handleAddAutocallLeg = () => {
        if (selectedProduct) {
            const newLeg = { id: `leg${Date.now()}`, barrier: 0, tenure: '', coupon: 0 };
            handleProductChange('autocallLegs', [...(selectedProduct.autocallLegs || []), newLeg]);
        }
    };

    const handleRemoveAutocallLeg = () => {
        if (selectedProduct?.autocallLegs && selectedProduct.autocallLegs.length > 0) {
            const newLegs = selectedProduct.autocallLegs.slice(0, -1);
            handleProductChange('autocallLegs', newLegs);
        }
    };

    const handleCouponPayoutChange = (index: number, field: string, value: string | number) => {
        if (selectedProduct && selectedProduct.couponPayouts) {
            const updatedPayouts = [...selectedProduct.couponPayouts];
            (updatedPayouts[index] as any)[field] = value;
            handleProductChange('couponPayouts', updatedPayouts);
        }
    };

    const handleAddCouponPayout = () => {
        if (selectedProduct) {
            const newPayout = {
                id: `cp${(selectedProduct.couponPayouts?.length || 0) + 1}`,
                couponDate: new Date().toISOString().split('T')[0],
                recordDate: new Date().toISOString().split('T')[0],
                payoffValue: '',
                noOfDays: 0
            };
            const newPayouts = [...(selectedProduct.couponPayouts || []), newPayout];
            handleProductChange('couponPayouts', newPayouts);
        }
    };

    const handleRemoveCouponPayout = () => {
        if (selectedProduct && selectedProduct.couponPayouts && selectedProduct.couponPayouts.length > 0) {
            const newPayouts = selectedProduct.couponPayouts.slice(0, -1);
            handleProductChange('couponPayouts', newPayouts);
        }
    };

    const handleAddCallOptionDate = () => {
        if (selectedProduct) {
            const newDate = { id: `cod${Date.now()}`, optionDate: '', irrOnIssuePrice: 0 };
            handleProductChange('callOptionDates', [...(selectedProduct.callOptionDates || []), newDate]);
        }
    };

    const handleRemoveCallOptionDate = () => {
        if (selectedProduct?.callOptionDates && selectedProduct.callOptionDates.length > 0) {
            const newDates = selectedProduct.callOptionDates.slice(0, -1);
            handleProductChange('callOptionDates', newDates);
        }
    };

    const handleAddPutOptionDate = () => {
        if (selectedProduct) {
            const newDate = { id: `pod${Date.now()}`, optionDate: '', irrOnIssuePrice: 0 };
            handleProductChange('putOptionDates', [...(selectedProduct.putOptionDates || []), newDate]);
        }
    };

    const handleRemovePutOptionDate = () => {
        if (selectedProduct?.putOptionDates && selectedProduct.putOptionDates.length > 0) {
            const newDates = selectedProduct.putOptionDates.slice(0, -1);
            handleProductChange('putOptionDates', newDates);
        }
    };

    // Commission Tab Handlers
    const handleDistributorChange = (index: number, field: keyof DistributorDetail, value: string | number) => {
        if (selectedProduct && selectedProduct.distributorDetails) {
            const updated = [...selectedProduct.distributorDetails];
            (updated[index] as any)[field] = value;
            handleProductChange('distributorDetails', updated);
        }
    };

    const handleAddDistributor = () => {
        const newDetail = { id: `dd${Date.now()}`, distributorName: '', modeOfExecution: '', pms: '', charges: 0, referralBuiltIn: '' };
        handleProductChange('distributorDetails', [...(selectedProduct?.distributorDetails || []), newDetail]);
    };

    const handleRemoveDistributor = () => {
        if (selectedProduct?.distributorDetails?.length) {
            handleProductChange('distributorDetails', selectedProduct.distributorDetails.slice(0, -1));
        }
    };

    const handleTrailCommissionChange = (index: number, field: keyof TrailCommissionItem, value: string | number) => {
        if (selectedProduct && selectedProduct.trailCommissions) {
            const updated = [...selectedProduct.trailCommissions];
            (updated[index] as any)[field] = value;
            handleProductChange('trailCommissions', updated);
        }
    };

    const handleAddTrailCommission = () => {
        const newItem = { id: `tc${Date.now()}`, receivingDate: '', trailCommission: 0 };
        handleProductChange('trailCommissions', [...(selectedProduct?.trailCommissions || []), newItem]);
    };

    const handleRemoveTrailCommission = () => {
        if (selectedProduct?.trailCommissions?.length) {
            handleProductChange('trailCommissions', selectedProduct.trailCommissions.slice(0, -1));
        }
    };

    // ISIN Modal Handlers
    const handleOpenISINModal = (product: Product) => {
        setSelectedProductForISIN(product);
        setIsISINModalOpen(true);
    };

    const handleCloseISINModal = () => {
        setIsISINModalOpen(false);
        setSelectedProductForISIN(null);
    };

    const handleSaveISIN = (product: Product, isin: string) => {
        const updatedProduct = {
            ...product,
            isin: isin,
            auditTrail: [
                ...(product.auditTrail || []),
                {
                    timestamp: new Date().toISOString(),
                    user: 'current.user',
                    action: product.isin ? 'ISIN Updated' : 'ISIN Added'
                }
            ]
        };
        props.onSaveProduct(updatedProduct);
    };

    const handleDownloadTermsheet = (type: 'pre' | 'post') => {
        if (!selectedProduct) return;

        const fileName = `${type === 'pre' ? 'Pre' : 'Post'}_Termsheet_${selectedProduct.productCode}_${new Date().getTime()}.pdf`;

        // Dummy download trigger
        const element = document.createElement('a');
        element.setAttribute('href', 'data:application/pdf;base64,JVBERi0xLjQKJ... '); // Short dummy PDF content
        element.setAttribute('download', fileName);
        element.style.display = 'none';
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);

        // Update History
        const newEntry: TermsheetHistoryEntry = {
            id: Math.random().toString(36).substr(2, 9),
            fileName: fileName,
            uploadedBy: 'System', // In a real app, this would be the logged-in user
            uploadDate: new Date().toLocaleString(),
            downloadPath: fileName
        };

        const updatedHistory = [...(selectedProduct.termsheetHistory || []), newEntry];
        handleProductChange('termsheetHistory', updatedHistory);
    };

    const handleAuthorise = (product: Product) => {
        // Check if this is the second authorization (product already in PENDING_APPROVAL)
        const isSecondAuthorization = product.status === ProductStatus.PENDING_APPROVAL;

        const updatedProduct = {
            ...product,
            status: ProductStatus.PENDING_APPROVAL,
            readyForApproval: isSecondAuthorization ? true : false, // Mark as ready for approval screen on 2nd auth
            auditTrail: [
                ...(product.auditTrail || []),
                {
                    timestamp: new Date().toISOString(),
                    user: 'current.user',
                    action: isSecondAuthorization ? 'Authorised (Level 2 - Ready for Approval)' : 'Authorised (Level 1)'
                }
            ]
        };
        props.onSaveProduct(updatedProduct);
        setActiveActionMenu(null);
    };

    const handleUnauthorise = (product: Product) => {
        const updatedProduct = {
            ...product,
            status: ProductStatus.DRAFT,
            auditTrail: [
                ...(product.auditTrail || []),
                {
                    timestamp: new Date().toISOString(),
                    user: 'current.user',
                    action: 'Unauthorised'
                }
            ]
        };
        props.onSaveProduct(updatedProduct);
        setActiveActionMenu(null);
    };

    const handleSaveDraft = () => {
        if (!selectedProduct) return;
        const updatedProduct = {
            ...selectedProduct,
            status: ProductStatus.DRAFT,
            auditTrail: [
                ...(selectedProduct.auditTrail || []),
                {
                    timestamp: new Date().toISOString(),
                    user: 'current.user',
                    action: 'Saved as Draft'
                }
            ]
        };
        props.onSaveProduct(updatedProduct);
        setSelectedProduct(null);
        setViewMode(false);
    };

    const getStepStatus = (stepIdx: number): 'complete' | 'incomplete' | 'current' | 'pending' => {
        if (!selectedProduct) return 'pending';
        if (stepIdx === currentStep) return 'current';

        // Validation logic for each step
        // This is a simplified check. In a real app, use a validation schema (e.g., Zod)
        let isComplete = false;
        switch (stepIdx) {
            case 0: // Product Master
                isComplete = !!(selectedProduct.name && selectedProduct.issuanceType && selectedProduct.instrumentName && selectedProduct.faceValue && selectedProduct.redemptionType && selectedProduct.redemptionValue && selectedProduct.optionsOnTheNote && selectedProduct.earlyRedemption && selectedProduct.buyBack);
                break;
            case 1: // Primary Issuance
                isComplete = !!(selectedProduct.issueOpenDate && selectedProduct.issueCloseDate && selectedProduct.allotmentDate && selectedProduct.deemedDateOfAllotment && selectedProduct.redemptionDate && selectedProduct.issueSize && selectedProduct.minSubscription && selectedProduct.issuePrice);
                break;
            case 2: // Product Specification
                isComplete = true;
                break;
            case 3: // Payout Details (MLD) / Rating Details (NCD)
                // Assuming some fields are mandatory if filled
                isComplete = true; // Less strict for now
                break;
            case 4: // Ratings (MLD) / Options Details (NCD)
                if (!isNCDProduct) {
                    isComplete = !!(selectedProduct.trusteeId && selectedProduct.dtEffectiveDate);
                } else {
                    isComplete = true;
                }
                break;
            case 5: // Options (MLD) / Charges (NCD)
                if (!isNCDProduct) {
                    isComplete = !!selectedProduct.optionsSelection;
                    if (selectedProduct.optionsSelection === 'Call' || selectedProduct.optionsSelection === 'Both') {
                        isComplete = isComplete && !!selectedProduct.callOptionDate;
                    }
                    if (selectedProduct.optionsSelection === 'Put' || selectedProduct.optionsSelection === 'Both') {
                        isComplete = isComplete && !!selectedProduct.putOptionDate;
                    }
                } else {
                    isComplete = true;
                }
                break;
            default:
                isComplete = true;
        }

        return isComplete ? 'complete' : 'incomplete';
    };


    const renderDashboard = () => (
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg max-w-full">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center p-6 border-b border-slate-200 dark:border-slate-700 gap-4">
                <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">{issuanceType} Issuance Dashboard</h2>
                <button onClick={handleCreateNew} className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none whitespace-nowrap">
                    <PlusIcon className="w-5 h-5 mr-2 -ml-1" />
                    New {issuanceType} Issuance
                </button>
            </div>
            <div className="overflow-visible">
                <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
                    <thead className="text-xs text-slate-700 uppercase bg-slate-50 dark:bg-slate-700 dark:text-slate-300">
                        <tr>
                            <th className="px-6 py-3 font-semibold tracking-wider">Product Code</th>
                            <th className="px-6 py-3 font-semibold tracking-wider">Issuer</th>
                            <th className="px-6 py-3 font-semibold tracking-wider">Type</th>
                            <th className="px-6 py-3 font-semibold tracking-wider">Issue Size (Cr)</th>
                            <th className="px-6 py-3 font-semibold tracking-wider">ISIN</th>
                            <th className="px-6 py-3 font-semibold tracking-wider">Status</th>
                            <th className="px-6 py-3 font-semibold tracking-wider text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {props.products.filter(p => props.issuanceType === 'Further' ? p.issuanceType === 'Further' : p.issuanceType !== 'Further').map((p, index) => {
                            const canEditISIN = [ProductStatus.PENDING_APPROVAL, ProductStatus.APPROVED, ProductStatus.ISSUED].includes(p.status);
                            return (
                                <tr key={p.id} className={`border-b dark:border-slate-700 ${index % 2 === 0 ? 'bg-white dark:bg-slate-800' : 'bg-slate-50 dark:bg-slate-800/50'} hover:bg-slate-100 dark:hover:bg-slate-700`}>
                                    <td className="px-6 py-4 font-medium text-slate-800 dark:text-slate-200">{p.productCode || 'N/A'}</td>
                                    <td className="px-6 py-4">{props.issuers.find(i => i.id === p.issuerId)?.name}</td>
                                    <td className="px-6 py-4">{p.type}</td>
                                    <td className="px-6 py-4">₹{(p.issueSize / 10000000).toFixed(2)}</td>
                                    <td className="px-6 py-4">
                                        {p.isin ? (
                                            <span className="text-slate-700 dark:text-slate-300">{p.isin}</span>
                                        ) : (
                                            <span className="text-slate-400 dark:text-slate-500 italic">Not Set</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4"><StatusTag status={p.status} /></td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-center space-x-2 relative">
                                            <button
                                                onClick={() => handleViewProduct(p)}
                                                className="text-gray-600 hover:text-gray-800 dark:text-gray-400"
                                                title="View"
                                            >
                                                <EyeIcon className="w-4 h-4" />
                                            </button>

                                            <button
                                                onClick={() => handleSelectProduct(p)}
                                                className="text-blue-600 hover:text-blue-800 dark:text-blue-400"
                                                title="Modify"
                                            >
                                                <PencilIcon className="w-4 h-4" />
                                            </button>
                                            {canEditISIN && (
                                                <button
                                                    onClick={() => handleOpenISINModal(p)}
                                                    className="text-green-600 hover:text-green-800 dark:text-green-400"
                                                    title="Add/Edit ISIN"
                                                >
                                                    <FileTextIcon className="w-4 h-4" />
                                                </button>
                                            )}
                                            <button
                                                onClick={() => handleDeleteProduct(p)}
                                                className="text-red-600 hover:text-red-800 dark:text-red-400"
                                                title="Delete"
                                            >
                                                <TrashIcon className="w-4 h-4" />
                                            </button>

                                            {/* Action Menu */}
                                            <div className="relative">
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        setActiveActionMenu(activeActionMenu === p.id ? null : p.id);
                                                    }}
                                                    className="text-slate-500 hover:text-slate-700 dark:text-slate-400 p-1"
                                                >
                                                    <MoreVertical className="w-4 h-4" />
                                                </button>

                                                {activeActionMenu === p.id && (
                                                    <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-md shadow-lg z-50 border border-slate-200 dark:border-slate-700">
                                                        <div className="py-1">
                                                            {(p.status === ProductStatus.DRAFT || (p.status === ProductStatus.PENDING_APPROVAL && !p.readyForApproval)) && (
                                                                <button
                                                                    onClick={() => handleAuthorise(p)}
                                                                    className="block w-full text-left px-4 py-2 text-sm text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20"
                                                                >
                                                                    Authorize{p.status === ProductStatus.PENDING_APPROVAL ? ' (Level 2)' : ''}
                                                                </button>
                                                            )}
                                                            {p.status === ProductStatus.APPROVED && (
                                                                <button
                                                                    onClick={() => handleUnauthorise(p)}
                                                                    className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                                                                >
                                                                    Unauthorize
                                                                </button>
                                                            )}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );

    const renderIssuanceWorkflow = () => {
        if (!selectedProduct) return null;

        const isNCDProduct = selectedProduct.typeOfDebenture === 'NonConvertibleDebenture';
        const isFurtherMLD = props.issuanceType === 'Further' && !isNCDProduct;

        const mldAssets = props.assets;
        const handleSubmitDeal = () => {
            if (!selectedProduct) return;

            // Generate the final product code
            const finalProductCode = generateProductCode(selectedProduct);

            if (!finalProductCode) {
                alert("Could not generate Product Code. Please check Issue Details (Financial Year, etc).");
                return;
            }

            const updatedProduct = {
                ...selectedProduct,
                status: ProductStatus.PENDING_APPROVAL,
                productCode: finalProductCode,
                // Only generate ISIN if not present (keep existing logic or update as needed)
                isin: selectedProduct.isin || '',
                auditTrail: [
                    ...(selectedProduct.auditTrail || []),
                    {
                        timestamp: new Date().toISOString(),
                        user: 'product.manager',
                        action: `Deal Submitted. Code Generated: ${finalProductCode}`
                    }
                ]
            };
            props.onSaveProduct(updatedProduct);
            setSelectedProduct(null);
        };

        const steps = isNCDProduct
            ? ["Product Details", "Issuance Details", "DTD/Rating", "Options Details", "Charges", "Yield", "Termsheet"] // Phase 2 NCD Steps (Removed Trade)
            : ["Product Master", "Primary Issuance", "Product Specification", "Payout Details", "DTD/Rating", "Options", "Commission", "Scenario Analysis", "Termsheet", "Trade"];

        return (
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg max-w-full overflow-hidden">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start sm:items-center p-6 pb-4 border-b border-slate-200 dark:border-slate-700 gap-4">
                    <div className="flex-1 min-w-0">
                        <button
                            onClick={() => { setSelectedProduct(null); setViewMode(false); }}
                            className="text-sm text-blue-600 dark:text-blue-400 hover:underline mb-2 inline-flex items-center"
                        >
                            &larr; Back to Dashboard
                        </button>
                        <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100 truncate">
                            {selectedProduct.id ? `Editing: ${selectedProduct.name || 'Product'}` : `New ${issuanceType} Issuance`}
                        </h2>
                    </div>
                    <div className="flex items-center space-x-2 flex-shrink-0">
                        <span className="text-sm text-slate-500">Status:</span>
                        <StatusTag status={selectedProduct.status} />
                    </div>
                </div>

                {/* Sticky Stepper */}
                <div className="sticky top-0 z-10 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
                    <Stepper steps={steps} currentStep={currentStep} onStepClick={setCurrentStep} getStepStatus={getStepStatus} />
                </div>

                {/* Form Content */}
                <div className="p-6 min-h-[400px]">
                    <div className="contents">
                        {isNCDProduct && (
                            <fieldset disabled={viewMode} className="contents">
                                {currentStep === 0 && (
                                    <NCDProductSection
                                        formData={selectedProduct}
                                        onChange={handleProductChange}
                                        issuers={props.issuers}
                                    />
                                )}
                                {currentStep === 1 && (
                                    <NCDIssuanceSection
                                        formData={selectedProduct}
                                        onChange={handleProductChange}
                                        onCalculateCashflow={handleCalculateCashflow}
                                    />
                                )}
                                {currentStep === 2 && (
                                    <NCDRatingSection
                                        formData={selectedProduct}
                                        onChange={handleProductChange}
                                        ratingAgencies={props.ratingAgencies}
                                        trustees={props.trustees}
                                        dtdLimits={props.dtdLimits}
                                    />
                                )}
                                {currentStep === 3 && (
                                    <NCDOptionsSection
                                        formData={selectedProduct}
                                        onChange={handleProductChange}
                                    />
                                )}
                                {currentStep === 4 && (
                                    <NCDChargesSection
                                        formData={selectedProduct}
                                        onChange={handleProductChange}
                                    />
                                )}
                                {currentStep === 5 && (
                                    <NCDYieldSection
                                        formData={selectedProduct}
                                        onChange={handleProductChange}
                                    />
                                )}
                            </fieldset>
                        )}

                        {/* MLD Product Flow */}
                        {!isNCDProduct && currentStep === 0 && (
                            <fieldset disabled={viewMode} className="contents">
                                <FormSection title="Product Master Details">
                                    <h5 className="text-md font-semibold text-slate-600 dark:text-slate-300 mb-2 mt-4">Product Identity</h5>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
                                        <FormField label="Issuer"><select value={selectedProduct.issuerId || ''} onChange={e => handleProductChange('issuerId', e.target.value)} disabled={isFurtherMLD} className={inputStyles}><option value="">Select Issuer</option>{props.issuers.map(i => <option key={i.id} value={i.id}>{i.name}</option>)}</select></FormField>
                                        <FormField label="Generated Product Code"><input type="text" value={selectedProduct.productCode || ''} disabled className={`${inputStyles} bg-slate-100 dark:bg-slate-800`} placeholder="Auto-generated..." /></FormField>
                                        <FormField label="Product Name" required>
                                            <input type="text" value={selectedProduct.name || ''} disabled className={inputStyles} />
                                        </FormField>
                                        {isNCDProduct && (
                                            <FormField label="Marketing Name">
                                                <select
                                                    value={selectedProduct.marketingName || ''}
                                                    onChange={e => handleProductChange('marketingName', e.target.value)}
                                                    className={inputStyles}
                                                >
                                                    <option value="">Select Marketing Name</option>
                                                    <option value="AWE">AWE</option>
                                                    <option value="NIFTY-PP">NIFTY-PP</option>
                                                    <option value="Alpha">Alpha</option>
                                                    <option value="Beta">Beta</option>
                                                    <option value="Gama">Gama</option>
                                                    <option value="Participation Note">Participation Note</option>
                                                    <option value="Barrier Note">Barrier Note</option>
                                                    <option value="Digital Note">Digital Note</option>
                                                </select>
                                            </FormField>
                                        )}
                                        <FormField label="Type of Debenture"><select value={selectedProduct.typeOfDebenture || ''} onChange={e => handleProductChange('typeOfDebenture', e.target.value)} disabled className={inputStyles}><option value="MarketLinkedDebenture">Market Linked Debenture (MLD)</option><option value="NonConvertibleDebenture">Non-Convertible Debenture (NCD)</option></select></FormField>
                                        <FormField label="Principal Type">
                                            <select value={selectedProduct.productTypeDetail || ''} onChange={e => handleProductChange('productTypeDetail', e.target.value)} disabled={isFurtherMLD} className={inputStyles}>
                                                <option>Principal Protected</option>
                                                <option>Non Principal Protected</option>
                                            </select>
                                        </FormField>
                                        <FormField label="Issuance Type" required>
                                            <select value={selectedProduct.issuanceType || ''} onChange={e => handleProductChange('issuanceType', e.target.value)} disabled={isFurtherMLD} className={inputStyles}>
                                                <option>EquityLinkedDebenture</option>
                                                <option>DebtLinkedDebenture</option>
                                                <option>Commodity Linked Debenture</option>
                                            </select>
                                        </FormField>
                                        <FormField label="Instrument Name" required>
                                            <input type="text" value={selectedProduct.instrumentName || ''} disabled className={inputStyles} />
                                        </FormField>
                                    </div>

                                    <h5 className="text-md font-semibold text-slate-600 dark:text-slate-300 mb-2 mt-6">Product Structure</h5>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
                                        {/* Tenure - NCD Only */}
                                        {isNCDProduct && (
                                            <FormField label="Tenure (Months)" required>
                                                <input
                                                    type="number"
                                                    value={selectedProduct.tenure || ''}
                                                    onChange={e => handleProductChange('tenure', parseInt(e.target.value))}
                                                    className={inputStyles}
                                                    placeholder="Enter tenure in months"
                                                />
                                            </FormField>
                                        )}

                                        {/* MLD Specific Fields Sequence: Option Type > Marketing Name > Asset Type */}
                                        {!isNCDProduct && (
                                            <>
                                                <FormField label="Option Type">
                                                    <select value={selectedProduct.optionType || ''} onChange={e => handleProductChange('optionType', e.target.value)} disabled={isFurtherMLD} className={inputStyles}>
                                                        <option value="">Select Option Type</option>
                                                        <option value="Spread">Spread</option>
                                                        <option value="Digital">Digital</option>
                                                        <option value="Digitals Strip">Digitals Strip</option>
                                                        <option value="Uncapped PR">Uncapped PR</option>
                                                        <option value="Knockout">Knockout</option>
                                                        <option value="Fixed + PR Capped">Fixed + PR Capped</option>
                                                        <option value="AutoLock">AutoLock</option>
                                                        <option value="Autocallable">Autocallable</option>
                                                        <option value="Non PP">Non PP</option>
                                                    </select>
                                                </FormField>
                                                <FormField label="Marketing Name">
                                                    <select value={selectedProduct.marketingName || ''} onChange={e => handleProductChange('marketingName', e.target.value)} disabled={isFurtherMLD} className={inputStyles}>
                                                        <option value="">Select Marketing Name</option>
                                                        <option value="All Weather Equity">All Weather Equity</option>
                                                        <option value="All Weather Gold">All Weather Gold</option>
                                                        <option value="Digital">Digital</option>
                                                        <option value="Upside Ladder">Upside Ladder</option>
                                                        <option value="Wedding Cake">Wedding Cake</option>
                                                        <option value="Poll Vault">Poll Vault</option>
                                                        <option value="Shark Fin">Shark Fin</option>
                                                        <option value="Twin Win">Twin Win</option>
                                                        <option value="AutoLock">AutoLock</option>
                                                        <option value="Autocallable">Autocallable</option>
                                                        <option value="Opti Yield">Opti Yield</option>
                                                    </select>
                                                </FormField>
                                                <FormField label="Asset Type">
                                                    <select value={selectedProduct.assetType || ''} onChange={e => handleProductChange('assetType', e.target.value)} disabled={isFurtherMLD} className={inputStyles}>
                                                        <option value="">Select Asset Type</option>
                                                        <option value="Equity">Equity</option>
                                                        <option value="Commodity">Commodity</option>
                                                        <option value="Debt">Debt</option>
                                                    </select>
                                                </FormField>
                                            </>
                                        )}

                                        <FormField label="Face Value" required>
                                            <input type="number" value={selectedProduct.faceValue ?? ''} onChange={e => handleProductChange('faceValue', parseFloat(e.target.value))} className={inputStyles} />
                                        </FormField>

                                        {/* Capital Protection & Security Cover - MLD Only */}
                                        {!isNCDProduct && (
                                            <>
                                                <FormField label="Capital Protection">
                                                    <input type="number" value={selectedProduct.capitalProtection ?? ''} onChange={e => handleProductChange('capitalProtection', parseFloat(e.target.value))} disabled={isFurtherMLD} className={inputStyles} />
                                                </FormField>
                                                <FormField label="Security Cover">
                                                    <input type="number" value={selectedProduct.securityCover ?? ''} onChange={e => handleProductChange('securityCover', parseFloat(e.target.value))} disabled={isFurtherMLD} className={inputStyles} />
                                                </FormField>
                                            </>
                                        )}


                                        <FormField label="Options on the Note" required>
                                            <select value={selectedProduct.optionsOnTheNote || ''} onChange={e => handleProductChange('optionsOnTheNote', e.target.value)} className={inputStyles}>
                                                <option>None</option>
                                                <option>Call Option</option>
                                                <option>Put Option</option>
                                                <option value="Both">Both</option>
                                            </select>
                                        </FormField>
                                        <FormField label="Early Redemption" required>
                                            <select value={selectedProduct.earlyRedemption || ''} onChange={e => handleProductChange('earlyRedemption', e.target.value)} disabled={isFurtherMLD} className={inputStyles}>
                                                <option>Allowed</option>
                                                <option>Not Allowed</option>
                                            </select>
                                        </FormField>
                                        <FormField label="Buy Back" required>
                                            <select value={selectedProduct.buyBack || ''} onChange={e => handleProductChange('buyBack', e.target.value)} className={inputStyles}>
                                                <option>Allowed</option>
                                                <option>Not Allowed</option>
                                            </select>
                                        </FormField>
                                    </div>

                                    {/* Underlying Assets - MLD Only */}
                                    {!isNCDProduct && (
                                        <>
                                            <h5 className="text-md font-semibold text-slate-600 dark:text-slate-300 mb-2 mt-6">Underlying Assets</h5>
                                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
                                                <FormField label="Underlying" required>
                                                    <MultiSelectUnderlying
                                                        assets={mldAssets}
                                                        selectedWeightage={selectedProduct.underlyingWeightage || []}
                                                        onSelectionChange={(newSelection) => !isFurtherMLD && handleProductChange('underlyingWeightage', newSelection)}
                                                    />
                                                </FormField>
                                            </div>
                                        </>
                                    )}

                                    {/* Rating Section - NCD Only */}
                                    {isNCDProduct && (
                                        <div className="mt-6">
                                            <NCDRatingSection
                                                formData={selectedProduct}
                                                onChange={handleProductChange}
                                                ratingAgencies={props.ratingAgencies}
                                            />
                                        </div>
                                    )}

                                    {/* Options Section - NCD Only */}
                                    {isNCDProduct && (
                                        <div className="mt-6">
                                            <NCDOptionsSection
                                                formData={selectedProduct}
                                                onChange={handleProductChange}
                                            />
                                        </div>
                                    )}
                                    {!isNCDProduct && (
                                        <div className="mt-4">
                                            <div className="rounded-lg border border-slate-200 dark:border-slate-700">
                                                <div className="flex justify-between items-center p-2 bg-slate-50 dark:bg-slate-700/50 rounded-t-lg">
                                                    <h4 className="font-semibold text-slate-700 dark:text-slate-200 text-sm">Underlying Weightage</h4>
                                                </div>
                                                <div className="overflow-x-auto">
                                                    <table className="w-full text-sm">
                                                        <thead className="text-xs text-slate-700 uppercase bg-slate-50 dark:bg-slate-700 dark:text-slate-300">
                                                            <tr>
                                                                <th className="p-2 font-semibold text-left">Underlying</th>
                                                                <th className="p-2 font-semibold text-left">Security Weightage (%)</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody className="text-slate-800 dark:text-slate-100">
                                                            {selectedProduct.underlyingWeightage && selectedProduct.underlyingWeightage.length > 0 ? selectedProduct.underlyingWeightage.map((item, index) => (
                                                                <tr key={item.id} className="border-t border-slate-200 dark:border-slate-700">
                                                                    <td className="p-2 align-top">{item.underlying}</td>
                                                                    <td className="p-2 align-top">
                                                                        <input
                                                                            type="number"
                                                                            value={item.securityWeightage}
                                                                            onChange={(e) => {
                                                                                const newWeightage = [...(selectedProduct.underlyingWeightage || [])];
                                                                                newWeightage[index].securityWeightage = parseFloat(e.target.value) || 0;
                                                                                handleProductChange('underlyingWeightage', newWeightage);
                                                                            }}
                                                                            disabled={isFurtherMLD}
                                                                            className={`${inputStyles} w-24`}
                                                                        />
                                                                    </td>
                                                                </tr>
                                                            )) : (
                                                                <tr><td colSpan={2} className="p-4 text-center text-slate-500 border-t border-slate-200 dark:border-slate-700">Select underlyings to set weightage</td></tr>
                                                            )}
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    <h5 className="text-md font-semibold text-slate-600 dark:text-slate-300 mb-2 mt-6">Listing & Security</h5>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
                                        <FormField label="Listing Status">
                                            <select value={selectedProduct.listingStatus || ''} onChange={e => handleProductChange('listingStatus', e.target.value)} className={inputStyles}>
                                                <option>Listed</option>
                                                <option>Unlisted</option>
                                                <option>To be listed</option>
                                            </select>
                                        </FormField>
                                        <FormField label="Listing Exchange" required>
                                            <select value={selectedProduct.listingExchange || ''} onChange={e => handleProductChange('listingExchange', e.target.value)} className={inputStyles}>
                                                <option value="BSE">BSE</option>
                                                <option value="NSE">NSE</option>
                                            </select>
                                        </FormField>
                                        <FormField label="Type Of Security">
                                            <select value={selectedProduct.typeOfSecurity || ''} onChange={e => handleProductChange('typeOfSecurity', e.target.value)} className={inputStyles}>
                                                <option value="">Select Type Of Security</option>
                                                <option value="Secured">Secured</option>
                                                <option value="Unsecured">Unsecured</option>
                                                <option value="Tier I Unsecured">Tier I Unsecured</option>
                                                <option value="Tier II Unsecured">Tier II Unsecured</option>
                                                <option value="Perpetual">Perpetual</option>
                                            </select>
                                        </FormField>
                                        <FormField label="Security">
                                            <select value={selectedProduct.security || ''} onChange={e => handleProductChange('security', e.target.value)} disabled={isFurtherMLD} className={inputStyles}>
                                                <option value="Security1">Security Type A</option>
                                                <option value="Security2">Security Type B</option>
                                            </select>
                                        </FormField>
                                        {isNCDProduct && (
                                            <FormField label="Tier" required>
                                                <select value={selectedProduct.tier || ''} onChange={e => handleProductChange('tier', e.target.value)} className={inputStyles}>
                                                    <option>Tier 2</option>
                                                </select>
                                            </FormField>
                                        )}
                                        <FormField label="ISIN" required>
                                            <input
                                                type="text"
                                                value={selectedProduct.isin || ''}
                                                onChange={e => handleProductChange('isin', e.target.value.toUpperCase())}
                                                className={inputStyles}
                                                placeholder="Enter ISIN"
                                                maxLength={12}
                                                disabled={true}
                                            />
                                        </FormField>
                                    </div>

                                    {!isNCDProduct && (
                                        <>
                                            <h5 className="text-md font-semibold text-slate-600 dark:text-slate-300 mb-2 mt-6">Regulatory & Other</h5>
                                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
                                                <div className="flex items-center space-x-2 pt-6">
                                                    <input id="showKid" type="checkbox" checked={selectedProduct.showKidReferenceNo || false} onChange={e => handleProductChange('showKidReferenceNo', e.target.checked)} className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                                                    <label htmlFor="showKid" className="text-sm font-medium text-slate-700 dark:text-slate-300">Show KID Reference No</label>
                                                </div>
                                                <FormField label="KID Reference No"><input type="text" value={selectedProduct.kidReferenceNo || ''} onChange={e => handleProductChange('kidReferenceNo', e.target.value)} disabled={!selectedProduct.showKidReferenceNo} className={inputStyles} /></FormField>
                                                <FormField label="Type Of Placement Memorandum">
                                                    <select
                                                        value={selectedProduct.typeOfPlacementMemorandum || 'Private placement'}
                                                        onChange={e => handleProductChange('typeOfPlacementMemorandum', e.target.value)}
                                                        className={inputStyles}
                                                    >
                                                        <option value="Private placement">Private placement</option>
                                                        <option value="Public Placement">Public Placement</option>
                                                    </select>
                                                </FormField>
                                            </div>
                                        </>
                                    )}
                                </FormSection>
                            </fieldset>
                        )}

                        {/* MLD Step 1 */}
                        {!isNCDProduct && currentStep === 1 && (
                            <fieldset disabled={viewMode} className="contents">
                                <FormSection title="Primary Issuance Details">
                                    <h5 className="text-md font-semibold text-slate-600 dark:text-slate-300 mb-2 mt-4">Issue Details</h5>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
                                        <FormField label="Issue Size (Total) (in Cr)"><input type="number" value={selectedProduct.issueSize || ''} onChange={e => handleProductChange('issueSize', parseFloat(e.target.value))} className={inputStyles} placeholder="Enter amount in figures" /></FormField>
                                        <FormField label="Issue Size in Words" className="lg:col-span-2"><textarea value={selectedProduct.issueSizeInWords || ''} disabled className={`${inputStyles} bg-slate-100 dark:bg-slate-800`} rows={1}></textarea></FormField>
                                        <FormField label="Effective Issue Price (in Units)" required>
                                            <input type="number" value={selectedProduct.effectiveIssuePrice ?? ''} onChange={e => handleProductChange('effectiveIssuePrice', parseFloat(e.target.value))} className={inputStyles} />
                                        </FormField>
                                        <FormField label="Issue Type">
                                            <select value={selectedProduct.issueType || ''} disabled className={inputStyles}>
                                                <option>AtDiscount</option>
                                                <option>AtPar</option>
                                                <option>AtPremium</option>
                                            </select>
                                        </FormField>
                                        <FormField label="Min Application Size (in Units)" required>
                                            <input type="number" value={selectedProduct.minApplicationSize ?? ''} onChange={e => handleProductChange('minApplicationSize', parseFloat(e.target.value))} className={inputStyles} />
                                        </FormField>
                                        <FormField label="Redemption Value (in Units)" required>
                                            <input type="number" value={selectedProduct.redemptionValue ?? ''} onChange={e => handleProductChange('redemptionValue', parseFloat(e.target.value))} className={inputStyles} />
                                        </FormField>
                                        <FormField label="Redemption Type" required>
                                            <select value={selectedProduct.redemptionType || ''} disabled className={inputStyles}>
                                                <option>AT PAR</option>
                                                <option>At Premium</option>
                                                <option>At Discount</option>
                                            </select>
                                        </FormField>
                                        <FormField label="Multiples Of (in Units)">
                                            <input type="number" value={selectedProduct.multiplesOf ?? ''} onChange={e => handleProductChange('multiplesOf', parseFloat(e.target.value))} className={inputStyles} />
                                        </FormField>
                                    </div>

                                    <h5 className="text-md font-semibold text-slate-600 dark:text-slate-300 mb-2 mt-6">Key Dates</h5>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
                                        <FormField label="Launch Date" required><DateInput name="launchDate" value={selectedProduct.launchDate} onChange={e => handleProductChange('launchDate', e.target.value)} /></FormField>
                                        <FormField label="Issue Open Date" required><DateInput name="issueOpenDate" value={selectedProduct.issueOpenDate} onChange={e => handleProductChange('issueOpenDate', e.target.value)} /></FormField>
                                        <FormField label="Issue Close Date" required><DateInput name="issueCloseDate" value={selectedProduct.issueCloseDate} onChange={e => handleProductChange('issueCloseDate', e.target.value)} /></FormField>
                                        <FormField label="Clear Fund Date" required><DateInput name="clearFundDate" value={selectedProduct.clearFundDate} onChange={e => handleProductChange('clearFundDate', e.target.value)} /></FormField>

                                        <FormField label="Allotment Date" required><DateInput name="allotmentDate" value={selectedProduct.allotmentDate} onChange={e => handleProductChange('allotmentDate', e.target.value)} /></FormField>
                                        <FormField label="Redemption Date" required><DateInput name="redemptionDate" value={selectedProduct.redemptionDate} onChange={e => handleProductChange('redemptionDate', e.target.value)} /></FormField>
                                        {isNCDProduct && (
                                            <FormField label="Early Redemption Date"><DateInput name="earlyRedemptionDate" value={selectedProduct.earlyRedemptionDate} onChange={e => handleProductChange('earlyRedemptionDate', e.target.value)} /></FormField>
                                        )}
                                        <FormField label="Record Date">
                                            <DateInput name="recordDate" value={selectedProduct.recordDate} onChange={() => { }} disabled />
                                        </FormField>
                                        <FormField label="Gid Date"><DateInput name="gidDate" value={selectedProduct.gidDate} onChange={e => handleProductChange('gidDate', e.target.value)} /></FormField>
                                    </div>

                                    <h5 className="text-md font-semibold text-slate-600 dark:text-slate-300 mb-2 mt-6">Tenure</h5>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
                                        <FormField label="Tenor in Days" required>
                                            <input type="number" value={selectedProduct.tenorInDays ?? ''} disabled className={inputStyles} />
                                        </FormField>
                                        <FormField label="Tenor From Deemed Date Of Allotment" required>
                                            <input type="number" value={selectedProduct.tenorFromDeemedDateOfAllotment ?? ''} disabled className={inputStyles} />
                                        </FormField>
                                    </div>

                                    <h5 className="text-md font-semibold text-slate-600 dark:text-slate-300 mb-2 mt-6">Operational Details</h5>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
                                        <FormField label="Funds Settlement" required>
                                            <select value={selectedProduct.fundsSettlement || ''} onChange={e => handleProductChange('fundsSettlement', e.target.value)} className={inputStyles}>
                                                <option>Cheque</option>
                                                <option>NEFT</option>
                                                <option>RTGS</option>
                                            </select>
                                        </FormField>
                                        <FormField label="RTA" required>
                                            <select value={selectedProduct.rta || ''} onChange={e => handleProductChange('rta', e.target.value)} className={inputStyles}>
                                                <option>KFin Technologies Limited</option>
                                                <option>Link Intime India Pvt Ltd</option>
                                            </select>
                                        </FormField>
                                        <FormField label="Depository" required>
                                            <select value={selectedProduct.depository || ''} onChange={e => handleProductChange('depository', e.target.value)} className={inputStyles}>
                                                <option>NSDLCDSL</option>
                                                <option>CSDL</option>
                                                <option>NSDL</option>
                                                <option>Both</option>
                                            </select>
                                        </FormField>
                                        <FormField label="Issue Mode" required>
                                            <select value={selectedProduct.issueMode || ''} onChange={e => handleProductChange('issueMode', e.target.value)} className={inputStyles}>
                                                <option>Dematerialized</option>
                                                <option>Physical</option>
                                            </select>
                                        </FormField>
                                        <FormField label="Trading Mode" required>
                                            <select value={selectedProduct.tradingMode || ''} onChange={e => handleProductChange('tradingMode', e.target.value)} className={inputStyles}>
                                                <option>Dematerialized</option>
                                                <option>Physical</option>
                                            </select>
                                        </FormField>
                                    </div>

                                </FormSection>
                            </fieldset>
                        )}

                        {!isNCDProduct && currentStep === 2 && (
                            <fieldset disabled={viewMode} className="contents">
                                <FormSection title="Product Specification">
                                    {selectedProduct.productTypeDetail === 'Non Principal Protected' ||
                                        (selectedProduct.productTypeDetail === 'Principal Protected' &&
                                            ['Spread', 'Digital', 'Digitals Strip', 'Uncapped PR', 'Knockout', 'Fixed + PR Capped', 'AutoLock', 'Autocallable'].includes(selectedProduct.optionType || '')) ? (
                                        <div className="space-y-8">
                                            {/* Principal Protected + Digital Case */}
                                            {selectedProduct.productTypeDetail === 'Principal Protected' && selectedProduct.optionType === 'Digital' && (
                                                <div>
                                                    <h5 className="text-md font-semibold text-slate-600 dark:text-slate-300 mb-4">Specification Fields</h5>
                                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                                        <FormField label="Barrier">
                                                            <input type="number" step="0.01" value={selectedProduct.barrier ?? ''} onChange={e => handleProductChange('barrier', parseFloat(e.target.value))} className={inputStyles} placeholder="Percentage level (e.g., 60.00)" />
                                                        </FormField>
                                                        <FormField label="Coupon">
                                                            <input type="number" step="0.01" value={selectedProduct.digitalCoupon ?? ''} onChange={e => handleProductChange('digitalCoupon', parseFloat(e.target.value))} className={inputStyles} placeholder="Annualized payout rate %" />
                                                        </FormField>
                                                    </div>
                                                </div>
                                            )}

                                            {/* Principal Protected + Uncapped PR Case */}
                                            {selectedProduct.productTypeDetail === 'Principal Protected' && selectedProduct.optionType === 'Uncapped PR' && (
                                                <div>
                                                    <h5 className="text-md font-semibold text-slate-600 dark:text-slate-300 mb-4">Specification Fields</h5>
                                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                                        <FormField label="Strike">
                                                            <input type="number" step="0.01" value={selectedProduct.strike ?? ''} onChange={e => handleProductChange('strike', parseFloat(e.target.value))} className={inputStyles} placeholder="Percentage level (e.g., 100.00)" />
                                                        </FormField>
                                                    </div>
                                                </div>
                                            )}

                                            {/* Principal Protected + Knockout Case */}
                                            {selectedProduct.productTypeDetail === 'Principal Protected' && selectedProduct.optionType === 'Knockout' && (
                                                <div>
                                                    <h5 className="text-md font-semibold text-slate-600 dark:text-slate-300 mb-4">Specification Fields</h5>
                                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                                        <FormField label="Strike">
                                                            <input type="number" step="0.01" value={selectedProduct.strike ?? ''} onChange={e => handleProductChange('strike', parseFloat(e.target.value))} className={inputStyles} placeholder="Percentage level (e.g., 100.00)" />
                                                        </FormField>
                                                        <FormField label="Barrier">
                                                            <input type="number" step="0.01" value={selectedProduct.barrier ?? ''} onChange={e => handleProductChange('barrier', parseFloat(e.target.value))} className={inputStyles} placeholder="Percentage level (e.g., 70.00)" />
                                                        </FormField>
                                                        <FormField label="Rebate Coupon (RC)">
                                                            <input type="number" step="0.01" value={selectedProduct.rebateCoupon ?? ''} onChange={e => handleProductChange('rebateCoupon', parseFloat(e.target.value))} className={inputStyles} placeholder="Fixed payout % (e.g., 5.00)" />
                                                        </FormField>
                                                    </div>
                                                </div>
                                            )}

                                            {/* Principal Protected + AutoLock Case */}
                                            {selectedProduct.productTypeDetail === 'Principal Protected' && selectedProduct.optionType === 'AutoLock' && (
                                                <div>
                                                    <h5 className="text-md font-semibold text-slate-600 dark:text-slate-300 mb-4">Specification Fields</h5>
                                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                                        <FormField label="Barrier">
                                                            <input type="number" step="0.01" value={selectedProduct.barrier ?? ''} onChange={e => handleProductChange('barrier', parseFloat(e.target.value))} className={inputStyles} placeholder="Percentage level (e.g., 60.00)" />
                                                        </FormField>
                                                        <FormField label="Coupon">
                                                            <input type="number" step="0.01" value={selectedProduct.digitalCoupon ?? ''} onChange={e => handleProductChange('digitalCoupon', parseFloat(e.target.value))} className={inputStyles} placeholder="Annualized payout rate % (e.g., 8.50)" />
                                                        </FormField>
                                                    </div>
                                                </div>
                                            )}

                                            {/* Principal Protected + Autocallable Case */}
                                            {selectedProduct.productTypeDetail === 'Principal Protected' && selectedProduct.optionType === 'Autocallable' && (
                                                <div>
                                                    <div className="flex justify-between items-center mb-4">
                                                        <h5 className="text-md font-semibold text-slate-600 dark:text-slate-300">Autocallable Legs</h5>
                                                        <div className="flex gap-2">
                                                            <button onClick={handleAddAutocallLeg} className="px-3 py-1 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700 transition-colors">Add Leg</button>
                                                            <button onClick={handleRemoveAutocallLeg} className="px-3 py-1 bg-red-600 text-white rounded-md text-sm hover:bg-red-700 transition-colors">Remove Leg</button>
                                                        </div>
                                                    </div>
                                                    <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
                                                        <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
                                                            <thead className="bg-slate-50 dark:bg-slate-800/50">
                                                                <tr>
                                                                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Barrier</th>
                                                                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Tenure</th>
                                                                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Coupon</th>
                                                                </tr>
                                                            </thead>
                                                            <tbody className="bg-white dark:bg-slate-900 divide-y divide-slate-200 dark:divide-slate-700">
                                                                {(selectedProduct.autocallLegs || []).map((leg, index) => (
                                                                    <tr key={leg.id}>
                                                                        <td className="px-4 py-2">
                                                                            <input type="number" step="0.01" value={leg.barrier} onChange={e => handleAutocallLegChange(index, 'barrier', parseFloat(e.target.value))} className={inputStyles} placeholder="Barrier %" />
                                                                        </td>
                                                                        <td className="px-4 py-2">
                                                                            <input type="text" value={leg.tenure} onChange={e => handleAutocallLegChange(index, 'tenure', e.target.value)} className={inputStyles} placeholder="Duration (e.g., 12 Months)" />
                                                                        </td>
                                                                        <td className="px-4 py-2">
                                                                            <input type="number" step="0.01" value={leg.coupon} onChange={e => handleAutocallLegChange(index, 'coupon', parseFloat(e.target.value))} className={inputStyles} placeholder="Payout rate %" />
                                                                        </td>
                                                                    </tr>
                                                                ))}
                                                                {(!selectedProduct.autocallLegs || selectedProduct.autocallLegs.length === 0) && (
                                                                    <tr>
                                                                        <td colSpan={3} className="px-4 py-8 text-center text-slate-400 italic">No legs added. Click "Add Leg" to start.</td>
                                                                    </tr>
                                                                )}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            )}

                                            {/* Principal Protected + Digital Strip Case */}
                                            {selectedProduct.productTypeDetail === 'Principal Protected' && selectedProduct.optionType === 'Digitals Strip' && (
                                                <div>
                                                    <h5 className="text-md font-semibold text-slate-600 dark:text-slate-300 mb-4">Digital Strip Specification</h5>

                                                    {/* Max Coupon Logic */}
                                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                                                        <FormField label="Max Coupon Trigger">
                                                            <input type="number" step="0.01" value={selectedProduct.maxCouponTrigger ?? ''} onChange={e => handleProductChange('maxCouponTrigger', parseFloat(e.target.value))} className={inputStyles} placeholder="Threshold (e.g. 120.00)" />
                                                        </FormField>
                                                        <FormField label="Max Coupon Rate">
                                                            <input type="number" step="0.01" value={selectedProduct.maxCouponRate ?? ''} onChange={e => handleProductChange('maxCouponRate', parseFloat(e.target.value))} className={inputStyles} placeholder="Max payout % (e.g. 15.00)" />
                                                        </FormField>
                                                        <FormField label="Condition Operator">
                                                            <select value={selectedProduct.conditionOperator || ''} onChange={e => handleProductChange('conditionOperator', e.target.value)} className={inputStyles}>
                                                                <option value="">Select Operator</option>
                                                                <option value="Greater Than">Greater Than</option>
                                                                <option value="Greater Than or Equal">Greater Than or Equal</option>
                                                                <option value="Less Than">Less Than</option>
                                                                <option value="Less Than or Equal">Less Than or Equal</option>
                                                                <option value="Equal">Equal</option>
                                                            </select>
                                                        </FormField>
                                                    </div>

                                                    {/* Digital Strip Legs Table */}
                                                    <div className="flex justify-between items-center mb-4">
                                                        <h5 className="text-md font-semibold text-slate-600 dark:text-slate-300">Digital Legs</h5>
                                                        <div className="flex gap-2">
                                                            <button onClick={handleAddDigitalStripLeg} className="px-3 py-1 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700 transition-colors">Add Leg</button>
                                                            <button onClick={handleRemoveDigitalStripLeg} className="px-3 py-1 bg-red-600 text-white rounded-md text-sm hover:bg-red-700 transition-colors">Remove Leg</button>
                                                        </div>
                                                    </div>
                                                    <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
                                                        <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
                                                            <thead className="bg-slate-50 dark:bg-slate-800/50">
                                                                <tr>
                                                                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Sequence ID</th>
                                                                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Lower Bound (%)</th>
                                                                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Higher Bound (%)</th>
                                                                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Coupon (%)</th>
                                                                </tr>
                                                            </thead>
                                                            <tbody className="bg-white dark:bg-slate-900 divide-y divide-slate-200 dark:divide-slate-700">
                                                                {(selectedProduct.digitalStripLegs || []).map((leg, index) => (
                                                                    <tr key={leg.id}>
                                                                        <td className="px-4 py-2">
                                                                            <input type="number" value={leg.sequenceId} disabled className={`${inputStyles} bg-slate-100 dark:bg-slate-800`} />
                                                                        </td>
                                                                        <td className="px-4 py-2">
                                                                            <input type="number" step="0.01" value={leg.lowerBound} onChange={e => handleDigitalStripLegChange(index, 'lowerBound', parseFloat(e.target.value))} className={inputStyles} placeholder="Start Range" />
                                                                        </td>
                                                                        <td className="px-4 py-2">
                                                                            <input type="number" step="0.01" value={leg.higherBound} onChange={e => handleDigitalStripLegChange(index, 'higherBound', parseFloat(e.target.value))} className={inputStyles} placeholder="End Range" />
                                                                        </td>
                                                                        <td className="px-4 py-2">
                                                                            <input type="number" step="0.01" value={leg.coupon} onChange={e => handleDigitalStripLegChange(index, 'coupon', parseFloat(e.target.value))} className={inputStyles} placeholder="Payout rate %" />
                                                                        </td>
                                                                    </tr>
                                                                ))}
                                                                {(!selectedProduct.digitalStripLegs || selectedProduct.digitalStripLegs.length === 0) && (
                                                                    <tr>
                                                                        <td colSpan={4} className="px-4 py-8 text-center text-slate-400 italic">No legs added. Click "Add Leg" to start.</td>
                                                                    </tr>
                                                                )}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            )}

                                            {/* Default Case: Non Principal Protected OR Principal Protected + (Spread OR Fixed + PR Capped) */}
                                            {(selectedProduct.productTypeDetail === 'Non Principal Protected' ||
                                                (selectedProduct.productTypeDetail === 'Principal Protected' &&
                                                    ['Spread', 'Fixed + PR Capped'].includes(selectedProduct.optionType || ''))) && (
                                                    <div>
                                                        <h5 className="text-md font-semibold text-slate-600 dark:text-slate-300 mb-4">Major Fields</h5>
                                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                                            {selectedProduct.optionType === 'Fixed + PR Capped' && (
                                                                <FormField label="Fixed Coupon">
                                                                    <input type="number" step="0.01" value={selectedProduct.fixedCoupon ?? ''} onChange={e => handleProductChange('fixedCoupon', parseFloat(e.target.value))} className={inputStyles} placeholder="Guaranteed rate %" />
                                                                </FormField>
                                                            )}
                                                            <FormField label="Lower Strike">
                                                                <input type="number" step="0.01" value={selectedProduct.lowerStrike ?? ''} onChange={e => handleProductChange('lowerStrike', parseFloat(e.target.value))} className={inputStyles} placeholder="Percentage (e.g., 95.00)" />
                                                            </FormField>
                                                            <FormField label="Higher Strike">
                                                                <input type="number" step="0.01" value={selectedProduct.higherStrike ?? ''} onChange={e => handleProductChange('higherStrike', parseFloat(e.target.value))} className={inputStyles} placeholder="Percentage (e.g., 105.00)" />
                                                            </FormField>
                                                            <FormField label="Max Coupon through PR">
                                                                <input type="number" step="0.01" value={selectedProduct.maxCouponThroughPR ?? ''} onChange={e => handleProductChange('maxCouponThroughPR', parseFloat(e.target.value))} className={inputStyles} placeholder="Percentage Cap" />
                                                            </FormField>
                                                            {selectedProduct.optionType !== 'Fixed + PR Capped' && (
                                                                <FormField label="Digital (Y/N)">
                                                                    <div className="flex items-center h-10">
                                                                        <input
                                                                            type="checkbox"
                                                                            checked={selectedProduct.isDigital || false}
                                                                            onChange={e => handleProductChange('isDigital', e.target.checked)}
                                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                                                                        />
                                                                        <span className="ml-2 text-sm text-slate-500 italic">Enable Digital Payout</span>
                                                                    </div>
                                                                </FormField>
                                                            )}
                                                            <FormField label="Digital Strike (DS)">
                                                                <input
                                                                    type="number"
                                                                    step="0.01"
                                                                    disabled={selectedProduct.optionType !== 'Fixed + PR Capped' && !selectedProduct.isDigital}
                                                                    value={selectedProduct.digitalStrike ?? ''}
                                                                    onChange={e => handleProductChange('digitalStrike', parseFloat(e.target.value))}
                                                                    className={`${inputStyles} ${(selectedProduct.optionType !== 'Fixed + PR Capped' && !selectedProduct.isDigital) ? 'bg-slate-50 dark:bg-slate-800/50 cursor-not-allowed opacity-60' : ''}`}
                                                                    placeholder="Percentage (e.g., 100.00)"
                                                                />
                                                            </FormField>
                                                            <FormField label="Digital Coupon (DC)">
                                                                <input
                                                                    type="number"
                                                                    step="0.01"
                                                                    disabled={selectedProduct.optionType !== 'Fixed + PR Capped' && !selectedProduct.isDigital}
                                                                    value={selectedProduct.digitalCoupon ?? ''}
                                                                    onChange={e => handleProductChange('digitalCoupon', parseFloat(e.target.value))}
                                                                    className={`${inputStyles} ${(selectedProduct.optionType !== 'Fixed + PR Capped' && !selectedProduct.isDigital) ? 'bg-slate-50 dark:bg-slate-800/50 cursor-not-allowed opacity-60' : ''}`}
                                                                    placeholder="Annualized %"
                                                                />
                                                            </FormField>
                                                            <FormField label="Max Coupon">
                                                                <input type="number" step="0.01" value={selectedProduct.maxCoupon ?? ''} onChange={e => handleProductChange('maxCoupon', parseFloat(e.target.value))} className={inputStyles} placeholder="Absolute Max %" />
                                                            </FormField>
                                                        </div>
                                                    </div>
                                                )}

                                            {selectedProduct.productTypeDetail === 'Non Principal Protected' && (
                                                <div>
                                                    <h5 className="text-md font-semibold text-slate-600 dark:text-slate-300 mb-4">Additional Fields</h5>
                                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                                        <FormField label="Downside Barrier Strike (DB)">
                                                            <input type="number" step="0.01" value={selectedProduct.downsideBarrierStrike ?? ''} onChange={e => handleProductChange('downsideBarrierStrike', parseFloat(e.target.value))} className={inputStyles} placeholder="Percentage %" />
                                                        </FormField>
                                                        <FormField label="Decay Multiple (DM)">
                                                            <input type="number" step="0.01" value={selectedProduct.decayMultiple ?? ''} onChange={e => handleProductChange('decayMultiple', parseFloat(e.target.value))} className={inputStyles} placeholder="Multiplier (e.g., 2.0x)" />
                                                        </FormField>
                                                        <FormField label="Catchup (Y/N)">
                                                            <div className="flex items-center h-10">
                                                                <input
                                                                    type="checkbox"
                                                                    checked={selectedProduct.catchup || false}
                                                                    onChange={e => handleProductChange('catchup', e.target.checked)}
                                                                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                                                                />
                                                                <span className="ml-2 text-sm text-slate-500 italic">Toggle for Catchup</span>
                                                            </div>
                                                        </FormField>
                                                        <FormField label="Max loss Strike">
                                                            <input type="number" step="0.01" value={selectedProduct.maxLossStrike ?? ''} onChange={e => handleProductChange('maxLossStrike', parseFloat(e.target.value))} className={inputStyles} placeholder="Percentage level" />
                                                        </FormField>
                                                        <FormField label="Max loss">
                                                            <input type="number" step="0.01" value={selectedProduct.maxLoss ?? ''} onChange={e => handleProductChange('maxLoss', parseFloat(e.target.value))} className={inputStyles} placeholder="Percentage or Amount" />
                                                        </FormField>
                                                        <FormField label="Refinancing rate">
                                                            <input type="number" step="0.01" value={selectedProduct.refinancingRate ?? ''} onChange={e => handleProductChange('refinancingRate', parseFloat(e.target.value))} className={inputStyles} placeholder="Interest rate %" />
                                                        </FormField>
                                                        <FormField label="Coupon as on redemption date">
                                                            <input type="number" step="0.01" value={selectedProduct.couponAsOnRedemptionDate ?? ''} onChange={e => handleProductChange('couponAsOnRedemptionDate', parseFloat(e.target.value))} className={inputStyles} placeholder="Accrued value %" />
                                                        </FormField>
                                                        <FormField label="Coupon as on Call/Put date">
                                                            <input type="number" step="0.01" value={selectedProduct.couponAsOnCallPutDate ?? ''} onChange={e => handleProductChange('couponAsOnCallPutDate', parseFloat(e.target.value))} className={inputStyles} placeholder="Accrued value %" />
                                                        </FormField>
                                                        <FormField label="Call/Put option price">
                                                            <input type="number" step="0.01" value={selectedProduct.callPutOptionPrice ?? ''} onChange={e => handleProductChange('callPutOptionPrice', parseFloat(e.target.value))} className={inputStyles} placeholder="Currency Amount or %" />
                                                        </FormField>
                                                        <FormField label="Redemption Amount">
                                                            <input type="number" step="0.01" value={selectedProduct.redemptionAmount ?? ''} onChange={e => handleProductChange('redemptionAmount', parseFloat(e.target.value))} className={inputStyles} placeholder="Final payout amount" />
                                                        </FormField>
                                                        <FormField label="Max Coupon on call/put date">
                                                            <input type="number" step="0.01" value={selectedProduct.maxCouponOnCallPutDate ?? ''} onChange={e => handleProductChange('maxCouponOnCallPutDate', parseFloat(e.target.value))} className={inputStyles} placeholder="Percentage Cap" />
                                                        </FormField>
                                                        <FormField label="Max Coupon on Maturity">
                                                            <input type="number" step="0.01" value={selectedProduct.maxCouponOnMaturity ?? ''} onChange={e => handleProductChange('maxCouponOnMaturity', parseFloat(e.target.value))} className={inputStyles} placeholder="Percentage Cap" />
                                                        </FormField>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    ) : (
                                        <div className="p-8 text-center text-slate-500 italic bg-white dark:bg-[#1E293B] rounded-xl border border-dashed border-slate-300 dark:border-slate-700">
                                            Product Specification for {selectedProduct.productTypeDetail} products is currently being configured... (Requires 'Non Principal Protected', 'Principal Protected' + 'Spread', or 'Principal Protected' + 'Digital')
                                        </div>
                                    )}
                                </FormSection>
                            </fieldset>
                        )}

                        {!isNCDProduct && currentStep === 3 && (
                            <fieldset disabled={viewMode} className="contents">
                                <FormSection title="Payout Details">
                                    <h5 className="text-md font-semibold text-slate-600 dark:text-slate-300 mb-2">Fixing Dates & Levels</h5>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                                        <div className="space-y-2 p-4 border border-slate-200 dark:border-slate-700 rounded-lg">
                                            <FormField label="Initial Fixing Date">
                                                <DateInput name="initialFixingDate" value={selectedProduct.initialFixingDate} onChange={e => handleProductChange('initialFixingDate', e.target.value)} disabled={isFurtherMLD} />
                                            </FormField>

                                            <FormField label="Initial Fixing Date(s)">
                                                <div className="flex items-center space-x-2">
                                                    <select className={inputStyles} value={initialFixingConfig.count} onChange={(e) => setInitialFixingConfig(prev => ({ ...prev, count: parseInt(e.target.value) }))} disabled={isFurtherMLD}>
                                                        {Array.from({ length: 12 }, (_, i) => i + 1).map(n => <option key={n} value={n}>{n} Dates</option>)}
                                                    </select>
                                                    <select className={inputStyles} value={initialFixingConfig.frequency} onChange={(e) => setInitialFixingConfig(prev => ({ ...prev, frequency: e.target.value as any }))} disabled={isFurtherMLD}>
                                                        <option value="monthly">Monthly</option>
                                                        <option value="quarterly">Quarterly</option>
                                                        <option value="annually">Annually</option>
                                                    </select>
                                                    <button type="button" onClick={handleGenerateInitialFixingDates} disabled={isFurtherMLD} className="px-3 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 flex-shrink-0 disabled:opacity-50">Generate</button>
                                                </div>
                                                <textarea value={selectedProduct.initialFixingDates || ''} onChange={e => handleProductChange('initialFixingDates', e.target.value)} disabled={isFurtherMLD} rows={2} className={`${inputStyles} mt-2`} placeholder="Generated dates will appear here..." />
                                            </FormField>
                                        </div>
                                        <FormField label="Initial Fixing Level Description"><textarea value={selectedProduct.initialFixingLevelDescription || ''} onChange={e => handleProductChange('initialFixingLevelDescription', e.target.value)} disabled={isFurtherMLD} rows={4} className={`${inputStyles} h-full`} /></FormField>
                                        <div className="space-y-2 p-4 border border-slate-200 dark:border-slate-700 rounded-lg">
                                            <FormField label="Final Fixing Date">
                                                <DateInput name="finalFixingDate" value={selectedProduct.finalFixingDate} onChange={e => handleProductChange('finalFixingDate', e.target.value)} disabled={isFurtherMLD} />
                                            </FormField>
                                            <FormField label="Final Fixing Date(s)">
                                                <div className="flex items-center space-x-2">
                                                    <select className={inputStyles} value={finalFixingConfig.count} onChange={(e) => setFinalFixingConfig(prev => ({ ...prev, count: parseInt(e.target.value) }))} disabled={isFurtherMLD}>
                                                        {Array.from({ length: 12 }, (_, i) => i + 1).map(n => <option key={n} value={n}>{n} Dates</option>)}
                                                    </select>
                                                    <select className={inputStyles} value={finalFixingConfig.frequency} onChange={(e) => setFinalFixingConfig(prev => ({ ...prev, frequency: e.target.value as any }))} disabled={isFurtherMLD}>
                                                        <option value="monthly">Monthly</option>
                                                        <option value="quarterly">Quarterly</option>
                                                        <option value="annually">Annually</option>
                                                    </select>
                                                    <button type="button" onClick={handleGenerateFinalFixingDates} disabled={isFurtherMLD} className="px-3 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 flex-shrink-0 disabled:opacity-50">Generate</button>
                                                </div>
                                                <textarea value={selectedProduct.finalFixingDates || ''} onChange={e => handleProductChange('finalFixingDates', e.target.value)} disabled={isFurtherMLD} rows={2} className={`${inputStyles} mt-2`} placeholder="Generated dates will appear here..." />
                                            </FormField>
                                        </div>
                                        <FormField label="Final Fixing Level Description"><textarea value={selectedProduct.finalFixingLevelDescription || ''} onChange={e => handleProductChange('finalFixingLevelDescription', e.target.value)} disabled={isFurtherMLD} rows={4} className={`${inputStyles} h-full`} /></FormField>
                                    </div>

                                    <h5 className="text-md font-semibold text-slate-600 dark:text-slate-300 mb-2 mt-6">Payout Details</h5>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
                                        <FormField label="Total BI (%)"><input type="number" step="0.01" value={selectedProduct.totalIRR ?? ''} onChange={e => handleProductChange('totalIRR', parseFloat(e.target.value))} className={inputStyles} disabled={isFurtherMLD} /></FormField>
                                        <FormField label="Participation Rate (%)">
                                            <input
                                                type="number"
                                                step="0.01"
                                                value={selectedProduct.participationRate ?? ''}
                                                onChange={e => handleProductChange('participationRate', e.target.value === '' ? undefined : parseFloat(e.target.value))}
                                                className={inputStyles}
                                                disabled={isNCDProduct || isFurtherMLD}
                                                title={isNCDProduct ? "Not applicable for NCDs" : isFurtherMLD ? "Disabled for Further Issuance" : "Enter participation rate"}
                                            />
                                        </FormField>

                                    </div>

                                    <h5 className="text-md font-semibold text-slate-600 dark:text-slate-300 mb-2 mt-6">Scenarios</h5>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <FormField label="Coupon Scenario">
                                            <textarea
                                                value={selectedProduct.couponScenarios?.[0]?.coupon || ''}
                                                onChange={e => handleProductChange('couponScenarios', [{ id: 'cs1', coupon: e.target.value, scenario: '' }])}
                                                rows={4}
                                                className={inputStyles}
                                                placeholder="Describe the coupon scenario..."
                                                disabled={isFurtherMLD}
                                            />
                                        </FormField>
                                        <FormField label="Redemption Value">
                                            <input
                                                type="text"
                                                value={selectedProduct.redemptionValueFormula || "Face Value * (1 + Coupon)"}
                                                onChange={e => handleProductChange('redemptionValueFormula', e.target.value)}
                                                className={inputStyles}
                                                placeholder="Final payout formula or amount..."
                                                disabled={isFurtherMLD}
                                            />
                                        </FormField>
                                    </div>

                                    <h5 className="text-md font-semibold text-slate-600 dark:text-slate-300 mb-2 mt-6">Observation Series</h5>
                                    <div className="rounded-lg border border-slate-200 dark:border-slate-700">
                                        <div className="flex justify-between items-center p-2 bg-slate-50 dark:bg-slate-700/50 rounded-t-lg">
                                            <h4 className="font-semibold text-slate-700 dark:text-slate-200 text-sm">Series Details</h4>
                                            <div className="flex items-center">
                                                <button type="button" onClick={handleAddObservationSeries} className="p-1 text-slate-500 hover:text-slate-700 dark:hover:text-slate-200"><PlusIcon className="w-4 h-4" /></button>
                                                <button type="button" onClick={handleRemoveObservationSeries} className="p-1 text-slate-500 hover:text-slate-700 dark:hover:text-slate-200">
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 12H4" /></svg>
                                                </button>
                                            </div>
                                        </div>
                                        <div className="overflow-x-auto">
                                            <table className="w-full text-sm">
                                                <thead className="text-xs text-slate-700 uppercase bg-slate-50 dark:bg-slate-700 dark:text-slate-300">
                                                    <tr>
                                                        <th className="p-2 font-semibold text-left">Series Name</th>
                                                        <th className="p-2 font-semibold text-left">Observation Date</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="text-slate-800 dark:text-slate-100">
                                                    {(selectedProduct.observationSeries || []).map((series, index) => (
                                                        <tr key={series.id || index} className={`border-t border-slate-200 dark:border-slate-700 ${index % 2 !== 0 ? 'bg-slate-50 dark:bg-slate-800/50' : ''}`}>
                                                            <td className="p-2"><input type="text" value={series.seriesName || ''} onChange={e => handleObservationSeriesChange(index, 'seriesName', e.target.value)} className={inputStyles} placeholder="Enter Series Name" disabled={isFurtherMLD} /></td>
                                                            <td className="p-2"><DateInput name="observationDate" value={series.observationDate} onChange={e => handleObservationSeriesChange(index, 'observationDate', e.target.value)} disabled={isFurtherMLD} /></td>
                                                        </tr>
                                                    ))}
                                                    {(!selectedProduct.observationSeries || selectedProduct.observationSeries.length === 0) && (
                                                        <tr><td colSpan={2} className="p-4 text-center text-slate-500">No series added. Click + to add.</td></tr>
                                                    )}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </FormSection>
                            </fieldset>
                        )}

                        {!isNCDProduct && currentStep === 4 && (
                            <fieldset disabled={viewMode} className="contents">
                                <FormSection title="DTD/Rating">
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-4">
                                        <FormField label="Debenture Trustee Name" required>
                                            <select value={selectedProduct.trusteeId || ''} onChange={e => handleProductChange('trusteeId', e.target.value)} className={inputStyles}>
                                                <option value="">Select Trustee</option>
                                                {props.trustees.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                                            </select>
                                        </FormField>
                                        <FormField label="DTD Limit Code">
                                            <select
                                                value={selectedProduct.dtdLimitCode || ''}
                                                onChange={e => {
                                                    const code = e.target.value;
                                                    handleProductChange('dtdLimitCode', code);
                                                    if (code) {
                                                        handleProductChange('dtEffectiveDate', new Date().toISOString().split('T')[0]);
                                                    }
                                                }}
                                                className={inputStyles}
                                            >
                                                <option value="">Select DTD Limit</option>
                                                {props.dtdLimits?.filter(d => d.status === 'Active').map(dtd => (
                                                    <option key={dtd.id} value={dtd.limitCode}>{dtd.limitCode} - {props.trustees.find(t => t.id === dtd.trusteeId)?.name}</option>
                                                ))}
                                            </select>
                                        </FormField>
                                        <FormField label="Redemption Date" required>
                                            <DateInput name="redemptionDate" value={selectedProduct.redemptionDate} onChange={e => handleProductChange('redemptionDate', e.target.value)} disabled={isFurtherMLD} />
                                        </FormField>
                                        <FormField label="Available Limit of DTD">
                                            <input type="number" value={selectedProduct.availableDohLimit ?? ''} readOnly className={`${inputStyles} bg-slate-100 dark:bg-slate-700 cursor-not-allowed`} />
                                        </FormField>

                                        <FormField label="Rating Agency">
                                            <select value={selectedProduct.ratingAgency || ''} onChange={e => handleProductChange('ratingAgency', e.target.value)} className={inputStyles}>
                                                <option value="">Select Rating Agency</option>
                                                {props.ratingAgencies.map(ra => <option key={ra.id} value={ra.agencyCode}>{ra.name}</option>)}
                                            </select>
                                        </FormField>

                                        <FormField label="Rating">
                                            <select value={selectedProduct.rating || ''} onChange={e => handleProductChange('rating', e.target.value)} className={inputStyles}>
                                                <option value="">Select Rating</option>
                                                {['AAA', 'AA+', 'AA', 'A+', 'A', 'BBB', 'BB', 'B', 'C', 'D'].map(r => <option key={r} value={r}>{r}</option>)}
                                            </select>
                                        </FormField>
                                        <FormField label="Available Rating Limit">
                                            <input type="number" step="0.01" value={selectedProduct.availableRatingLimit ?? ''} onChange={e => handleProductChange('availableRatingLimit', parseFloat(e.target.value))} className={inputStyles} disabled />
                                        </FormField>
                                        <FormField label="Block CG Limit">
                                            <select value={selectedProduct.blockCgLimit || ''} onChange={e => handleProductChange('blockCgLimit', e.target.value)} className={inputStyles}>
                                                <option value="NO">NO</option>
                                                <option value="YES">YES</option>
                                            </select>
                                        </FormField>
                                        <FormField label="Block CG Remark">
                                            <input type="text" value={selectedProduct.blockCgRemark || ''} onChange={e => handleProductChange('blockCgRemark', e.target.value)} className={inputStyles} />
                                        </FormField>

                                        <div className="lg:col-span-2">
                                            <div className="flex items-center mb-1.5">
                                                <span className="text-sm font-medium text-slate-700 dark:text-slate-300 mr-2">Credit Rating Validation</span>
                                                <div className="flex items-center">
                                                    <label htmlFor="creditRatingIsValid" className="flex items-center cursor-pointer">
                                                        <span className="text-sm mr-2 text-slate-600 dark:text-slate-400">Credit Rating is valid</span>
                                                        <input
                                                            id="creditRatingIsValid"
                                                            type="checkbox"
                                                            checked={selectedProduct.creditRatingIsValid || false}
                                                            onChange={e => handleProductChange('creditRatingIsValid', e.target.checked)}
                                                            className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                                                        />
                                                    </label>
                                                </div>
                                            </div>
                                            <textarea
                                                value={selectedProduct.creditRatingValidation || ''}
                                                onChange={e => handleProductChange('creditRatingValidation', e.target.value)}
                                                rows={2}
                                                className={inputStyles}
                                                placeholder="Validation comments..."
                                            />
                                        </div>
                                        <div className="flex items-end pb-3">
                                            <div className="flex items-center h-full">
                                                <input
                                                    id="dualRating"
                                                    type="checkbox"
                                                    checked={selectedProduct.dualRating || false}
                                                    onChange={e => {
                                                        const isChecked = e.target.checked;
                                                        const currentRatings = selectedProduct.otherRatings || [];
                                                        let updates: any = { dualRating: isChecked };
                                                        if (isChecked && currentRatings.length === 0) {
                                                            updates.otherRatings = [{ agency: '', rating: '' }];
                                                        }
                                                        handleProductChange('dualRating', isChecked);
                                                        if (updates.otherRatings) handleProductChange('otherRatings', updates.otherRatings);
                                                    }}
                                                    className="h-5 w-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                                                />
                                                <label htmlFor="dualRating" className="ml-2 text-sm font-medium text-slate-700 dark:text-slate-300">Dual Rating</label>
                                            </div>
                                        </div>

                                        {selectedProduct.dualRating && (
                                            <div className="lg:col-span-4 mt-4 p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg border border-slate-200 dark:border-slate-600">
                                                <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">Additional Ratings</h4>
                                                {selectedProduct.otherRatings?.map((r, idx) => (
                                                    <div key={idx} className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3 items-end">
                                                        <FormField label="Rating Agency">
                                                            <select value={r.agency} onChange={(e) => handleOtherRatingChange(idx, 'agency', e.target.value)} className={inputStyles}>
                                                                <option value="">Select Agency</option>
                                                                {props.ratingAgencies.map(ra => <option key={ra.id} value={ra.agencyCode}>{ra.name}</option>)}
                                                            </select>
                                                        </FormField>
                                                        <FormField label="Rating">
                                                            <select value={r.rating} onChange={(e) => handleOtherRatingChange(idx, 'rating', e.target.value)} className={inputStyles}>
                                                                <option value="">Select Rating</option>
                                                                {['AAA', 'AA+', 'AA', 'A+', 'A', 'BBB', 'BB', 'B', 'C', 'D'].map(rt => <option key={rt} value={rt}>{rt}</option>)}
                                                            </select>
                                                        </FormField>
                                                        <button type="button" onClick={() => handleRemoveOtherRating(idx)} className="mb-1.5 p-2 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/50 rounded-full w-fit" title="Remove Rating">
                                                            <XIcon className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                ))}
                                                <button type="button" onClick={handleAddOtherRating} className="mt-2 flex items-center text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-medium">
                                                    <PlusIcon className="w-4 h-4 mr-1" /> Add Another Rating
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </FormSection>
                            </fieldset>
                        )}



                        {!isNCDProduct && currentStep === 5 && (
                            <fieldset disabled={viewMode} className="contents">
                                <FormSection title="Options">
                                    <OptionsSection
                                        formData={selectedProduct}
                                        onChange={handleProductChange}
                                    />
                                </FormSection>
                            </fieldset>
                        )}

                        {!isNCDProduct && currentStep === 6 && (
                            <fieldset disabled={viewMode} className="contents">
                                <FormSection title="Commission">
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                        <FormField label="TPA Remarks">
                                            <input type="text" value={selectedProduct.tpaRemarks || ''} onChange={e => handleProductChange('tpaRemarks', e.target.value)} className={inputStyles} />
                                        </FormField>
                                        <div className="md:col-span-3" />

                                        <FormField label="Placement Charges Entity">
                                            <select value={selectedProduct.placementChargesEntity || ''} onChange={e => handleProductChange('placementChargesEntity', e.target.value)} className={inputStyles}>
                                                <option value="">Select Entity</option>
                                                {props.issuers.map(i => <option key={i.id} value={i.name}>{i.name}</option>)}
                                            </select>
                                        </FormField>
                                        <FormField label="Placement Charges (%)">
                                            <input type="text" value={selectedProduct.placementCharges || ''} onChange={e => handleProductChange('placementCharges', e.target.value)} className={inputStyles} />
                                        </FormField>
                                        <FormField label="Inbuilt Charges (%)">
                                            <input type="number" value={selectedProduct.inbuiltCharges ?? ''} onChange={handleProductChange} name="inbuiltCharges" className={inputStyles} />
                                        </FormField>
                                        <FormField label="Referral Inbuilt Charge (%)">
                                            <input type="text" value={selectedProduct.referralInbuiltCharge || ''} onChange={e => handleProductChange('referralInbuiltCharge', e.target.value)} className={inputStyles} />
                                        </FormField>

                                        <div className="flex items-center pt-6">
                                            <input type="checkbox" id="isPartialUpload" checked={selectedProduct.isPartialUpload || false} onChange={e => handleProductChange('isPartialUpload', e.target.checked)} className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                                            <label htmlFor="isPartialUpload" className="ml-2 text-sm text-slate-700 dark:text-slate-300">Is Partial Upload</label>
                                        </div>
                                    </div>

                                    <div className="rounded-lg border border-slate-200 dark:border-slate-700 mt-4">
                                        <div className="flex justify-between items-center p-2 bg-slate-50 dark:bg-slate-700/50 rounded-t-lg">
                                            <h4 className="font-semibold text-slate-700 dark:text-slate-200 text-sm">Add Distributor Details</h4>
                                            <div className="flex items-center">
                                                <button type="button" onClick={handleAddDistributor} className="p-1 text-slate-500 hover:text-slate-700 dark:hover:text-slate-200"><PlusIcon className="w-4 h-4" /></button>
                                                <button type="button" onClick={handleRemoveDistributor} className="p-1 text-slate-500 hover:text-slate-700 dark:hover:text-slate-200"><XIcon className="w-4 h-4" /></button>
                                            </div>
                                        </div>
                                        <div className="overflow-x-auto">
                                            <table className="w-full text-sm">
                                                <thead className="text-xs text-slate-700 uppercase bg-slate-50 dark:bg-slate-700 dark:text-slate-300">
                                                    <tr>
                                                        <th className="p-2 font-semibold text-left">Distributor Name</th>
                                                        <th className="p-2 font-semibold text-left">Mode of Execution</th>
                                                        <th className="p-2 font-semibold text-left">Charges (%)</th>
                                                        <th className="p-2 font-semibold text-left">Referral Builtin (%)</th>
                                                        <th className="p-2 font-semibold text-center">Edit</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="text-slate-800 dark:text-slate-100">
                                                    {(selectedProduct.distributorDetails || []).map((item, index) => (
                                                        <tr key={item.id} className="border-t border-slate-200 dark:border-slate-700">
                                                            <td className="p-2">
                                                                <select value={item.distributorName} onChange={e => handleDistributorChange(index, 'distributorName', e.target.value)} className={inputStyles}>
                                                                    <option value="">Select Distributor</option>
                                                                    {props.distributors.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
                                                                </select>
                                                            </td>
                                                            <td className="p-2">
                                                                <select value={item.modeOfExecution} onChange={e => handleDistributorChange(index, 'modeOfExecution', e.target.value)} className={inputStyles}>
                                                                    <option value="PMS">PMS</option>
                                                                    <option value="Direct">Direct</option>
                                                                </select>
                                                            </td>
                                                            <td className="p-2"><input type="number" value={item.charges} onChange={e => handleDistributorChange(index, 'charges', parseFloat(e.target.value))} className={inputStyles} /></td>
                                                            <td className="p-2"><input type="text" value={item.referralBuiltIn} onChange={e => handleDistributorChange(index, 'referralBuiltIn', e.target.value)} className={inputStyles} /></td>
                                                            <td className="p-2 text-center"><button className="text-blue-500"><PencilIcon className="w-4 h-4 inline" /></button></td>
                                                        </tr>
                                                    ))}
                                                    {(!selectedProduct.distributorDetails || selectedProduct.distributorDetails.length === 0) && (
                                                        <tr><td colSpan={5} className="p-4 text-center text-slate-500">No records found</td></tr>
                                                    )}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>

                                    <div className="rounded-lg border border-slate-200 dark:border-slate-700 mt-4">
                                        <div className="flex justify-between items-center p-2 bg-slate-50 dark:bg-slate-700/50 rounded-t-lg">
                                            <h4 className="font-semibold text-slate-700 dark:text-slate-200 text-sm">Trail Commission</h4>
                                            <div className="flex items-center">
                                                <button type="button" onClick={handleAddTrailCommission} className="p-1 text-slate-500 hover:text-slate-700 dark:hover:text-slate-200"><PlusIcon className="w-4 h-4" /></button>
                                                <button type="button" onClick={handleRemoveTrailCommission} className="p-1 text-slate-500 hover:text-slate-700 dark:hover:text-slate-200"><XIcon className="w-4 h-4" /></button>
                                            </div>
                                        </div>
                                        <div className="overflow-x-auto">
                                            <table className="w-full text-sm">
                                                <thead className="text-xs text-slate-700 uppercase bg-slate-50 dark:bg-slate-700 dark:text-slate-300">
                                                    <tr>
                                                        <th className="p-2 font-semibold text-left">Receiving Date</th>
                                                        <th className="p-2 font-semibold text-left">Trail Commission (%)</th>
                                                        <th className="p-2 font-semibold text-center">Edit</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="text-slate-800 dark:text-slate-100">
                                                    {(selectedProduct.trailCommissions || []).map((item, index) => (
                                                        <tr key={item.id} className="border-t border-slate-200 dark:border-slate-700">
                                                            <td className="p-2"><DateInput name="receivingDate" value={item.receivingDate} onChange={e => handleTrailCommissionChange(index, 'receivingDate', e.target.value)} /></td>
                                                            <td className="p-2"><input type="number" value={item.trailCommission} onChange={e => handleTrailCommissionChange(index, 'trailCommission', parseFloat(e.target.value))} className={inputStyles} /></td>
                                                            <td className="p-2 text-center"><button className="text-blue-500"><PencilIcon className="w-4 h-4 inline" /></button></td>
                                                        </tr>
                                                    ))}
                                                    {(!selectedProduct.trailCommissions || selectedProduct.trailCommissions.length === 0) && (
                                                        <tr><td colSpan={3} className="p-4 text-center text-slate-500">No records found</td></tr>
                                                    )}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </FormSection>
                            </fieldset>
                        )}

                        {!isNCDProduct && currentStep === 7 && (
                            <fieldset disabled={viewMode} className="contents">
                                <FormSection title="Scenario Analysis">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <FormField label="Scenario Analysis Upload">
                                            <div className="flex items-start">
                                                <label className="cursor-pointer inline-flex items-center px-4 py-2 border border-slate-300 text-sm font-medium rounded-md text-slate-700 bg-white hover:bg-slate-50 dark:bg-slate-600 dark:text-slate-200 dark:border-slate-500 dark:hover:bg-slate-500">
                                                    <UploadIcon className="w-5 h-5 mr-2" />
                                                    {selectedProduct.scenarioAnalysisUpload || 'Choose File'}
                                                    <input type="file" className="hidden" onChange={e => {
                                                        if (e.target.files?.[0]) handleProductChange('scenarioAnalysisUpload', e.target.files[0].name);
                                                    }} />
                                                </label>
                                            </div>
                                        </FormField>
                                    </div>
                                </FormSection>
                            </fieldset>
                        )}

                        {!isNCDProduct && currentStep === 9 && (
                            <fieldset disabled={viewMode} className="contents">
                                <FormSection title="Trade">
                                    <TradeScreen formData={selectedProduct} onChange={handleProductChange} issuers={props.issuers} />
                                </FormSection>
                            </fieldset>
                        )}

                        {((!isNCDProduct && currentStep === 8) || (isNCDProduct && currentStep === 6)) && (
                            <FormSection title="Termsheet">
                                <fieldset disabled={viewMode} className="contents">
                                    {/* Toolbar Buttons */}
                                    <div className="mb-6" />

                                    {/* Termsheet History Table */}
                                    <div className="mb-6">
                                        <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">Termsheet History</h4>
                                        <div className="rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
                                            <table className="w-full text-sm text-left">
                                                <thead className="bg-slate-50 dark:bg-slate-700 text-slate-500 dark:text-slate-300 font-medium">
                                                    <tr>
                                                        <th className="px-4 py-2">File Name</th>
                                                        <th className="px-4 py-2">Upload By</th>
                                                        <th className="px-4 py-2">Upload Date</th>
                                                        <th className="px-4 py-2 text-center">Download</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-slate-200 dark:divide-slate-700 bg-white dark:bg-slate-800">
                                                    {selectedProduct.termsheetHistory && selectedProduct.termsheetHistory.length > 0 ? (
                                                        selectedProduct.termsheetHistory.map(entry => (
                                                            <tr key={entry.id}>
                                                                <td className="px-4 py-3 text-blue-600 font-medium">{entry.fileName}</td>
                                                                <td className="px-4 py-3">{entry.uploadedBy}</td>
                                                                <td className="px-4 py-3">{entry.uploadDate}</td>
                                                                <td className="px-4 py-3 text-center">
                                                                    <button className="text-blue-500 hover:text-blue-700"><Download className="w-4 h-4" /></button>
                                                                </td>
                                                            </tr>
                                                        ))
                                                    ) : (
                                                        <tr>
                                                            <td className="px-4 py-3 text-slate-500 italic text-center" colSpan={4}>No history available</td>
                                                        </tr>
                                                    )}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>

                                    {/* Edit / Audit History Table */}
                                    <div className="mb-8">
                                        <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">Edit / Audit History</h4>
                                        <div className="rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
                                            <table className="w-full text-sm text-left">
                                                <thead className="bg-slate-50 dark:bg-slate-700 text-slate-500 dark:text-slate-300 font-medium">
                                                    <tr>
                                                        <th className="px-4 py-2">Sr No</th>
                                                        <th className="px-4 py-2">Edited By</th>
                                                        <th className="px-4 py-2">Edited at</th>
                                                        <th className="px-4 py-2">Comment</th>
                                                        <th className="px-4 py-2">Submit Flag</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-slate-200 dark:divide-slate-700 bg-white dark:bg-slate-800">
                                                    <tr>
                                                        <td className="px-4 py-3 text-slate-500 italic text-center" colSpan={5}>No edit history found</td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </fieldset>

                                {/* Download Links Section (Formerly Upload fields) - OUTSIDE fieldset */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-slate-200 dark:border-slate-700">
                                    <div className="p-4 bg-blue-50 dark:bg-blue-900/10 rounded-lg border border-blue-100 dark:border-blue-800 flex justify-between items-center">
                                        <div>
                                            <span className="block text-sm font-medium text-blue-900 dark:text-blue-100">Pre Termsheet</span>
                                            <span className="text-xs text-blue-600 dark:text-blue-400">Download available version</span>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => handleDownloadTermsheet('pre')}
                                            className="px-3 py-1.5 text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md shadow-sm flex items-center transition-colors"
                                        >
                                            <svg className="w-3 h-3 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                                            Download
                                        </button>
                                    </div>

                                    <div className="p-4 bg-green-50 dark:bg-green-900/10 rounded-lg border border-green-100 dark:border-green-800 flex justify-between items-center">
                                        <div>
                                            <span className="block text-sm font-medium text-green-900 dark:text-green-100">Post Termsheet</span>
                                            <span className="text-xs text-green-600 dark:text-green-400">Download final version</span>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => handleDownloadTermsheet('post')}
                                            className="px-3 py-1.5 text-xs font-medium text-white bg-green-600 hover:bg-green-700 rounded-md shadow-sm flex items-center transition-colors"
                                        >
                                            <svg className="w-3 h-3 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                                            Download
                                        </button>
                                    </div>
                                </div>
                            </FormSection>
                        )}
                    </div>
                </div>

                {/* Sticky Footer with Navigation Buttons */}
                <div className="sticky bottom-0 mt-8 px-6 py-4 bg-slate-50 dark:bg-slate-700/50 border-t border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 rounded-b-xl">
                    <div>
                        {currentStep > 0 && (
                            <button
                                onClick={() => setCurrentStep(prev => prev - 1)}
                                className="px-6 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md shadow-sm hover:bg-slate-50 dark:bg-slate-600 dark:text-slate-200 dark:border-slate-500 dark:hover:bg-slate-500 w-full sm:w-auto"
                            >
                                Back
                            </button>
                        )}
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                        {!viewMode && (
                            <>
                                <button
                                    onClick={handleSaveDraft}
                                    className="px-6 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md shadow-sm hover:bg-slate-50 dark:bg-slate-600 dark:text-slate-200 dark:border-slate-500 dark:hover:bg-slate-500 w-full sm:w-auto"
                                >
                                    Save Draft
                                </button>
                                {currentStep < steps.length - 1 ? (
                                    <button
                                        onClick={() => setCurrentStep(prev => prev + 1)}
                                        className="px-6 py-2.5 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700 w-full sm:w-auto"
                                    >
                                        Next
                                    </button>
                                ) : (
                                    <button
                                        onClick={handleSubmitDeal}
                                        className="px-6 py-2.5 text-sm font-medium text-white bg-green-600 border border-transparent rounded-md shadow-sm hover:bg-green-700 w-full sm:w-auto"
                                    >
                                        Submit for Approval
                                    </button>
                                )}
                            </>
                        )}
                        {viewMode && currentStep < steps.length - 1 && (
                            <button
                                onClick={() => setCurrentStep(prev => prev + 1)}
                                className="px-6 py-2.5 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700 w-full sm:w-auto"
                            >
                                Next
                            </button>
                        )}
                    </div>
                </div>
            </div >
        );
    };


    return (
        <div className="space-y-6">
            {selectedProduct ? renderIssuanceWorkflow() : renderDashboard()}

            {/* ISIN Modal */}
            <ISINModal
                isOpen={isISINModalOpen}
                product={selectedProductForISIN}
                onClose={handleCloseISINModal}
                onSave={handleSaveISIN}
            />

            {/* Product Type Selection Modal */}
            <ProductTypeSelectionModal
                isOpen={isProductTypeModalOpen}
                onClose={() => setIsProductTypeModalOpen(false)}
                onSelectType={handleProductTypeSelection}
            />

            {/* Parent Product Selection Modal (Further Issuance) */}
            <ProductSelectionModal
                isOpen={isSelectionModalOpen}
                onClose={() => {
                    setHasDismissedSelectionModal(true);
                    setIsSelectionModalOpen(false);
                }}
                products={props.products}
                onSelect={handleParentProductSelect}
            />

            {/* Delete Confirmation Modal */}
            <DeleteConfirmationModal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={confirmDeleteProduct}
                itemName={productToDelete?.productCode || productToDelete?.name || ''}
                itemType="Product"
            />
        </div>
    );
};

export default ProductIssuance;

