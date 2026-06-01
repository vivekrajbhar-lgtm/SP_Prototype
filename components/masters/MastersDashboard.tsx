

// FIX: Imported useEffect
import React, { useState, useMemo, useEffect } from 'react';
import { Issuer, Distributor, Trustee, UnderlyingAsset, RatingAgency, Channel, Investor, Resolution, Status, IssuerType, ChannelType, DistributorType, DistributorChannel, TrusteeCategory, AssetClass, Exchange, InvestorCategory, ResolutionType, BankAccount, IssuerAddress, IssuerDematInfo, IssuerBankInfo, DistributorRmMapping, DistributorAddress, DistributorRevenue, DistributorAum, DistributorPartnerInfo, DistributorAgreement, Registrar, RegistrarAddress, IndexAgreement, Scrip, SecurityOptionMaster, ClientSource, ClientOnboarding, ClientAddress, ClientBankDetail, ClientDematDetail, TradeCalendarEntry, FloorCeilingRate, TermsheetCustomization, TemplateUpload, ReferralRate, EmailTemplate, HolidayCalendar, RiskReport, CircuitLimitRevision, ExternalProductMapping, DebentureTrusteeMaster, RatingAgencyMaster, FixingLevelData, MarketDataMapping, ProductObservation, ApproverMaster, ISINMapping, Product } from '../../types';
import { PencilIcon, XIcon, UploadIcon, PlusIcon, DocumentTextIcon, SearchIcon, TrashIcon, CheckCircleIcon, EyeIcon, DownloadIcon } from '../icons';
import { HolidayCalendarForm, RiskReportMaster, CircuitLimitRevisionMaster, ExternalProductMappingMaster, DebentureTrusteeForm, RatingAgencyForm, ReferralRateForm, ApproverForm, FloorCeilingRateForm, ISINMappingForm } from './AdditionalMasters';
import { FixingLevelMaster } from './FixingLevelMaster';
const inputClass = "block w-full text-sm rounded-md border border-slate-300 bg-white focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white p-2";
const labelClass = "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1";
const btnClass = "px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-medium";

// --- (rest of code) ---



import { DeleteConfirmationModal } from './DeleteConfirmationModal';
import IssuerSidebar from './IssuerSidebar';
import DistributorSidebar from './DistributorSidebar';
import RegistrarSidebar from './RegistrarSidebar';
import ClientSidebar from './ClientSidebar';
import ClientSourceSidebar from './ClientSourceSidebar';
import HolidayCalendarSidebar from './HolidayCalendarSidebar';
import RatingAgencySidebar from './RatingAgencySidebar';


// Generic Field Configuration Type
export type FieldConfig<T> = {
    name: Extract<keyof T, string>;
    label: string;
    type: 'text' | 'number' | 'email' | 'select' | 'textarea' | 'date' | 'file';
    options?: readonly string[];
    required?: boolean;
    fullWidth?: boolean;
    placeholder?: string;
};

// Generic Table Column Configuration Type
type ColumnConfig<T> = {
    header: string;
    accessor: keyof T | ((item: T) => React.ReactNode);
};

// --- Form Field Definitions ---
export const distributorFields: FieldConfig<Distributor>[] = [
    { name: 'distributorCode', label: 'Distributor Code', type: 'text', required: true },
    { name: 'name', label: 'Distributor Name', type: 'text', required: true },
    { name: 'type', label: 'Distributor Type', type: 'select', options: Object.values(DistributorType), required: true },
    { name: 'channel', label: 'Channel', type: 'select', options: Object.values(DistributorChannel), required: true },
    { name: 'entity', label: 'Entity', type: 'text' },
    { name: 'sebiRegNo', label: 'SEBI Registration No', type: 'text' },
    { name: 'contactPerson', label: 'Contact Person', type: 'text' },
    { name: 'phone', label: 'Phone', type: 'text' },
    { name: 'kycDocument', label: 'KYC Document', type: 'file' },
    { name: 'validFrom', label: 'Valid From', type: 'date' },
    { name: 'validTill', label: 'Valid Till', type: 'date' },
    { name: 'status', label: 'Status', type: 'select', options: Object.values(Status), required: true },
    { name: 'address', label: 'Address', type: 'textarea', fullWidth: true },
];

export const channelFields: FieldConfig<Channel>[] = [
    { name: 'channelCode', label: 'Channel Code', type: 'text', required: true },
    { name: 'name', label: 'Channel Name', type: 'text', required: true },
    { name: 'type', label: 'Channel Type', type: 'select', options: Object.values(ChannelType), required: true },
    { name: 'region', label: 'Region / Zone', type: 'text' },
    { name: 'contactDetails', label: 'Contact Details', type: 'text' },
    { name: 'validFrom', label: 'Valid From', type: 'date' },
    { name: 'validTill', label: 'Valid Till', type: 'date' },
    { name: 'status', label: 'Status', type: 'select', options: Object.values(Status), required: true },
];

export const trusteeFields: FieldConfig<Trustee>[] = [
    { name: 'trusteeCode', label: 'Trustee Code', type: 'text', required: true },
    { name: 'name', label: 'Trustee Name', type: 'text', required: true },
    { name: 'category', label: 'Trustee Category', type: 'select', options: Object.values(TrusteeCategory), required: true },
    { name: 'sebiRegNo', label: 'SEBI Registration No', type: 'text' },
    { name: 'contactPerson', label: 'Contact Person', type: 'text' },
    { name: 'email', label: 'Email', type: 'email' },
    { name: 'phone', label: 'Phone', type: 'text' },
    { name: 'validFrom', label: 'Validity From', type: 'date' },
    { name: 'validTill', label: 'Validity Till', type: 'date' },
    { name: 'status', label: 'Status', type: 'select', options: Object.values(Status), required: true },
    { name: 'address', label: 'Address', type: 'textarea', fullWidth: true },
];

export const ratingAgencyFields: FieldConfig<RatingAgency>[] = [
    { name: 'agencyCode', label: 'Agency Code', type: 'text', required: true },
    { name: 'name', label: 'Agency Name', type: 'text', required: true },
    { name: 'licenseNo', label: 'License No', type: 'text' },
    { name: 'contactPerson', label: 'Contact Person', type: 'text' },
    { name: 'email', label: 'Email', type: 'email' },
    { name: 'phone', label: 'Phone', type: 'text' },
    { name: 'validFrom', label: 'Validity From', type: 'date' },
    { name: 'validTill', label: 'Validity Till', type: 'date' },
    { name: 'status', label: 'Status', type: 'select', options: Object.values(Status), required: true },
];

export const assetFields: FieldConfig<UnderlyingAsset>[] = [
    { name: 'assetCode', label: 'Asset Code', type: 'text', required: true },
    { name: 'name', label: 'Asset Name', type: 'text', required: true },
    { name: 'assetClass', label: 'Asset Class', type: 'select', options: Object.values(AssetClass), required: true },
    { name: 'exchange', label: 'Exchange', type: 'select', options: Object.values(Exchange) },
    { name: 'isin', label: 'ISIN', type: 'text' },
    { name: 'currency', label: 'Currency', type: 'select', options: ['INR', 'USD'], required: true },
    { name: 'validity', label: 'Validity', type: 'date' },
    { name: 'status', label: 'Status', type: 'select', options: Object.values(Status), required: true },
];

const investorFields: FieldConfig<Investor>[] = [
    { name: 'investorCode', label: 'Investor Code', type: 'text', required: true },
    { name: 'name', label: 'Investor Name', type: 'text', required: true },
    { name: 'category', label: 'Investor Category', type: 'select', options: Object.values(InvestorCategory), required: true },
    { name: 'pan', label: 'PAN', type: 'text', required: true },
    { name: 'kycStatus', label: 'KYC Status', type: 'select', options: ['Verified', 'Pending'], required: true },
    { name: 'email', label: 'Email', type: 'email' },
    { name: 'phone', label: 'Phone', type: 'text' },
    { name: 'status', label: 'Status', type: 'select', options: Object.values(Status), required: true },
    { name: 'address', label: 'Address', type: 'textarea', fullWidth: true },
];

export const resolutionFields: FieldConfig<Resolution>[] = [
    { name: 'resolutionCode', label: 'Resolution Code', type: 'text', required: true },
    { name: 'type', label: 'Resolution Type', type: 'select', options: Object.values(ResolutionType), required: true },
    { name: 'approvalDate', label: 'Approval Date', type: 'date', required: true },
    { name: 'validity', label: 'Validity Date', type: 'date', required: true },
    { name: 'status', label: 'Status', type: 'select', options: ['Active', 'Expired'], required: true },
    { name: 'description', label: 'Description', type: 'textarea', fullWidth: true },
];

export const securityOptionFields: FieldConfig<SecurityOptionMaster>[] = [
    { name: 'optionName', label: 'Option Name', type: 'text', required: true },
    { name: 'description', label: 'Description', type: 'textarea' },
    { name: 'status', label: 'Status', type: 'select', options: Object.values(Status), required: true },
];

export const indexAgreementFields: FieldConfig<IndexAgreement>[] = [
    { name: 'indexName', label: 'Index Name', type: 'text', required: true },
    { name: 'exchange', label: 'Exchange', type: 'text', required: true },
    { name: 'agreementDate', label: 'Agreement Date', type: 'date', required: true },
    { name: 'description', label: 'Description', type: 'textarea' },
    { name: 'status', label: 'Status', type: 'select', options: Object.values(Status), required: true },
];

export const scripFields: FieldConfig<Scrip>[] = [
    { name: 'scripCode', label: 'Scrip Code', type: 'text', required: true },
    { name: 'scripName', label: 'Scrip Name', type: 'text', required: true },
    { name: 'isin', label: 'ISIN', type: 'text', required: true },
    { name: 'exchange', label: 'Exchange', type: 'select', options: Object.values(Exchange), required: true },
    { name: 'faceValue', label: 'Face Value', type: 'number' },
    { name: 'status', label: 'Status', type: 'select', options: Object.values(Status), required: true },
];

const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
    const statusClasses: { [key: string]: string } = {
        [Status.ACTIVE]: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
        [Status.INACTIVE]: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
        [Status.EXPIRED]: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
        'Verified': "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
        'Pending': "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300",
    };
    const baseClasses = "px-2.5 py-0.5 inline-flex text-xs leading-5 font-semibold rounded-full";
    return <span className={`${baseClasses} ${statusClasses[status] || 'bg-gray-100 text-gray-800'}`}>{status}</span>;
}


// --- Standalone CardField Component (defined outside form components to prevent recreation) ---
interface CardFieldProps {
    label: string;
    value: string | number | undefined;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    colSpan?: number;
    readOnly?: boolean;
    inputClassName?: string;
    labelClassName?: string;
}

const CardField: React.FC<CardFieldProps> = ({ label, value, onChange, colSpan = 1, readOnly = false, inputClassName, labelClassName }) => {
    const defaultInputClass = `block w-full text-sm rounded-md border border-slate-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700/50 dark:border-slate-600 dark:text-white p-2 ${readOnly ? 'bg-slate-100 dark:bg-slate-800 cursor-not-allowed' : 'bg-white'}`;
    const defaultLabelClass = "block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1";

    return (
        <div className={colSpan > 1 ? `col-span-${colSpan}` : ''}>
            <label className={labelClassName || defaultLabelClass}>{label}</label>
            <input
                type="text"
                value={value || ''}
                onChange={onChange}
                className={inputClassName || defaultInputClass}
                readOnly={readOnly}
            />
        </div>
    );
};

// --- Specific Issuer Form with Sub-tables ---

const IssuerForm: React.FC<{
    entity: Partial<Issuer>;
    onSave: (e: Partial<Issuer>) => void;
    onCancel: () => void;
    readOnly?: boolean;
}> = ({ entity, onSave, onCancel, readOnly }) => {
    const [formData, setFormData] = useState(entity);

    useEffect(() => {
        setFormData(entity);
    }, [entity]);

    useEffect(() => {
        if (!readOnly && formData.name && !formData.issuerCode) {
            const code = 'ISS-' + formData.name.substring(0, 3).toUpperCase() + '-' + Math.floor(Math.random() * 10000);
            setFormData(prev => ({ ...prev, issuerCode: code }));
        }
    }, [formData.name, readOnly, formData.issuerCode]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        if (readOnly) return;
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    // Handlers for Sub-tables
    const handleAddAddress = () => {
        if (readOnly) return;
        const newAddr: IssuerAddress = { id: Date.now().toString(), addressType: 'Registered', address: '', country: '', state: '', city: '', pinCode: '', faxNo: '', phoneNo: '', email: '' };
        setFormData(prev => ({ ...prev, addresses: [...(prev.addresses || []), newAddr] }));
    };

    const handleAddDemat = () => {
        if (readOnly) return;
        const newDemat: IssuerDematInfo = { id: Date.now().toString(), depository: '', dpName: '', dpId: '', clientId: '', accountFor: '' };
        setFormData(prev => ({ ...prev, dematInfos: [...(prev.dematInfos || []), newDemat] }));
    };

    const handleAddBank = () => {
        if (readOnly) return;
        const newBank: IssuerBankInfo = { id: Date.now().toString(), name: '', branch: '', accountType: '', accountNumber: '', ifscCode: '', micrCode: '', accountFor: '', status: 'Active' };
        setFormData(prev => ({ ...prev, bankInfos: [...(prev.bankInfos || []), newBank] }));
    };

    const handleSubTableChange = (arrayName: 'addresses' | 'dematInfos' | 'bankInfos', index: number, field: string, value: string) => {
        if (readOnly) return;
        setFormData(prev => {
            const list = [...(prev[arrayName] || [])] as any[];
            list[index] = { ...list[index], [field]: value };
            return { ...prev, [arrayName]: list };
        });
    };

    const handleRemoveSubItem = (arrayName: 'addresses' | 'dematInfos' | 'bankInfos', index: number) => {
        if (readOnly) return;
        setFormData(prev => {
            const list = [...(prev[arrayName] || [])];
            list.splice(index, 1);
            return { ...prev, [arrayName]: list };
        });
    };

    const inputClass = `block w-full text-sm rounded-md border border-slate-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700/50 dark:border-slate-600 dark:text-white ${readOnly ? 'bg-slate-100 dark:bg-slate-800 cursor-not-allowed' : 'bg-white'}`;

    // Standard Input Styles - now using standalone CardField component
    const cardInputClass = `block w-full text-sm rounded-md border border-slate-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700/50 dark:border-slate-600 dark:text-white p-2 ${readOnly ? 'bg-slate-100 dark:bg-slate-800 cursor-not-allowed' : 'bg-white'}`;
    const cardLabelClass = "block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1";

    const renderSectionHeader = (title: string, onAdd: () => void) => (
        <div className="flex justify-between items-center mb-4">
            <h4 className="text-md font-bold text-slate-700 dark:text-slate-200 flex items-center">
                {title}
                <span className="ml-2 text-xs font-normal text-slate-400 bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded-full">
                    {title === 'Address' ? formData.addresses?.length || 0 :
                        title === 'Demat Info' ? formData.dematInfos?.length || 0 :
                            formData.bankInfos?.length || 0}
                </span>
            </h4>
            {!readOnly && (
                <button type="button" onClick={onAdd} className="flex items-center text-xs font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400">
                    <PlusIcon className="w-3 h-3 mr-1" /> Add New
                </button>
            )}
        </div>
    );

    return (
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg">
            <div className="flex justify-between items-center p-6 border-b border-slate-200 dark:border-slate-700">
                <h3 className="text-xl font-bold text-orange-500 flex items-center"><span className="mr-2">☰</span> SP Issuer</h3>
                {readOnly && <span className="px-2 py-1 bg-gray-200 text-gray-700 text-xs rounded">View Only</span>}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); if (!readOnly) onSave(formData); }}>
                <div className="p-6 grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Issuer Code</label><input type="text" name="issuerCode" value={formData.issuerCode || ''} onChange={handleChange} className={inputClass} readOnly={true} /></div>
                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Issuer Name <span className="text-red-500">*</span></label><input type="text" name="name" value={formData.name || ''} onChange={handleChange} className={inputClass} required readOnly={readOnly} /></div>
                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Issuer Description <span className="text-red-500">*</span></label><input type="text" name="description" value={formData.description || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} /></div>
                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Web Address <span className="text-red-500">*</span></label><input type="text" name="webAddress" value={formData.webAddress || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} /></div>

                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Issuer Short Name <span className="text-red-500">*</span></label><input type="text" name="shortName" value={formData.shortName || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} /></div>
                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Issuer Category <span className="text-red-500">*</span></label>
                        <select name="category" value={formData.category || ''} onChange={handleChange} className={inputClass} disabled={readOnly}>
                            <option value="">Select</option>
                            <option value="NBFC">NBFC</option>
                            <option value="Corporate">Corporate</option>
                            <option value="Bank">Bank</option>
                        </select>
                    </div>
                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Incorporation Date</label><input type="date" name="incorporationDate" value={formData.incorporationDate || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} /></div>
                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Pan <span className="text-red-500">*</span></label><input type="text" name="pan" value={formData.pan || ''} onChange={handleChange} className={inputClass} required readOnly={readOnly} /></div>

                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Cin</label><input type="text" name="cin" value={formData.cin || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} /></div>
                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Risk Category</label>
                        <select name="riskCategory" value={formData.riskCategory || ''} onChange={handleChange} className={inputClass} disabled={readOnly}>
                            <option value="">Select</option>
                            <option value="High">High</option>
                            <option value="Medium">Medium</option>
                            <option value="Low">Low</option>
                        </select>
                    </div>
                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">With Effective From</label><input type="date" name="effectiveFrom" value={formData.effectiveFrom || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} /></div>
                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Insurance Policy</label>
                        <div className={`flex items-center border rounded-md px-3 py-2 ${readOnly ? 'bg-slate-100' : 'bg-slate-50'}`}>
                            <span className="flex-1 text-sm text-slate-500">{formData.insurancePolicy || 'No file'}</span>
                            <div className="flex items-center space-x-2">
                                <button type="button" className="p-1 text-blue-600 hover:bg-blue-100 rounded" title="Download">
                                    <DownloadIcon className="w-4 h-4" />
                                </button>
                                {!readOnly && <UploadIcon className="w-4 h-4 text-slate-400" />}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="p-6 bg-slate-50/50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-700 space-y-8">
                    {/* Address Section */}
                    <div>
                        {renderSectionHeader('Address', handleAddAddress)}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                            {formData.addresses?.map((addr, idx) => (
                                <div key={addr.id} className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm relative group transition-all hover:shadow-md">
                                    {!readOnly && <button type="button" onClick={() => handleRemoveSubItem('addresses', idx)} className="absolute top-3 right-3 text-slate-300 hover:text-red-500 transition-colors"><XIcon className="w-4 h-4" /></button>}
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-5">
                                        <CardField label="Address Type" value={addr.addressType} onChange={(e: any) => handleSubTableChange('addresses', idx, 'addressType', e.target.value)} readOnly={readOnly} />
                                        <CardField label="Email" value={addr.email} onChange={(e: any) => handleSubTableChange('addresses', idx, 'email', e.target.value)} readOnly={readOnly} />
                                        <CardField label="Phone" value={addr.phoneNo} onChange={(e: any) => handleSubTableChange('addresses', idx, 'phoneNo', e.target.value)} readOnly={readOnly} />
                                        <CardField label="Fax" value={addr.faxNo} onChange={(e: any) => handleSubTableChange('addresses', idx, 'faxNo', e.target.value)} readOnly={readOnly} />

                                        <div className="col-span-2 md:col-span-4">
                                            <CardField label="Address" value={addr.address} onChange={(e: any) => handleSubTableChange('addresses', idx, 'address', e.target.value)} colSpan={4} readOnly={readOnly} />
                                        </div>
                                        <CardField label="City" value={addr.city} onChange={(e: any) => handleSubTableChange('addresses', idx, 'city', e.target.value)} readOnly={readOnly} />
                                        <CardField label="State" value={addr.state} onChange={(e: any) => handleSubTableChange('addresses', idx, 'state', e.target.value)} readOnly={readOnly} />
                                        <CardField label="Country" value={addr.country} onChange={(e: any) => handleSubTableChange('addresses', idx, 'country', e.target.value)} readOnly={readOnly} />
                                        <CardField label="Pin Code" value={addr.pinCode} onChange={(e: any) => handleSubTableChange('addresses', idx, 'pinCode', e.target.value)} readOnly={readOnly} />
                                    </div>
                                </div>
                            ))}
                            {(!formData.addresses || formData.addresses.length === 0) && <div className="col-span-full text-center py-8 text-slate-400 bg-white dark:bg-slate-800 rounded-xl border border-dashed border-slate-300 dark:border-slate-700">No addresses added yet.</div>}
                        </div>
                    </div>

                    {/* Demat Info Section */}
                    <div>
                        {renderSectionHeader('Demat Info', handleAddDemat)}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                            {formData.dematInfos?.map((info, idx) => (
                                <div key={info.id} className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm relative group transition-all hover:shadow-md">
                                    {!readOnly && <button type="button" onClick={() => handleRemoveSubItem('dematInfos', idx)} className="absolute top-3 right-3 text-slate-300 hover:text-red-500 transition-colors"><XIcon className="w-4 h-4" /></button>}
                                    <div className="grid grid-cols-2 gap-x-4 gap-y-5">
                                        <CardField label="Depository" value={info.depository} onChange={(e: any) => handleSubTableChange('dematInfos', idx, 'depository', e.target.value)} readOnly={readOnly} />
                                        <CardField label="DP Name" value={info.dpName} onChange={(e: any) => handleSubTableChange('dematInfos', idx, 'dpName', e.target.value)} readOnly={readOnly} />
                                        <CardField label="DP ID" value={info.dpId} onChange={(e: any) => handleSubTableChange('dematInfos', idx, 'dpId', e.target.value)} readOnly={readOnly} />
                                        <CardField label="Client ID" value={info.clientId} onChange={(e: any) => handleSubTableChange('dematInfos', idx, 'clientId', e.target.value)} readOnly={readOnly} />
                                        <div className="col-span-2">
                                            <CardField label="Account For" value={info.accountFor} onChange={(e: any) => handleSubTableChange('dematInfos', idx, 'accountFor', e.target.value)} colSpan={2} readOnly={readOnly} />
                                        </div>
                                    </div>
                                </div>
                            ))}
                            {(!formData.dematInfos || formData.dematInfos.length === 0) && <div className="col-span-full text-center py-8 text-slate-400 bg-white dark:bg-slate-800 rounded-xl border border-dashed border-slate-300 dark:border-slate-700">No demat info added yet.</div>}
                        </div>
                    </div>

                    {/* Bank Info Section */}
                    <div>
                        {renderSectionHeader('Bank Info', handleAddBank)}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                            {formData.bankInfos?.map((info, idx) => (
                                <div key={info.id} className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm relative group transition-all hover:shadow-md">
                                    {!readOnly && <button type="button" onClick={() => handleRemoveSubItem('bankInfos', idx)} className="absolute top-3 right-3 text-slate-300 hover:text-red-500 transition-colors"><XIcon className="w-4 h-4" /></button>}
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-5">
                                        <div className="col-span-2">
                                            <CardField label="Bank Name" value={info.name} onChange={(e: any) => handleSubTableChange('bankInfos', idx, 'name', e.target.value)} colSpan={2} readOnly={readOnly} />
                                        </div>
                                        <CardField label="Branch" value={info.branch} onChange={(e: any) => handleSubTableChange('bankInfos', idx, 'branch', e.target.value)} readOnly={readOnly} />
                                        <CardField label="Type" value={info.accountType} onChange={(e: any) => handleSubTableChange('bankInfos', idx, 'accountType', e.target.value)} readOnly={readOnly} />

                                        <div className="col-span-2">
                                            <CardField label="Account Number" value={info.accountNumber} onChange={(e: any) => handleSubTableChange('bankInfos', idx, 'accountNumber', e.target.value)} colSpan={2} readOnly={readOnly} />
                                        </div>
                                        <CardField label="IFSC" value={info.ifscCode} onChange={(e: any) => handleSubTableChange('bankInfos', idx, 'ifscCode', e.target.value)} readOnly={readOnly} />
                                        <CardField label="MICR" value={info.micrCode} onChange={(e: any) => handleSubTableChange('bankInfos', idx, 'micrCode', e.target.value)} readOnly={readOnly} />

                                        <CardField label="Account For" value={info.accountFor} onChange={(e: any) => handleSubTableChange('bankInfos', idx, 'accountFor', e.target.value)} readOnly={readOnly} />
                                        <CardField label="Status" value={info.status} onChange={(e: any) => handleSubTableChange('bankInfos', idx, 'status', e.target.value)} readOnly={readOnly} />
                                    </div>
                                </div>
                            ))}
                            {(!formData.bankInfos || formData.bankInfos.length === 0) && <div className="col-span-full text-center py-8 text-slate-400 bg-white dark:bg-slate-800 rounded-xl border border-dashed border-slate-300 dark:border-slate-700">No bank info added yet.</div>}
                        </div>
                    </div>
                </div>

                <div className="bg-slate-50 dark:bg-slate-700/50 p-4 border-t border-slate-200 dark:border-slate-700">
                    <h4 className="text-sm font-bold text-slate-700 dark:text-slate-200 mb-2 text-center">Issuer Dashboard View</h4>
                    <div className="grid grid-cols-4 gap-4 text-center">
                        <div className="bg-white dark:bg-slate-800 p-2 rounded border"><div className="text-xs text-gray-500">Subscription Count</div><div className="font-bold">-</div></div>
                        <div className="bg-white dark:bg-slate-800 p-2 rounded border"><div className="text-xs text-gray-500">ISIN Count</div><div className="font-bold">-</div></div>
                        <div className="bg-white dark:bg-slate-800 p-2 rounded border"><div className="text-xs text-gray-500">AUM</div><div className="font-bold">-</div></div>
                        <div className="bg-white dark:bg-slate-800 p-2 rounded border"><div className="text-xs text-gray-500">BRSR Limit</div><div className="font-bold">-</div></div>
                    </div>
                </div>

                <div className="px-6 py-4 flex justify-end space-x-3">
                    <button type="button" onClick={onCancel} className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md shadow-sm hover:bg-slate-50">Back</button>
                    {!readOnly && <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700">Save</button>}
                </div>
            </form>
        </div>
    );
};

// --- Specific Distributor Form with Sub-tables ---

const DistributorForm: React.FC<{
    entity: Partial<Distributor>;
    onSave: (e: Partial<Distributor>) => void;
    onCancel: () => void;
    readOnly?: boolean;
    channels: Channel[];
    issuers: Issuer[];
}> = ({ entity, onSave, onCancel, readOnly, channels, issuers }) => {
    const [formData, setFormData] = useState<Partial<Distributor>>({
        ...entity,
        emails: entity.emails || ['']
    });

    useEffect(() => {
        setFormData({
            ...entity,
            emails: entity.emails || ['']
        });
    }, [entity]);

    useEffect(() => {
        if (!readOnly && formData.name && !formData.distributorCode) {
            const code = 'DIST-' + formData.name.substring(0, 3).toUpperCase() + '-' + Math.floor(Math.random() * 10000);
            setFormData(prev => ({ ...prev, distributorCode: code }));
        }
    }, [formData.name, readOnly, formData.distributorCode]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        if (readOnly) return;
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (readOnly) return;
        if (e.target.files && e.target.files[0]) {
            // Handle file logic or just store name for mock
        }
    };

    // Helper for Sub Tables
    const handleSubTableChange = (arrayName: string, index: number, field: string, value: string) => {
        if (readOnly) return;
        setFormData(prev => {
            const list = [...((prev as any)[arrayName] || [])];
            list[index] = { ...list[index], [field]: value };
            return { ...prev, [arrayName]: list };
        });
    };

    const handleAddSubItem = (arrayName: string, newItem: any) => {
        if (readOnly) return;
        setFormData(prev => ({ ...prev, [arrayName]: [...((prev as any)[arrayName] || []), newItem] }));
    };

    const handleRemoveSubItem = (arrayName: string, index: number) => {
        if (readOnly) return;
        setFormData(prev => {
            const list = [...((prev as any)[arrayName] || [])];
            list.splice(index, 1);
            return { ...prev, [arrayName]: list };
        });
    };

    const handleEmailChange = (index: number, value: string) => {
        if (readOnly) return;
        const newEmails = [...(formData.emails || [''])];
        newEmails[index] = value;
        setFormData(prev => ({ ...prev, emails: newEmails }));
    };

    const handleAddEmail = () => {
        if (readOnly) return;
        setFormData(prev => ({ ...prev, emails: [...(prev.emails || []), ''] }));
    };

    const handleRemoveEmail = (index: number) => {
        if (readOnly) return;
        const newEmails = [...(formData.emails || [''])];
        newEmails.splice(index, 1);
        setFormData(prev => ({ ...prev, emails: newEmails.length > 0 ? newEmails : [''] }));
    };

    const inputClass = `block w-full text-sm rounded-md border border-slate-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700/50 dark:border-slate-600 dark:text-white ${readOnly ? 'bg-slate-100 dark:bg-slate-800 cursor-not-allowed' : 'bg-white'}`;

    // Card Styles (consistent with Issuer) - using standalone CardField
    const cardInputClass = `block w-full text-sm rounded-md border border-slate-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700/50 dark:border-slate-600 dark:text-white p-2 ${readOnly ? 'bg-slate-100 dark:bg-slate-800 cursor-not-allowed' : 'bg-white'}`;
    const cardLabelClass = "block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1";

    const renderSectionHeader = (title: string, arrayName: string, defaultItem: any) => (
        <div className="flex justify-between items-center mb-4">
            <h4 className="text-md font-bold text-slate-700 dark:text-slate-200 flex items-center">
                {title}
                <span className="ml-2 text-xs font-normal text-slate-400 bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded-full">
                    {((formData as any)[arrayName]?.length || 0)}
                </span>
            </h4>
            {!readOnly && (
                <button type="button" onClick={() => handleAddSubItem(arrayName, defaultItem)} className="flex items-center text-xs font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400">
                    <PlusIcon className="w-3 h-3 mr-1" /> Add New
                </button>
            )}
        </div>
    );

    return (
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg">
            <div className="flex justify-between items-center p-6 border-b border-slate-200 dark:border-slate-700">
                <h3 className="text-xl font-bold text-orange-500 flex items-center"><span className="mr-2">☰</span> Distributor</h3>
                {readOnly && <span className="px-2 py-1 bg-gray-200 text-gray-700 text-xs rounded">View Only</span>}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); if (!readOnly) onSave(formData); }}>
                <div className="p-6 grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Distributor Code</label><input type="text" name="distributorCode" value={formData.distributorCode || ''} onChange={handleChange} className={inputClass} readOnly={true} /></div>
                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Distributor Name <span className="text-red-500">*</span></label><input type="text" name="name" value={formData.name || ''} onChange={handleChange} className={inputClass} required readOnly={readOnly} /></div>
                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Pan <span className="text-red-500">*</span></label><input type="text" name="pan" value={formData.pan || ''} onChange={handleChange} className={inputClass} required readOnly={readOnly} /></div>
                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Channel <span className="text-red-500">*</span></label>
                        <select name="channel" value={formData.channel || ''} onChange={handleChange} className={inputClass} disabled={readOnly} required>
                            <option value="">Select Channel</option>
                            {Object.values(DistributorChannel).map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </div>

                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Distributor Type <span className="text-red-500">*</span></label>
                        <select name="type" value={formData.type || ''} onChange={handleChange} className={inputClass} disabled={readOnly} required>
                            <option value="">Select Type</option>
                            {Object.values(DistributorType).map(t => <option key={t} value={t}>{t}</option>)}
                        </select>
                    </div>
                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">ModeofExecution</label><input type="text" name="modeOfExecution" value={formData.modeOfExecution || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} /></div>
                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Risk Category</label><input type="text" name="riskCategory" value={formData.riskCategory || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} /></div>
                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Entity</label>
                        <select name="entity" value={formData.entity || ''} onChange={handleChange} className={inputClass} disabled={readOnly}>
                            <option value="">Select Entity</option>
                            {issuers.map(i => <option key={i.id} value={i.name}>{i.name}</option>)}
                        </select>
                    </div>

                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Relationship Manager (Internal) <span className="text-red-500">*</span></label><input type="text" name="relationshipManager" value={formData.relationshipManager || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} /></div>
                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">SEBI Reg No</label><input type="text" name="sebiRegNo" value={formData.sebiRegNo || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} /></div>
                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Reg Valid Till</label><input type="date" name="regValidTill" value={formData.regValidTill || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} /></div>

                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">With Effective From</label><input type="date" name="effectiveFrom" value={formData.effectiveFrom || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} /></div>
                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">One Drive Link</label><input type="text" name="oneDriveLink" value={formData.oneDriveLink || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} /></div>
                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Lob</label><input type="text" name="lob" value={formData.lob || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} placeholder="Nuvama Wealth Management" /></div>
                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Screening Category</label><input type="text" name="screeningCategory" value={formData.screeningCategory || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} placeholder="NonIndividual" /></div>
                </div>

                <div className="px-6 pb-6 border-b border-slate-200 dark:border-slate-700">
                    <fieldset className="border border-slate-200 dark:border-slate-600 rounded-md p-4">
                        <legend className="text-xs font-bold text-slate-700 dark:text-slate-300 px-2">AML Details</legend>
                        <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">AML Status</label>
                            <select name="amlStatus" value={formData.amlStatus || ''} onChange={handleChange} className={inputClass} disabled={readOnly}>
                                <option value="">Select</option>
                                <option value="Verified">Verified</option>
                                <option value="Pending">Pending</option>
                            </select>
                        </div>
                    </fieldset>
                </div>

                <div className="px-6 py-6 border-b border-slate-200 dark:border-slate-700 bg-slate-50/30">
                    <div className="flex justify-between items-center mb-4">
                        <label className="text-sm font-bold text-slate-800 dark:text-slate-200">Email addresses</label>
                        {!readOnly && (
                            <button type="button" onClick={handleAddEmail} className="inline-flex items-center px-2 py-1 text-xs font-semibold text-blue-600 hover:bg-blue-50 rounded transition-colors">
                                <PlusIcon className="w-3 h-3 mr-1" /> Add Email
                            </button>
                        )}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {(formData.emails || ['']).map((email, idx) => (
                            <div key={idx} className="flex items-center space-x-2 animate-in fade-in slide-in-from-top-1 duration-200">
                                <div className="relative flex-grow">
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => handleEmailChange(idx, e.target.value)}
                                        className={inputClass}
                                        placeholder="email@example.com"
                                        readOnly={readOnly}
                                    />
                                </div>
                                {!readOnly && (formData.emails || []).length > 1 && (
                                    <button
                                        type="button"
                                        onClick={() => handleRemoveEmail(idx)}
                                        className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
                                        title="Remove email"
                                    >
                                        <TrashIcon className="w-4 h-4" />
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="p-6 bg-slate-50/50 dark:bg-slate-800/50 space-y-8">
                    {/* RM Mapping */}
                    <div>
                        {renderSectionHeader('RM Mapping', 'rmMappings', { id: Date.now().toString(), managerType: '', name: '', email: '', mobile: '', status: '' })}
                        <div className="grid grid-cols-1 gap-4">
                            {formData.rmMappings?.map((item, idx) => (
                                <div key={item.id} className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm relative group transition-all hover:shadow-md">
                                    {!readOnly && <button type="button" onClick={() => handleRemoveSubItem('rmMappings', idx)} className="absolute top-3 right-3 text-slate-300 hover:text-red-500 transition-colors"><XIcon className="w-4 h-4" /></button>}
                                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                                        <CardField label="Manager Type" value={item.managerType} onChange={(e: any) => handleSubTableChange('rmMappings', idx, 'managerType', e.target.value)} readOnly={readOnly} />
                                        <CardField label="Name" value={item.name} onChange={(e: any) => handleSubTableChange('rmMappings', idx, 'name', e.target.value)} readOnly={readOnly} />
                                        <CardField label="Email" value={item.email} onChange={(e: any) => handleSubTableChange('rmMappings', idx, 'email', e.target.value)} readOnly={readOnly} />
                                        <CardField label="Mobile" value={item.mobile} onChange={(e: any) => handleSubTableChange('rmMappings', idx, 'mobile', e.target.value)} readOnly={readOnly} />
                                        <CardField label="Status" value={item.status} onChange={(e: any) => handleSubTableChange('rmMappings', idx, 'status', e.target.value)} readOnly={readOnly} />
                                    </div>
                                </div>
                            ))}
                            {(!formData.rmMappings || formData.rmMappings.length === 0) && <div className="text-center py-4 text-slate-400 text-sm bg-white dark:bg-slate-800 rounded border border-dashed">No RM mappings found</div>}
                        </div>
                    </div>

                    {/* Address */}
                    <div>
                        {renderSectionHeader('Address', 'addresses', { id: Date.now().toString(), addressType: '', address: '', country: '', state: '', city: '', pinCode: '', faxNo: '', phoneNo: '', email: '' })}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                            {formData.addresses?.map((item, idx) => (
                                <div key={item.id} className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm relative group transition-all hover:shadow-md">
                                    {!readOnly && <button type="button" onClick={() => handleRemoveSubItem('addresses', idx)} className="absolute top-3 right-3 text-slate-300 hover:text-red-500 transition-colors"><XIcon className="w-4 h-4" /></button>}
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                        <CardField label="Address Type" value={item.addressType} onChange={(e: any) => handleSubTableChange('addresses', idx, 'addressType', e.target.value)} readOnly={readOnly} />
                                        <div className="col-span-3"><CardField label="Address" value={item.address} onChange={(e: any) => handleSubTableChange('addresses', idx, 'address', e.target.value)} colSpan={3} readOnly={readOnly} /></div>
                                        <CardField label="Country" value={item.country} onChange={(e: any) => handleSubTableChange('addresses', idx, 'country', e.target.value)} readOnly={readOnly} />
                                        <CardField label="State" value={item.state} onChange={(e: any) => handleSubTableChange('addresses', idx, 'state', e.target.value)} readOnly={readOnly} />
                                        <CardField label="City" value={item.city} onChange={(e: any) => handleSubTableChange('addresses', idx, 'city', e.target.value)} readOnly={readOnly} />
                                        <CardField label="Pin Code" value={item.pinCode} onChange={(e: any) => handleSubTableChange('addresses', idx, 'pinCode', e.target.value)} readOnly={readOnly} />
                                        <CardField label="Fax No" value={item.faxNo} onChange={(e: any) => handleSubTableChange('addresses', idx, 'faxNo', e.target.value)} readOnly={readOnly} />
                                        <CardField label="Phone No" value={item.phoneNo} onChange={(e: any) => handleSubTableChange('addresses', idx, 'phoneNo', e.target.value)} readOnly={readOnly} />
                                        <CardField label="Email" value={item.email} onChange={(e: any) => handleSubTableChange('addresses', idx, 'email', e.target.value)} readOnly={readOnly} />
                                    </div>
                                </div>
                            ))}
                            {(!formData.addresses || formData.addresses.length === 0) && <div className="col-span-full text-center py-4 text-slate-400 text-sm bg-white dark:bg-slate-800 rounded border border-dashed">No addresses found</div>}
                        </div>
                    </div>

                    {/* Dist Revenue */}
                    <div>
                        {renderSectionHeader('Dist Revenue', 'revenues', { id: Date.now().toString(), financialYear: '', fromDate: '', toDate: '', revenueDue: 0, revenuePaid: 0, netRevenueDue: 0 })}
                        <div className="grid grid-cols-1 gap-4">
                            {formData.revenues?.map((item, idx) => (
                                <div key={item.id} className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm relative group transition-all hover:shadow-md">
                                    {!readOnly && <button type="button" onClick={() => handleRemoveSubItem('revenues', idx)} className="absolute top-3 right-3 text-slate-300 hover:text-red-500 transition-colors"><XIcon className="w-4 h-4" /></button>}
                                    <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                                        <CardField label="Financial Year" value={item.financialYear} onChange={(e: any) => handleSubTableChange('revenues', idx, 'financialYear', e.target.value)} readOnly={readOnly} />
                                        <CardField label="From Date" value={item.fromDate} onChange={(e: any) => handleSubTableChange('revenues', idx, 'fromDate', e.target.value)} readOnly={readOnly} />
                                        <CardField label="To Date" value={item.toDate} onChange={(e: any) => handleSubTableChange('revenues', idx, 'toDate', e.target.value)} readOnly={readOnly} />
                                        <CardField label="Revenue Due" value={item.revenueDue} onChange={(e: any) => handleSubTableChange('revenues', idx, 'revenueDue', e.target.value)} readOnly={readOnly} />
                                        <CardField label="Revenue Paid" value={item.revenuePaid} onChange={(e: any) => handleSubTableChange('revenues', idx, 'revenuePaid', e.target.value)} readOnly={readOnly} />
                                        <CardField label="Net Revenue Due" value={item.netRevenueDue} onChange={(e: any) => handleSubTableChange('revenues', idx, 'netRevenueDue', e.target.value)} readOnly={readOnly} />
                                    </div>
                                </div>
                            ))}
                            {(!formData.revenues || formData.revenues.length === 0) && <div className="text-center py-4 text-slate-400 text-sm bg-white dark:bg-slate-800 rounded border border-dashed">No revenue records found</div>}
                        </div>
                    </div>

                    {/* Dist Aum */}
                    <div>
                        {renderSectionHeader('Dist Aum', 'aums', { id: Date.now().toString(), financialYear: '', productCode: '', outstandingAum: 0, grossSales: 0 })}
                        <div className="grid grid-cols-1 gap-4">
                            {formData.aums?.map((item, idx) => (
                                <div key={item.id} className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm relative group transition-all hover:shadow-md">
                                    {!readOnly && <button type="button" onClick={() => handleRemoveSubItem('aums', idx)} className="absolute top-3 right-3 text-slate-300 hover:text-red-500 transition-colors"><XIcon className="w-4 h-4" /></button>}
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                        <CardField label="Financial Year" value={item.financialYear} onChange={(e: any) => handleSubTableChange('aums', idx, 'financialYear', e.target.value)} readOnly={readOnly} />
                                        <CardField label="Product Code" value={item.productCode} onChange={(e: any) => handleSubTableChange('aums', idx, 'productCode', e.target.value)} readOnly={readOnly} />
                                        <CardField label="Outstanding AUM" value={item.outstandingAum} onChange={(e: any) => handleSubTableChange('aums', idx, 'outstandingAum', e.target.value)} readOnly={readOnly} />
                                        <CardField label="Gross Sales" value={item.grossSales} onChange={(e: any) => handleSubTableChange('aums', idx, 'grossSales', e.target.value)} readOnly={readOnly} />
                                    </div>
                                </div>
                            ))}
                            {(!formData.aums || formData.aums.length === 0) && <div className="text-center py-4 text-slate-400 text-sm bg-white dark:bg-slate-800 rounded border border-dashed">No AUM records found</div>}
                        </div>
                    </div>

                    {/* Partner Info */}
                    <div>
                        {renderSectionHeader('Partner Info', 'partnerInfos', { id: Date.now().toString(), partnerName: '', designation: '', region: '', email: '', telephone: '', mobile: '' })}
                        <div className="grid grid-cols-1 gap-4">
                            {formData.partnerInfos?.map((item, idx) => (
                                <div key={item.id} className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm relative group transition-all hover:shadow-md">
                                    {!readOnly && <button type="button" onClick={() => handleRemoveSubItem('partnerInfos', idx)} className="absolute top-3 right-3 text-slate-300 hover:text-red-500 transition-colors"><XIcon className="w-4 h-4" /></button>}
                                    <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                                        <CardField label="Partner Name" value={item.partnerName} onChange={(e: any) => handleSubTableChange('partnerInfos', idx, 'partnerName', e.target.value)} readOnly={readOnly} />
                                        <CardField label="Designation/Role" value={item.designation} onChange={(e: any) => handleSubTableChange('partnerInfos', idx, 'designation', e.target.value)} readOnly={readOnly} />
                                        <CardField label="Region" value={item.region} onChange={(e: any) => handleSubTableChange('partnerInfos', idx, 'region', e.target.value)} readOnly={readOnly} />
                                        <CardField label="Email Id" value={item.email} onChange={(e: any) => handleSubTableChange('partnerInfos', idx, 'email', e.target.value)} readOnly={readOnly} />
                                        <CardField label="Telephone" value={item.telephone} onChange={(e: any) => handleSubTableChange('partnerInfos', idx, 'telephone', e.target.value)} readOnly={readOnly} />
                                        <CardField label="Mobile" value={item.mobile} onChange={(e: any) => handleSubTableChange('partnerInfos', idx, 'mobile', e.target.value)} readOnly={readOnly} />
                                    </div>
                                </div>
                            ))}
                            {(!formData.partnerInfos || formData.partnerInfos.length === 0) && <div className="text-center py-4 text-slate-400 text-sm bg-white dark:bg-slate-800 rounded border border-dashed">No partner info records found</div>}
                        </div>
                    </div>

                    {/* Dist Agreement */}
                    <div>
                        {renderSectionHeader('Dist Agreement', 'agreements', { id: Date.now().toString(), agreementType: '', dateFrom: '', dateTo: '', uploadDocument: '' })}
                        <div className="grid grid-cols-1 gap-4">
                            {formData.agreements?.map((item, idx) => (
                                <div key={item.id} className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm relative group transition-all hover:shadow-md">
                                    {!readOnly && <button type="button" onClick={() => handleRemoveSubItem('agreements', idx)} className="absolute top-3 right-3 text-slate-300 hover:text-red-500 transition-colors"><XIcon className="w-4 h-4" /></button>}
                                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                                        <CardField label="Dist Agreement Type" value={item.agreementType} onChange={(e: any) => handleSubTableChange('agreements', idx, 'agreementType', e.target.value)} readOnly={readOnly} />
                                        <CardField label="Agreement Date From" value={item.dateFrom} onChange={(e: any) => handleSubTableChange('agreements', idx, 'dateFrom', e.target.value)} readOnly={readOnly} />
                                        <CardField label="Agreement Date To" value={item.dateTo} onChange={(e: any) => handleSubTableChange('agreements', idx, 'dateTo', e.target.value)} readOnly={readOnly} />
                                        <CardField label="Upload Dist Agreement" value={item.uploadDocument} onChange={(e: any) => handleSubTableChange('agreements', idx, 'uploadDocument', e.target.value)} readOnly={readOnly} />
                                    </div>
                                </div>
                            ))}
                            {(!formData.agreements || formData.agreements.length === 0) && <div className="text-center py-4 text-slate-400 text-sm bg-white dark:bg-slate-800 rounded border border-dashed">No agreement records found</div>}
                        </div>
                    </div>
                </div>

                <div className="px-6 py-4 flex justify-end space-x-3 border-t border-slate-200 dark:border-slate-700">
                    <button type="button" onClick={onCancel} className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md shadow-sm hover:bg-slate-50">Back</button>
                    {!readOnly && (
                        <>
                            <button
                                type="submit"
                                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700"
                                onClick={() => alert('Details saved and auto-email triggered to the distributor.')}
                            >
                                Save
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    alert('Details routed to Approval Screen.');
                                    onSave({ ...formData, status: Status.ACTIVE });
                                }}
                                className="px-4 py-2 text-sm font-medium text-white bg-green-600 border border-transparent rounded-md shadow-sm hover:bg-green-700"
                            >
                                Submit
                            </button>
                        </>
                    )}
                </div>
            </form>
        </div>
    );
};

// --- Specific Registrar Form ---

const RegistrarForm: React.FC<{
    entity: Partial<Registrar>;
    onSave: (e: Partial<Registrar>) => void;
    onCancel: () => void;
    readOnly?: boolean;
}> = ({ entity, onSave, onCancel, readOnly }) => {
    const [formData, setFormData] = useState(entity);

    useEffect(() => {
        setFormData(entity);
    }, [entity]);

    useEffect(() => {
        if (!readOnly && formData.registrarName && !formData.registrarCode) {
            const code = 'REG-' + formData.registrarName.substring(0, 3).toUpperCase() + '-' + Math.floor(Math.random() * 10000);
            setFormData(prev => ({ ...prev, registrarCode: code }));
        }
    }, [formData.registrarName, readOnly, formData.registrarCode]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        if (readOnly) return;
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    // Address Sub-table logic (Reused from Issuer/Distributor pattern)
    const handleAddAddress = () => {
        if (readOnly) return;
        const newAddr: RegistrarAddress = { id: Date.now().toString(), addressType: '', address: '', country: '', state: '', city: '', pinCode: '', faxNo: '', phoneNo: '', email: '' };
        setFormData(prev => ({ ...prev, addresses: [...(prev.addresses || []), newAddr] }));
    };

    const handleSubTableChange = (index: number, field: string, value: string) => {
        if (readOnly) return;
        setFormData(prev => {
            const list = [...(prev.addresses || [])];
            list[index] = { ...list[index], [field]: value };
            return { ...prev, addresses: list };
        });
    };

    const handleRemoveAddress = (index: number) => {
        if (readOnly) return;
        setFormData(prev => {
            const list = [...(prev.addresses || [])];
            list.splice(index, 1);
            return { ...prev, addresses: list };
        });
    };

    const inputClass = `block w-full text-sm rounded-md border border-slate-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700/50 dark:border-slate-600 dark:text-white ${readOnly ? 'bg-slate-100 dark:bg-slate-800 cursor-not-allowed' : 'bg-white'}`;

    // Card Field Helper - using standalone CardField
    const cardInputClass = `block w-full text-sm rounded-md border border-slate-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700/50 dark:border-slate-600 dark:text-white p-2 ${readOnly ? 'bg-slate-100 dark:bg-slate-800 cursor-not-allowed' : 'bg-white'}`;
    const cardLabelClass = "block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1";

    return (
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg">
            <div className="flex justify-between items-center p-6 border-b border-slate-200 dark:border-slate-700">
                <h3 className="text-xl font-bold text-orange-500 flex items-center"><span className="mr-2">☰</span> Registrar</h3>
                {readOnly && <span className="px-2 py-1 bg-gray-200 text-gray-700 text-xs rounded">View Only</span>}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); if (!readOnly) onSave(formData); }}>
                <div className="p-6 grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Registrar Code <span className="text-red-500">*</span></label><input type="text" name="registrarCode" value={formData.registrarCode || ''} onChange={handleChange} className={inputClass} required readOnly={true} /></div>
                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Registrar Name</label><input type="text" name="registrarName" value={formData.registrarName || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} /></div>
                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Registration Id</label><input type="text" name="registrationId" value={formData.registrationId || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} /></div>
                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Entity Name</label><input type="text" name="entityName" value={formData.entityName || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} /></div>

                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Contact Person</label><input type="text" name="contactPerson" value={formData.contactPerson || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} /></div>
                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Designation</label><input type="text" name="designation" value={formData.designation || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} /></div>
                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">With Effective From</label><input type="date" name="effectiveFrom" value={formData.effectiveFrom || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} /></div>
                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Sys Status</label>
                        <select name="status" value={formData.status || ''} onChange={handleChange} className={inputClass} disabled={readOnly}>
                            <option value={Status.ACTIVE}>Active</option>
                            <option value={Status.INACTIVE}>Inactive</option>
                        </select>
                    </div>

                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Website</label><input type="text" name="website" value={formData.website || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} /></div>
                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">RTA Image Upload</label>
                        <div className={`flex items-center border rounded-md px-3 py-2 ${readOnly ? 'bg-slate-100' : 'bg-slate-50'}`}>
                            <span className="flex-1 text-sm text-slate-500">{formData.rtaImage || 'No file'}</span>
                            <div className="flex items-center space-x-2">
                                <button type="button" className="p-1 text-blue-600 hover:bg-blue-100 rounded" title="Download">
                                    <DownloadIcon className="w-4 h-4" />
                                </button>
                                {!readOnly && <UploadIcon className="w-4 h-4 text-slate-400" />}
                            </div>
                        </div>
                    </div>
                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Upload RTA Agreement</label>
                        <div className={`flex items-center border rounded-md px-3 py-2 ${readOnly ? 'bg-slate-100' : 'bg-slate-50'}`}>
                            <span className="flex-1 text-sm text-slate-500">{formData.rtaAgreement || 'No file'}</span>
                            <div className="flex items-center space-x-2">
                                <button type="button" className="p-1 text-blue-600 hover:bg-blue-100 rounded" title="Download">
                                    <DownloadIcon className="w-4 h-4" />
                                </button>
                                {!readOnly && <UploadIcon className="w-4 h-4 text-slate-400" />}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="p-6 bg-slate-50/50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-700">
                    <div className="flex justify-between items-center mb-4">
                        <h4 className="text-md font-bold text-slate-700 dark:text-slate-200 flex items-center">
                            Address
                            <span className="ml-2 text-xs font-normal text-slate-400 bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded-full">
                                {formData.addresses?.length || 0}
                            </span>
                        </h4>
                        {!readOnly && (
                            <button type="button" onClick={handleAddAddress} className="flex items-center text-xs font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400">
                                <PlusIcon className="w-3 h-3 mr-1" /> Add New
                            </button>
                        )}
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {formData.addresses?.map((addr, idx) => (
                            <div key={addr.id} className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm relative group transition-all hover:shadow-md">
                                {!readOnly && <button type="button" onClick={() => handleRemoveAddress(idx)} className="absolute top-3 right-3 text-slate-300 hover:text-red-500 transition-colors"><XIcon className="w-4 h-4" /></button>}
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-5">
                                    <CardField label="Address Type" value={addr.addressType} onChange={(e: any) => handleSubTableChange(idx, 'addressType', e.target.value)} readOnly={readOnly} />
                                    <div className="col-span-3"><CardField label="Address" value={addr.address} onChange={(e: any) => handleSubTableChange(idx, 'address', e.target.value)} colSpan={3} readOnly={readOnly} /></div>
                                    <CardField label="Country" value={addr.country} onChange={(e: any) => handleSubTableChange(idx, 'country', e.target.value)} readOnly={readOnly} />
                                    <CardField label="State" value={addr.state} onChange={(e: any) => handleSubTableChange(idx, 'state', e.target.value)} readOnly={readOnly} />
                                    <CardField label="City" value={addr.city} onChange={(e: any) => handleSubTableChange(idx, 'city', e.target.value)} readOnly={readOnly} />
                                    <CardField label="Pin Code" value={addr.pinCode} onChange={(e: any) => handleSubTableChange(idx, 'pinCode', e.target.value)} readOnly={readOnly} />
                                    <CardField label="Fax No" value={addr.faxNo} onChange={(e: any) => handleSubTableChange(idx, 'faxNo', e.target.value)} readOnly={readOnly} />
                                    <CardField label="Phone No" value={addr.phoneNo} onChange={(e: any) => handleSubTableChange(idx, 'phoneNo', e.target.value)} readOnly={readOnly} />
                                    <CardField label="Email" value={addr.email} onChange={(e: any) => handleSubTableChange(idx, 'email', e.target.value)} readOnly={readOnly} />
                                </div>
                            </div>
                        ))}
                        {(!formData.addresses || formData.addresses.length === 0) && <div className="col-span-full text-center py-8 text-slate-400 bg-white dark:bg-slate-800 rounded-xl border border-dashed border-slate-300 dark:border-slate-700">No addresses added yet.</div>}
                    </div>
                </div>

                <div className="px-6 py-4 flex justify-end space-x-3 border-t border-slate-200 dark:border-slate-700">
                    <button type="button" onClick={onCancel} className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md shadow-sm hover:bg-slate-50">Back</button>
                    {!readOnly && (
                        <>

                            <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700">Save</button>
                        </>
                    )}
                </div>
            </form>
        </div>
    );
};

interface MasterFormProps<T> {
    entity: Partial<T>;
    onSave: (entity: Partial<T>) => void;
    onCancel: () => void;
    fieldsConfig: FieldConfig<T>[];
    title: string;
    masterType: string;
    readOnly?: boolean;
}

const MasterForm: React.FC<MasterFormProps<any>> = ({ entity, onSave, onCancel, fieldsConfig, title, masterType, readOnly }) => {
    const [formData, setFormData] = useState(entity);
    const [fileName, setFileName] = useState(entity?.kycDocument || '');

    useEffect(() => {
        setFormData(entity);
        setFileName(entity?.kycDocument || '');
    }, [entity]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        if (readOnly) return;
        const { name, value, type } = e.target;
        let processedValue: string | number = value;
        if (type === 'number') processedValue = value ? parseFloat(value) : '';
        setFormData(prev => ({ ...prev, [name]: processedValue }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (readOnly) return;
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setFileName(file.name);
            setFormData((prev: any) => ({ ...prev, kycDocument: file.name }));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!readOnly) onSave(formData);
    };

    const renderField = (field: FieldConfig<any>) => {
        const value = formData[field.name] as any || '';
        const commonClasses = `mt-1 block w-full text-sm rounded-md border border-slate-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700/50 dark:border-slate-600 dark:text-white ${readOnly ? 'bg-slate-100 cursor-not-allowed' : 'bg-white'}`;

        switch (field.type) {
            case 'select':
                return (
                    <select id={field.name as string} name={field.name as string} value={value} onChange={handleChange} required={field.required} className={commonClasses} disabled={readOnly}>
                        <option value="">Select {field.label}</option>
                        {field.options?.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                    </select>
                );
            case 'textarea':
                return <textarea id={field.name as string} name={field.name as string} value={value} onChange={handleChange} required={field.required} className={commonClasses} rows={3} readOnly={readOnly}></textarea>
            case 'file':
                return (
                    <div className="mt-1 flex items-center">
                        <label htmlFor={field.name as string} className={`cursor-pointer inline-flex items-center px-4 py-2 border border-slate-300 text-sm font-medium rounded-md text-slate-700 bg-white ${readOnly ? 'opacity-50 cursor-not-allowed' : 'hover:bg-slate-50'}`}>
                            <UploadIcon className="w-5 h-5 mr-2 -ml-1" />
                            Choose File
                        </label>
                        <input type="file" id={field.name as string} name={field.name as string} onChange={handleFileChange} className="hidden" disabled={readOnly} />
                        {fileName && <span className="ml-3 text-sm text-slate-500 dark:text-slate-400 truncate">{fileName}</span>}
                    </div>
                );
            default:
                return <input type={field.type} id={field.name as string} name={field.name as string} value={value} onChange={handleChange} required={field.required} className={commonClasses} readOnly={readOnly} />
        }
    };

    return (
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg">
            <div className="flex justify-between items-center p-6 border-b border-slate-200 dark:border-slate-700">
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">{title} {readOnly && '(View Only)'}</h3>
            </div>
            <form onSubmit={handleSubmit}>
                <div className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                        {fieldsConfig.map(field => (
                            <div key={field.name as string} className={field.fullWidth ? 'md:col-span-2' : ''}>
                                <label htmlFor={field.name as string} className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                                    {field.label} {field.required && !readOnly && <span className="text-red-500">*</span>}
                                </label>
                                {renderField(field)}
                            </div>
                        ))}
                    </div>
                </div>
                <div className="px-6 py-4 bg-slate-50 dark:bg-slate-700/50 flex justify-end space-x-3 rounded-b-xl">
                    <button type="button" onClick={onCancel} className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                        Back
                    </button>
                    {!readOnly && (
                        <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                            Save
                        </button>
                    )}
                </div>
            </form >
        </div >
    );
}

// --- Underlying Master Component ---

interface UnderlyingFormState {
    id?: string;
    underlyingCategory: string;
    scripName: string;
    ticker: string;
    scripDescription: string;
    geography: string;
    exchange: string;
    vendor: string;
    indexManager: string;
    instrumentType: string;
    misLevels: string;
    dataSource: string;
    expiryWeek: string;
    expiryDay: string;
    isStockAutoCall: boolean;
}

const UnderlyingMaster: React.FC = () => {
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [formData, setFormData] = useState<UnderlyingFormState>({
        underlyingCategory: '', scripName: '', ticker: '', scripDescription: '',
        geography: '', exchange: '', vendor: '', indexManager: '',
        instrumentType: '', misLevels: '', dataSource: '', expiryWeek: 'LastWeek',
        expiryDay: 'Thursday', isStockAutoCall: false
    });
    const [isReadOnly, setIsReadOnly] = useState(false);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [recordToDelete, setRecordToDelete] = useState<any | null>(null);

    // Mock Data for List
    const [underlyings, setUnderlyings] = useState<UnderlyingFormState[]>([
        { id: '1', underlyingCategory: 'Equity', scripName: 'Reliance', ticker: 'RELIANCE', scripDescription: 'Reliance Industries', geography: 'India', exchange: 'NSE', vendor: 'Bloomberg', indexManager: '-', instrumentType: 'Stock', misLevels: '', dataSource: 'Manual', expiryWeek: 'LastWeek', expiryDay: 'Thursday', isStockAutoCall: false },
        { id: '2', underlyingCategory: 'Index', scripName: 'Nifty 50', ticker: 'NIFTY', scripDescription: 'Nifty 50 Index', geography: 'India', exchange: 'NSE', vendor: 'Bloomberg', indexManager: 'NSE Indices', instrumentType: 'Index', misLevels: '', dataSource: 'Manual', expiryWeek: 'LastWeek', expiryDay: 'Thursday', isStockAutoCall: false },
    ]);

    const handleAddNew = () => {
        setSelectedId('new');
        setIsReadOnly(false);
        setFormData({
            underlyingCategory: '', scripName: '', ticker: '', scripDescription: '',
            geography: '', exchange: '', vendor: '', indexManager: '',
            instrumentType: '', misLevels: '', dataSource: '', expiryWeek: 'LastWeek',
            expiryDay: 'Thursday', isStockAutoCall: false
        });
    };

    const handleView = (item: UnderlyingFormState) => {
        setSelectedId(item.id!);
        setIsReadOnly(true);
        setFormData({ ...item });
    };

    const handleEdit = (item: UnderlyingFormState) => {
        setSelectedId(item.id!);
        setIsReadOnly(false);
        setFormData({ ...item });
    };

    const handleDeleteClick = (e: React.MouseEvent, item: UnderlyingFormState) => {
        e.stopPropagation();
        setRecordToDelete(item);
        setDeleteModalOpen(true);
    };

    const handleDeleteConfirm = () => {
        if (recordToDelete) {
            setUnderlyings(underlyings.filter(u => u.id !== recordToDelete.id));
            if (selectedId === recordToDelete.id) {
                setSelectedId(null);
            }
        }
        setDeleteModalOpen(false);
        setRecordToDelete(null);
    };

    const handleDeleteCancel = () => {
        setDeleteModalOpen(false);
        setRecordToDelete(null);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        if (isReadOnly) return;
        const { name, value, type } = e.target;
        const checked = (e.target as HTMLInputElement).checked;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        if (isReadOnly) return;
        if (selectedId === 'new') {
            const newItem = { ...formData, id: Math.random().toString(36).substr(2, 9) };
            setUnderlyings([...underlyings, newItem]);
            setSelectedId(newItem.id);
        } else {
            setUnderlyings(underlyings.map(u => u.id === selectedId ? { ...formData, id: selectedId } : u));
        }
        alert('Saved successfully!');
    };

    const inputClass = `mt-1 block w-full text-sm rounded-md border-2 border-slate-400 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700/50 dark:border-slate-600 dark:text-white bg-white ${isReadOnly ? 'opacity-60 cursor-not-allowed' : ''}`;
    const labelClass = "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1";

    return (
        <div className="flex h-[calc(100vh-200px)] bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden border border-slate-200 dark:border-slate-700">
            {/* Left Sidebar - List */}
            <div className="w-1/4 border-r border-slate-200 dark:border-slate-700 flex flex-col">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
                    <h3 className="font-semibold text-slate-800 dark:text-slate-200">Underlying List</h3>
                    <button onClick={handleAddNew} className="p-1.5 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors" title="Add New">
                        <PlusIcon className="w-4 h-4" />
                    </button>
                </div>
                <div className="p-3 border-b border-slate-200 dark:border-slate-700">
                    <div className="relative">
                        <input type="text" placeholder="Search..." className="w-full pl-9 pr-3 py-2 text-sm rounded-md border-slate-300 bg-slate-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                        <SearchIcon className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {underlyings.map(item => (
                        <div
                            key={item.id}
                            className={`p-4 border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors group ${selectedId === item.id ? 'bg-blue-50 dark:bg-blue-900/20 border-l-4 border-l-blue-500' : ''}`}
                        >
                            <div className="flex justify-between items-start">
                                <div onClick={() => handleView(item)} className="cursor-pointer flex-1">
                                    <div className="font-medium text-slate-800 dark:text-slate-200">{item.scripName || 'New Underlying'}</div>
                                    <div className="text-xs text-slate-500 mt-1">{item.ticker}</div>
                                </div>
                                <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button onClick={() => handleView(item)} className="p-1 text-blue-600 hover:bg-blue-100 rounded" title="View">
                                        <EyeIcon className="w-4 h-4" />
                                    </button>
                                    <button onClick={() => handleEdit(item)} className="p-1 text-indigo-600 hover:bg-indigo-100 rounded" title="Modify">
                                        <PencilIcon className="w-4 h-4" />
                                    </button>
                                    <button onClick={(e) => handleDeleteClick(e, item)} className="p-1 text-red-600 hover:bg-red-100 rounded" title="Delete">
                                        <TrashIcon className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Right Panel - Form */}
            <div className="flex-1 flex flex-col overflow-hidden bg-white dark:bg-slate-800">
                {selectedId ? (
                    <>
                        <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
                            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wide">
                                {selectedId === 'new' ? 'Create New Underlying' : (isReadOnly ? 'View Underlying' : 'Edit Underlying')}
                            </h3>
                            <div className="flex space-x-3">
                                <button type="button" onClick={() => setSelectedId(null)} className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md shadow-sm hover:bg-slate-50">Cancel</button>
                                {!isReadOnly && (
                                    <button onClick={handleSave} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700">Save</button>
                                )}
                            </div>
                        </div>
                        <div className="flex-1 overflow-y-auto p-8">
                            <form className="space-y-8">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div>
                                        <label className={labelClass}>Underlying Category <span className="text-red-500">*</span></label>
                                        <select name="underlyingCategory" value={formData.underlyingCategory} onChange={handleChange} className={inputClass} disabled={isReadOnly}>
                                            <option value="">Select</option>
                                            <option value="Equity">Equity</option>
                                            <option value="Index">Index</option>
                                            <option value="Commodity">Commodity</option>
                                            <option value="Currency">Currency</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className={labelClass}>Scrip Name <span className="text-red-500">*</span></label>
                                        <input type="text" name="scripName" value={formData.scripName} onChange={handleChange} className={inputClass} disabled={isReadOnly} />
                                    </div>
                                    <div>
                                        <label className={labelClass}>Ticker <span className="text-red-500">*</span></label>
                                        <input type="text" name="ticker" value={formData.ticker} onChange={handleChange} className={inputClass} disabled={isReadOnly} />
                                    </div>
                                    <div className="col-span-3">
                                        <label className={labelClass}>Scrip Description</label>
                                        <textarea name="scripDescription" rows={2} value={formData.scripDescription} onChange={handleChange} className={inputClass} disabled={isReadOnly} />
                                    </div>
                                    <div>
                                        <label className={labelClass}>Geography</label>
                                        <select name="geography" value={formData.geography} onChange={handleChange} className={inputClass} disabled={isReadOnly}>
                                            <option value="">Select</option>
                                            <option value="Domestic">Domestic</option>
                                            <option value="International">International</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className={labelClass}>Exchange</label>
                                        <select name="exchange" value={formData.exchange} onChange={handleChange} className={inputClass} disabled={isReadOnly}>
                                            <option value="">Select</option>
                                            <option value="Nse">Nse</option>
                                            <option value="Bse">Bse</option>
                                            <option value="Hkse">Hkse</option>
                                            <option value="Sgx">Sgx</option>
                                            <option value="Nyse">Nyse</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className={labelClass}>Vendor</label>
                                        <input type="text" name="vendor" value={formData.vendor} onChange={handleChange} className={inputClass} disabled={isReadOnly} />
                                    </div>
                                    <div>
                                        <label className={labelClass}>Index Manager</label>
                                        <input type="text" name="indexManager" value={formData.indexManager} onChange={handleChange} className={inputClass} disabled={isReadOnly} />
                                    </div>
                                    <div>
                                        <label className={labelClass}>Instrument Type</label>
                                        <select name="instrumentType" value={formData.instrumentType} onChange={handleChange} className={inputClass} disabled={isReadOnly}>
                                            <option value="">Select</option>
                                            <option value="Equity">Equity</option>
                                            <option value="EquityOptions">EquityOptions</option>
                                            <option value="Indices">Indices</option>
                                            <option value="Forex">Forex</option>
                                            <option value="Futures">Futures</option>
                                            <option value="InterestRates">InterestRates</option>
                                            <option value="Commodities">Commodities</option>
                                            <option value="Bonds">Bonds</option>
                                            <option value="Index">Index</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className={labelClass}>MIS Levels</label>
                                        <input type="text" name="misLevels" value={formData.misLevels} onChange={handleChange} className={inputClass} disabled={isReadOnly} />
                                    </div>
                                    <div>
                                        <label className={labelClass}>Data Source</label>
                                        <select name="dataSource" value={formData.dataSource} onChange={handleChange} className={inputClass} disabled={isReadOnly}>
                                            <option value="">Select</option>
                                            <option value="Manual">Manual</option>
                                            <option value="Bloomberg">Bloomberg</option>
                                            <option value="Reuters">Reuters</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className={labelClass}>Expiry Week</label>
                                        <select name="expiryWeek" value={formData.expiryWeek} onChange={handleChange} className={inputClass} disabled={isReadOnly}>
                                            <option value="LastWeek">LastWeek</option>
                                            <option value="SecondLastWeek">SecondLastWeek</option>
                                            <option value="ThirdLastWeek">ThirdLastWeek</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className={labelClass}>Expiry Day</label>
                                        <select name="expiryDay" value={formData.expiryDay} onChange={handleChange} className={inputClass} disabled={isReadOnly}>
                                            <option value="Monday">Monday</option>
                                            <option value="Tuesday">Tuesday</option>
                                            <option value="Wednesday">Wednesday</option>
                                            <option value="Thursday">Thursday</option>
                                            <option value="Friday">Friday</option>
                                        </select>
                                    </div>
                                    <div className="flex items-center pt-6">
                                        <input type="checkbox" name="isStockAutoCall" checked={formData.isStockAutoCall} onChange={handleChange} className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" disabled={isReadOnly} />
                                        <label className="ml-2 block text-sm text-slate-900 dark:text-slate-300">Is Stock Auto Call?</label>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-slate-400">
                        <DocumentTextIcon className="w-16 h-16 mb-4 text-slate-300" />
                        <p className="text-lg">Select an underlying from the list or create a new one.</p>
                    </div>
                )}
            </div>
            <DeleteConfirmationModal
                isOpen={deleteModalOpen}
                onConfirm={handleDeleteConfirm}
                onCancel={handleDeleteCancel}
                itemName={recordToDelete?.scripName}
            />
        </div>
    );
};

// --- Scrip Master Component ---

interface ScripMasterFormState {
    id?: string;
    underlyingName: string;
    underlyingType: string;
    ticker: string;
}

const ScripMaster: React.FC = () => {
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [formData, setFormData] = useState<ScripMasterFormState>({
        underlyingName: '', underlyingType: '', ticker: ''
    });
    const [isReadOnly, setIsReadOnly] = useState(false);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [recordToDelete, setRecordToDelete] = useState<any | null>(null);

    // Mock Data for List
    const [scrips, setScrips] = useState<ScripMasterFormState[]>([
        { id: '1', underlyingName: 'Nifty 50', underlyingType: 'Index', ticker: 'NIFTY' },
        { id: '2', underlyingName: 'Reliance Industries', underlyingType: 'Equity', ticker: 'RELIANCE' },
    ]);

    const handleAddNew = () => {
        setSelectedId('new');
        setIsReadOnly(false);
        setFormData({ underlyingName: '', underlyingType: '', ticker: '' });
    };

    const handleView = (item: ScripMasterFormState) => {
        setSelectedId(item.id!);
        setIsReadOnly(true);
        setFormData({ ...item });
    };

    const handleEdit = (item: ScripMasterFormState) => {
        setSelectedId(item.id!);
        setIsReadOnly(false);
        setFormData({ ...item });
    };

    const handleDeleteClick = (e: React.MouseEvent, item: ScripMasterFormState) => {
        e.stopPropagation();
        setRecordToDelete(item);
        setDeleteModalOpen(true);
    };

    const handleDeleteConfirm = () => {
        if (recordToDelete) {
            setScrips(scrips.filter(s => s.id !== recordToDelete.id));
            if (selectedId === recordToDelete.id) {
                setSelectedId(null);
            }
        }
        setDeleteModalOpen(false);
        setRecordToDelete(null);
    };

    const handleDeleteCancel = () => {
        setDeleteModalOpen(false);
        setRecordToDelete(null);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        if (isReadOnly) return;
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        if (isReadOnly) return;
        if (selectedId === 'new') {
            const newItem = { ...formData, id: Math.random().toString(36).substr(2, 9) };
            setScrips([...scrips, newItem]);
            setSelectedId(newItem.id);
        } else {
            setScrips(scrips.map(s => s.id === selectedId ? { ...formData, id: selectedId } : s));
        }
        alert('Saved successfully!');
    };

    const inputClass = `mt-1 block w-full text-sm rounded-md border-2 border-slate-400 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700/50 dark:border-slate-600 dark:text-white bg-white ${isReadOnly ? 'opacity-60 cursor-not-allowed' : ''}`;
    const labelClass = "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1";

    return (
        <div className="flex h-[calc(100vh-200px)] bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden border border-slate-200 dark:border-slate-700">
            {/* Left Sidebar - List */}
            <div className="w-1/4 border-r border-slate-200 dark:border-slate-700 flex flex-col">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
                    <h3 className="font-semibold text-slate-800 dark:text-slate-200">Scrip List</h3>
                    <button onClick={handleAddNew} className="p-1.5 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors" title="Add New">
                        <PlusIcon className="w-4 h-4" />
                    </button>
                </div>
                <div className="p-3 border-b border-slate-200 dark:border-slate-700">
                    <div className="relative">
                        <input type="text" placeholder="Search..." className="w-full pl-9 pr-3 py-2 text-sm rounded-md border-slate-300 bg-slate-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                        <SearchIcon className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {scrips.map(item => (
                        <div
                            key={item.id}
                            className={`p-4 border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors group ${selectedId === item.id ? 'bg-blue-50 dark:bg-blue-900/20 border-l-4 border-l-blue-500' : ''}`}
                        >
                            <div className="flex justify-between items-start">
                                <div onClick={() => handleView(item)} className="cursor-pointer flex-1">
                                    <div className="font-medium text-slate-800 dark:text-slate-200">{item.underlyingName || 'New Scrip'}</div>
                                    <div className="text-xs text-slate-500 mt-1">{item.ticker}</div>
                                </div>
                                <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button onClick={() => handleView(item)} className="p-1 text-blue-600 hover:bg-blue-100 rounded" title="View">
                                        <EyeIcon className="w-4 h-4" />
                                    </button>
                                    <button onClick={() => handleEdit(item)} className="p-1 text-indigo-600 hover:bg-indigo-100 rounded" title="Modify">
                                        <PencilIcon className="w-4 h-4" />
                                    </button>
                                    <button onClick={(e) => handleDeleteClick(e, item)} className="p-1 text-red-600 hover:bg-red-100 rounded" title="Delete">
                                        <TrashIcon className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Right Panel - Form */}
            <div className="flex-1 flex flex-col overflow-hidden bg-white dark:bg-slate-800">
                {selectedId ? (
                    <>
                        <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
                            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wide">
                                {selectedId === 'new' ? 'Create New Scrip' : (isReadOnly ? 'View Scrip' : 'Edit Scrip')}
                            </h3>
                            <div className="flex space-x-3">
                                <button type="button" onClick={() => setSelectedId(null)} className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md shadow-sm hover:bg-slate-50">Cancel</button>
                                {!isReadOnly && (
                                    <button onClick={handleSave} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700">Save</button>
                                )}
                            </div>
                        </div>
                        <div className="flex-1 overflow-y-auto p-8">
                            <form className="space-y-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className={labelClass}>Underlying Name <span className="text-red-500">*</span></label>
                                        <input type="text" name="underlyingName" value={formData.underlyingName} onChange={handleChange} className={inputClass} disabled={isReadOnly} />
                                    </div>
                                    <div>
                                        <label className={labelClass}>Underlying Type <span className="text-red-500">*</span></label>
                                        <select name="underlyingType" value={formData.underlyingType} onChange={handleChange} className={inputClass} disabled={isReadOnly}>
                                            <option value="">Select</option>
                                            <option value="Index">Index</option>
                                            <option value="Equity">Equity</option>
                                            <option value="Futures">Futures</option>
                                            <option value="Commodity">Commodity</option>
                                            <option value="Govt-Sec">Govt-Sec</option>
                                            <option value="SecuredDebt">SecuredDebt</option>
                                            <option value="UnsecuredDebt">UnsecuredDebt</option>
                                            <option value="Debt">Debt</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className={labelClass}>Ticker <span className="text-red-500">*</span></label>
                                        <input type="text" name="ticker" value={formData.ticker} onChange={handleChange} className={inputClass} disabled={isReadOnly} />
                                    </div>
                                </div>
                            </form>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-slate-400">
                        <DocumentTextIcon className="w-16 h-16 mb-4 text-slate-300" />
                        <p className="text-lg">Select a scrip from the list or create a new one.</p>
                    </div>
                )}
            </div>
            <DeleteConfirmationModal
                isOpen={deleteModalOpen}
                onConfirm={handleDeleteConfirm}
                onCancel={handleDeleteCancel}
                itemName={recordToDelete?.underlyingName}
            />
        </div>
    );
};

// --- Options Master Component ---

interface BarrierLevel {
    id: string;
    level: string;
    condition: string;
}

interface LookbackLevel {
    id: string;
    level: string;
    performance: string;
}

interface OptionsFormState {
    id?: string;
    productName: string;
    marketingName: string;
    optionCategory: string;
    optionDefinition: string;
    assetClass: string;
    status: string;
    customOptionType: boolean;
    barrierLevels: BarrierLevel[];
    lookbackLevels: LookbackLevel[];
}

const OptionsMaster: React.FC = () => {
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [formData, setFormData] = useState<OptionsFormState>({
        productName: '', marketingName: '', optionCategory: '', optionDefinition: '',
        assetClass: '', status: '', customOptionType: false,
        barrierLevels: [], lookbackLevels: []
    });
    const [isReadOnly, setIsReadOnly] = useState(false);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [recordToDelete, setRecordToDelete] = useState<any | null>(null);

    // Mock Data for List
    const [options, setOptions] = useState<OptionsFormState[]>([
        { id: '1', productName: 'All Weather Equity', marketingName: 'AWE', optionCategory: 'Equity', optionDefinition: '...', assetClass: 'Equity', status: 'Active', customOptionType: false, barrierLevels: [], lookbackLevels: [] },
    ]);

    const handleAddNew = () => {
        setSelectedId('new');
        setIsReadOnly(false);
        setFormData({
            productName: '', marketingName: '', optionCategory: '', optionDefinition: '',
            assetClass: '', status: '', customOptionType: false,
            barrierLevels: [], lookbackLevels: []
        });
    };

    const handleView = (item: OptionsFormState) => {
        setSelectedId(item.id!);
        setIsReadOnly(true);
        setFormData({ ...item });
    };

    const handleEdit = (item: OptionsFormState) => {
        setSelectedId(item.id!);
        setIsReadOnly(false);
        setFormData({ ...item });
    };

    const handleDeleteClick = (e: React.MouseEvent, item: OptionsFormState) => {
        e.stopPropagation();
        setRecordToDelete(item);
        setDeleteModalOpen(true);
    };

    const handleDeleteConfirm = () => {
        if (recordToDelete) {
            setOptions(options.filter(o => o.id !== recordToDelete.id));
            if (selectedId === recordToDelete.id) {
                setSelectedId(null);
            }
        }
        setDeleteModalOpen(false);
        setRecordToDelete(null);
    };

    const handleDeleteCancel = () => {
        setDeleteModalOpen(false);
        setRecordToDelete(null);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        if (isReadOnly) return;
        const { name, value, type } = e.target;
        const checked = (e.target as HTMLInputElement).checked;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleAddBarrier = () => {
        if (isReadOnly) return;
        setFormData(prev => ({
            ...prev,
            barrierLevels: [...prev.barrierLevels, { id: Date.now().toString(), level: '', condition: '' }]
        }));
    };

    const handleRemoveBarrier = (index: number) => {
        if (isReadOnly) return;
        setFormData(prev => {
            const list = [...prev.barrierLevels];
            list.splice(index, 1);
            return { ...prev, barrierLevels: list };
        });
    };

    const handleBarrierChange = (index: number, field: keyof BarrierLevel, value: string) => {
        if (isReadOnly) return;
        setFormData(prev => {
            const list = [...prev.barrierLevels];
            list[index] = { ...list[index], [field]: value };
            return { ...prev, barrierLevels: list };
        });
    };

    const handleAddLookback = () => {
        if (isReadOnly) return;
        setFormData(prev => ({
            ...prev,
            lookbackLevels: [...prev.lookbackLevels, { id: Date.now().toString(), level: '', performance: '' }]
        }));
    };

    const handleRemoveLookback = (index: number) => {
        if (isReadOnly) return;
        setFormData(prev => {
            const list = [...prev.lookbackLevels];
            list.splice(index, 1);
            return { ...prev, lookbackLevels: list };
        });
    };

    const handleLookbackChange = (index: number, field: keyof LookbackLevel, value: string) => {
        if (isReadOnly) return;
        setFormData(prev => {
            const list = [...prev.lookbackLevels];
            list[index] = { ...list[index], [field]: value };
            return { ...prev, lookbackLevels: list };
        });
    };

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        if (isReadOnly) return;
        if (selectedId === 'new') {
            const newItem = { ...formData, id: Math.random().toString(36).substr(2, 9) };
            setOptions([...options, newItem]);
            setSelectedId(newItem.id);
        } else {
            setOptions(options.map(o => o.id === selectedId ? { ...formData, id: selectedId } : o));
        }
        alert('Saved successfully!');
    };

    const inputClass = `mt-1 block w-full text-sm rounded-md border-2 border-slate-400 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700/50 dark:border-slate-600 dark:text-white bg-white ${isReadOnly ? 'opacity-60 cursor-not-allowed' : ''}`;
    const labelClass = "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1";
    const sectionHeaderClass = "flex justify-between items-center bg-slate-100 dark:bg-slate-700/50 px-4 py-2 rounded-t-md border-b border-slate-200 dark:border-slate-600";

    return (
        <div className="flex h-[calc(100vh-200px)] bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden border border-slate-200 dark:border-slate-700">
            {/* Left Sidebar - List */}
            <div className="w-1/4 border-r border-slate-200 dark:border-slate-700 flex flex-col">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
                    <h3 className="font-semibold text-slate-800 dark:text-slate-200">Options List</h3>
                    <button onClick={handleAddNew} className="p-1.5 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors" title="Add New">
                        <PlusIcon className="w-4 h-4" />
                    </button>
                </div>
                <div className="p-3 border-b border-slate-200 dark:border-slate-700">
                    <div className="relative">
                        <input type="text" placeholder="Search..." className="w-full pl-9 pr-3 py-2 text-sm rounded-md border-slate-300 bg-slate-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                        <SearchIcon className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {options.map(item => (
                        <div
                            key={item.id}
                            className={`p-4 border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors group ${selectedId === item.id ? 'bg-blue-50 dark:bg-blue-900/20 border-l-4 border-l-blue-500' : ''}`}
                        >
                            <div className="flex justify-between items-start">
                                <div onClick={() => handleView(item)} className="cursor-pointer flex-1">
                                    <div className="font-medium text-slate-800 dark:text-slate-200">{item.productName || 'New Option'}</div>
                                    <div className="text-xs text-slate-500 mt-1">{item.optionCategory}</div>
                                </div>
                                <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button onClick={() => handleView(item)} className="p-1 text-blue-600 hover:bg-blue-100 rounded" title="View">
                                        <EyeIcon className="w-4 h-4" />
                                    </button>
                                    <button onClick={() => handleEdit(item)} className="p-1 text-indigo-600 hover:bg-indigo-100 rounded" title="Modify">
                                        <PencilIcon className="w-4 h-4" />
                                    </button>
                                    <button onClick={(e) => handleDeleteClick(e, item)} className="p-1 text-red-600 hover:bg-red-100 rounded" title="Delete">
                                        <TrashIcon className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Right Panel - Form */}
            <div className="flex-1 flex flex-col overflow-hidden bg-white dark:bg-slate-800">
                {selectedId ? (
                    <>
                        <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
                            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wide">
                                {selectedId === 'new' ? 'Create New Option' : (isReadOnly ? 'View Option' : 'Edit Option')}
                            </h3>
                            <div className="flex space-x-3">
                                <button type="button" onClick={() => setSelectedId(null)} className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md shadow-sm hover:bg-slate-50">Cancel</button>
                                {!isReadOnly && (
                                    <button onClick={handleSave} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700">Save</button>
                                )}
                            </div>
                        </div>
                        <div className="flex-1 overflow-y-auto p-8">
                            <form className="space-y-8">
                                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                                    <div>
                                        <label className={labelClass}>Product Name <span className="text-red-500">*</span></label>
                                        <input type="text" name="productName" value={formData.productName} onChange={handleChange} className={inputClass} disabled={isReadOnly} />
                                    </div>
                                    <div>
                                        <label className={labelClass}>Marketing Name <span className="text-red-500">*</span></label>
                                        <select name="marketingName" value={formData.marketingName} onChange={handleChange} className={inputClass} disabled={isReadOnly}>
                                            <option value="">Select</option>
                                            <option value="Yield Plus">Yield Plus</option>
                                            <option value="Autocall">Autocall</option>
                                            <option value="Enhanced FMP">Enhanced FMP</option>
                                            <option value="AWE">AWE</option>
                                            <option value="Nifty Amplifier">Nifty Amplifier</option>
                                            <option value="YieldPlus ASB">YieldPlus ASB</option>
                                            <option value="Nifty Multiplier">Nifty Multiplier</option>
                                            <option value="Twin Win">Twin Win</option>
                                            <option value="ASK HighConviction Multiplier">ASK HighConviction Multiplier</option>
                                            <option value="Contingent Coupon">Contingent Coupon</option>
                                            <option value="Range Accrual">Range Accrual</option>
                                            <option value="Gold Enhancer">Gold Enhancer</option>
                                            <option value="Yield Optimizer">Yield Optimizer</option>
                                            <option value="Nifty Accelerator">Nifty Accelerator</option>
                                            <option value="Silver Enhancer">Silver Enhancer</option>
                                            <option value="ASK HighConviction Accumulator">ASK HighConviction Accumulator</option>
                                            <option value="Fixed Coupon">Fixed Coupon</option>
                                            <option value="ContingentAndBarrier">ContingentAndBarrier</option>
                                            <option value="Lookback">Lookback</option>
                                            <option value="FixedPlus PR">FixedPlus PR</option>
                                            <option value="AWE Plus">AWE Plus</option>
                                            <option value="Custom">Custom</option>
                                            <option value="Barrier">Barrier</option>
                                            <option value="Portfolio Hedger">Portfolio Hedger</option>
                                            <option value="IRF Multiplier">IRF Multiplier</option>
                                            <option value="MOSL LargeCap Multiplier">MOSL LargeCap Multiplier</option>
                                            <option value="KotakMahindra Protector">KotakMahindra Protector</option>
                                            <option value="HDFCBank Protector">HDFCBank Protector</option>
                                            <option value="MF Enhancer">MF Enhancer</option>
                                            <option value="BankNifty Accelerator">BankNifty Accelerator</option>
                                            <option value="MOSL LargeCap Protector">MOSL LargeCap Protector</option>
                                            <option value="Infosys Protector">Infosys Protector</option>
                                            <option value="HDFCBank Accelerator">HDFCBank Accelerator</option>
                                            <option value="HDFC Protector">HDFC Protector</option>
                                            <option value="Shout Accelerator">Shout Accelerator</option>
                                            <option value="LargeCap BasketMultiplier">LargeCap BasketMultiplier</option>
                                            <option value="HUL Protector">HUL Protector</option>
                                            <option value="LargeCap BasketProtector">LargeCap BasketProtector</option>
                                            <option value="Shout Multiplier">Shout Multiplier</option>
                                            <option value="BankNifty Multiplier">BankNifty Multiplier</option>
                                            <option value="BankBasket Protector">BankBasket Protector</option>
                                            <option value="BankNifty Protector">BankNifty Protector</option>
                                            <option value="Autolock">Autolock</option>
                                            <option value="Range Bound">Range Bound</option>
                                            <option value="HDFC Ltd. Accelerator">HDFC Ltd. Accelerator</option>
                                            <option value="Min-Max">Min-Max</option>
                                            <option value="Yield Builder">Yield Builder</option>
                                            <option value="LEAP PP NPP">LEAP PP NPP</option>
                                            <option value="LEAP PP">LEAP PP</option>
                                            <option value="High PR + Bonus">High PR + Bonus</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className={labelClass}>Option Category <span className="text-red-500">*</span></label>
                                        <select name="optionCategory" value={formData.optionCategory} onChange={handleChange} className={inputClass} disabled={isReadOnly}>
                                            <option value="">Select</option>
                                            <option value="Binary">Binary</option>
                                            <option value="Autocall">Autocall</option>
                                            <option value="Barrier">Barrier</option>
                                            <option value="Others">Others</option>
                                            <option value="Vanilla">Vanilla</option>
                                            <option value="DoubleBarrier">DoubleBarrier</option>
                                            <option value="OneTouch">OneTouch</option>
                                            <option value="Lookback">Lookback</option>
                                            <option value="Shout">Shout</option>
                                        </select>
                                    </div>
                                    <div className="row-span-2">
                                        <label className={labelClass}>Option Definition</label>
                                        <textarea name="optionDefinition" value={formData.optionDefinition} onChange={handleChange} className={`${inputClass} h-full`} rows={4} disabled={isReadOnly} />
                                    </div>
                                    <div>
                                        <label className={labelClass}>Asset Class <span className="text-red-500">*</span></label>
                                        <select name="assetClass" value={formData.assetClass} onChange={handleChange} className={inputClass} disabled={isReadOnly}>
                                            <option value="">Select</option>
                                            <option value="Equity">Equity</option>
                                            <option value="Debt">Debt</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className={labelClass}>Status <span className="text-red-500">*</span></label>
                                        <select name="status" value={formData.status} onChange={handleChange} className={inputClass} disabled={isReadOnly}>
                                            <option value="">Select</option>
                                            <option value="Active">Active</option>
                                            <option value="Inactive">Inactive</option>
                                        </select>
                                    </div>
                                    <div className="flex items-center mt-6">
                                        <input
                                            id="customOptionType"
                                            name="customOptionType"
                                            type="checkbox"
                                            checked={formData.customOptionType}
                                            onChange={handleChange}
                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                            disabled={isReadOnly}
                                        />
                                        <label htmlFor="customOptionType" className="ml-2 block text-sm text-slate-900 dark:text-slate-300">
                                            Custom Option Type
                                        </label>
                                    </div>
                                </div>

                                {/* Barrier Level Section */}
                                {['Barrier', 'DoubleBarrier'].includes(formData.optionCategory) && (
                                    <div className="border border-slate-200 dark:border-slate-700 rounded-md overflow-hidden">
                                        <div className={sectionHeaderClass}>
                                            <h4 className="font-medium text-slate-700 dark:text-slate-200">Barrier Level</h4>
                                            {!isReadOnly && (
                                                <div className="flex space-x-2">
                                                    <button type="button" onClick={handleAddBarrier} className="p-1 bg-white border border-slate-300 rounded hover:bg-slate-50 text-slate-600">
                                                        <PlusIcon className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                        <div className="p-4 bg-slate-50 dark:bg-slate-800/20">
                                            {formData.barrierLevels.length > 0 ? (
                                                <div className="space-y-3">
                                                    <div className="grid grid-cols-12 gap-4 text-xs font-medium text-slate-500 uppercase">
                                                        <div className="col-span-5">Barrier Level</div>
                                                        <div className="col-span-6">Barrier Condition</div>
                                                        <div className="col-span-1"></div>
                                                    </div>
                                                    {formData.barrierLevels.map((level, idx) => (
                                                        <div key={level.id} className="grid grid-cols-12 gap-4 items-center">
                                                            <div className="col-span-5">
                                                                <input type="text" value={level.level} onChange={(e) => handleBarrierChange(idx, 'level', e.target.value)} className={inputClass} placeholder="Level" disabled={isReadOnly} />
                                                            </div>
                                                            <div className="col-span-6">
                                                                <input type="text" value={level.condition} onChange={(e) => handleBarrierChange(idx, 'condition', e.target.value)} className={inputClass} placeholder="Condition" disabled={isReadOnly} />
                                                            </div>
                                                            <div className="col-span-1 flex justify-center">
                                                                {!isReadOnly && (
                                                                    <button type="button" onClick={() => handleRemoveBarrier(idx)} className="text-slate-400 hover:text-red-500">
                                                                        <TrashIcon className="w-4 h-4" />
                                                                    </button>
                                                                )}
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            ) : (
                                                <div className="text-center py-4 text-slate-400 text-sm">No records found</div>
                                            )}
                                        </div>
                                    </div>
                                )}

                                {/* Lookback Level Section */}
                                {formData.optionCategory === 'Lookback' && (
                                    <div className="border border-slate-200 dark:border-slate-700 rounded-md overflow-hidden">
                                        <div className={sectionHeaderClass}>
                                            <h4 className="font-medium text-slate-700 dark:text-slate-200">Lookback Level</h4>
                                            {!isReadOnly && (
                                                <div className="flex space-x-2">
                                                    <button type="button" onClick={handleAddLookback} className="p-1 bg-white border border-slate-300 rounded hover:bg-slate-50 text-slate-600">
                                                        <PlusIcon className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                        <div className="p-4 bg-slate-50 dark:bg-slate-800/20">
                                            {formData.lookbackLevels.length > 0 ? (
                                                <div className="space-y-3">
                                                    <div className="grid grid-cols-12 gap-4 text-xs font-medium text-slate-500 uppercase">
                                                        <div className="col-span-5">Lookback Level</div>
                                                        <div className="col-span-6">Lookback Performance</div>
                                                        <div className="col-span-1"></div>
                                                    </div>
                                                    {formData.lookbackLevels.map((level, idx) => (
                                                        <div key={level.id} className="grid grid-cols-12 gap-4 items-center">
                                                            <div className="col-span-5">
                                                                <input type="text" value={level.level} onChange={(e) => handleLookbackChange(idx, 'level', e.target.value)} className={inputClass} placeholder="Level" disabled={isReadOnly} />
                                                            </div>
                                                            <div className="col-span-6">
                                                                <input type="text" value={level.performance} onChange={(e) => handleLookbackChange(idx, 'performance', e.target.value)} className={inputClass} placeholder="Performance" disabled={isReadOnly} />
                                                            </div>
                                                            <div className="col-span-1 flex justify-center">
                                                                {!isReadOnly && (
                                                                    <button type="button" onClick={() => handleRemoveLookback(idx)} className="text-slate-400 hover:text-red-500">
                                                                        <TrashIcon className="w-4 h-4" />
                                                                    </button>
                                                                )}
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            ) : (
                                                <div className="text-center py-4 text-slate-400 text-sm">No records found</div>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </form>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-slate-400">
                        <DocumentTextIcon className="w-16 h-16 mb-4 text-slate-300" />
                        <p className="text-lg">Select an option from the list or create a new one.</p>
                    </div>
                )}
            </div>
            <DeleteConfirmationModal
                isOpen={deleteModalOpen}
                onConfirm={handleDeleteConfirm}
                onCancel={handleDeleteCancel}
                itemName={recordToDelete?.productName}
            />
        </div>
    );
};

// --- Index Agreement Master Component ---

interface IndexAgreementFormState {
    id?: string;
    issuerName: string;
    scripName: string;
    validFrom: string;
    validTo: string;
    agreementFile: string;
}

const IndexAgreementMaster: React.FC = () => {
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [formData, setFormData] = useState<IndexAgreementFormState>({
        issuerName: '', scripName: '', validFrom: '', validTo: '', agreementFile: ''
    });
    const [isReadOnly, setIsReadOnly] = useState(false);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [recordToDelete, setRecordToDelete] = useState<any | null>(null);

    // Mock Data for List
    const [agreements, setAgreements] = useState<IndexAgreementFormState[]>([
        { id: '1', issuerName: 'Nuvama Wealth', scripName: 'Nifty 50', validFrom: '2023-01-01', validTo: '2024-01-01', agreementFile: 'agreement.pdf' },
    ]);

    const handleAddNew = () => {
        setSelectedId('new');
        setIsReadOnly(false);
        setFormData({
            issuerName: '', scripName: '', validFrom: '', validTo: '', agreementFile: ''
        });
    };

    const handleView = (item: IndexAgreementFormState) => {
        setSelectedId(item.id!);
        setIsReadOnly(true);
        setFormData({ ...item });
    };

    const handleEdit = (item: IndexAgreementFormState) => {
        setSelectedId(item.id!);
        setIsReadOnly(false);
        setFormData({ ...item });
    };

    const handleDeleteClick = (e: React.MouseEvent, item: IndexAgreementFormState) => {
        e.stopPropagation();
        setRecordToDelete(item);
        setDeleteModalOpen(true);
    };

    const handleDeleteConfirm = () => {
        if (recordToDelete) {
            setAgreements(agreements.filter(a => a.id !== recordToDelete.id));
            if (selectedId === recordToDelete.id) {
                setSelectedId(null);
            }
        }
        setDeleteModalOpen(false);
        setRecordToDelete(null);
    };

    const handleDeleteCancel = () => {
        setDeleteModalOpen(false);
        setRecordToDelete(null);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        if (isReadOnly) return;
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (isReadOnly) return;
        if (e.target.files && e.target.files[0]) {
            setFormData(prev => ({ ...prev, agreementFile: e.target.files![0].name }));
        }
    };

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        if (isReadOnly) return;
        if (selectedId === 'new') {
            const newItem = { ...formData, id: Math.random().toString(36).substr(2, 9) };
            setAgreements([...agreements, newItem]);
            setSelectedId(newItem.id);
        } else {
            setAgreements(agreements.map(a => a.id === selectedId ? { ...formData, id: selectedId } : a));
        }
        alert('Saved successfully!');
    };

    const inputClass = `mt-1 block w-full text-sm rounded-md border-2 border-slate-400 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700/50 dark:border-slate-600 dark:text-white bg-white ${isReadOnly ? 'opacity-60 cursor-not-allowed' : ''}`;
    const labelClass = "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1";

    return (
        <div className="flex h-[calc(100vh-200px)] bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden border border-slate-200 dark:border-slate-700">
            {/* Left Sidebar - List */}
            <div className="w-1/4 border-r border-slate-200 dark:border-slate-700 flex flex-col">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
                    <h3 className="font-semibold text-slate-800 dark:text-slate-200">Index Agreements</h3>
                    <button onClick={handleAddNew} className="p-1.5 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors" title="Add New">
                        <PlusIcon className="w-4 h-4" />
                    </button>
                </div>
                <div className="p-3 border-b border-slate-200 dark:border-slate-700">
                    <div className="relative">
                        <input type="text" placeholder="Search..." className="w-full pl-9 pr-3 py-2 text-sm rounded-md border-slate-300 bg-slate-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                        <SearchIcon className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {agreements.map(item => (
                        <div
                            key={item.id}
                            className={`p-4 border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors group ${selectedId === item.id ? 'bg-blue-50 dark:bg-blue-900/20 border-l-4 border-l-blue-500' : ''}`}
                        >
                            <div className="flex justify-between items-start">
                                <div onClick={() => handleView(item)} className="cursor-pointer flex-1">
                                    <div className="font-medium text-slate-800 dark:text-slate-200">{item.issuerName || 'New Agreement'}</div>
                                    <div className="text-xs text-slate-500 mt-1">{item.scripName}</div>
                                </div>
                                <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button onClick={() => handleView(item)} className="p-1 text-blue-600 hover:bg-blue-100 rounded" title="View">
                                        <EyeIcon className="w-4 h-4" />
                                    </button>
                                    <button onClick={() => handleEdit(item)} className="p-1 text-indigo-600 hover:bg-indigo-100 rounded" title="Modify">
                                        <PencilIcon className="w-4 h-4" />
                                    </button>
                                    <button onClick={(e) => handleDeleteClick(e, item)} className="p-1 text-red-600 hover:bg-red-100 rounded" title="Delete">
                                        <TrashIcon className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Right Panel - Form */}
            <div className="flex-1 flex flex-col overflow-hidden bg-white dark:bg-slate-800">
                {selectedId ? (
                    <>
                        <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
                            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wide">
                                {selectedId === 'new' ? 'Create New Agreement' : (isReadOnly ? 'View Agreement' : 'Edit Agreement')}
                            </h3>
                            <div className="flex space-x-3">
                                <button type="button" onClick={() => setSelectedId(null)} className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md shadow-sm hover:bg-slate-50">Cancel</button>
                                {!isReadOnly && (
                                    <button onClick={handleSave} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700">Save</button>
                                )}
                            </div>
                        </div>
                        <div className="flex-1 overflow-y-auto p-8">
                            <form className="space-y-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className={labelClass}>Issuer Name <span className="text-red-500">*</span></label>
                                        <select name="issuerName" value={formData.issuerName} onChange={handleChange} className={inputClass} disabled={isReadOnly}>
                                            <option value="">Select Issuer</option>
                                            <option value="Nuvama Wealth">Nuvama Wealth</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className={labelClass}>Underlying Name <span className="text-red-500">*</span></label>
                                        <select name="scripName" value={formData.scripName} onChange={handleChange} className={inputClass} disabled={isReadOnly}>
                                            <option value="">Select Scrip</option>
                                            <option value="Nifty 50">Nifty 50</option>
                                            <option value="Bank Nifty">Bank Nifty</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className={labelClass}>Valid From <span className="text-red-500">*</span></label>
                                        <input type="date" name="validFrom" value={formData.validFrom} onChange={handleChange} className={inputClass} disabled={isReadOnly} />
                                    </div>
                                    <div>
                                        <label className={labelClass}>Valid To <span className="text-red-500">*</span></label>
                                        <input type="date" name="validTo" value={formData.validTo} onChange={handleChange} className={inputClass} disabled={isReadOnly} />
                                    </div>
                                    <div className="col-span-2">
                                        <label className={labelClass}>Upload Index Agreement</label>
                                        <div className={`mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md transition-colors ${!isReadOnly ? 'hover:border-blue-500' : ''}`}>
                                            <div className="space-y-1 text-center">
                                                <UploadIcon className="mx-auto h-12 w-12 text-gray-400" />
                                                <div className="flex text-sm text-gray-600">
                                                    <label htmlFor="file-upload" className={`relative cursor-pointer bg-white rounded-md font-medium text-blue-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500 ${!isReadOnly ? 'hover:text-blue-500' : ''}`}>
                                                        <span>Upload a file</span>
                                                        <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} disabled={isReadOnly} />
                                                    </label>
                                                    <p className="pl-1">or drag and drop</p>
                                                </div>
                                                <p className="text-xs text-gray-500">PDF, PNG, JPG up to 10MB</p>
                                                {formData.agreementFile && <p className="text-sm text-green-600 mt-2">Selected: {formData.agreementFile}</p>}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-slate-400">
                        <DocumentTextIcon className="w-16 h-16 mb-4 text-slate-300" />
                        <p className="text-lg">Select an agreement from the list or create a new one.</p>
                    </div>
                )}
            </div>
            <DeleteConfirmationModal
                isOpen={deleteModalOpen}
                onConfirm={handleDeleteConfirm}
                onCancel={handleDeleteCancel}
                itemName={recordToDelete?.issuerName}
            />
        </div>
    );
};

// --- Securities Master Component ---
const SecuritiesMaster: React.FC<{ activeTab?: string }> = ({ activeTab }) => {
    const [activeSub, setActiveSub] = useState(activeTab || '');
    const subCategories = ['Underlying', 'Options', 'Index Agreement', 'Scrip Master'];

    useEffect(() => {
        if (activeTab) setActiveSub(activeTab);
    }, [activeTab]);

    return (
        <div className="space-y-4">
            <select
                id="securities-select"
                value={activeSub}
                onChange={(e) => setActiveSub(e.target.value)}
                className="block w-full max-w-sm text-sm rounded-md border-slate-300 bg-white focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white p-2"
            >
                <option value="">-- Select Master Type --</option>
                {subCategories.map((sub) => (
                    <option key={sub} value={sub}>{sub}</option>
                ))}
            </select>

            {activeSub === 'Underlying' ? (
                <UnderlyingMaster />
            ) : activeSub === 'Scrip Master' ? (
                <ScripMaster />
            ) : activeSub === 'Options' ? (
                <OptionsMaster />
            ) : activeSub === 'Index Agreement' ? (
                <IndexAgreementMaster />
            ) : (
                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm p-12 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-700 mb-4">
                        <DocumentTextIcon className="w-8 h-8 text-slate-400" />
                    </div>
                    <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-1">No Selection</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Please select a master type from the dropdown above.</p>
                </div>
            )}
        </div>
    );
};

// --- Client Master Component ---
const ClientMaster: React.FC<{ clientSources: ClientSource[], onSaveClientSource: (d: Partial<ClientSource>) => void, clientOnboardings: ClientOnboarding[], onSaveClientOnboarding: (d: Partial<ClientOnboarding>) => void, activeCategory?: string }> = (props) => {
    const [activeSub, setActiveSub] = useState(props.activeCategory || '');
    const [activeTab, setActiveTab] = useState<'view' | 'create'>('view');
    const [editingRecord, setEditingRecord] = useState<any | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [isReadOnly, setIsReadOnly] = useState(false);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [recordToDelete, setRecordToDelete] = useState<any | null>(null);

    const subCategories = ['Client Onboarding', 'Client Source'];

    useEffect(() => {
        if (props.activeCategory) setActiveSub(props.activeCategory);
    }, [props.activeCategory]);

    const currentConfig = useMemo(() => ({
        title: activeSub,
        data: activeSub === 'Client Source' ? props.clientSources : props.clientOnboardings,
        onSave: activeSub === 'Client Source' ? props.onSaveClientSource : props.onSaveClientOnboarding,
        columns: activeSub === 'Client Source' ? [
            { header: 'Name', accessor: 'name' },
            { header: 'Remarks', accessor: 'remarks' }
        ] : [
            { header: 'Client Code', accessor: 'clientCode' },
            { header: 'Name', accessor: 'name' },
            { header: 'PAN', accessor: 'panNumber' },
        ]
    }), [activeSub, props.clientSources, props.clientOnboardings, props.onSaveClientSource, props.onSaveClientOnboarding]);

    const filteredData = useMemo(() => {
        if (!currentConfig.data) return [];
        if (!searchTerm) return currentConfig.data;
        return currentConfig.data.filter((item: any) =>
            Object.values(item).some(val =>
                String(val).toLowerCase().includes(searchTerm.toLowerCase())
            )
        );
    }, [currentConfig.data, searchTerm]);

    const handleCreateNew = () => {
        setEditingRecord({});
        setIsReadOnly(false);
        setActiveTab('create');
    };

    const handleView = (record: any) => {
        setEditingRecord(record);
        setIsReadOnly(true);
        setActiveTab('create');
    };

    const handleEdit = (record: any) => {
        setEditingRecord(record);
        setIsReadOnly(false);
        setActiveTab('create');
    };

    const handleDuplicate = (record: any) => {
        const { id, clientCode, ...rest } = record;
        setEditingRecord(rest);
        setIsReadOnly(false);
        setActiveTab('create');
    };

    const handleDeleteClick = (record: any) => {
        setRecordToDelete(record);
        setDeleteModalOpen(true);
    };

    const handleDeleteConfirm = () => {
        if (recordToDelete) {
            // In real app, call delete API
            alert(`Record deleted successfully (Mock): ${JSON.stringify(recordToDelete)}`);
        }
        setDeleteModalOpen(false);
        setRecordToDelete(null);
    };

    const handleDeleteCancel = () => {
        setDeleteModalOpen(false);
        setRecordToDelete(null);
    };

    const handleSave = (entity: any) => {
        currentConfig.onSave(entity);
        setEditingRecord(null);
        setActiveTab('view');
    };

    const handleCancel = () => {
        setEditingRecord(null);
        setActiveTab('view');
    };

    return (
        <div className="space-y-4">
            <select
                id="client-select"
                value={activeSub}
                onChange={(e) => {
                    setActiveSub(e.target.value);
                    setActiveTab('view');
                    setEditingRecord(null);
                    setSearchTerm('');
                }}
                className="block w-full max-w-sm text-sm rounded-md border-slate-300 bg-white focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white p-2"
            >
                <option value="">-- Select Master Type --</option>
                {subCategories.map((sub) => (
                    <option key={sub} value={sub}>{sub}</option>
                ))}
            </select>

            {activeSub ? (
                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg">
                    <div className="p-6">
                        {activeTab === 'create' && (
                            activeSub === 'Client Onboarding' ? (
                                <ClientOnboardingForm
                                    entity={editingRecord || {}}
                                    onSave={handleSave}
                                    onCancel={handleCancel}
                                    readOnly={isReadOnly}
                                />
                            ) : (
                                <MasterForm
                                    key={activeSub + (editingRecord?.id || 'new')}
                                    entity={editingRecord || {}}
                                    onSave={handleSave}
                                    onCancel={handleCancel}
                                    fieldsConfig={[
                                        { name: 'name', label: 'Name', type: 'text', required: true },
                                        { name: 'remarks', label: 'Remarks', type: 'textarea' }
                                    ]}
                                    title={editingRecord?.id ? (isReadOnly ? `View ${currentConfig.title}` : `Modify ${currentConfig.title}`) : `Create New ${currentConfig.title}`}
                                    masterType={activeSub}
                                    readOnly={isReadOnly}
                                />
                            )
                        )}

                        {activeTab === 'view' && (
                            <div className="flex flex-row h-full">
                                {activeSub === 'Client Onboarding' && (
                                    <ClientSidebar
                                        data={filteredData as ClientOnboarding[]}
                                        onSelect={handleView}
                                    />
                                )}
                                {activeSub === 'Client Source' && (
                                    <ClientSourceSidebar
                                        data={filteredData as ClientSource[]}
                                        onSelect={handleView}
                                    />
                                )}
                                <div className="flex-1 bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden">
                                    <div className="flex justify-between items-center p-6 border-b border-slate-200 dark:border-slate-700">
                                        <div className="flex items-center space-x-4 flex-1">
                                            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">{currentConfig.title} List</h3>
                                            {!['Client Onboarding', 'Client Source'].includes(activeSub) && (
                                                <input
                                                    type="text"
                                                    placeholder="Search..."
                                                    value={searchTerm}
                                                    onChange={(e) => setSearchTerm(e.target.value)}
                                                    className="px-3 py-1.5 text-sm border border-slate-300 rounded-md focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                                                />
                                            )}
                                        </div>
                                        <button onClick={handleCreateNew} className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm font-medium">
                                            <PlusIcon className="w-4 h-4 mr-2" /> Add New
                                        </button>
                                    </div>
                                    <div className="overflow-x-auto">
                                        <table className="w-full">
                                            <thead className="bg-slate-50 dark:bg-slate-700 border-b border-slate-200 dark:border-slate-600">
                                                <tr>
                                                    {currentConfig.columns.map((col: any, idx: number) => (
                                                        <th key={idx} className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-300 uppercase tracking-wider">{col.header}</th>
                                                    ))}
                                                    <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 dark:text-slate-300 uppercase tracking-wider">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody className="bg-white dark:bg-slate-800 divide-y divide-slate-200 dark:divide-slate-700">
                                                {filteredData.map((item: any) => (
                                                    <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50">
                                                        {currentConfig.columns.map((col: any, idx: number) => (
                                                            <td key={idx} className="px-6 py-4 whitespace-nowrap text-sm text-slate-900 dark:text-slate-100">
                                                                {typeof col.accessor === 'function' ? col.accessor(item) : item[col.accessor]}
                                                            </td>
                                                        ))}
                                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                            <div className="flex justify-end space-x-2">
                                                                <button
                                                                    onClick={() => handleView(item)}
                                                                    className="inline-flex items-center px-2.5 py-1.5 text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300 rounded-md transition-colors"
                                                                    title="View"
                                                                >
                                                                    <EyeIcon className="w-4 h-4" />
                                                                </button>
                                                                <button
                                                                    onClick={() => handleDuplicate(item)}
                                                                    className="inline-flex items-center px-2.5 py-1.5 text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300 rounded-md transition-colors"
                                                                    title="Duplicate"
                                                                >
                                                                    <PlusIcon className="w-4 h-4" />
                                                                </button>
                                                                <button
                                                                    onClick={() => handleEdit(item)}
                                                                    className="inline-flex items-center px-2.5 py-1.5 text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300 rounded-md transition-colors"
                                                                    title="Modify"
                                                                >
                                                                    <PencilIcon className="w-4 h-4" />
                                                                </button>
                                                                <button
                                                                    onClick={() => handleDeleteClick(item)}
                                                                    className="inline-flex items-center px-2.5 py-1.5 text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300 rounded-md transition-colors"
                                                                    title="Delete"
                                                                >
                                                                    <TrashIcon className="w-4 h-4" />
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                    <div className="p-4 text-sm text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-700">
                                        Showing {filteredData.length} of {currentConfig.data?.length || 0} records.
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            ) : (
                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm p-12 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-700 mb-4">
                        <DocumentTextIcon className="w-8 h-8 text-slate-400" />
                    </div>
                    <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-1">No Selection</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Please select a master type from the dropdown above.</p>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            <DeleteConfirmationModal
                isOpen={deleteModalOpen}
                onConfirm={handleDeleteConfirm}
                onCancel={handleDeleteCancel}
                itemName={recordToDelete?.name || recordToDelete?.clientName || recordToDelete?.clientCode}
            />
        </div>
    );
};

// --- Client Onboarding Form Component ---
const ClientOnboardingForm: React.FC<{
    entity: Partial<ClientOnboarding>;
    onSave: (e: Partial<ClientOnboarding>) => void;
    onCancel: () => void;
    readOnly?: boolean;
}> = ({ entity, onSave, onCancel, readOnly }) => {
    const [formData, setFormData] = useState<Partial<ClientOnboarding>>({
        addresses: entity.id ? (entity.addresses || []) : [{ id: '1', addressType: '', address: '', country: '', state: '', city: '', pinCode: '', faxNo: '', phoneNo: '' }],
        bankDetails: entity.id ? (entity.bankDetails || []) : [{ id: '1', name: '', branch: '', accountType: '', accountNumber: '', ifscCode: '', micrCode: '', accountFor: '' }],
        dematDetails: entity.id ? (entity.dematDetails || []) : [{ id: '1', depository: '', dpName: '', dpId: '', clientId: '' }],
        emails: entity.emails || [''],
        ...entity
    });

    const handleEmailChange = (index: number, value: string) => {
        if (readOnly) return;
        const newEmails = [...(formData.emails || [''])];
        newEmails[index] = value;
        setFormData(prev => ({ ...prev, emails: newEmails }));
    };

    const handleAddEmail = () => {
        if (readOnly) return;
        setFormData(prev => ({ ...prev, emails: [...(prev.emails || []), ''] }));
    };

    const handleRemoveEmail = (index: number) => {
        if (readOnly) return;
        const newEmails = [...(formData.emails || [''])];
        newEmails.splice(index, 1);
        setFormData(prev => ({ ...prev, emails: newEmails.length > 0 ? newEmails : [''] }));
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const payload = { ...formData };
        if (!readOnly) {
            if (!payload.clientCode) {
                // Auto-generate Client Code: CL- + Timestamp suffix
                payload.clientCode = `CL-${Date.now().toString().slice(-6)}`;
            }
            onSave(payload);
        }
    };

    const handleAddAddress = () => {
        const newAddr: ClientAddress = { id: Date.now().toString(), addressType: '', address: '', country: '', state: '', city: '', pinCode: '' };
        setFormData(prev => ({ ...prev, addresses: [...(prev.addresses || []), newAddr] }));
    };

    const handleAddBankDetail = () => {
        const newBank: ClientBankDetail = { id: Date.now().toString(), name: '', branch: '', accountType: '', accountNumber: '', ifscCode: '', accountFor: '' };
        setFormData(prev => ({ ...prev, bankDetails: [...(prev.bankDetails || []), newBank] }));
    };

    const handleAddDematDetail = () => {
        const newDemat: ClientDematDetail = { id: Date.now().toString(), depository: '', dpName: '', dpId: '', clientId: '' };
        setFormData(prev => ({ ...prev, dematDetails: [...(prev.dematDetails || []), newDemat] }));
    };

    const handleSubTableChange = (arrayName: 'addresses' | 'bankDetails' | 'dematDetails', index: number, field: string, value: string) => {
        if (readOnly) return;
        setFormData(prev => {
            const list = [...(prev[arrayName] || [])] as any[];
            list[index] = { ...list[index], [field]: value };
            return { ...prev, [arrayName]: list };
        });
    };

    const handleRemoveSubItem = (arrayName: 'addresses' | 'bankDetails' | 'dematDetails', index: number) => {
        if (readOnly) return;
        setFormData(prev => {
            const list = [...(prev[arrayName] || [])];
            list.splice(index, 1);
            return { ...prev, [arrayName]: list };
        });
    };

    const inputClass = `block w-full text-sm rounded-md border border-slate-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700/50 dark:border-slate-600 dark:text-white ${readOnly ? 'bg-slate-100 dark:bg-slate-800 cursor-not-allowed' : 'bg-white'}`;
    const labelClass = "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1";

    return (
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg">
            <div className="p-6 border-b border-slate-200 dark:border-slate-700">
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">
                    {entity.id ? (readOnly ? 'View Client Onboarding' : 'Edit Client Onboarding') : 'Create New Client Onboarding'}
                </h3>
            </div>
            <form onSubmit={handleSubmit}>
                <div className="p-6 space-y-6 max-h-[calc(100vh-300px)] overflow-y-auto">
                    {/* Main Fields */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div><label className={labelClass}>Client Code</label><input type="text" name="clientCode" value={formData.clientCode || ''} onChange={handleChange} className={inputClass} disabled={readOnly} /></div>
                        <div><label className={labelClass}>Client Type *</label>
                            <select name="clientType" value={formData.clientType || ''} onChange={handleChange} className={inputClass} disabled={readOnly} required>
                                <option value="">Select</option>
                                <option value="Individual">Individual</option>
                                <option value="HinduUndividedFamily">HinduUndividedFamily</option>
                                <option value="Corporate">Corporate</option>
                                <option value="Partnership">Partnership</option>
                                <option value="Trust">Trust</option>
                                <option value="Entity">Entity</option>
                                <option value="Others">Others</option>
                                <option value="BankAndInsurance">BankAndInsurance</option>
                                <option value="QIB">QIB</option>
                                <option value="PMS">PMS</option>
                                <option value="HedgeFund">HedgeFund</option>
                                <option value="FamilyOffice">FamilyOffice</option>
                                <option value="LLP">LLP</option>
                                <option value="AssociationOfPerson">AssociationOfPerson</option>
                            </select>
                        </div>
                        <div><label className={labelClass}>Date of Birth / Incorporation *</label><input type="date" name="dateOfBirthIncorporation" value={formData.dateOfBirthIncorporation?.split('T')[0] || ''} onChange={handleChange} className={`${inputClass} max-w-xs`} disabled={readOnly} required /></div>
                        <div><label className={labelClass}>PAN *</label><input type="text" name="pan" value={formData.pan || ''} onChange={handleChange} className={inputClass} disabled={readOnly} required /></div>
                        <div><label className={labelClass}>SSN/UID</label><input type="text" name="ssnUid" value={formData.ssnUid || ''} onChange={handleChange} className={inputClass} disabled={readOnly} /></div>
                        <div><label className={labelClass}>Entity</label>
                            <select name="entity" value={formData.entity || ''} onChange={handleChange} className={inputClass} disabled={readOnly}>
                                <option value="">Select</option>
                                <option value="Nuvama Wealth Management Limited">Nuvama Wealth Management Limited</option>
                                <option value="Nuvama Wealth Finance Limited">Nuvama Wealth Finance Limited</option>
                            </select>
                        </div>
                        <div><label className={labelClass}>Title</label>
                            <select name="title" value={formData.title || ''} onChange={handleChange} className={inputClass} disabled={readOnly}>
                                <option value="">Select</option>
                                <option value="Mr">Mr</option>
                                <option value="Mrs">Mrs</option>
                                <option value="Ms">Ms</option>
                                <option value="Mx">Mx</option>
                                <option value="Miss">Miss</option>
                                <option value="Master">Master</option>
                                <option value="Dr">Dr</option>
                                <option value="Prof">Prof</option>
                                <option value="Sir">Sir</option>
                                <option value="Hon">Hon</option>
                                <option value="Lord">Lord</option>
                                <option value="Messrs">Messrs</option>
                            </select>
                        </div>
                        <div><label className={labelClass}>First Name *</label><input type="text" name="firstName" value={formData.firstName || ''} onChange={handleChange} className={inputClass} disabled={readOnly} required /></div>
                        <div><label className={labelClass}>Middle Name</label><input type="text" name="middleName" value={formData.middleName || ''} onChange={handleChange} className={inputClass} disabled={readOnly} /></div>
                        <div><label className={labelClass}>Last Name</label><input type="text" name="lastName" value={formData.lastName || ''} onChange={handleChange} className={inputClass} disabled={readOnly} /></div>
                        <div><label className={labelClass}>Suffix</label><input type="text" name="suffix" value={formData.suffix || ''} onChange={handleChange} className={inputClass} disabled={readOnly} /></div>
                        <div><label className={labelClass}>Nationality</label><input type="text" name="nationality" value={formData.nationality || ''} onChange={handleChange} className={inputClass} disabled={readOnly} /></div>
                        <div><label className={labelClass}>Risk Category</label><input type="text" name="riskCategory" value={formData.riskCategory || ''} onChange={handleChange} className={inputClass} disabled={readOnly} /></div>
                        <div><label className={labelClass}>Source</label>
                            <select name="source" value={formData.source || ''} onChange={handleChange} className={inputClass} disabled={readOnly}>
                                <option value="">Select Source</option>
                                <option value="Referral">Referral</option>
                                <option value="Direct">Direct</option>
                                <option value="Channel Partner">Channel Partner</option>
                                <option value="Web">Web</option>
                                <option value="Campaign">Campaign</option>
                            </select>
                        </div>
                        <div><label className={labelClass}>Account Status</label><input type="text" name="accountStatus" value={formData.accountStatus || ''} onChange={handleChange} className={inputClass} disabled={readOnly} /></div>
                        <div><label className={labelClass}>Father / Spouse Name</label><input type="text" name="fatherSpouseName" value={formData.fatherSpouseName || ''} onChange={handleChange} className={inputClass} disabled={readOnly} /></div>
                        <div><label className={labelClass}>Mobile</label><input type="text" name="mobile" value={formData.mobile || ''} onChange={handleChange} className={inputClass} disabled={readOnly} /></div>
                        <div><label className={labelClass}>Lob *</label>
                            <select name="lob" value={formData.lob || ''} onChange={handleChange} className={inputClass} disabled={readOnly} required>
                                <option value="">Select</option>
                                <option value="Nuvama Wealth Management">Nuvama Wealth Management</option>
                            </select>
                        </div>
                        <div><label className={labelClass}>One Drive Link</label><input type="text" name="oneDriveLink" value={formData.oneDriveLink || ''} onChange={handleChange} className={inputClass} disabled={readOnly} /></div>
                        <div><label className={labelClass}>Last KYC Date</label><input type="date" name="lastKycDate" value={formData.lastKycDate?.split('T')[0] || ''} onChange={handleChange} className={`${inputClass} max-w-xs`} disabled={readOnly} /></div>
                        <div className="lg:col-span-3"><label className={labelClass}>Remarks</label><textarea name="remarks" value={formData.remarks || ''} onChange={handleChange} className={inputClass} disabled={readOnly} rows={2} /></div>
                    </div>

                    {/* Emails Section */}
                    <div className="bg-slate-50 dark:bg-slate-700/30 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
                        <div className="flex justify-between items-center mb-3">
                            <label className="text-sm font-bold text-slate-700 dark:text-slate-200">Email IDs</label>
                            {!readOnly && (
                                <button type="button" onClick={handleAddEmail} className="text-blue-600 hover:text-blue-700 flex items-center text-xs font-semibold">
                                    <PlusIcon className="w-3 h-3 mr-1" /> Add Email
                                </button>
                            )}
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {(formData.emails || ['']).map((email, idx) => (
                                <div key={idx} className="flex items-center space-x-2">
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => handleEmailChange(idx, e.target.value)}
                                        className={inputClass}
                                        placeholder="Enter email"
                                        readOnly={readOnly}
                                    />
                                    {!readOnly && (formData.emails || []).length > 1 && (
                                        <button type="button" onClick={() => handleRemoveEmail(idx)} className="p-1.5 text-red-500 hover:bg-red-50 rounded">
                                            <TrashIcon className="w-4 h-4" />
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Address Table */}
                    <div>
                        <div className="flex justify-between items-center mb-2">
                            <h4 className="font-semibold text-slate-700 dark:text-slate-200">Address</h4>
                            {!readOnly && <button type="button" onClick={handleAddAddress} className="text-blue-600 hover:text-blue-700"><PlusIcon className="w-4 h-4" /></button>}
                        </div>
                        <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
                            <table className="w-full text-sm">
                                <thead className="bg-slate-50 dark:bg-slate-700">
                                    <tr>
                                        <th className="p-2 text-left">Address Type</th>
                                        <th className="p-2 text-left">Address</th>
                                        <th className="p-2 text-left">Country</th>
                                        <th className="p-2 text-left">State</th>
                                        <th className="p-2 text-left">City</th>
                                        <th className="p-2 text-left">Pin Code</th>
                                        <th className="p-2 text-left">Fax No</th>
                                        <th className="p-2 text-left">Phone No</th>
                                        {!readOnly && <th className="p-2 text-center">Action</th>}
                                    </tr>
                                </thead>
                                <tbody>
                                    {(formData.addresses || []).length > 0 ? formData.addresses.map((addr, idx) => (
                                        <tr key={addr.id} className="border-t border-slate-200 dark:border-slate-700">
                                            <td className="p-2"><input type="text" className="w-full bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 rounded p-1 text-xs" value={addr.addressType} onChange={e => handleSubTableChange('addresses', idx, 'addressType', e.target.value)} disabled={readOnly} /></td>
                                            <td className="p-2"><input type="text" className="w-full bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 rounded p-1 text-xs" value={addr.address} onChange={e => handleSubTableChange('addresses', idx, 'address', e.target.value)} disabled={readOnly} /></td>
                                            <td className="p-2"><input type="text" className="w-full bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 rounded p-1 text-xs" value={addr.country} onChange={e => handleSubTableChange('addresses', idx, 'country', e.target.value)} disabled={readOnly} /></td>
                                            <td className="p-2"><input type="text" className="w-full bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 rounded p-1 text-xs" value={addr.state} onChange={e => handleSubTableChange('addresses', idx, 'state', e.target.value)} disabled={readOnly} /></td>
                                            <td className="p-2"><input type="text" className="w-full bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 rounded p-1 text-xs" value={addr.city} onChange={e => handleSubTableChange('addresses', idx, 'city', e.target.value)} disabled={readOnly} /></td>
                                            <td className="p-2"><input type="text" className="w-full bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 rounded p-1 text-xs" value={addr.pinCode} onChange={e => handleSubTableChange('addresses', idx, 'pinCode', e.target.value)} disabled={readOnly} /></td>
                                            <td className="p-2"><input type="text" className="w-full bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 rounded p-1 text-xs" value={addr.faxNo} onChange={e => handleSubTableChange('addresses', idx, 'faxNo', e.target.value)} disabled={readOnly} /></td>
                                            <td className="p-2"><input type="text" className="w-full bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 rounded p-1 text-xs" value={addr.phoneNo} onChange={e => handleSubTableChange('addresses', idx, 'phoneNo', e.target.value)} disabled={readOnly} /></td>
                                            {!readOnly && <td className="p-2 text-center"><button type="button" onClick={() => handleRemoveSubItem('addresses', idx)} className="text-red-500 hover:bg-red-50 p-1 rounded"><TrashIcon className="w-4 h-4" /></button></td>}
                                        </tr>
                                    )) : <tr><td colSpan={readOnly ? 8 : 9} className="p-4 text-center text-slate-500">No addresses added</td></tr>}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Bank Details Table */}
                    <div>
                        <div className="flex justify-between items-center mb-2">
                            <h4 className="font-semibold text-slate-700 dark:text-slate-200">Bank Details</h4>
                            {!readOnly && <button type="button" onClick={handleAddBankDetail} className="text-blue-600 hover:text-blue-700"><PlusIcon className="w-4 h-4" /></button>}
                        </div>
                        <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
                            <table className="w-full text-sm">
                                <thead className="bg-slate-50 dark:bg-slate-700">
                                    <tr>
                                        <th className="p-2 text-left">Name</th>
                                        <th className="p-2 text-left">Branch</th>
                                        <th className="p-2 text-left">Account Type</th>
                                        <th className="p-2 text-left">Account Number</th>
                                        <th className="p-2 text-left">IFSC Code</th>
                                        <th className="p-2 text-left">MICR Code</th>
                                        <th className="p-2 text-left">Account For</th>
                                        {!readOnly && <th className="p-2 text-center">Action</th>}
                                    </tr>
                                </thead>
                                <tbody>
                                    {(formData.bankDetails || []).length > 0 ? formData.bankDetails.map((bank, idx) => (
                                        <tr key={bank.id} className="border-t border-slate-200 dark:border-slate-700">
                                            <td className="p-2"><input type="text" className="w-full bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 rounded p-1 text-xs" value={bank.name} onChange={e => handleSubTableChange('bankDetails', idx, 'name', e.target.value)} disabled={readOnly} /></td>
                                            <td className="p-2"><input type="text" className="w-full bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 rounded p-1 text-xs" value={bank.branch} onChange={e => handleSubTableChange('bankDetails', idx, 'branch', e.target.value)} disabled={readOnly} /></td>
                                            <td className="p-2"><input type="text" className="w-full bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 rounded p-1 text-xs" value={bank.accountType} onChange={e => handleSubTableChange('bankDetails', idx, 'accountType', e.target.value)} disabled={readOnly} /></td>
                                            <td className="p-2"><input type="text" className="w-full bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 rounded p-1 text-xs" value={bank.accountNumber} onChange={e => handleSubTableChange('bankDetails', idx, 'accountNumber', e.target.value)} disabled={readOnly} /></td>
                                            <td className="p-2"><input type="text" className="w-full bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 rounded p-1 text-xs" value={bank.ifscCode} onChange={e => handleSubTableChange('bankDetails', idx, 'ifscCode', e.target.value)} disabled={readOnly} /></td>
                                            <td className="p-2"><input type="text" className="w-full bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 rounded p-1 text-xs" value={bank.micrCode} onChange={e => handleSubTableChange('bankDetails', idx, 'micrCode', e.target.value)} disabled={readOnly} /></td>
                                            <td className="p-2"><input type="text" className="w-full bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 rounded p-1 text-xs" value={bank.accountFor} onChange={e => handleSubTableChange('bankDetails', idx, 'accountFor', e.target.value)} disabled={readOnly} /></td>
                                            {!readOnly && <td className="p-2 text-center"><button type="button" onClick={() => handleRemoveSubItem('bankDetails', idx)} className="text-red-500 hover:bg-red-50 p-1 rounded"><TrashIcon className="w-4 h-4" /></button></td>}
                                        </tr>
                                    )) : <tr><td colSpan={readOnly ? 7 : 8} className="p-4 text-center text-slate-500">No bank details added</td></tr>}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* AML Details */}
                    <div>
                        <h4 className="font-semibold text-slate-700 dark:text-slate-200 mb-2">AML Details</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div><label className={labelClass}>Anmol Status</label><select name="anmolStatus" value={formData.anmolStatus || ''} onChange={handleChange} className={inputClass} disabled={readOnly}><option value="">Select</option><option>Approved</option><option>Pending</option><option>Rejected</option></select></div>
                            <div><label className={labelClass}>Link</label><input type="text" name="amlLink" value={formData.amlLink || ''} onChange={handleChange} className={inputClass} disabled={readOnly} /></div>
                        </div>
                    </div>

                    {/* Demat Details Table */}
                    <div>
                        <div className="flex justify-between items-center mb-2">
                            <h4 className="font-semibold text-slate-700 dark:text-slate-200">Demat Details</h4>
                            {!readOnly && <button type="button" onClick={handleAddDematDetail} className="text-blue-600 hover:text-blue-700"><PlusIcon className="w-4 h-4" /></button>}
                        </div>
                        <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
                            <table className="w-full text-sm">
                                <thead className="bg-slate-50 dark:bg-slate-700">
                                    <tr>
                                        <th className="p-2 text-left">Depository</th>
                                        <th className="p-2 text-left">DP Name</th>
                                        <th className="p-2 text-left">DP Id</th>
                                        <th className="p-2 text-left">Client Id</th>
                                        {!readOnly && <th className="p-2 text-center">Action</th>}
                                    </tr>
                                </thead>
                                <tbody>
                                    {(formData.dematDetails || []).length > 0 ? formData.dematDetails.map((demat, idx) => (
                                        <tr key={demat.id} className="border-t border-slate-200 dark:border-slate-700">
                                            <td className="p-2"><input type="text" className="w-full bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 rounded p-1 text-xs" value={demat.depository} onChange={e => handleSubTableChange('dematDetails', idx, 'depository', e.target.value)} disabled={readOnly} /></td>
                                            <td className="p-2"><input type="text" className="w-full bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 rounded p-1 text-xs" value={demat.dpName} onChange={e => handleSubTableChange('dematDetails', idx, 'dpName', e.target.value)} disabled={readOnly} /></td>
                                            <td className="p-2"><input type="text" className="w-full bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 rounded p-1 text-xs" value={demat.dpId} onChange={e => handleSubTableChange('dematDetails', idx, 'dpId', e.target.value)} disabled={readOnly} /></td>
                                            <td className="p-2"><input type="text" className="w-full bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 rounded p-1 text-xs" value={demat.clientId} onChange={e => handleSubTableChange('dematDetails', idx, 'clientId', e.target.value)} disabled={readOnly} /></td>
                                            {!readOnly && <td className="p-2 text-center"><button type="button" onClick={() => handleRemoveSubItem('dematDetails', idx)} className="text-red-500 hover:bg-red-50 p-1 rounded"><TrashIcon className="w-4 h-4" /></button></td>}
                                        </tr>
                                    )) : <tr><td colSpan={readOnly ? 4 : 5} className="p-4 text-center text-slate-500">No demat details added</td></tr>}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
                <div className="px-6 py-4 flex justify-end space-x-3 rounded-b-xl border-t border-slate-200 dark:border-slate-700">
                    <button type="button" onClick={onCancel} className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md shadow-sm hover:bg-slate-50">Cancel</button>
                    {!readOnly && (
                        <>
                            <button
                                type="submit"
                                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700"
                                onClick={() => alert('Details saved and auto-email triggered to the client.')}
                            >
                                Save
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    alert('Details routed to Approval Screen.');
                                    onSave({ ...formData, accountStatus: 'Active' });
                                }}
                                className="px-4 py-2 text-sm font-medium text-white bg-green-600 border border-transparent rounded-md shadow-sm hover:bg-green-700"
                            >
                                Submit
                            </button>
                        </>
                    )}
                </div>
            </form>
        </div>
    );
};

// --- Main Dashboard Component ---


// --- Trade Calendar Master Component ---
const TradeCalendarMaster: React.FC<{
    data: TradeCalendarEntry[];
    onSave: (d: Partial<TradeCalendarEntry>) => void;
}> = ({ data, onSave }) => {
    const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingRecord, setEditingRecord] = useState<Partial<TradeCalendarEntry>>({});

    const filteredData = data.filter(d => d.date === selectedDate);

    const handleAdd = () => {
        setEditingRecord({ date: selectedDate });
        setIsModalOpen(true);
    };

    const handleSaveRecord = () => {
        if (editingRecord) {
            onSave(editingRecord);
            setIsModalOpen(false);
            setEditingRecord({});
        }
    };

    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [recordToDelete, setRecordToDelete] = useState<TradeCalendarEntry | null>(null);

    const handleDeleteClick = (item: TradeCalendarEntry) => {
        setRecordToDelete(item);
        setDeleteModalOpen(true);
    };

    const handleDeleteConfirm = () => {
        if (recordToDelete) {
            alert(`Record deleted successfully (Mock): ${recordToDelete.marketingName}`);
        }
        setDeleteModalOpen(false);
        setRecordToDelete(null);
    };

    const handleDeleteCancel = () => {
        setDeleteModalOpen(false);
        setRecordToDelete(null);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setEditingRecord(prev => ({ ...prev, [name]: value }));
    };

    const inputClass = "block w-full text-sm rounded-md border border-slate-300 bg-white focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white p-2";
    const labelClass = "block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1";

    return (
        <div className="p-6">
            <div className="mb-8">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Date <span className="text-red-500">*</span></label>
                <div className="relative max-w-xs">
                    <input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className={inputClass}
                    />
                </div>
                <p className="text-xs text-red-500 mt-1 hidden">Date is required.</p>
            </div>

            <div className="mb-4">
                <h4 className="font-medium text-slate-900 dark:text-white mb-2">Upcoming Trade</h4>
                <button onClick={handleAdd} className="p-2 border border-slate-300 rounded hover:bg-slate-50 dark:border-slate-600 dark:hover:bg-slate-700">
                    <PlusIcon className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                </button>
            </div>

            <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg min-h-[200px]">
                <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 dark:bg-slate-700 text-slate-500 dark:text-slate-300 font-medium">
                        <tr>
                            <th className="p-3">Entity</th>
                            <th className="p-3">Option Type</th>
                            <th className="p-3">Marketing Name</th>
                            <th className="p-3">Product Type</th>
                            <th className="p-3">Listing</th>
                            <th className="p-3">Offer</th>
                            <th className="p-3">Expected AUM</th>
                            <th className="p-3">Mode</th>
                            <th className="p-3">Type Of Security</th>
                            <th className="p-3 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                        {filteredData.length > 0 ? (
                            filteredData.map((item, idx) => (
                                <tr key={item.id || idx} className="hover:bg-slate-50 dark:hover:bg-slate-800">
                                    <td className="p-3">{item.entity}</td>
                                    <td className="p-3">{item.optionType}</td>
                                    <td className="p-3">{item.marketingName}</td>
                                    <td className="p-3">{item.productType}</td>
                                    <td className="p-3">{item.listing}</td>
                                    <td className="p-3">{item.offer}</td>
                                    <td className="p-3">{item.expectedAum}</td>
                                    <td className="p-3">{item.mode}</td>
                                    <td className="p-3">{item.typeOfSecurity}</td>
                                    <td className="p-3 text-center">
                                        <button onClick={() => handleDeleteClick(item)} className="p-1 text-red-600 hover:bg-red-100 rounded" title="Delete">
                                            <TrashIcon className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={9} className="p-8 text-center text-slate-500 italic">No data to display.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
                    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-5xl p-6 relative">
                        <h3 className="text-lg font-medium text-orange-500 mb-6">Upcoming Trade</h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                            <div><label className={labelClass}>Entity</label><select name="entity" value={editingRecord.entity || ''} onChange={handleChange} className={inputClass}><option value="">Select</option><option>Nuvama</option></select></div>
                            <div><label className={labelClass}>Option Type</label>
                                <select name="optionType" value={editingRecord.optionType || ''} onChange={handleChange} className={inputClass}>
                                    <option value="">Select</option>
                                    <option value="Vanilla">Vanilla</option>
                                    <option value="Barrier">Barrier</option>
                                    <option value="Autocall">Autocall</option>
                                    <option value="Digital">Digital</option>
                                </select>
                            </div>
                            <div><label className={labelClass}>Marketing Name</label>
                                <select name="marketingName" value={editingRecord.marketingName || ''} onChange={handleChange} className={inputClass}>
                                    <option value="">Select</option>
                                    <option value="Yield Plus">Yield Plus</option>
                                    <option value="Autocall">Autocall</option>
                                    <option value="Enhanced FMP">Enhanced FMP</option>
                                    <option value="AWE">AWE</option>
                                    <option value="Nifty Amplifier">Nifty Amplifier</option>
                                    <option value="YieldPlus ASB">YieldPlus ASB</option>
                                    <option value="Nifty Multiplier">Nifty Multiplier</option>
                                    <option value="Twin Win">Twin Win</option>
                                    <option value="ASK HighConviction Multiplier">ASK HighConviction Multiplier</option>
                                    <option value="Contingent Coupon">Contingent Coupon</option>
                                    <option value="Range Accrual">Range Accrual</option>
                                    <option value="Gold Enhancer">Gold Enhancer</option>
                                    <option value="Yield Optimizer">Yield Optimizer</option>
                                    <option value="Nifty Accelerator">Nifty Accelerator</option>
                                    <option value="Silver Enhancer">Silver Enhancer</option>
                                    <option value="ASK HighConviction Accumulator">ASK HighConviction Accumulator</option>
                                    <option value="Fixed Coupon">Fixed Coupon</option>
                                    <option value="ContingentAndBarrier">ContingentAndBarrier</option>
                                    <option value="Lookback">Lookback</option>
                                    <option value="FixedPlus PR">FixedPlus PR</option>
                                    <option value="AWE Plus">AWE Plus</option>
                                    <option value="Custom">Custom</option>
                                    <option value="Barrier">Barrier</option>
                                    <option value="Portfolio Hedger">Portfolio Hedger</option>
                                    <option value="IRF Multiplier">IRF Multiplier</option>
                                    <option value="MOSL LargeCap Multiplier">MOSL LargeCap Multiplier</option>
                                    <option value="KotakMahindra Protector">KotakMahindra Protector</option>
                                    <option value="HDFCBank Protector">HDFCBank Protector</option>
                                    <option value="MF Enhancer">MF Enhancer</option>
                                    <option value="BankNifty Accelerator">BankNifty Accelerator</option>
                                    <option value="MOSL LargeCap Protector">MOSL LargeCap Protector</option>
                                    <option value="Infosys Protector">Infosys Protector</option>
                                    <option value="HDFCBank Accelerator">HDFCBank Accelerator</option>
                                    <option value="HDFC Protector">HDFC Protector</option>
                                    <option value="Shout Accelerator">Shout Accelerator</option>
                                    <option value="LargeCap BasketMultiplier">LargeCap BasketMultiplier</option>
                                    <option value="HUL Protector">HUL Protector</option>
                                    <option value="LargeCap BasketProtector">LargeCap BasketProtector</option>
                                    <option value="Shout Multiplier">Shout Multiplier</option>
                                    <option value="BankNifty Multiplier">BankNifty Multiplier</option>
                                    <option value="BankBasket Protector">BankBasket Protector</option>
                                    <option value="BankNifty Protector">BankNifty Protector</option>
                                    <option value="Autolock">Autolock</option>
                                    <option value="Range Bound">Range Bound</option>
                                    <option value="HDFC Ltd. Accelerator">HDFC Ltd. Accelerator</option>
                                    <option value="Min-Max">Min-Max</option>
                                    <option value="Yield Builder">Yield Builder</option>
                                    <option value="LEAP PP NPP">LEAP PP NPP</option>
                                    <option value="LEAP PP">LEAP PP</option>
                                    <option value="High PR + Bonus">High PR + Bonus</option>
                                </select>
                            </div>
                            <div><label className={labelClass}>Product Type</label>
                                <select name="productType" value={editingRecord.productType || ''} onChange={handleChange} className={inputClass}>
                                    <option value="">Select</option>
                                    <option value="PrincipalProtected">PrincipalProtected</option>
                                    <option value="NonPrincipalProtected">NonPrincipalProtected</option>
                                </select>
                            </div>

                            <div><label className={labelClass}>Listing</label><select name="listing" value={editingRecord.listing || ''} onChange={handleChange} className={inputClass}><option value="">Select</option><option>Listed</option><option>Unlisted</option></select></div>
                            <div><label className={labelClass}>Offer</label>
                                <select name="offer" value={editingRecord.offer || ''} onChange={handleChange} className={inputClass}>
                                    <option value="">Select</option>
                                    <option value="Customized">Customized</option>
                                    <option value="Standard">Standard</option>
                                </select>
                            </div>
                            <div><label className={labelClass}>Expected AUM (in cr .)</label><input type="text" name="expectedAum" value={editingRecord.expectedAum || ''} onChange={handleChange} className={inputClass} /></div>
                            <div><label className={labelClass}>Mode</label>
                                <select name="mode" value={editingRecord.mode || ''} onChange={handleChange} className={inputClass}>
                                    <option value="">Select</option>
                                    <option value="Direct">Direct</option>
                                    <option value="PMS">PMS</option>
                                    <option value="Both">Both</option>
                                </select>
                            </div>

                            <div><label className={labelClass}>Type Of Security</label>
                                <select name="typeOfSecurity" value={editingRecord.typeOfSecurity || ''} onChange={handleChange} className={inputClass}>
                                    <option value="">Select</option>
                                    <option value="Secured">Secured</option>
                                    <option value="Unsecured">Unsecured</option>
                                    <option value="UnsecuredwithCG">UnsecuredwithCG</option>
                                    <option value="SecuredwithCG">SecuredwithCG</option>
                                    <option value="SecuredASB">SecuredASB</option>
                                    <option value="SecuredASBLASBasket">SecuredASBLASBasket</option>
                                    <option value="SecuredASBSpecificSha">SecuredASBSpecificSha</option>
                                    <option value="SecuredASBNiftyStars">SecuredASBNiftyStars</option>
                                </select>
                            </div>
                            <div><label className={labelClass}>RM</label>
                                <select name="mapRmInEnrolledUsers" value={editingRecord.mapRmInEnrolledUsers || ''} onChange={handleChange} className={inputClass}>
                                    <option value="">Select</option>
                                    <option value="User 1">User 1</option>
                                    <option value="User 2">User 2</option>
                                    <option value="User 3">User 3</option>
                                </select>
                            </div>
                            <div><label className={labelClass}>Distributor</label><div className="relative"><input type="text" name="distributor" value={editingRecord.distributor || ''} onChange={handleChange} className={inputClass} /><SearchIcon className="absolute right-2 top-2.5 w-4 h-4 text-slate-400" /></div></div>
                            <div><label className={labelClass}>Product Code</label><input type="text" name="productCode" value={editingRecord.productCode || ''} onChange={handleChange} className={inputClass} /></div>
                        </div>

                        <div className="mb-6">
                            <label className={labelClass}>Comments</label>
                            <textarea name="comments" value={editingRecord.comments || ''} onChange={handleChange} className={`${inputClass} h-20`} />
                        </div>

                        <div className="flex justify-end space-x-4">
                            <button onClick={() => setIsModalOpen(false)} className="rounded-full p-1 hover:bg-slate-100"><XIcon className="w-8 h-8 text-blue-500" /></button>
                            <button onClick={handleSaveRecord} className="rounded-full p-1 hover:bg-slate-100"><CheckCircleIcon className="w-8 h-8 text-blue-500" /></button>
                        </div>
                    </div>
                </div>
            )}
            <DeleteConfirmationModal
                isOpen={deleteModalOpen}
                onConfirm={handleDeleteConfirm}
                onCancel={handleDeleteCancel}
                itemName={recordToDelete?.marketingName}
            />
        </div>
    );
};






// --- Termsheet Customizations Master Removed --- {/* Invisible Hashtag Modal */}




// --- Template Upload Master Component ---
const TemplateUploadMaster: React.FC<{
    data: TemplateUpload[];
    onSave: (d: Partial<TemplateUpload>) => void;
}> = ({ data, onSave }) => {
    const [schema, setSchema] = useState('');
    const [filePath, setFilePath] = useState('');
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [remark, setRemark] = useState('');
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [recordToDelete, setRecordToDelete] = useState<TemplateUpload | null>(null);

    const handleDeleteClick = (item: TemplateUpload) => {
        setRecordToDelete(item);
        setDeleteModalOpen(true);
    };

    const handleDeleteConfirm = () => {
        if (recordToDelete) {
            alert(`Record deleted successfully (Mock): ${recordToDelete.filePath}`);
        }
        setDeleteModalOpen(false);
        setRecordToDelete(null);
    };

    const handleDeleteCancel = () => {
        setDeleteModalOpen(false);
        setRecordToDelete(null);
    };

    const inputClass = "block w-full text-sm rounded-md border border-slate-300 bg-white focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white p-2";
    const labelClass = "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1";

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setSelectedFile(e.target.files[0]);
        }
    };

    const handleSubmit = () => {
        if (!filePath.trim()) {
            alert('File Path is required');
            return;
        }

        onSave({
            id: `TU-${Date.now()}`,
            schema,
            filePath,
            templateFile: selectedFile?.name || '',
            remark
        });

        // Reset form
        setSchema('');
        setFilePath('');
        setSelectedFile(null);
        setRemark('');
    };

    return (
        <div className="p-6 space-y-6">
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-6">Template Uploader</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                        <label className={labelClass}>
                            Schema <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <select
                                value={schema}
                                onChange={(e) => setSchema(e.target.value)}
                                className={inputClass}
                            >
                                <option value="">Select Schema</option>
                                <option value="markets.space.redemption">markets.space.redemption</option>
                                <option value="redemption.letter">redemption.letter</option>
                                <option value="other">Other</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className={labelClass}>
                            File Path <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            value={filePath}
                            onChange={(e) => setFilePath(e.target.value)}
                            className={inputClass}
                            placeholder="Enter file path"
                            required
                        />
                    </div>

                    <div>
                        <label className={labelClass}>Template Upload</label>
                        <div className="flex items-center space-x-2">
                            <input
                                type="file"
                                onChange={handleFileChange}
                                className="hidden"
                                id="file-upload"
                            />
                            <label
                                htmlFor="file-upload"
                                className="px-4 py-2 bg-orange-500 text-white rounded cursor-pointer hover:bg-orange-600 flex items-center space-x-2"
                            >
                                <UploadIcon className="w-4 h-4" />
                                <span>{selectedFile ? selectedFile.name : 'Choose File'}</span>
                            </label>
                        </div>
                    </div>

                    <div>
                        <label className={labelClass}>Remark</label>
                        <input
                            type="text"
                            value={remark}
                            onChange={(e) => setRemark(e.target.value)}
                            className={inputClass}
                            placeholder="Enter remark"
                        />
                    </div>
                </div>

                <div className="flex justify-center space-x-3">
                    <button
                        onClick={handleSubmit}
                        className="px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700 font-medium"
                    >
                        Save
                    </button>
                    <button
                        onClick={() => { setSchema(''); setFilePath(''); setSelectedFile(null); setRemark(''); }}
                        className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-medium"
                    >
                        Reset
                    </button>
                </div>
            </div>

            {/* Uploaded Templates Table */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-4">Uploaded Templates</h3>

                <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg min-h-[200px]">
                    <table className="w-full text-sm">
                        <thead className="bg-slate-50 dark:bg-slate-700">
                            <tr>
                                <th className="p-3 text-left font-medium text-slate-700 dark:text-slate-300">Schema</th>
                                <th className="p-3 text-left font-medium text-slate-700 dark:text-slate-300">File Path</th>
                                <th className="p-3 text-left font-medium text-slate-700 dark:text-slate-300">Template File</th>
                                <th className="p-3 text-left font-medium text-slate-700 dark:text-slate-300">Remark</th>
                                <th className="p-3 text-center font-medium text-slate-700 dark:text-slate-300">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                            {data.length > 0 ? (
                                data.map((item) => (
                                    <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-800">
                                        <td className="p-3">{item.schema}</td>
                                        <td className="p-3">{item.filePath}</td>
                                        <td className="p-3">{item.templateFile || '-'}</td>
                                        <td className="p-3">{item.remark || '-'}</td>
                                        <td className="p-3 text-center">
                                            <button onClick={() => handleDeleteClick(item)} className="p-1 text-red-600 hover:bg-red-100 rounded" title="Delete">
                                                <TrashIcon className="w-4 h-4" />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={4} className="p-8 text-center text-slate-500 italic">No templates uploaded</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            <DeleteConfirmationModal
                isOpen={deleteModalOpen}
                onConfirm={handleDeleteConfirm}
                onCancel={handleDeleteCancel}
                itemName={recordToDelete?.filePath}
            />
        </div >
    );
};






// --- Referral Rate Master Component ---

interface MastersDashboardProps {
    masterName?: string;
    issuers: Issuer[];
    onSaveIssuer: (d: Partial<Issuer>) => void;
    deleteHandlers?: Record<string, (id: string) => void>;
    distributors: Distributor[];
    onSaveDistributor: (d: Partial<Distributor>) => void;
    registrars: Registrar[];
    onSaveRegistrar: (d: Partial<Registrar>) => void;
    trustees: Trustee[];
    onSaveTrustee: (d: Partial<Trustee>) => void;
    assets: UnderlyingAsset[];
    onSaveAsset: (d: Partial<UnderlyingAsset>) => void;
    indexAgreements: IndexAgreement[];
    onSaveIndexAgreement: (d: Partial<IndexAgreement>) => void;
    scrips: Scrip[];
    onSaveScrip: (d: Partial<Scrip>) => void;
    securityOptions: SecurityOptionMaster[];
    onSaveSecurityOption: (d: Partial<SecurityOptionMaster>) => void;
    ratingAgencies: RatingAgency[];
    onSaveRatingAgency: (d: Partial<RatingAgency>) => void;
    channels: Channel[];
    onSaveChannel: (d: Partial<Channel>) => void;
    investors: Investor[];
    onSaveInvestor: (d: Partial<Investor>) => void;
    resolutions: Resolution[];
    onSaveResolution: (d: Partial<Resolution>) => void;
    clientSources: ClientSource[];
    onSaveClientSource: (d: Partial<ClientSource>) => void;
    clientOnboardings: ClientOnboarding[];
    onSaveClientOnboarding: (d: Partial<ClientOnboarding>) => void;
    referralRates: ReferralRate[];
    onSaveReferralRate: (d: Partial<ReferralRate>) => void;
    tradeCalendars: TradeCalendarEntry[];
    onSaveTradeCalendar: (d: Partial<TradeCalendarEntry>) => void;
    floorCeilingRates: FloorCeilingRate[];
    onSaveFloorCeilingRate: (d: Partial<FloorCeilingRate>) => void;
    termsheetCustomizations: TermsheetCustomization[];
    onSaveTermsheetCustomization: (d: Partial<TermsheetCustomization>) => void;
    templateUploads: TemplateUpload[];
    onSaveTemplateUpload: (d: Partial<TemplateUpload>) => void;
    emailTemplates: EmailTemplate[];
    onSaveEmailTemplate: (d: Partial<EmailTemplate>) => void;
    holidayCalendars: HolidayCalendar[];
    onSaveHolidayCalendar: (d: Partial<HolidayCalendar>) => void;
    riskReports: RiskReport[];
    onSaveRiskReport: (d: Partial<RiskReport>) => void;
    circuitLimitRevisions: CircuitLimitRevision[];
    onSaveCircuitLimitRevision: (d: Partial<CircuitLimitRevision>) => void;
    externalProductMappings: ExternalProductMapping[];
    onSaveExternalProductMapping: (d: Partial<ExternalProductMapping>) => void;
    debentureTrustees: DebentureTrusteeMaster[];
    onSaveDebentureTrustee: (d: Partial<DebentureTrusteeMaster>) => void;
    ratingAgenciesMaster: RatingAgencyMaster[];
    onSaveRatingAgencyMaster: (d: Partial<RatingAgencyMaster>) => void;
    fixingLevels: FixingLevelData[];
    onSaveFixingLevel: (d: Partial<FixingLevelData>) => void;
    marketDataMappings: MarketDataMapping[];
    onSaveMarketDataMapping: (d: Partial<MarketDataMapping>) => void;
    productObservations: ProductObservation[];
    onSaveProductObservation: (d: Partial<ProductObservation>) => void;
    approvers: ApproverMaster[];
    onSaveApprover: (d: Partial<ApproverMaster>) => void;
    isinMappings?: ISINMapping[];
    onSaveISINMapping?: (d: Partial<ISINMapping>) => void;
    products?: Product[];
}

const MASTER_SUB_OPTIONS: { [key: string]: string[] } = {
    'Fixing Level': ['Fixing Level', 'Fixing Level Search', 'Market Data Mapping', 'Product Observation'],
};

const MastersDashboard: React.FC<MastersDashboardProps> = (props) => {
    const [selectedMaster, setSelectedMaster] = useState('');
    const [activeTab, setActiveTab] = useState<'create' | 'view'>('view');
    const [editingRecord, setEditingRecord] = useState<any | null>(null);
    const [isReadOnly, setIsReadOnly] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [deleteContext, setDeleteContext] = useState<{ record: any; masterKey: string } | null>(null);

    // Only for Issuer, Distributor and Registrar we use the new specific form, others use generic
    const MASTER_CONFIGS: { [key: string]: any } = useMemo(() => ({
        'Issuer': {
            title: 'Issuer',
            data: props.issuers,
            onSave: props.onSaveIssuer,
            onDelete: props.deleteHandlers?.Issuer,
            fields: [], // Custom Form used
            columns: [{ header: 'Code', accessor: 'issuerCode' }, { header: 'Name', accessor: 'name' }, { header: 'Category', accessor: 'category' }, { header: 'Status', accessor: (item: Issuer) => <StatusBadge status={item.status} /> }]
        },
        'Distributor': {
            title: 'Distributor',
            data: props.distributors,
            onSave: props.onSaveDistributor,
            onDelete: props.deleteHandlers?.Distributor,
            fields: [], // Custom Form used
            columns: [{ header: 'Code', accessor: 'distributorCode' }, { header: 'Name', accessor: 'name' }, { header: 'Type', accessor: 'type' }, { header: 'Status', accessor: (item: Distributor) => <StatusBadge status={item.status} /> }]
        },
        'Registrar': {
            title: 'Registrar',
            data: props.registrars,
            onSave: props.onSaveRegistrar,
            onDelete: props.deleteHandlers?.Registrar,
            fields: [], // Custom Form used
            columns: [{ header: 'Code', accessor: 'registrarCode' }, { header: 'Name', accessor: 'registrarName' }, { header: 'Status', accessor: (item: Registrar) => <StatusBadge status={item.status} /> }]
        },
        'Securities': {
            title: 'Securities',
            data: props.assets,
            onSave: props.onSaveAsset,
            onDelete: props.deleteHandlers?.Securities,
            fields: assetFields,
            columns: [{ header: 'Code', accessor: 'assetCode' }, { header: 'Name', accessor: 'name' }, { header: 'Class', accessor: 'assetClass' }, { header: 'Status', accessor: (item: UnderlyingAsset) => <StatusBadge status={item.status} /> }]
        },
        'Security Option Master': {
            title: 'Security Option Master',
            data: props.securityOptions,
            onSave: props.onSaveSecurityOption,
            onDelete: props.deleteHandlers?.['Security Option Master'],
            fields: securityOptionFields,
            columns: [
                { header: 'Option Name', accessor: 'optionName' },
                { header: 'Description', accessor: 'description' },
                { header: 'Status', accessor: (item: SecurityOptionMaster) => <StatusBadge status={item.status} /> },
            ]
        },
        'Index Agreement': {
            title: 'Index Agreement',
            data: props.indexAgreements,
            onSave: props.onSaveIndexAgreement,
            onDelete: props.deleteHandlers?.['Index Agreement'],
            fields: indexAgreementFields,
            columns: [
                { header: 'Index Name', accessor: 'indexName' },
                { header: 'Exchange', accessor: 'exchange' },
                { header: 'Agreement Date', accessor: 'agreementDate' },
                { header: 'Status', accessor: (item: IndexAgreement) => <StatusBadge status={item.status} /> },
            ]
        },
        'Scrip': {
            title: 'Scrip',
            data: props.scrips,
            onSave: props.onSaveScrip,
            onDelete: props.deleteHandlers?.Scrip,
            fields: scripFields,
            columns: [
                { header: 'Scrip Code', accessor: 'scripCode' },
                { header: 'Scrip Name', accessor: 'scripName' },
                { header: 'ISIN', accessor: 'isin' },
                { header: 'Exchange', accessor: 'exchange' },
                { header: 'Status', accessor: (item: Scrip) => <StatusBadge status={item.status} /> },
            ]
        },
        'Trustee': {
            title: 'Trustee',
            data: props.trustees,
            onSave: props.onSaveTrustee,
            onDelete: props.deleteHandlers?.Trustee,
            fields: trusteeFields,
            columns: [
                { header: 'Code', accessor: 'trusteeCode' },
                { header: 'Name', accessor: 'name' },
                { header: 'Category', accessor: 'category' },
                { header: 'Status', accessor: (item: Trustee) => <StatusBadge status={item.status} /> },
            ]
        },
        'Client Source': { title: 'Client Source', isCustom: true },
        'Client Onboarding': { title: 'Client Onboarding', isCustom: true },
        // ... other placeholders
        'Trade Calendar': { title: 'Trade Calendar', isCustom: true },
        'Fixing Level': { title: 'Fixing Level', isCustom: true },
        'Fixing Level Search': { title: 'Fixing Level Search', isCustom: true },
        'Market Data Mapping': { title: 'Market Data Mapping', isCustom: true },
        'Product Observation': { title: 'Product Observation', isCustom: true },
        'Floor And Ceiling Rate': {
            title: 'Floor And Ceiling Rate',
            data: props.floorCeilingRates,
            onSave: props.onSaveFloorCeilingRate,
            onDelete: props.deleteHandlers?.['Floor And Ceiling Rate'],
            fields: [],
            columns: [
                { header: 'Product Code', accessor: 'productCode' },
                { header: 'Floor Rate (%)', accessor: (item: FloorCeilingRate) => `${typeof item.floorRate === 'number' ? item.floorRate.toFixed(2) : item.floorRate}%` },
                { header: 'Ceiling Rate (%)', accessor: (item: FloorCeilingRate) => `${typeof item.ceilingRate === 'number' ? item.ceilingRate.toFixed(2) : item.ceilingRate}%` }
            ]
        },
        'Approver Master': {
            title: 'Approver Master',
            data: props.approvers,
            onSave: props.onSaveApprover,
            onDelete: props.deleteHandlers?.['Approver Master'],
            fields: [],
            columns: [
                { header: 'Entity', accessor: (item: ApproverMaster) => props.issuers.find(i => i.id === item.issuerId)?.name || 'N/A' },
                { header: 'Product Type', accessor: 'productType' },
                { header: 'Approval Levels', accessor: (item: ApproverMaster) => (item.levels || []).length },
                { header: 'Total Approvers', accessor: (item: ApproverMaster) => (item.levels || []).reduce((sum, lvl) => sum + lvl.approvers.length, 0) }
            ]
        },
        'Template Upload': { title: 'Template Upload', isCustom: true },
        'Referral Rate': {
            title: 'Referral Rate',
            data: props.referralRates,
            onSave: props.onSaveReferralRate,
            onDelete: props.deleteHandlers?.['Referral Rate'],
            fields: [], // Form used
            columns: [
                { header: 'Entity', accessor: 'referralEntity' },
                { header: 'Asset Type', accessor: 'assetType' },
                { header: 'Rate (%)', accessor: (item: ReferralRate) => `${item.rate}%` },
                { header: 'From Date', accessor: 'fromDate' },
                { header: 'To Date', accessor: 'toDate' }
            ]
        },
        'Holiday Calendar': {
            title: 'Holiday Calendar',
            data: props.holidayCalendars,
            onSave: props.onSaveHolidayCalendar,
            onDelete: props.deleteHandlers?.['Holiday Calendar'],
            fields: [], // Form used
            columns: [
                { header: 'Name', accessor: 'name' },
                { header: 'Type', accessor: 'holidayType' },
                { header: 'Country', accessor: 'country' },
                { header: 'Years', accessor: (item: HolidayCalendar) => item.calendarYears?.map(cy => cy.year).join(', ') || 'N/A' }
            ]
        },
        'Risk Report Mailer': { title: 'Risk Report Mailer', isCustom: true },
        'Circuit Limit Revision': { title: 'Circuit Limit Revision', isCustom: true },
        'External Product Mapping': { title: 'External Product Mapping', isCustom: true },
        'Debenture Trustee Details': {
            title: 'Debenture Trustee Details',
            data: props.debentureTrustees,
            onSave: props.onSaveDebentureTrustee,
            onDelete: props.deleteHandlers?.['Debenture Trustee Details'],
            fields: [], // Form used
            columns: [
                { header: 'Short Name', accessor: 'debentureTrusteeShortName' },
                { header: 'Trustee Name', accessor: 'debentureTrusteeName' },
                { header: 'Website', accessor: 'website' }
            ]
        },
        'Rating Master': {
            title: 'Rating Master',
            data: props.ratingAgenciesMaster,
            onSave: props.onSaveRatingAgencyMaster,
            onDelete: props.deleteHandlers?.['Rating Agency Details'],
            fields: [], // Custom Form used
            columns: [
                { header: 'Agency Code', accessor: 'agencyCode' },
                { header: 'Agency Name', accessor: 'agencyName' },
                { header: 'Website', accessor: 'website' },
                { header: 'Status', accessor: (item: RatingAgencyMaster) => <StatusBadge status={item.status || 'Active'} /> }
            ]
        },

        'Rating Agency': {
            title: 'Rating Agency',
            data: props.ratingAgencies,
            onSave: props.onSaveRatingAgency,
            onDelete: props.deleteHandlers?.['Rating Agency'],
            fields: ratingAgencyFields,
            columns: [
                { header: 'Code', accessor: 'agencyCode' },
                { header: 'Name', accessor: 'name' },
                { header: 'Status', accessor: (item: RatingAgency) => <StatusBadge status={item.status} /> },
            ]
        },
        'Channel': {
            title: 'Channel',
            data: props.channels,
            onSave: props.onSaveChannel,
            onDelete: props.deleteHandlers?.Channel,
            fields: channelFields,
            columns: [
                { header: 'Code', accessor: 'channelCode' },
                { header: 'Name', accessor: 'name' },
                { header: 'Type', accessor: 'type' },
                { header: 'Status', accessor: (item: Channel) => <StatusBadge status={item.status} /> },
            ]
        },
        'Resolution': { title: 'Resolution', data: props.resolutions, onSave: props.onSaveResolution, onDelete: props.deleteHandlers?.Resolution, fields: resolutionFields, columns: [{ header: 'Code', accessor: 'resolutionCode' }, { header: 'Type', accessor: 'type' }, { header: 'Approval Date', accessor: 'approvalDate' }, { header: 'Validity', accessor: 'validity' }, { header: 'Status', accessor: (item: Resolution) => <StatusBadge status={item.status} /> }] },
        'Client': { title: 'Client', isCustom: true },
        'ISIN Mapping': {
            title: 'ISIN Mapping',
            data: props.isinMappings || [],
            onSave: props.onSaveISINMapping,
            onDelete: props.deleteHandlers?.['ISIN Mapping'],
            fields: [], // Custom Form
            columns: [
                { header: 'Product Code', accessor: 'productCode' },
                { header: 'ISIN', accessor: 'isin' },
            ]
        }
    }), [props]);

    const filteredMasterKeys = useMemo(() => {
        if (!props.masterName) return Object.keys(MASTER_CONFIGS);
        return MASTER_SUB_OPTIONS[props.masterName] || [props.masterName];
    }, [MASTER_CONFIGS, props.masterName]);

    useEffect(() => {
        if (filteredMasterKeys.length > 0) {
            if (!filteredMasterKeys.includes(selectedMaster)) {
                setSelectedMaster(filteredMasterKeys[0]);
            }
        }
    }, [filteredMasterKeys, selectedMaster]);

    const currentConfig = MASTER_CONFIGS[selectedMaster] || MASTER_CONFIGS[filteredMasterKeys[0]];

    const handleMasterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setSelectedMaster(e.target.value);
        setActiveTab('view');
        setEditingRecord(null);
        setSearchTerm('');
    };

    const handleCreateNew = () => {
        setEditingRecord({});
        setIsReadOnly(false);
        setActiveTab('create');
    }

    const handleView = (record: any) => {
        setEditingRecord(record);
        setIsReadOnly(true);
        setActiveTab('create'); // Reuse create tab for form view
    };

    const handleEdit = (record: any) => {
        setEditingRecord(record);
        setIsReadOnly(false);
        setActiveTab('create');
    };

    const handleDuplicate = (record: any) => {
        // Exclude ID and unique codes based on master type
        const { id, distributorCode, issuerCode, registrarCode, ...rest } = record;
        setEditingRecord(rest);
        setIsReadOnly(false);
        setActiveTab('create');
    };

    const handleDelete = (record: any) => {
        setDeleteContext({ record, masterKey: selectedMaster });
        setDeleteModalOpen(true);
    };

    const handleDeleteConfirm = () => {
        if (deleteContext?.record?.id) {
            const targetConfig = MASTER_CONFIGS[deleteContext.masterKey];
            targetConfig?.onDelete?.(deleteContext.record.id);
        }
        setDeleteModalOpen(false);
        setDeleteContext(null);
    };

    const handleDeleteCancel = () => {
        setDeleteModalOpen(false);
        setDeleteContext(null);
    };

    const handleSave = (entity: any) => {
        currentConfig.onSave(entity);
        setEditingRecord(null);
        setActiveTab('view');
    };

    const handleCancel = () => {
        setEditingRecord(null);
        setActiveTab('view');
    };

    const filteredData = useMemo(() => {
        if (!currentConfig || currentConfig.isPlaceholder || !currentConfig.data) return [];
        if (!searchTerm) return currentConfig.data;
        return currentConfig.data.filter((item: any) =>
            Object.values(item).some(val =>
                String(val).toLowerCase().includes(searchTerm.toLowerCase())
            )
        );
    }, [searchTerm, currentConfig]);


    const formTitle = editingRecord?.id ? (isReadOnly ? `View ${currentConfig?.title}` : `Modify ${currentConfig?.title}`) : `Create New ${currentConfig?.title}`;
    const inputStyle = "text-sm rounded-md border-slate-300 bg-slate-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700/50 dark:border-slate-600 dark:placeholder-slate-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500";
    const getRecordLabel = (record: any) =>
        record?.name ||
        record?.issuerCode ||
        record?.distributorCode ||
        record?.registrarCode ||
        record?.assetCode ||
        record?.scripCode ||
        record?.resolutionCode ||
        record?.id;

    const renderPlaceholder = () => (
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-10 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900 mb-6">
                <PencilIcon className="w-8 h-8 text-blue-600 dark:text-blue-300" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">Configuration Pending</h3>
            <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                The details for the <strong>{currentConfig.title}</strong> master screen will be provided soon.
            </p>
        </div>
    );

    return (
        <div className="space-y-4">
            {
                ['Securities', 'Security Option Master', 'Index Agreement', 'Scrip'].includes(selectedMaster) ? (
                    <SecuritiesMaster
                        activeTab={
                            selectedMaster === 'Security Option Master' ? 'Options' :
                                selectedMaster === 'Index Agreement' ? 'Index Agreement' :
                                    selectedMaster === 'Scrip' ? 'Scrip Master' :
                                        'Underlying'
                        }
                    />
                ) : ['Client', 'Client Source', 'Client Onboarding'].includes(selectedMaster) ? (
                    <ClientMaster
                        clientSources={props.clientSources}
                        onSaveClientSource={props.onSaveClientSource}
                        clientOnboardings={props.clientOnboardings}
                        onSaveClientOnboarding={props.onSaveClientOnboarding}
                        activeCategory={
                            selectedMaster === 'Client Source' ? 'Client Source' :
                                'Client Onboarding'
                        }
                    />
                ) : selectedMaster === 'Trade Calendar' ? (
                    <TradeCalendarMaster data={props.tradeCalendars} onSave={props.onSaveTradeCalendar} />
                ) : ['Fixing Level', 'Fixing Level Search', 'Market Data Mapping', 'Product Observation'].includes(selectedMaster) ? (
                    <FixingLevelMaster
                        fixingLevels={props.fixingLevels}
                        onSaveFixingLevel={props.onSaveFixingLevel}
                        marketDataMappings={props.marketDataMappings}
                        onSaveMarketDataMapping={props.onSaveMarketDataMapping}
                        productObservations={props.productObservations}
                        onSaveProductObservation={props.onSaveProductObservation}
                        assets={props.assets}
                        activeTab={
                            selectedMaster === 'Fixing Level Search' ? 'search' :
                                selectedMaster === 'Market Data Mapping' ? 'marketData' :
                                    selectedMaster === 'Product Observation' ? 'observation' :
                                        'fixingLevel'
                        }
                    />
                ) : selectedMaster === 'Template Upload' ? (
                    <TemplateUploadMaster data={props.templateUploads} onSave={props.onSaveTemplateUpload} />
                ) : selectedMaster === 'Risk Report Mailer' ? (
                    <RiskReportMaster data={props.riskReports} onSave={props.onSaveRiskReport} />
                ) : selectedMaster === 'Circuit Limit Revision' ? (
                    <CircuitLimitRevisionMaster data={props.circuitLimitRevisions} onSave={props.onSaveCircuitLimitRevision} />
                ) : selectedMaster === 'External Product Mapping' ? (
                    <ExternalProductMappingMaster data={props.externalProductMappings} onSave={props.onSaveExternalProductMapping} />
                ) : currentConfig.isPlaceholder ? (
                    <div className="mt-8">
                        {renderPlaceholder()}
                    </div>
                ) : (
                    <>
                        <div>
                            {activeTab === 'create' && (
                                selectedMaster === 'Issuer' ? (
                                    <IssuerForm
                                        entity={editingRecord || {}}
                                        onSave={handleSave}
                                        onCancel={handleCancel}
                                        readOnly={isReadOnly}
                                    />
                                ) : selectedMaster === 'Distributor' ? (
                                    <DistributorForm
                                        entity={editingRecord || {}}
                                        onSave={handleSave}
                                        onCancel={handleCancel}
                                        readOnly={isReadOnly}
                                        channels={props.channels}
                                        issuers={props.issuers}
                                    />
                                ) : selectedMaster === 'Registrar' ? (
                                    <RegistrarForm
                                        entity={editingRecord || {}}
                                        onSave={handleSave}
                                        onCancel={handleCancel}
                                        readOnly={isReadOnly}
                                    />
                                ) : selectedMaster === 'Client Onboarding' ? (
                                    <ClientOnboardingForm
                                        entity={editingRecord || {}}
                                        onSave={handleSave}
                                        onCancel={handleCancel}
                                        readOnly={isReadOnly}
                                    />
                                ) : selectedMaster === 'Floor And Ceiling Rate' ? (
                                    <FloorCeilingRateForm
                                        entity={editingRecord || {}}
                                        onSave={handleSave}
                                        onCancel={handleCancel}
                                        readOnly={isReadOnly}
                                        assets={props.assets}
                                    />
                                ) : selectedMaster === 'Referral Rate' ? (
                                    <ReferralRateForm
                                        entity={editingRecord || {}}
                                        onSave={handleSave}
                                        readOnly={isReadOnly}
                                    />
                                ) : selectedMaster === 'Approver Master' ? (
                                    <ApproverForm
                                        entity={editingRecord || {}}
                                        onSave={handleSave}
                                        onCancel={handleCancel}
                                        readOnly={isReadOnly}
                                        issuers={props.issuers}
                                    />
                                ) : selectedMaster === 'ISIN Mapping' ? (
                                    <ISINMappingForm
                                        entity={editingRecord || {}}
                                        onSave={handleSave}
                                        onCancel={handleCancel}
                                        readOnly={isReadOnly}
                                        products={props.products || []}
                                    />
                                ) : selectedMaster === 'Holiday Calendar' ? (
                                    <HolidayCalendarForm
                                        entity={editingRecord || {}}
                                        onSave={handleSave}
                                        onCancel={handleCancel}
                                        readOnly={isReadOnly}
                                    />
                                ) : selectedMaster === 'Debenture Trustee Details' ? (
                                    <DebentureTrusteeForm
                                        entity={editingRecord || {}}
                                        onSave={handleSave}
                                        onCancel={handleCancel}
                                        readOnly={isReadOnly}
                                    />
                                ) : selectedMaster === 'Rating Master' ? (
                                    <RatingAgencyForm
                                        entity={editingRecord || ({} as Partial<RatingAgencyMaster>)}
                                        onSave={handleSave}
                                        onCancel={handleCancel}
                                        readOnly={isReadOnly}
                                    />
                                ) : (
                                    <MasterForm
                                        key={selectedMaster + (editingRecord?.id || 'new')}
                                        entity={editingRecord || {}}
                                        onSave={handleSave}
                                        onCancel={handleCancel}
                                        fieldsConfig={currentConfig.fields}
                                        title={formTitle}
                                        masterType={selectedMaster}
                                        readOnly={isReadOnly}
                                    />
                                )
                            )}

                            {activeTab === 'view' && (
                                <div className="flex flex-row h-full">
                                    {selectedMaster === 'Issuer' && (
                                        <IssuerSidebar
                                            data={filteredData as Issuer[]}
                                            onSelect={handleView}
                                        />
                                    )}
                                    {selectedMaster === 'Distributor' && (
                                        <DistributorSidebar
                                            data={filteredData as Distributor[]}
                                            onSelect={handleView}
                                        />
                                    )}
                                    {selectedMaster === 'Registrar' && (
                                        <RegistrarSidebar
                                            data={filteredData as Registrar[]}
                                            onSelect={handleView}
                                        />
                                    )}
                                    {selectedMaster === 'Client' && (
                                        <ClientSidebar
                                            data={filteredData as ClientOnboarding[]}
                                            onSelect={handleView}
                                        />
                                    )}
                                    {selectedMaster === 'Holiday Calendar' && (
                                        <HolidayCalendarSidebar
                                            data={filteredData as HolidayCalendar[]}
                                            onSelect={handleView}
                                        />
                                    )}
                                    {selectedMaster === 'Rating Master' && (
                                        <RatingAgencySidebar
                                            data={filteredData as RatingAgencyMaster[]}
                                            onSelect={handleView}
                                        />
                                    )}
                                    <div className="flex-1 bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden">
                                        <div className="flex justify-between items-center p-6 border-b border-slate-200 dark:border-slate-700">
                                            <div className="flex items-center space-x-4 flex-1">
                                                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">{currentConfig.title} List</h3>
                                                {!['Issuer', 'Distributor', 'Registrar', 'Client', 'Holiday Calendar', 'Rating Master'].includes(selectedMaster) && (
                                                    <input
                                                        type="text"
                                                        placeholder="Search..."
                                                        value={searchTerm}
                                                        onChange={(e) => setSearchTerm(e.target.value)}
                                                        className={`block w-full max-w-xs ${inputStyle}`}
                                                    />
                                                )}
                                            </div>
                                            <button onClick={handleCreateNew} className="ml-4 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded hover:bg-blue-700 flex items-center">
                                                <PlusIcon className="w-4 h-4 mr-2" /> Add New
                                            </button>
                                        </div>
                                        <div className="overflow-x-auto">
                                            <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
                                                <thead className="text-xs text-slate-700 uppercase bg-slate-50 dark:bg-slate-700 dark:text-slate-300">
                                                    <tr>
                                                        {currentConfig.columns.map((col: any) => <th key={col.header} scope="col" className="px-6 py-3 font-semibold tracking-wider">{col.header}</th>)}
                                                        <th scope="col" className="px-6 py-3 text-center">Actions</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {filteredData.map((item: any, index: number) => (
                                                        <tr key={item.id} className={`border-b dark:border-slate-700 ${index % 2 === 0 ? 'bg-white dark:bg-slate-800' : 'bg-slate-50 dark:bg-slate-800/50'} hover:bg-slate-100 dark:hover:bg-slate-700`}>
                                                            {currentConfig.columns.map((col: any) => (
                                                                <td key={col.header} className="px-6 py-4 font-medium text-slate-800 dark:text-slate-200 whitespace-nowrap">
                                                                    {typeof col.accessor === 'function' ? col.accessor(item) : item[col.accessor]}
                                                                </td>
                                                            ))}
                                                            <td className="px-6 py-4 text-center whitespace-nowrap">
                                                                <div className="flex justify-center space-x-2">
                                                                    <button
                                                                        onClick={() => handleView(item)}
                                                                        className="inline-flex items-center px-2.5 py-1.5 text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200 rounded-md transition-colors"
                                                                        title="View"
                                                                    >
                                                                        <EyeIcon className="w-4 h-4" />
                                                                    </button>
                                                                    <button
                                                                        onClick={() => handleDuplicate(item)}
                                                                        className="inline-flex items-center px-2.5 py-1.5 text-green-600 hover:text-green-800 dark:text-green-400 dark:hover:text-green-300 rounded-md transition-colors"
                                                                        title="Duplicate"
                                                                    >
                                                                        <PlusIcon className="w-4 h-4" />
                                                                    </button>
                                                                    <button
                                                                        onClick={() => handleEdit(item)}
                                                                        className="inline-flex items-center px-2.5 py-1.5 text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 rounded-md transition-colors"
                                                                        title="Modify"
                                                                    >
                                                                        <PencilIcon className="w-4 h-4" />
                                                                    </button>
                                                                    <button
                                                                        onClick={() => handleDelete(item)}
                                                                        className="inline-flex items-center px-2.5 py-1.5 text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 rounded-md transition-colors"
                                                                        title="Delete"
                                                                    >
                                                                        <TrashIcon className="w-4 h-4" />
                                                                    </button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                    {filteredData.length === 0 && (
                                                        <tr>
                                                            <td colSpan={currentConfig.columns.length + 1} className="px-6 py-8 text-center text-slate-500 dark:text-slate-400">
                                                                No records found.
                                                            </td>
                                                        </tr>
                                                    )}
                                                </tbody>
                                            </table>
                                        </div>
                                        <div className="p-4 text-sm text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-700 rounded-b-xl">
                                            Showing {filteredData.length} of {currentConfig.data.length} records.
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </>
                )
            }
            <DeleteConfirmationModal
                isOpen={deleteModalOpen}
                onConfirm={handleDeleteConfirm}
                onCancel={handleDeleteCancel}
                itemName={getRecordLabel(deleteContext?.record)}
            />
        </div >
    );
};

export default MastersDashboard;
