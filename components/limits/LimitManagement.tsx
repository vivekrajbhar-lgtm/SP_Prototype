import React, { useState, useMemo, useEffect } from 'react';
import { CounterpartyLimit, BRLimit, SRLimit, Issuer, Distributor, Investor, Product, Status, ResourcePolicyLimit, ISINLimit, DTDLimit, DTDLimitSet, Trustee, NonEBPLimit, RatingLimitMaster, RatingLimitDetail, RatingLimitDescription, RatingLimitSet, RatingUsageResource } from '../../types';
import { PencilIcon, PlusIcon, ShieldExclamationIcon, UsersIcon, CheckCircleIcon, ChartPieIcon, DocumentTextIcon, BanknotesIcon, CalendarIcon, ShieldCheckIcon, TrashIcon, EyeIcon, UploadIcon, XIcon, DownloadIcon } from '../icons';
import { DeleteConfirmationModal } from '../masters/DeleteConfirmationModal';

// --- RATING LIMIT COMPONENTS ---

const RatingLimitList: React.FC<{ limits: RatingLimitMaster[], issuers: Issuer[], onEdit: (l: RatingLimitMaster) => void, onView: (l: RatingLimitMaster) => void, onDelete: (l: RatingLimitMaster) => void, className?: string }> = ({ limits, issuers, onEdit, onView, onDelete, className }) => (
    <div className={className}>
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
                <thead className="bg-slate-50 dark:bg-slate-700 text-xs text-slate-700 uppercase dark:text-slate-300">
                    <tr>
                        <th scope="col" className="px-6 py-3 font-semibold tracking-wider">Agency Name</th>
                        <th scope="col" className="px-6 py-3 font-semibold tracking-wider">Agency Code</th>
                        <th scope="col" className="px-6 py-3 font-semibold tracking-wider">Issuer Name</th>
                        <th scope="col" className="px-6 py-3 font-semibold tracking-wider">Credit Rating</th>
                        <th scope="col" className="px-6 py-3 text-center font-semibold tracking-wider">Status</th>
                        <th scope="col" className="px-6 py-3 text-center font-semibold tracking-wider">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {limits.map((item, index) => {
                        const issuer = issuers.find(i => i.id === item.issuerName);
                        return (
                            <tr key={item.id} className={`border-b dark:border-slate-700 ${index % 2 === 0 ? 'bg-white dark:bg-slate-800' : 'bg-slate-50 dark:bg-slate-800/50'} hover:bg-slate-100 dark:hover:bg-slate-700`}>
                                <td className="px-6 py-4 font-medium text-slate-800 dark:text-slate-200">{item.agencyName || 'N/A'}</td>
                                <td className="px-6 py-4 font-mono font-semibold text-blue-600 dark:text-blue-400">{item.agencyCode || 'N/A'}</td>
                                <td className="px-6 py-4">{issuer?.name || item.issuerName || 'N/A'}</td>
                                <td className="px-6 py-4">{item.creditRating}</td>
                                <td className="px-6 py-4 text-center"><StatusBadge status={item.sysStatus || 'Active'} /></td>
                                <td className="px-6 py-4 text-center">
                                    <div className="flex justify-center space-x-2">
                                        <button onClick={() => onView(item)} className="text-gray-600 hover:text-gray-800 dark:text-gray-400" title="View"><EyeIcon className="w-4 h-4" /></button>
                                        <button onClick={() => onEdit(item)} className="text-blue-600 hover:text-blue-800 dark:text-blue-400" title="Modify"><PencilIcon className="w-4 h-4" /></button>
                                        <button onClick={() => onDelete(item)} className="text-red-600 hover:text-red-800 dark:text-red-400" title="Delete"><TrashIcon className="w-4 h-4" /></button>
                                    </div>
                                </td>
                            </tr>
                        );
                    })}
                    {limits.length === 0 && <tr><td colSpan={6} className="px-6 py-8 text-center text-slate-500">No Rating Limits found.</td></tr>}
                </tbody>
            </table>
        </div>
    </div>
);

const RatingLimitForm: React.FC<{ initialData: Partial<RatingLimitMaster>, onSave: (data: any) => void, onCancel: () => void, readOnly?: boolean, issuers: Issuer[], products: Product[] }> = ({ initialData, onSave, onCancel, readOnly, issuers, products }) => {
    const [formData, setFormData] = useState<Partial<RatingLimitMaster>>(initialData || {
        ratingDetails: [],
        ratingDescriptions: [],
        ratingLimitSets: []
    });

    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [isDescriptionModalOpen, setIsDescriptionModalOpen] = useState(false);
    const [isLimitSetModalOpen, setIsLimitSetModalOpen] = useState(false);

    const [currentDetail, setCurrentDetail] = useState<Partial<RatingLimitDetail> | null>(null);
    const [currentDescription, setCurrentDescription] = useState<Partial<RatingLimitDescription> | null>(null);
    const [currentLimitSet, setCurrentLimitSet] = useState<Partial<RatingLimitSet> | null>(null);

    const handleSaveRatingDetail = (detail: Partial<RatingLimitDetail>) => {
        setFormData(prev => {
            const newDetails = [...(prev.ratingDetails || [])];
            if (detail.id && newDetails.some(d => d.id === detail.id)) {
                const idx = newDetails.findIndex(d => d.id === detail.id);
                newDetails[idx] = detail as RatingLimitDetail;
            } else {
                newDetails.push({ ...detail, id: `rd${Date.now()}` } as RatingLimitDetail);
            }
            return { ...prev, ratingDetails: newDetails };
        });
        setIsDetailModalOpen(false);
    };

    const handleSaveRatingDescription = (desc: Partial<RatingLimitDescription>) => {
        setFormData(prev => {
            const newDescs = [...(prev.ratingDescriptions || [])];
            if (desc.id && newDescs.some(d => d.id === desc.id)) {
                const idx = newDescs.findIndex(d => d.id === desc.id);
                newDescs[idx] = desc as RatingLimitDescription;
            } else {
                newDescs.push({ ...desc, id: `rdesc${Date.now()}` } as RatingLimitDescription);
            }
            return { ...prev, ratingDescriptions: newDescs };
        });
        setIsDescriptionModalOpen(false);
    };

    const handleSaveRatingLimitSet = (limitSet: Partial<RatingLimitSet>) => {
        setFormData(prev => {
            const newSets = [...(prev.ratingLimitSets || [])];
            if (limitSet.id && newSets.some(s => s.id === limitSet.id)) {
                const idx = newSets.findIndex(s => s.id === limitSet.id);
                newSets[idx] = limitSet as RatingLimitSet;
            } else {
                newSets.push({ ...limitSet, id: `rls${Date.now()}`, resources: limitSet.resources || [] } as RatingLimitSet);
            }
            return { ...prev, ratingLimitSets: newSets };
        });
        setIsLimitSetModalOpen(false);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        if (readOnly) return;
        const { name, value, type } = e.target;
        const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
        setFormData(prev => ({ ...prev, [name]: val }));
    };

    const inputClass = `block w-full text-sm rounded-md border border-slate-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700/50 dark:border-slate-600 dark:text-white ${readOnly ? 'bg-slate-100 dark:bg-slate-800 cursor-not-allowed' : 'bg-white'}`;
    const labelClass = "block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1";

    return (
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg flex flex-col overflow-y-auto max-h-[calc(100vh-12rem)]">
            <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
                <h3 className="text-lg font-bold text-orange-500 flex items-center"><span className="mr-2">☰</span> Ratings Limits View</h3>
                {readOnly && <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-bold rounded-full">View Only</span>}
            </div>

            <div className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div>
                        <label className={labelClass}>Agency Name <span className="text-red-500">*</span></label>
                        <input type="text" name="agencyName" value={formData.agencyName || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} placeholder="Enter Agency Name..." />
                    </div>
                    <div>
                        <label className={labelClass}>Issuer Name <span className="text-red-500">*</span></label>
                        <select name="issuerName" value={formData.issuerName || ''} onChange={handleChange} className={inputClass} disabled={readOnly}>
                            <option value="">Select</option>
                            {issuers.map(i => <option key={i.id} value={i.id}>{i.name}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className={labelClass}>Credit Rating <span className="text-red-500">*</span></label>
                        <select name="creditRating" value={formData.creditRating || ''} onChange={handleChange} className={inputClass} disabled={readOnly}>
                            <option value="">Select</option>
                            {['AAA', 'AA+', 'AA', 'AA-', 'A+', 'A', 'A-'].map(r => <option key={r} value={r}>{r}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className={labelClass}>Sys Status <span className="text-red-500">*</span></label>
                        <select name="sysStatus" value={formData.sysStatus || ''} onChange={handleChange} className={inputClass} disabled={readOnly}>
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                        </select>
                    </div>
                    <div className="lg:col-span-2">
                        <label className={labelClass}>Address <span className="text-red-500">*</span></label>
                        <textarea name="address" value={formData.address || ''} onChange={handleChange} rows={2} className={inputClass} readOnly={readOnly}></textarea>
                    </div>
                    <div>
                        <label className={labelClass}>Upload Rating Report</label>
                        <div className="flex items-center space-x-2">
                            <div className="flex items-center space-x-2 p-2 border rounded-md bg-slate-50 dark:bg-slate-700/30 flex-1">
                                <span className="text-xs text-slate-400 truncate flex-1">Upload Rating R...</span>
                                <UploadIcon className="w-4 h-4 text-orange-400" />
                            </div>
                            <button type="button" className="p-2 border rounded-md hover:bg-slate-50 transition-colors" title="Download Template">
                                <DownloadIcon className="w-4 h-4 text-blue-600" />
                            </button>
                        </div>
                    </div>
                    <div>
                        <label className={labelClass}>Upload Rating Letter</label>
                        <div className="flex items-center space-x-2">
                            <div className="flex items-center space-x-2 p-2 border rounded-md bg-slate-50 dark:bg-slate-700/30 flex-1">
                                <span className="text-xs text-slate-400 truncate flex-1">Upload Rating L...</span>
                                <UploadIcon className="w-4 h-4 text-orange-400" />
                            </div>
                            <button type="button" className="p-2 border rounded-md hover:bg-slate-50 transition-colors" title="Download Template">
                                <DownloadIcon className="w-4 h-4 text-blue-600" />
                            </button>
                        </div>
                    </div>
                    <div className="lg:col-span-2">
                        <label className={labelClass}>Remarks</label>
                        <textarea name="remarks" value={formData.remarks || ''} onChange={handleChange} rows={2} className={inputClass} readOnly={readOnly}></textarea>
                    </div>
                    <div>
                        <label className={labelClass}>Existing Rating Limit</label>
                        <input type="text" name="existingRatingLimit" value={formData.existingRatingLimit || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} placeholder="..." />
                    </div>
                    <div className="lg:col-span-2">
                        <label className={labelClass}>Press Release <span className="text-red-500">*</span></label>
                        <textarea name="pressRelease" value={formData.pressRelease || ''} onChange={handleChange} rows={2} className={inputClass} readOnly={readOnly}></textarea>
                    </div>
                </div>

                <div className="border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
                    <div className="bg-slate-50 dark:bg-slate-700/50 px-4 py-2 flex justify-between items-center border-b">
                        <h4 className="font-bold text-sm text-slate-700 dark:text-slate-200">Rating Details</h4>
                        {!readOnly && <div className="flex space-x-1"><button type="button" onClick={() => setIsDetailModalOpen(true)} className="p-1 border bg-white rounded"><PlusIcon className="w-4 h-4" /></button><button className="p-1 border bg-white rounded"><span className="font-bold text-xs">-</span></button></div>}
                    </div>
                    <table className="w-full text-xs text-left">
                        <thead className="bg-slate-100 dark:bg-slate-800 font-semibold text-slate-600 dark:text-slate-300 border-b">
                            <tr>
                                <th className="p-2">Issuance Mode</th>
                                <th className="p-2">Tier</th>
                                <th className="p-2">Debenture Type</th>
                                <th className="p-2">Typeof Security</th>
                                <th className="p-2 w-16 text-center">Edit</th>
                            </tr>
                        </thead>
                        <tbody>
                            {formData.ratingDetails?.length ? formData.ratingDetails.map((item, idx) => (
                                <tr key={idx} className="border-b">
                                    <td className="p-2">{item.issuanceMode}</td>
                                    <td className="p-2">{item.tier}</td>
                                    <td className="p-2">{item.debentureType}</td>
                                    <td className="p-2">{item.typeOfSecurity}</td>
                                    <td className="p-2 text-center text-blue-600 cursor-pointer">Edit</td>
                                </tr>
                            )) : <tr><td colSpan={5} className="p-4 text-center text-slate-400">No records found</td></tr>}
                        </tbody>
                    </table>
                </div>

                <div className="border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
                    <div className="bg-slate-50 dark:bg-slate-700/50 px-4 py-2 flex justify-between items-center border-b">
                        <h4 className="font-bold text-sm text-slate-700 dark:text-slate-200">Rating Descriptions</h4>
                        {!readOnly && <div className="flex space-x-1"><button type="button" onClick={() => setIsDescriptionModalOpen(true)} className="p-1 border bg-white rounded"><PlusIcon className="w-4 h-4" /></button><button className="p-1 border bg-white rounded"><span className="font-bold text-xs">-</span></button></div>}
                    </div>
                    <table className="w-full text-xs text-left">
                        <thead className="bg-slate-100 dark:bg-slate-800 font-semibold text-slate-600 dark:text-slate-300 border-b">
                            <tr>
                                <th className="p-2">Rating Description</th>
                                <th className="p-2">Rating Full Name</th>
                                <th className="p-2">Rating Letter Date</th>
                                <th className="p-2">Rating Letter Number</th>
                                <th className="p-2">Rating Rational Date</th>
                                <th className="p-2">Rating Rational Letter Number</th>
                                <th className="p-2 w-16 text-center">Edit</th>
                            </tr>
                        </thead>
                        <tbody>
                            {formData.ratingDescriptions?.length ? formData.ratingDescriptions.map((item, idx) => (
                                <tr key={idx} className="border-b">
                                    <td className="p-2">{item.ratingDescription}</td>
                                    <td className="p-2">{item.ratingFullName}</td>
                                    <td className="p-2">{item.ratingLetterDate}</td>
                                    <td className="p-2">{item.ratingLetterNumber}</td>
                                    <td className="p-2">{item.ratingRationalDate}</td>
                                    <td className="p-2">{item.ratingRationalLetterNumber}</td>
                                    <td className="p-2 text-center text-blue-600 cursor-pointer">Edit</td>
                                </tr>
                            )) : <tr><td colSpan={7} className="p-4 text-center text-slate-400">No records found</td></tr>}
                        </tbody>
                    </table>
                </div>

                <div className="border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
                    <div className="bg-slate-50 dark:bg-slate-700/50 px-4 py-2 flex justify-between items-center border-b">
                        <h4 className="font-bold text-sm text-slate-700 dark:text-slate-200">Amount Section</h4>
                        {!readOnly && <button type="button" onClick={() => { setCurrentLimitSet({}); setIsLimitSetModalOpen(true); }} className="p-1 border bg-white rounded"><PlusIcon className="w-4 h-4" /></button>}
                    </div>
                    <table className="w-full text-xs text-left">
                        <thead className="bg-slate-100 dark:bg-slate-800 font-semibold text-slate-600 dark:text-slate-300 border-b">
                            <tr>
                                <th className="p-2">Credit Limit (in Crs)</th>
                                <th className="p-2">Valid From</th>
                                <th className="p-2">Valid To</th>
                                <th className="p-2">Utilized Limit (in Crs)</th>
                                <th className="p-2">Available Limit (in Crs)</th>
                                <th className="p-2">Available Limit AS On (in Crs)</th>
                                <th className="p-2 w-16 text-center">Edit</th>
                            </tr>
                        </thead>
                        <tbody>
                            {formData.ratingLimitSets?.length ? formData.ratingLimitSets.map((item, idx) => (
                                <tr key={idx} className="border-b">
                                    <td className="p-2">{item.creditLimit}</td>
                                    <td className="p-2">{item.validFrom}</td>
                                    <td className="p-2">{item.validTo}</td>
                                    <td className="p-2">{item.utilizedLimit}</td>
                                    <td className="p-2">{item.availableLimit}</td>
                                    <td className="p-2">{item.availableLimitAsOn}</td>
                                    <td className="p-2 text-center text-blue-600 cursor-pointer" onClick={() => { setCurrentLimitSet(item); setIsLimitSetModalOpen(true); }}>Edit</td>
                                </tr>
                            )) : <tr><td colSpan={7} className="p-4 text-center text-slate-400">No records found</td></tr>}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modals */}
            <RatingLimitDetailModal
                isOpen={isDetailModalOpen}
                onClose={() => setIsDetailModalOpen(false)}
                onSave={handleSaveRatingDetail}
                initialData={currentDetail}
                readOnly={readOnly}
            />
            <RatingLimitDescriptionModal
                isOpen={isDescriptionModalOpen}
                onClose={() => setIsDescriptionModalOpen(false)}
                onSave={handleSaveRatingDescription}
                initialData={currentDescription}
                readOnly={readOnly}
            />
            <RatingLimitSetModal
                isOpen={isLimitSetModalOpen}
                onClose={() => setIsLimitSetModalOpen(false)}
                onSave={handleSaveRatingLimitSet}
                initialData={currentLimitSet}
                readOnly={readOnly}
                products={products}
            />

            <div className="px-6 py-4 bg-slate-50 dark:bg-slate-700/50 flex justify-end space-x-3 rounded-b-xl mt-auto">
                {!readOnly && <button type="button" onClick={() => onSave(formData)} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700">Save</button>}
            </div>
        </div>
    );
};

const RatingLimitDetailModal: React.FC<{ isOpen: boolean, onClose: () => void, onSave: (data: any) => void, initialData?: any, readOnly?: boolean }> = ({ isOpen, onClose, onSave, initialData, readOnly }) => {
    const [data, setData] = useState<any>(initialData || {});
    useEffect(() => { if (initialData) setData(initialData); else setData({}); }, [initialData, isOpen]);
    if (!isOpen) return null;
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        if (readOnly) return;
        setData((prev: any) => ({ ...prev, [e.target.name]: e.target.value }));
    }
    const labelClass = "block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1";
    const inputClass = "block w-full text-sm border-slate-300 rounded-md p-2 border focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white";

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-2xl w-full max-w-2xl">
                <div className="bg-orange-500 text-white px-4 py-3 flex justify-between items-center rounded-t-lg">
                    <h3 className="font-bold">Add / Edit Rating Details</h3>
                    <button onClick={onClose}><XIcon className="w-4 h-4" /></button>
                </div>
                <div className="p-6 grid grid-cols-2 gap-4">
                    <div>
                        <label className={labelClass}>Issuance Mode <span className="text-red-500">*</span></label>
                        <select name="issuanceMode" value={data.issuanceMode || ''} onChange={handleChange} className={inputClass} disabled={readOnly}>
                            <option value="">Select</option>
                            {['Public Issue', 'Private Placement', 'Restricted'].map(v => <option key={v} value={v}>{v}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className={labelClass}>Tier <span className="text-red-500">*</span></label>
                        <select name="tier" value={data.tier || ''} onChange={handleChange} className={inputClass} disabled={readOnly}>
                            <option value="">Select</option>
                            {['Tier I', 'Tier II', 'Upper Tier II'].map(v => <option key={v} value={v}>{v}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className={labelClass}>Debenture Type <span className="text-red-500">*</span></label>
                        <select name="debentureType" value={data.debentureType || ''} onChange={handleChange} className={inputClass} disabled={readOnly}>
                            <option value="">Select</option>
                            {['Secured', 'Unsecured', 'Subordinated'].map(v => <option key={v} value={v}>{v}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className={labelClass}>Typeof Security <span className="text-red-500">*</span></label>
                        <select name="typeOfSecurity" value={data.typeOfSecurity || ''} onChange={handleChange} className={inputClass} disabled={readOnly}>
                            <option value="">Select</option>
                            {['NCD', 'MLD', 'CP', 'Equity'].map(v => <option key={v} value={v}>{v}</option>)}
                        </select>
                    </div>
                </div>
                <div className="bg-slate-100 dark:bg-slate-700 px-4 py-3 flex justify-end space-x-2 rounded-b-lg">
                    {!readOnly && <button onClick={() => onSave(data)} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm font-medium">Save</button>}
                    <button onClick={onClose} className="px-4 py-2 bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-200 rounded hover:bg-slate-300 dark:hover:bg-slate-500 text-sm font-medium">Cancel</button>
                </div>
            </div>
        </div>
    );
};

const RatingLimitDescriptionModal: React.FC<{ isOpen: boolean, onClose: () => void, onSave: (data: any) => void, initialData?: any, readOnly?: boolean }> = ({ isOpen, onClose, onSave, initialData, readOnly }) => {
    const [data, setData] = useState<any>(initialData || {});
    useEffect(() => { if (initialData) setData(initialData); else setData({}); }, [initialData, isOpen]);
    if (!isOpen) return null;
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        if (readOnly) return;
        setData((prev: any) => ({ ...prev, [e.target.name]: e.target.value }));
    }
    const labelClass = "block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1";
    const inputClass = "block w-full text-sm border-slate-300 rounded-md p-2 border focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white";

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-2xl w-full max-w-3xl">
                <div className="bg-orange-500 text-white px-4 py-3 flex justify-between items-center rounded-t-lg">
                    <h3 className="font-bold">Add / Edit Rating Descriptions</h3>
                    <button onClick={onClose}><XIcon className="w-4 h-4" /></button>
                </div>
                <div className="p-6 grid grid-cols-2 gap-4">
                    <div><label className={labelClass}>Rating Description <span className="text-red-500">*</span></label><textarea name="ratingDescription" value={data.ratingDescription || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} rows={2}></textarea></div>
                    <div><label className={labelClass}>Rating Full Name <span className="text-red-500">*</span></label><input type="text" name="ratingFullName" value={data.ratingFullName || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} /></div>
                    <div><label className={labelClass}>Rating Letter Date <span className="text-red-500">*</span></label><input type="date" name="ratingLetterDate" value={data.ratingLetterDate || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} /></div>
                    <div><label className={labelClass}>Rating Letter Number <span className="text-red-500">*</span></label><input type="text" name="ratingLetterNumber" value={data.ratingLetterNumber || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} /></div>
                    <div><label className={labelClass}>Rating Rational Date <span className="text-red-500">*</span></label><input type="date" name="ratingRationalDate" value={data.ratingRationalDate || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} /></div>
                    <div><label className={labelClass}>Rating Rational Letter Number <span className="text-red-500">*</span></label><input type="text" name="ratingRationalLetterNumber" value={data.ratingRationalLetterNumber || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} /></div>
                </div>
                <div className="bg-slate-100 dark:bg-slate-700 px-4 py-3 flex justify-end space-x-2 rounded-b-lg">
                    {!readOnly && <button onClick={() => onSave(data)} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm font-medium">Save</button>}
                    <button onClick={onClose} className="px-4 py-2 bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-200 rounded hover:bg-slate-300 dark:hover:bg-slate-500 text-sm font-medium">Cancel</button>
                </div>
            </div>
        </div>
    );
};

const RatingLimitSetModal: React.FC<{ isOpen: boolean, onClose: () => void, initialData: Partial<RatingLimitSet> | null, onSave: (data: Partial<RatingLimitSet>) => void, readOnly?: boolean, products: Product[] }> = ({ isOpen, onClose, initialData, onSave, readOnly, products }) => {
    const [data, setData] = useState<Partial<RatingLimitSet>>(initialData || { resources: [] });
    const [isResourceModalOpen, setIsResourceModalOpen] = useState(false);
    const [currentResource, setCurrentResource] = useState<Partial<RatingUsageResource> | null>(null);

    useEffect(() => { if (initialData) setData(initialData); else setData({ resources: [] }); }, [initialData, isOpen]);

    if (!isOpen) return null;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (readOnly) return;
        setData(prev => ({ ...prev, [e.target.name]: e.target.type === 'number' ? parseFloat(e.target.value) : e.target.value }));
    }

    const handleSaveResource = (resource: any) => {
        setData(prev => {
            const newResources = [...(prev.resources || [])];
            if (resource.id && newResources.some(r => r.id === resource.id)) {
                const idx = newResources.findIndex(r => r.id === resource.id);
                newResources[idx] = resource;
            } else {
                newResources.push({ ...resource, id: `resrl${Date.now()}` });
            }
            return { ...prev, resources: newResources };
        });
        setIsResourceModalOpen(false);
    }

    const labelClass = "block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1";
    const inputClass = "block w-full text-sm border-slate-300 rounded-md p-2 border focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white";

    return (
        <>
            {isResourceModalOpen && (
                <RatingUsageResourceModal
                    isOpen={isResourceModalOpen}
                    onClose={() => setIsResourceModalOpen(false)}
                    onSave={handleSaveResource}
                    initialData={currentResource}
                    readOnly={readOnly}
                    products={products}
                />
            )}

            <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
                <div className="bg-white dark:bg-slate-800 rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
                    <div className="bg-blue-800 text-white px-4 py-3 flex justify-between items-center rounded-t-lg">
                        <h3 className="font-bold">Rating Limits Set (in Crs)</h3>
                        <button onClick={onClose}><XIcon className="w-4 h-4" /></button>
                    </div>
                    <div className="p-6 space-y-6">
                        <div className="grid grid-cols-3 gap-6">
                            <div><label className={labelClass}>Credit Limit (in Crs) <span className="text-red-500">*</span></label><input type="number" name="creditLimit" value={data.creditLimit || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} /></div>
                            <div><label className={labelClass}>Valid From <span className="text-red-500">*</span></label><input type="date" name="validFrom" value={data.validFrom || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} /></div>
                            <div><label className={labelClass}>Valid To <span className="text-red-500">*</span></label><input type="date" name="validTo" value={data.validTo || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} /></div>
                            <div><label className={labelClass}>Utilized Limit (in Crs)</label><input type="number" name="utilizedLimit" value={data.utilizedLimit || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} /></div>
                            <div><label className={labelClass}>Available Limit (in Crs)</label><input type="number" name="availableLimit" value={data.availableLimit || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} /></div>
                            <div><label className={labelClass}>Available Limit AS On (in Crs)</label><input type="number" name="availableLimitAsOn" value={data.availableLimitAsOn || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} /></div>
                        </div>

                        <div className="border border-slate-300 rounded-md overflow-hidden">
                            <div className="bg-slate-100 dark:bg-slate-700 px-4 py-2 flex justify-between items-center border-b border-slate-300">
                                <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200">Amount Used By Resource</h4>
                                {!readOnly && <div className="flex space-x-1"><button type="button" onClick={() => { setCurrentResource(null); setIsResourceModalOpen(true); }} className="p-1 border bg-white rounded"><PlusIcon className="w-4 h-4" /></button></div>}
                            </div>
                            <table className="w-full text-xs text-left">
                                <thead className="bg-slate-50 dark:bg-slate-800 font-semibold text-slate-600 dark:text-slate-300 border-b">
                                    <tr>
                                        <th className="p-2">Product Code</th>
                                        <th className="p-2">Issue Date</th>
                                        <th className="p-2">Allotment Date</th>
                                        <th className="p-2">Redemption Date</th>
                                        <th className="p-2">Amount</th>
                                        <th className="p-2 w-16 text-center">Edit</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data.resources?.length ? data.resources.map((res, i) => (
                                        <tr key={i} className="border-b">
                                            <td className="p-2">{res.productCode}</td>
                                            <td className="p-2">{res.issueDate}</td>
                                            <td className="p-2">{res.allotmentDate}</td>
                                            <td className="p-2">{res.redemptionDate}</td>
                                            <td className="p-2">{res.amount}</td>
                                            <td className="p-2 text-center text-blue-600 cursor-pointer" onClick={() => { setCurrentResource(res); setIsResourceModalOpen(true); }}>Edit</td>
                                        </tr>
                                    )) : <tr><td colSpan={6} className="p-4 text-center text-slate-500">No records found</td></tr>}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div className="bg-slate-100 dark:bg-slate-700 px-4 py-3 flex justify-end space-x-2 rounded-b-lg">
                        {!readOnly && <button onClick={() => onSave(data)} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm font-medium">Save</button>}
                        <button onClick={onClose} className="px-4 py-2 bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-200 rounded hover:bg-slate-300 dark:hover:bg-slate-500 text-sm font-medium">Cancel</button>
                    </div>
                </div>
            </div>
        </>
    );
};

const RatingUsageResourceModal: React.FC<{ isOpen: boolean, onClose: () => void, onSave: (data: any) => void, initialData?: any, readOnly?: boolean, products: Product[] }> = ({ isOpen, onClose, onSave, initialData, readOnly, products }) => {
    const [data, setData] = useState<any>(initialData || {});
    useEffect(() => { if (initialData) setData(initialData); else setData({}); }, [initialData, isOpen]);
    if (!isOpen) return null;
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (readOnly) return;
        setData((prev: any) => ({ ...prev, [e.target.name]: e.target.type === 'number' ? parseFloat(e.target.value) : e.target.value }));
    }
    const labelClass = "block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1";
    const inputClass = "block w-full text-sm border-slate-300 rounded-md p-2 border focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white";

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-[60] flex justify-center items-center p-4">
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-2xl w-full max-w-2xl">
                <div className="bg-blue-600 text-white px-4 py-3 flex justify-between items-center rounded-t-lg">
                    <h3 className="font-bold">Add / Edit Resource</h3>
                    <button onClick={onClose}><XIcon className="w-4 h-4" /></button>
                </div>
                <div className="p-6 grid grid-cols-2 gap-4">
                    <div>
                        <label className={labelClass}>Product Code <span className="text-red-500">*</span></label>
                        <select name="productCode" value={data.productCode || ''} onChange={handleChange} className={inputClass} disabled={readOnly}>
                            <option value="">Select</option>
                            {products.map(p => <option key={p.id} value={p.productCode}>{p.productCode} - {p.securityName}</option>)}
                        </select>
                    </div>
                    <div><label className={labelClass}>Issue Date</label><input type="date" name="issueDate" value={data.issueDate || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} /></div>
                    <div><label className={labelClass}>Allotment Date</label><input type="date" name="allotmentDate" value={data.allotmentDate || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} /></div>
                    <div><label className={labelClass}>Redemption Date</label><input type="date" name="redemptionDate" value={data.redemptionDate || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} /></div>
                    <div><label className={labelClass}>Amount <span className="text-red-500">*</span></label><input type="number" name="amount" value={data.amount || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} /></div>
                </div>
                <div className="bg-slate-100 dark:bg-slate-700 px-4 py-3 flex justify-end space-x-2 rounded-b-lg">
                    {!readOnly && <button onClick={() => onSave(data)} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm font-medium">Save</button>}
                    <button onClick={onClose} className="px-4 py-2 bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-200 rounded hover:bg-slate-300 dark:hover:bg-slate-500 text-sm font-medium">Cancel</button>
                </div>
            </div>
        </div>
    );
};

type LimitType = 'DTD' | 'BRSR' | 'ResourcePolicy' | 'ISIN' | 'NonEBP' | 'RatingLimit';

const UtilizationBar: React.FC<{ utilized: number; total: number; threshold?: number }> = ({ utilized, total, threshold }) => {
    const percentage = total > 0 ? (utilized / total) * 100 : 0;

    let barColor = 'bg-green-500';
    if (percentage > 90) {
        barColor = 'bg-red-500';
    } else if (percentage > 70) {
        barColor = 'bg-yellow-500';
    }

    return (
        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5">
            <div className={`${barColor} h-2.5 rounded-full`} style={{ width: `${Math.min(percentage, 100)}%` }}></div>
        </div>
    );
};

const StatusBadge: React.FC<{ status: Status | string }> = ({ status }) => {
    const statusClasses: { [key: string]: string } = {
        [Status.ACTIVE]: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
        [Status.INACTIVE]: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
        [Status.EXPIRED]: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
    };
    return <span className={`px-2.5 py-0.5 inline-flex text-xs leading-5 font-semibold rounded-full ${statusClasses[status]}`}>{status}</span>;
}

interface LimitManagementProps {
    counterpartyLimits: CounterpartyLimit[];
    onSaveCounterpartyLimit: (limit: Partial<CounterpartyLimit>) => void;
    brLimits: BRLimit[];
    onSaveBRLimit: (limit: Partial<BRLimit>) => void;
    srLimits: SRLimit[];
    onSaveSRLimit: (limit: Partial<SRLimit>) => void;
    resourcePolicyLimits: ResourcePolicyLimit[];
    onSaveResourcePolicyLimit: (limit: Partial<ResourcePolicyLimit>) => void;
    isinLimits: ISINLimit[];
    onSaveISINLimit: (limit: Partial<ISINLimit>) => void;
    dtdLimits?: DTDLimit[];
    onSaveDTDLimit?: (limit: Partial<DTDLimit>) => void;
    nonEBPLimits: NonEBPLimit[];
    onSaveNonEBPLimit: (limit: Partial<NonEBPLimit>) => void;
    ratingLimitMasters: RatingLimitMaster[];
    onSaveRatingLimitMaster: (limit: Partial<RatingLimitMaster>) => void;
    issuers: Issuer[];
    distributors: Distributor[];
    investors: Investor[];
    products: Product[];
    trustees: Trustee[];
    // Deprecated props, kept for type compatibility
    ratingLimits: any[];
    trusteeLimits: any[];
    ratingAgencies: any[];
    initialTab?: LimitType;
}

const LimitManagement: React.FC<LimitManagementProps> = (props) => {
    const [selectedLimitType, setSelectedLimitType] = useState<LimitType>(props.initialTab || 'ISIN');

    useEffect(() => {
        if (props.initialTab) {
            setSelectedLimitType(props.initialTab);
        }
    }, [props.initialTab]);
    const [isFormVisible, setIsFormVisible] = useState(false);
    const [editingLimit, setEditingLimit] = useState<any | null>(null);
    const [viewMode, setViewMode] = useState(false);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [itemToDelete, setItemToDelete] = useState<any>(null);

    const handleAddNew = () => {
        setEditingLimit(null);
        setViewMode(false);
        setIsFormVisible(true);
    };

    const handleEdit = (limit: any, type: LimitType) => {
        setSelectedLimitType(type);
        setEditingLimit(limit);
        setViewMode(false);
        setIsFormVisible(true);
    };

    const handleView = (limit: any, type: LimitType) => {
        setSelectedLimitType(type);
        setEditingLimit(limit);
        setViewMode(true);
        setIsFormVisible(true);
    };

    const handleDelete = (limit: any) => {
        setItemToDelete(limit);
        setDeleteModalOpen(true);
    };

    const confirmDelete = () => {
        if (itemToDelete) {
            // TODO: Implement actual delete logic
            console.log('Deleting limit:', itemToDelete);
            alert(`Delete limit: ${itemToDelete.id || itemToDelete.resolutionNo || 'Unknown'}`);
        }
        setDeleteModalOpen(false);
        setItemToDelete(null);
    };

    const handleSave = (limitData: any) => {
        if (selectedLimitType === 'DTD' && props.onSaveDTDLimit) {
            // Auto Generate Code logic: NWFL / DTD / Maturity Year (YY.MM.DD) / Incremental Series (01)
            if (!limitData.limitCode && limitData.issuerId && limitData.trusteeId && limitData.maturityDate) {
                const issuer = props.issuers.find(i => i.id === limitData.issuerId);
                const trustee = props.trustees.find(t => t.id === limitData.trusteeId);
                // Assuming Entity Short Name 'NWFL' for Nuvama Wealth Finance. Otherwise derived from name.
                let entityShort = 'NWFL';
                if (issuer && !issuer.name.includes('Finance')) entityShort = 'NWML'; // Example fallback

                // Trustee Short Code
                let trusteeCode = 'DTD';
                if (trustee) {
                    // Try to extract short name or use first word uppercase
                    trusteeCode = trustee.name.split(' ')[0].toUpperCase();
                }

                // Maturity Date YY.MM.DD
                const mDate = new Date(limitData.maturityDate);
                const yy = String(mDate.getFullYear()).slice(-2);
                const mm = String(mDate.getMonth() + 1).padStart(2, '0');
                const dd = String(mDate.getDate()).padStart(2, '0');
                const dateStr = `${yy}.${mm}.${dd}`;

                const prefix = `${entityShort}/${trusteeCode}/${dateStr}/`;

                // Calculate Series
                const existingCount = props.dtdLimits?.filter(d => d.limitCode?.startsWith(prefix)).length || 0;
                const series = String(existingCount + 1).padStart(2, '0');

                limitData.limitCode = `${prefix}${series}`;
            }
            props.onSaveDTDLimit(limitData);
        }
        if (selectedLimitType === 'BRSR' && limitData.resolutionType) props.onSaveSRLimit(limitData)
        else if (selectedLimitType === 'BRSR') props.onSaveBRLimit(limitData);
        if (selectedLimitType === 'ResourcePolicy') props.onSaveResourcePolicyLimit(limitData);
        if (selectedLimitType === 'ISIN') props.onSaveISINLimit(limitData);
        if (selectedLimitType === 'NonEBP') props.onSaveNonEBPLimit(limitData);
        if (selectedLimitType === 'RatingLimit') {
            if (!limitData.agencyCode && limitData.agencyName) {
                const words = limitData.agencyName.trim().split(/\s+/);
                const initials = words.filter((w: string) => w.length > 0).slice(0, 3).map((w: string) => w[0].toUpperCase()).join('');
                const randomNum = Math.floor(1000 + Math.random() * 9000);
                limitData.agencyCode = initials ? `${initials}-${randomNum}` : `AGN-${randomNum}`;
            }
            props.onSaveRatingLimitMaster(limitData);
        }

        setIsFormVisible(false);
        setEditingLimit(null);
    };

    const handleCancel = () => {
        setIsFormVisible(false);
        setEditingLimit(null);
        setViewMode(false);
    };

    const combinedBRSRLimits = useMemo(() => {
        return [
            ...props.brLimits.map(l => ({ ...l, type: 'BR' })),
            ...props.srLimits.map(l => ({ ...l, type: 'SR' }))
        ];
    }, [props.brLimits, props.srLimits]);

    const limitTypeConfig = {
        'ISIN': { title: "ISIN Limit", Icon: ShieldCheckIcon },
        'DTD': { title: "DTD/DOH Limit", Icon: UsersIcon },
        'RatingLimit': { title: "Rating Limit", Icon: ShieldCheckIcon },
        'BRSR': { title: "BR/SR Limit", Icon: DocumentTextIcon },
        'ResourcePolicy': { title: "Resource Policy", Icon: BanknotesIcon },
        'NonEBP': { title: "Non-EBP Limit", Icon: ChartPieIcon },
    };

    const renderContent = () => {
        const tableContainerClass = "bg-white dark:bg-slate-800 rounded-xl shadow-lg flex-1";

        // DTD Special Handling
        if (selectedLimitType === 'DTD') {
            if (isFormVisible) {
                return <DTDLimitForm
                    initialData={editingLimit}
                    onSave={handleSave}
                    onCancel={handleCancel}
                    readOnly={viewMode}
                    issuers={props.issuers}
                    trustees={props.trustees}
                />;
            }
            return <DTDLimitList
                limits={props.dtdLimits || []}
                issuers={props.issuers}
                trustees={props.trustees}
                onEdit={(limit) => handleEdit(limit, 'DTD')}
                onView={(limit) => handleView(limit, 'DTD')}
                onDelete={handleDelete}
                className={tableContainerClass}
            />;
        }

        // Rating Limit Special Handling
        if (selectedLimitType === 'RatingLimit') {
            if (isFormVisible) {
                return <RatingLimitForm
                    initialData={editingLimit}
                    onSave={handleSave}
                    onCancel={handleCancel}
                    readOnly={viewMode}
                    issuers={props.issuers}
                    products={props.products}
                />;
            }
            return <RatingLimitList
                limits={props.ratingLimitMasters}
                issuers={props.issuers}
                onEdit={(limit) => handleEdit(limit, 'RatingLimit')}
                onView={(limit) => handleView(limit, 'RatingLimit')}
                onDelete={handleDelete}
                className={tableContainerClass}
            />;
        }

        // Generic Handling for other limits
        if (isFormVisible) {
            return <LimitForm
                limitType={selectedLimitType}
                initialData={editingLimit}
                onSave={handleSave}
                onCancel={handleCancel}
                {...props}
            />
        }

        switch (selectedLimitType) {
            case 'BRSR':
                return <BRSRTable limits={combinedBRSRLimits} issuers={props.issuers} onView={(limit) => handleView(limit, 'BRSR')} onEdit={(limit) => handleEdit(limit, 'BRSR')} onDelete={handleDelete} className={tableContainerClass} />;
            case 'ResourcePolicy':
                return <ResourcePolicyTable limits={props.resourcePolicyLimits} issuers={props.issuers} onView={(limit) => handleView(limit, 'ResourcePolicy')} onEdit={(limit) => handleEdit(limit, 'ResourcePolicy')} onDelete={handleDelete} className={tableContainerClass} />;
            case 'ISIN':
                return <ISINTable limits={props.isinLimits} onView={(limit) => handleView(limit, 'ISIN')} onEdit={(limit) => handleEdit(limit, 'ISIN')} onDelete={handleDelete} className={tableContainerClass} />;
            case 'NonEBP':
                return <NonEBPTable limits={props.nonEBPLimits} onView={(limit) => handleView(limit, 'NonEBP')} onEdit={(limit) => handleEdit(limit, 'NonEBP')} onDelete={handleDelete} className={tableContainerClass} />;
            default:
                return null;
        }
    }

    return (
        <div className="flex flex-col lg:flex-row gap-6 h-full max-w-full overflow-hidden">
            {/* Left Panel */}
            <div className="w-full lg:w-64 flex-shrink-0 bg-white dark:bg-slate-800 rounded-xl shadow-lg p-4 flex flex-col">
                <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-4 px-2">Limit Types</h2>
                <nav className="space-y-1">
                    {Object.entries(limitTypeConfig).map(([key, { title, Icon }]) => (
                        <button
                            key={key}
                            onClick={() => { setSelectedLimitType(key as LimitType); setIsFormVisible(false); setEditingLimit(null); setViewMode(false); }}
                            className={`w-full flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${selectedLimitType === key ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700'}`}
                        >
                            <Icon className="w-5 h-5 mr-3" />
                            <span>{title}</span>
                        </button>
                    ))}
                </nav>
            </div>

            {/* Main Section */}
            <div className="flex-1 min-w-0 flex flex-col space-y-6">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                    <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100 truncate">{isFormVisible ? (viewMode ? `View ${limitTypeConfig[selectedLimitType].title}` : (editingLimit ? `Edit ${limitTypeConfig[selectedLimitType].title}` : `Add New ${limitTypeConfig[selectedLimitType].title}`)) : `${limitTypeConfig[selectedLimitType].title} Dashboard`}</h1>
                    {!isFormVisible && (
                        <button onClick={handleAddNew} className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 whitespace-nowrap">
                            <PlusIcon className="w-5 h-5 mr-2 -ml-1" />
                            Add New Limit
                        </button>
                    )}
                </div>
                {renderContent()}
            </div>

            {/* Delete Confirmation Modal */}
            <DeleteConfirmationModal
                isOpen={deleteModalOpen}
                onConfirm={confirmDelete}
                onCancel={() => { setDeleteModalOpen(false); setItemToDelete(null); }}
                itemName={itemToDelete?.resolutionNo || itemToDelete?.id || itemToDelete?.type || ''}
            />
        </div>
    );
};

// --- DTD COMPONENTS ---

const DTDLimitList: React.FC<{ limits: DTDLimit[], issuers: Issuer[], trustees: Trustee[], onEdit: (l: DTDLimit) => void, onView: (l: DTDLimit) => void, onDelete: (l: DTDLimit) => void, className?: string }> = ({ limits, issuers, trustees, onEdit, onView, onDelete, className }) => (
    <div className={className}>
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
                <thead className="bg-slate-50 dark:bg-slate-700 text-xs text-slate-700 uppercase dark:text-slate-300">
                    <tr>
                        <th scope="col" className="px-6 py-3 font-semibold tracking-wider">Limit Code</th>
                        <th scope="col" className="px-6 py-3 font-semibold tracking-wider">Trustee</th>
                        <th scope="col" className="px-6 py-3 font-semibold tracking-wider">Issuer</th>
                        <th scope="col" className="px-6 py-3 font-semibold tracking-wider">Security Type</th>
                        <th scope="col" className="px-6 py-3 text-center font-semibold tracking-wider">Status</th>
                        <th scope="col" className="px-6 py-3 text-center font-semibold tracking-wider">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {limits.map((item, index) => {
                        const trustee = trustees.find(t => t.id === item.trusteeId);
                        const issuer = issuers.find(i => i.id === item.issuerId);
                        return (
                            <tr key={item.id} className={`border-b dark:border-slate-700 ${index % 2 === 0 ? 'bg-white dark:bg-slate-800' : 'bg-slate-50 dark:bg-slate-800/50'} hover:bg-slate-100 dark:hover:bg-slate-700`}>
                                <td className="px-6 py-4 font-mono font-semibold text-blue-600 dark:text-blue-400">{item.limitCode || 'N/A'}</td>
                                <td className="px-6 py-4 font-medium text-slate-800 dark:text-slate-200">{trustee?.name || 'N/A'}</td>
                                <td className="px-6 py-4 font-medium text-slate-800 dark:text-slate-200">{issuer?.name || 'N/A'}</td>
                                <td className="px-6 py-4">{item.securityType}</td>
                                <td className="px-6 py-4 text-center"><StatusBadge status={item.status} /></td>
                                <td className="px-6 py-4 text-center">
                                    <div className="flex justify-center space-x-2">
                                        <button onClick={() => onView(item)} className="text-gray-600 hover:text-gray-800 dark:text-gray-400" title="View"><EyeIcon className="w-4 h-4" /></button>
                                        <button onClick={() => onEdit(item)} className="text-blue-600 hover:text-blue-800 dark:text-blue-400" title="Modify"><PencilIcon className="w-4 h-4" /></button>
                                        <button onClick={() => onDelete(item)} className="text-red-600 hover:text-red-800 dark:text-red-400" title="Delete"><TrashIcon className="w-4 h-4" /></button>
                                    </div>
                                </td>
                            </tr>
                        );
                    })}
                    {limits.length === 0 && <tr><td colSpan={6} className="px-6 py-8 text-center">No DTD Limits found.</td></tr>}
                </tbody>
            </table>
        </div>
    </div>
);

const DTDLimitForm: React.FC<{ initialData: Partial<DTDLimit>, onSave: (data: any) => void, onCancel: () => void, readOnly?: boolean, issuers: Issuer[], trustees: Trustee[] }> = ({ initialData, onSave, onCancel, readOnly, issuers, trustees }) => {
    const [formData, setFormData] = useState<Partial<DTDLimit>>(initialData || {
        limitCode: initialData?.limitCode || '',
        allowCgTracking: false,
        allowDohTracking: false,
        allowPledgeDeedTracking: false,
        stopUtilisationTracking: false,
        trusteeDetails: [],
        limitSets: []
    });
    const [isLimitSetModalOpen, setIsLimitSetModalOpen] = useState(false);
    const [currentLimitSet, setCurrentLimitSet] = useState<Partial<DTDLimitSet> | null>(null);
    const [isTrusteeDetailsModalOpen, setIsTrusteeDetailsModalOpen] = useState(false);
    const [isResourceModalOpen, setIsResourceModalOpen] = useState(false);
    const [currentResource, setCurrentResource] = useState<any>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        if (readOnly) return;
        const { name, value, type } = e.target;
        const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
        setFormData(prev => ({ ...prev, [name]: val }));
    };

    const handleSaveLimitSet = (limitSet: Partial<DTDLimitSet>) => {
        setFormData(prev => {
            const newSets = [...(prev.limitSets || [])];
            if (limitSet.id && newSets.some(s => s.id === limitSet.id)) {
                const idx = newSets.findIndex(s => s.id === limitSet.id);
                newSets[idx] = limitSet as DTDLimitSet;
            } else {
                newSets.push({ ...limitSet, id: `ls${Date.now()}`, resources: limitSet.resources || [] } as DTDLimitSet);
            }
            return { ...prev, limitSets: newSets };
        });
        setIsLimitSetModalOpen(false);
    };

    const handleSaveTrusteeDetails = (details: any) => {
        setFormData(prev => {
            const newDetails = [...(prev.trusteeDetails || [])];
            newDetails.push(details);
            return { ...prev, trusteeDetails: newDetails };
        });
        setIsTrusteeDetailsModalOpen(false);
    };

    const inputClass = `block w-full text-sm rounded-md border border-slate-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700/50 dark:border-slate-600 dark:text-white ${readOnly ? 'bg-slate-100 dark:bg-slate-800 cursor-not-allowed' : 'bg-white'}`;

    return (
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg flex flex-col overflow-y-auto max-h-[calc(100vh-12rem)]">
            {isLimitSetModalOpen && (
                <DTDLimitSetModal
                    isOpen={isLimitSetModalOpen}
                    onClose={() => setIsLimitSetModalOpen(false)}
                    onSave={handleSaveLimitSet}
                    initialData={currentLimitSet}
                    readOnly={readOnly}
                />
            )}

            {isTrusteeDetailsModalOpen && (
                <TrusteeDetailsModal
                    isOpen={isTrusteeDetailsModalOpen}
                    onClose={() => setIsTrusteeDetailsModalOpen(false)}
                    onSave={handleSaveTrusteeDetails}
                    readOnly={readOnly}
                />
            )}

            <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
                <h3 className="text-lg font-bold text-orange-500 flex items-center"><span className="mr-2">☰</span> DTD Limits View</h3>
                {readOnly && <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-bold rounded-full">View Only</span>}
            </div>




            <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Debenture Trustee Name <span className="text-red-500">*</span></label>
                    <select name="trusteeId" value={formData.trusteeId || ''} onChange={handleChange} className={inputClass} disabled={readOnly}>
                        <option value="">Select</option>
                        {trustees.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                    </select>
                </div>
                <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Issuer Name <span className="text-red-500">*</span></label>
                    <select name="issuerId" value={formData.issuerId || ''} onChange={handleChange} className={inputClass} disabled={readOnly}>
                        <option value="">Select</option>
                        {issuers.map(i => <option key={i.id} value={i.id}>{i.name}</option>)}
                    </select>
                </div>
                <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Type Of Security <span className="text-red-500">*</span></label>
                    <select name="securityType" value={formData.securityType || ''} onChange={handleChange} className={inputClass} disabled={readOnly}>
                        <option value="">Select</option>
                        <option value="Secured">Secured</option>
                        <option value="Unsecured">Unsecured</option>
                        <option value="Unsecured With CG">Unsecured With CG</option>
                        <option value="Secured with CG">Secured with CG</option>
                        <option value="SecuredASB">SecuredASB</option>
                        <option value="SecuredASBLASBasket">SecuredASBLASBasket</option>
                        <option value="SecuredASBSpecificShares">SecuredASBSpecificShares</option>
                        <option value="SecuredASBNiftyStars">SecuredASBNiftyStars</option>
                        <option value="SecuredwithEAMLShares">SecuredwithEAMLShares</option>
                        <option value="SecuredwithEFILShares">SecuredwithEFILShares</option>
                        <option value="SecuredwithCGandNWMLShares">SecuredwithCGandNWMLShares</option>
                        <option value="SecuredagainstEIYPUnits">SecuredagainstEIYPUnits</option>
                    </select>
                </div>
                <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Security Description</label>
                    <textarea name="securityDescription" value={formData.securityDescription || ''} onChange={handleChange} rows={1} className={inputClass} readOnly={readOnly}></textarea>
                </div>

                <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">DTAA Weblink</label>
                    <textarea name="dtaaWeblink" value={formData.dtaaWeblink || ''} onChange={handleChange} rows={1} className={inputClass} readOnly={readOnly}></textarea>
                </div>
                <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Address <span className="text-red-500">*</span></label>
                    <textarea name="address" value={formData.address || ''} onChange={handleChange} rows={1} className={inputClass} readOnly={readOnly}></textarea>
                </div>
                <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Sys Status <span className="text-red-500">*</span></label>
                    <select name="status" value={formData.status || ''} onChange={handleChange} className={inputClass} disabled={readOnly}>
                        <option value={Status.ACTIVE}>Active</option>
                        <option value={Status.INACTIVE}>Inactive</option>
                    </select>
                </div>
                <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Maturity Date <span className="text-red-500">*</span></label>
                    <input type="date" name="maturityDate" value={formData.maturityDate || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} />
                </div>
                <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Consent Letter Remarks</label>
                    <textarea name="consentLetterRemarks" value={formData.consentLetterRemarks || ''} onChange={handleChange} rows={1} className={inputClass} readOnly={readOnly}></textarea>
                </div>

                <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">DTD Copy Remarks</label>
                    <textarea name="dtdCopyRemarks" value={formData.dtdCopyRemarks || ''} onChange={handleChange} rows={1} className={inputClass} readOnly={readOnly}></textarea>
                </div>
                <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Guarantor Details</label>
                    <input type="text" name="guarantorDetails" value={formData.guarantorDetails || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} />
                </div>
                <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Existing DTD Limit</label>
                    <input type="text" name="existingDtdLimit" value={formData.existingDtdLimit || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} />
                </div>
                <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Security Clause</label>
                    <input type="text" name="securityClause" value={formData.securityClause || ''} onChange={handleChange} className={inputClass} readOnly={readOnly} />
                </div>
            </div>

            <div className="px-6 pb-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {['Upload Consent Letter', 'Upload DTD Copy', 'Flow Chart Monitoring', 'Corp Guarantee Document'].map((label, idx) => (
                    <div key={idx} className={`flex items-center border rounded-md px-3 py-2 ${readOnly ? 'bg-slate-100' : 'bg-slate-50'}`}>
                        <span className="flex-1 text-sm text-slate-500 truncate">{label}...</span>
                        <div className="flex items-center space-x-2">
                            <button className="text-slate-400 hover:text-blue-600 transition-colors" title="Download">
                                <DownloadIcon className="w-4 h-4" />
                            </button>
                            {!readOnly && <button className="text-amber-400 hover:text-amber-600 transition-colors" title="Upload"><UploadIcon className="w-4 h-4" /></button>}
                        </div>
                    </div>
                ))}
            </div>

            {/* Toggles */}
            <div className="px-6 pb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { name: 'allowCgTracking', label: 'Allow CG Tracking' },
                    { name: 'allowDohTracking', label: 'Allow DOH Tracking' },
                    { name: 'allowPledgeDeedTracking', label: 'Allow Pledge Deed Tracking' },
                    { name: 'stopUtilisationTracking', label: 'Stop Utilisation Tracking' }
                ].map(toggle => (
                    <div key={toggle.name} className="flex items-center">
                        <label htmlFor={toggle.name} className="text-sm text-slate-700 dark:text-slate-300 mr-2">{toggle.label}</label>
                        <input type="checkbox" id={toggle.name} name={toggle.name} checked={(formData as any)[toggle.name] || false} onChange={handleChange} className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" disabled={readOnly} />
                    </div>
                ))}
            </div>

            {/* Sub-tables */}
            <div className="px-6 pb-6 space-y-6">
                {/* Trustee Details */}
                <div className="border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
                    <div className="bg-slate-50 dark:bg-slate-700/50 px-4 py-2 flex justify-between items-center">
                        <h4 className="font-bold text-sm text-slate-700 dark:text-slate-200">Debenture Trustee Details</h4>
                        <div className="flex space-x-2">
                            {!readOnly && <button type="button" onClick={() => setIsTrusteeDetailsModalOpen(true)} className="p-1 border rounded bg-white hover:bg-slate-100"><PlusIcon className="w-4 h-4" /></button>}
                        </div>
                    </div>
                    <table className="w-full text-xs text-left">
                        <thead className="bg-slate-100 dark:bg-slate-800 font-semibold text-slate-600 dark:text-slate-300 border-b">
                            <tr>
                                <th className="p-2">DTD Date</th>
                                <th className="p-2">DT Agreement Date</th>
                                <th className="p-2">Consent Letter Date</th>
                                <th className="p-2">Consent Letter Referenceno</th>
                                <th className="p-2">Acceptance Fees</th>
                                <th className="p-2">Annual Service Charges</th>
                                <th className="p-2">Edit</th>
                            </tr>
                        </thead>
                        <tbody>
                            {formData.trusteeDetails?.map((item, idx) => (
                                <tr key={idx} className="border-b dark:border-slate-700">
                                    <td className="p-2">{item.dtdDate}</td>
                                    <td className="p-2">{item.dtAgreementDate}</td>
                                    <td className="p-2">{item.consentLetterDate}</td>
                                    <td className="p-2">{item.consentLetterRefNo}</td>
                                    <td className="p-2">{item.acceptanceFees}</td>
                                    <td className="p-2">{item.annualServiceCharges}</td>
                                    <td className="p-2 text-blue-600 cursor-pointer">Edit</td>
                                </tr>
                            ))}
                            {!formData.trusteeDetails?.length && <tr><td colSpan={7} className="p-4 text-center text-slate-400">No records found</td></tr>}
                        </tbody>
                    </table>
                </div>

                {/* DTD Limit Set */}
                <div className="border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
                    <div className="bg-slate-50 dark:bg-slate-700/50 px-4 py-2 flex justify-between items-center">
                        <h4 className="font-bold text-sm text-slate-700 dark:text-slate-200">DTD Limit Set (in Crs)</h4>
                        <div className="flex space-x-2">
                            {!readOnly && <button type="button" onClick={() => { setCurrentLimitSet({}); setIsLimitSetModalOpen(true); }} className="p-1 border rounded bg-white hover:bg-slate-100"><PlusIcon className="w-4 h-4" /></button>}
                        </div>
                    </div>
                    <table className="w-full text-xs text-left">
                        <thead className="bg-slate-100 dark:bg-slate-800 font-semibold text-slate-600 dark:text-slate-300 border-b">
                            <tr>
                                <th className="p-2">Amount of DTD(in Crs)</th>
                                <th className="p-2">Resource Details</th>
                                <th className="p-2">Amount Used By Resource</th>
                                <th className="p-2">Security Cover Multiple</th>
                                <th className="p-2">Security for DTD</th>
                                <th className="p-2">Utilized DTD Limit</th>
                                <th className="p-2">Available DTD Limit</th>
                                <th className="p-2">Available DTD Limit As On Today</th>
                                <th className="p-2">Edit</th>
                            </tr>
                        </thead>
                        <tbody>
                            {formData.limitSets?.map((item, idx) => (
                                <tr key={idx} className="border-b dark:border-slate-700">
                                    <td className="p-2">{item.amount}</td>
                                    <td className="p-2">-</td>
                                    <td className="p-2">-</td>
                                    <td className="p-2">{item.securityCoverMultiple}</td>
                                    <td className="p-2">{item.securityForDtd}</td>
                                    <td className="p-2">{item.utilizedLimit}</td>
                                    <td className="p-2">{item.availableLimit}</td>
                                    <td className="p-2">{item.availableLimitToday}</td>
                                    <td className="p-2 text-blue-600 cursor-pointer" onClick={() => { setCurrentLimitSet(item); setIsLimitSetModalOpen(true); }}>Edit</td>
                                </tr>
                            ))}
                            {!formData.limitSets?.length && <tr><td colSpan={9} className="p-4 text-center text-slate-400">No records found</td></tr>}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="px-6 py-4 bg-slate-50 dark:bg-slate-700/50 flex justify-end space-x-3 rounded-b-xl mt-auto">
                <button type="button" onClick={onCancel} className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md shadow-sm hover:bg-slate-50">Back</button>
                {!readOnly && <button type="button" onClick={() => {
                    const dataToSave = { ...formData };
                    if (!dataToSave.limitCode) {
                        // Generate unique code: DTD-YYYYMMDD-###
                        const today = new Date();
                        const dateStr = today.toISOString().split('T')[0].replace(/-/g, '');
                        const randomNum = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
                        dataToSave.limitCode = `DTD-${dateStr}-${randomNum}`;
                    }
                    onSave(dataToSave);
                }} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700">Save</button>}
            </div>
        </div>
    );
};

const TrusteeDetailsModal: React.FC<{ isOpen: boolean, onClose: () => void, onSave: (data: any) => void, readOnly?: boolean }> = ({ isOpen, onClose, onSave, readOnly }) => {
    const [data, setData] = useState<any>({});

    if (!isOpen) return null;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (readOnly) return;
        setData((prev: any) => ({ ...prev, [e.target.name]: e.target.type === 'number' ? parseFloat(e.target.value) : e.target.value }));
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-2xl w-full max-w-2xl">
                <div className="bg-blue-600 text-white px-4 py-3 flex justify-between items-center rounded-t-lg">
                    <h3 className="font-bold">Add Trustee Details</h3>
                    <button onClick={onClose}><XIcon className="w-4 h-4" /></button>
                </div>
                <div className="p-6 grid grid-cols-2 gap-4">
                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">DTD Date</label><input type="date" name="dtdDate" onChange={handleChange} className="block w-full text-sm border-slate-300 rounded-md p-2 border" /></div>
                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">DT Agreement Date</label><input type="date" name="dtAgreementDate" onChange={handleChange} className="block w-full text-sm border-slate-300 rounded-md p-2 border" /></div>
                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Consent Letter Date</label><input type="date" name="consentLetterDate" onChange={handleChange} className="block w-full text-sm border-slate-300 rounded-md p-2 border" /></div>
                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Consent Letter Ref No</label><input type="text" name="consentLetterRefNo" onChange={handleChange} className="block w-full text-sm border-slate-300 rounded-md p-2 border" /></div>
                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Acceptance Fees</label><input type="number" name="acceptanceFees" onChange={handleChange} className="block w-full text-sm border-slate-300 rounded-md p-2 border" /></div>
                    <div><label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Annual Service Charges</label><input type="number" name="annualServiceCharges" onChange={handleChange} className="block w-full text-sm border-slate-300 rounded-md p-2 border" /></div>
                </div>
                <div className="bg-slate-100 px-4 py-3 flex justify-end space-x-2 rounded-b-lg">
                    <button onClick={() => onSave(data)} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Save</button>
                    <button onClick={onClose} className="px-4 py-2 bg-slate-200 text-slate-700 rounded hover:bg-slate-300">Cancel</button>
                </div>
            </div>
        </div>
    );
};

const DTDLimitSetModal: React.FC<{ isOpen: boolean, onClose: () => void, initialData: Partial<DTDLimitSet> | null, onSave: (data: Partial<DTDLimitSet>) => void, readOnly?: boolean }> = ({ isOpen, onClose, initialData, onSave, readOnly }) => {
    const [data, setData] = useState(initialData || { resources: [] });
    const [isResourceModalOpen, setIsResourceModalOpen] = useState(false);
    const [currentResource, setCurrentResource] = useState<any>(null);

    if (!isOpen) return null;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (readOnly) return;
        setData(prev => ({ ...prev, [e.target.name]: e.target.type === 'number' ? parseFloat(e.target.value) : e.target.value }));
    }

    const handleSaveResource = (resource: any) => {
        setData(prev => {
            const newResources = [...(prev.resources || [])];
            if (resource.id && newResources.some(r => r.id === resource.id)) {
                const idx = newResources.findIndex(r => r.id === resource.id);
                newResources[idx] = resource;
            } else {
                newResources.push({ ...resource, id: `res${Date.now()}` });
            }
            return { ...prev, resources: newResources };
        });
        setIsResourceModalOpen(false);
    }

    return (
        <>
            {/* Resource Modal */}
            {isResourceModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-[60] flex justify-center items-center p-4">
                    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-2xl w-full max-w-2xl">
                        <div className="bg-blue-600 text-white px-4 py-3 flex justify-between items-center rounded-t-lg">
                            <h3 className="font-bold">Add Resource</h3>
                            <button onClick={() => setIsResourceModalOpen(false)}><XIcon className="w-4 h-4" /></button>
                        </div>
                        <div className="p-6">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Product Code <span className="text-red-500">*</span></label>
                                    <input type="text" name="productCode" defaultValue={currentResource?.productCode || ''} className="block w-full text-sm border-slate-300 rounded-md p-2 border" placeholder="Product Code" />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Issue Date</label>
                                    <input type="date" name="issueDate" defaultValue={currentResource?.issueDate || ''} className="block w-full text-sm border-slate-300 rounded-md p-2 border" />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Allotment Date</label>
                                    <input type="date" name="allotmentDate" defaultValue={currentResource?.allotmentDate || ''} className="block w-full text-sm border-slate-300 rounded-md p-2 border" />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Redemption Date</label>
                                    <input type="date" name="redemptionDate" defaultValue={currentResource?.redemptionDate || ''} className="block w-full text-sm border-slate-300 rounded-md p-2 border" />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Amount <span className="text-red-500">*</span></label>
                                    <input type="number" name="amount" defaultValue={currentResource?.amount || ''} className="block w-full text-sm border-slate-300 rounded-md p-2 border" placeholder="Amount" />
                                </div>
                            </div>
                            <div className="flex justify-end space-x-3 mt-6">
                                <button onClick={() => setIsResourceModalOpen(false)} className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50">Cancel</button>
                                <button onClick={(e) => {
                                    const form = (e.target as HTMLElement).closest('.p-6')?.querySelector('input[name="productCode"]')?.closest('.p-6');
                                    if (form) {
                                        const inputs = form.querySelectorAll('input');
                                        const resource: any = { id: currentResource?.id };
                                        inputs.forEach((input: HTMLInputElement) => {
                                            if (input.name) resource[input.name] = input.value;
                                        });
                                        handleSaveResource(resource);
                                    }
                                }} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">Save</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
                <div className="bg-white dark:bg-slate-800 rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
                    <div className="bg-blue-800 text-white px-4 py-3 flex justify-between items-center rounded-t-lg">
                        <h3 className="font-bold">DTD Limits Set (in Crs)</h3>
                        <button onClick={onClose}><XIcon className="w-4 h-4" /></button>
                    </div>
                    <div className="p-6 space-y-6">
                        <div className="grid grid-cols-3 gap-6">
                            <div>
                                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Amount of DTD (in Crs) <span className="text-red-500">*</span></label>
                                <input type="number" name="amount" value={data.amount || ''} onChange={handleChange} className="block w-full text-sm border-slate-300 rounded-md p-2 border" placeholder="Amount" readOnly={readOnly} />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Security Cover Multiple <span className="text-red-500">*</span></label>
                                <input type="number" name="securityCoverMultiple" value={data.securityCoverMultiple || ''} onChange={handleChange} className="block w-full text-sm border-slate-300 rounded-md p-2 border" readOnly={readOnly} />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Security for DTD (in Crs) <span className="text-red-500">*</span></label>
                                <input type="number" name="securityForDtd" value={data.securityForDtd || ''} onChange={handleChange} className="block w-full text-sm border-slate-300 rounded-md p-2 border" readOnly={readOnly} />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Utilized DTD Limit (in Crs)</label>
                                <input type="number" name="utilizedLimit" value={data.utilizedLimit || ''} onChange={handleChange} className="block w-full text-sm border-slate-300 rounded-md p-2 border" readOnly={readOnly} />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Availble DTD Limit (in Crs)</label>
                                <input type="number" name="availableLimit" value={data.availableLimit || ''} onChange={handleChange} className="block w-full text-sm border-slate-300 rounded-md p-2 border" readOnly={readOnly} />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Availble DTD Limit as on Today (in Cr...</label>
                                <input type="number" name="availableLimitToday" value={data.availableLimitToday || ''} onChange={handleChange} className="block w-full text-sm border-slate-300 rounded-md p-2 border" readOnly={readOnly} />
                            </div>
                        </div>

                        <div className="border border-slate-300 rounded-md overflow-hidden">
                            <div className="bg-slate-100 px-4 py-2 flex justify-between items-center border-b border-slate-300">
                                <h4 className="font-bold text-sm text-slate-800">Amount Used By Resource</h4>
                                {!readOnly && <div className="flex space-x-1"><button type="button" onClick={() => { setCurrentResource(null); setIsResourceModalOpen(true); }} className="p-1 border bg-white rounded"><PlusIcon className="w-4 h-4" /></button><button className="p-1 border bg-white rounded"><span className="font-bold text-xs">-</span></button></div>}
                            </div>
                            <table className="w-full text-xs text-left">
                                <thead className="bg-slate-50 font-semibold text-slate-600 border-b">
                                    <tr>
                                        <th className="p-2">Product Code</th>
                                        <th className="p-2">Issue Date</th>
                                        <th className="p-2">Allotment Date</th>
                                        <th className="p-2">Redemption Date</th>
                                        <th className="p-2">Amount</th>
                                        <th className="p-2">Edit</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data.resources?.length ? data.resources.map((res, i) => (
                                        <tr key={i} className="border-b">
                                            <td className="p-2">{res.productCode}</td>
                                            <td className="p-2">{res.issueDate}</td>
                                            <td className="p-2">{res.allotmentDate}</td>
                                            <td className="p-2">{res.redemptionDate}</td>
                                            <td className="p-2">{res.amount}</td>
                                            <td className="p-2">Edit</td>
                                        </tr>
                                    )) : <tr><td colSpan={6} className="p-4 text-center text-slate-500">No records found</td></tr>}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div className="bg-slate-100 px-4 py-3 flex justify-end space-x-2 rounded-b-lg">
                        {!readOnly && <button onClick={() => onSave(data)} className="p-2 bg-blue-500 text-white rounded hover:bg-blue-600"><DocumentTextIcon className="w-4 h-4" /></button>}
                        <button onClick={onClose} className="p-2 bg-blue-900 text-white rounded hover:bg-blue-800"><XIcon className="w-4 h-4" /></button>
                    </div>
                </div>
            </div>

        </>
    );
}

// Sub-components for each limit type view
const BRSRTable: React.FC<{ limits: any[], issuers: Issuer[], onView: (l: any) => void, onEdit: (l: any) => void, onDelete: (l: any) => void, className?: string }> = ({ limits, issuers, onView, onEdit, onDelete, className }) => (
    <div className={className}>
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
                <thead className="text-xs text-slate-700 uppercase bg-slate-50 dark:bg-slate-700 dark:text-slate-300">
                    <tr>
                        <th className="px-6 py-3 font-semibold tracking-wider">Resolution No.</th>
                        <th className="px-6 py-3 font-semibold tracking-wider">Type</th>
                        <th className="px-6 py-3 font-semibold tracking-wider">Issuer</th>
                        <th className="px-6 py-3 font-semibold tracking-wider">Approved Amt (Cr)</th>
                        <th className="px-6 py-3 font-semibold tracking-wider min-w-[150px]">Utilization</th>
                        <th className="px-6 py-3 font-semibold tracking-wider">Valid Till</th>
                        <th className="px-6 py-3 font-semibold tracking-wider">Status</th>
                        <th className="px-6 py-3 font-semibold tracking-wider text-center">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {limits.map((item, index) => (
                        <tr key={item.id} className={`border-b dark:border-slate-700 ${index % 2 === 0 ? 'bg-white dark:bg-slate-800' : 'bg-slate-50 dark:bg-slate-800/50'} hover:bg-slate-100 dark:hover:bg-slate-700`}>
                            <td className="px-6 py-4 font-medium text-slate-800 dark:text-slate-200 whitespace-nowrap">{item.resolutionNo}</td>
                            <td className="px-6 py-4"><span className={`font-bold text-xs px-2 py-1 rounded-full ${item.type === 'SR' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300' : 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'}`}>{item.type}</span></td>
                            <td className="px-6 py-4">{issuers.find(i => i.id === item.issuerId)?.name}</td>
                            <td className="px-6 py-4">₹{item.approvedAmount}</td>
                            <td className="px-6 py-4"><UtilizationBar utilized={item.utilizedAmount} total={item.approvedAmount} /></td>
                            <td className="px-6 py-4">{item.validTill}</td>
                            <td className="px-6 py-4"><StatusBadge status={item.status} /></td>
                            <td className="px-6 py-4 text-center space-x-3">
                                <button onClick={() => onView(item)} className="text-gray-600 hover:text-gray-800 dark:text-gray-400" title="View"><EyeIcon className="w-4 h-4" /></button>
                                <button onClick={() => onEdit(item)} className="text-blue-600 hover:text-blue-800 dark:text-blue-400" title="Modify"><PencilIcon className="w-4 h-4" /></button>
                                <button onClick={() => onDelete(item)} className="text-red-600 hover:text-red-800 dark:text-red-400" title="Delete"><TrashIcon className="w-4 h-4" /></button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
);

const ResourcePolicyTable: React.FC<{ limits: ResourcePolicyLimit[], issuers: Issuer[], onView: (l: ResourcePolicyLimit) => void, onEdit: (l: ResourcePolicyLimit) => void, onDelete: (l: ResourcePolicyLimit) => void, className?: string }> = ({ limits, issuers, onView, onEdit, onDelete, className }) => (
    <div className={className}>
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
                <thead className="text-xs text-slate-700 uppercase bg-slate-50 dark:bg-slate-700 dark:text-slate-300">
                    <tr>
                        <th className="px-6 py-3 font-semibold tracking-wider">NBFC Name</th>
                        <th className="px-6 py-3 font-semibold tracking-wider">Policy Amount (Cr)</th>
                        <th className="px-6 py-3 font-semibold tracking-wider min-w-[150px]">Utilization</th>
                        <th className="px-6 py-3 font-semibold tracking-wider">Expiry</th>
                        <th className="px-6 py-3 font-semibold tracking-wider">Status</th>
                        <th className="px-6 py-3 font-semibold tracking-wider text-center">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {limits.map((item, index) => (
                        <tr key={item.id} className={`border-b dark:border-slate-700 ${index % 2 === 0 ? 'bg-white dark:bg-slate-800' : 'bg-slate-50 dark:bg-slate-800/50'} hover:bg-slate-100 dark:hover:bg-slate-700`}>
                            <td className="px-6 py-4 font-medium text-slate-800 dark:text-slate-200 whitespace-nowrap">{issuers.find(i => i.id === item.nbfcId)?.name}</td>
                            <td className="px-6 py-4">₹{item.policyAmount}</td>
                            <td className="px-6 py-4"><UtilizationBar utilized={item.utilizedAmount} total={item.policyAmount} /></td>
                            <td className="px-6 py-4">{item.expiryDate}</td>
                            <td className="px-6 py-4"><StatusBadge status={item.status} /></td>
                            <td className="px-6 py-4 text-center space-x-3">
                                <button onClick={() => onView(item)} className="text-gray-600 hover:text-gray-800 dark:text-gray-400" title="View"><EyeIcon className="w-4 h-4" /></button>
                                <button onClick={() => onEdit(item)} className="text-blue-600 hover:text-blue-800 dark:text-blue-400" title="Modify"><PencilIcon className="w-4 h-4" /></button>
                                <button onClick={() => onDelete(item)} className="text-red-600 hover:text-red-800 dark:text-red-400" title="Delete"><TrashIcon className="w-4 h-4" /></button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
);

const ISINTable: React.FC<{ limits: ISINLimit[], onView: (l: ISINLimit) => void, onEdit: (l: ISINLimit) => void, onDelete: (l: ISINLimit) => void, className?: string }> = ({ limits, onView, onEdit, onDelete, className }) => (
    <div className={className}>
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
                <thead className="text-xs text-slate-700 uppercase bg-slate-50 dark:bg-slate-700 dark:text-slate-300">
                    <tr>
                        <th className="px-6 py-3 font-semibold tracking-wider">ISIN Type</th>
                        <th className="px-6 py-3 font-semibold tracking-wider">Financial Year</th>
                        <th className="px-6 py-3 font-semibold tracking-wider">Max Allowed</th>
                        <th className="px-6 py-3 font-semibold tracking-wider min-w-[150px]">Utilization</th>
                        <th className="px-6 py-3 font-semibold tracking-wider">Status</th>
                        <th className="px-6 py-3 font-semibold tracking-wider text-center">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {limits.map((item, index) => (
                        <tr key={item.id} className={`border-b dark:border-slate-700 ${index % 2 === 0 ? 'bg-white dark:bg-slate-800' : 'bg-slate-50 dark:bg-slate-800/50'} hover:bg-slate-100 dark:hover:bg-slate-700`}>
                            <td className="px-6 py-4 font-medium text-slate-800 dark:text-slate-200 whitespace-nowrap">{item.type || 'N/A'}</td>
                            <td className="px-6 py-4 text-slate-600 dark:text-slate-400">{item.financialYear || '-'}</td>
                            <td className="px-6 py-4 text-slate-600 dark:text-slate-400 font-medium">{item.maxAllowed || 0}</td>
                            <td className="px-6 py-4"><UtilizationBar utilized={item.utilized || 0} total={item.maxAllowed || 0} /></td>
                            <td className="px-6 py-4"><StatusBadge status={item.status} /></td>
                            <td className="px-6 py-4 text-center space-x-3">
                                <button onClick={() => onView(item)} className="text-gray-600 hover:text-gray-800 dark:text-gray-400" title="View"><EyeIcon className="w-4 h-4" /></button>
                                <button onClick={() => onEdit(item)} className="text-blue-600 hover:text-blue-800 dark:text-blue-400" title="Modify"><PencilIcon className="w-4 h-4" /></button>
                                <button onClick={() => onDelete(item)} className="text-red-600 hover:text-red-800 dark:text-red-400" title="Delete"><TrashIcon className="w-4 h-4" /></button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
);

const NonEBPTable: React.FC<{ limits: any[], onView: (l: any) => void, onEdit: (l: any) => void, onDelete: (l: any) => void, className?: string }> = ({ limits, onView, onEdit, onDelete, className }) => (
    <div className={className}>
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
                <thead className="bg-slate-50 dark:bg-slate-700 text-xs text-slate-700 uppercase dark:text-slate-300">
                    <tr>
                        <th scope="col" className="px-4 py-3 font-semibold tracking-wider min-w-[180px]">Issuer Name</th>
                        <th scope="col" className="px-4 py-3 font-semibold tracking-wider min-w-[150px]">Type Of Debenture</th>
                        <th scope="col" className="px-4 py-3 font-semibold tracking-wider w-24">Existing Redeems</th>
                        <th scope="col" className="px-4 py-3 font-semibold tracking-wider w-28">Financial Year</th>
                        <th scope="col" className="px-4 py-3 font-semibold tracking-wider w-24 text-right">Amount (Cr)</th>
                        <th scope="col" className="px-4 py-3 font-semibold tracking-wider w-24 text-right">Utilized (Cr)</th>
                        <th scope="col" className="px-4 py-3 font-semibold tracking-wider w-24 text-right">Balance (Cr)</th>
                        <th scope="col" className="px-4 py-3 font-semibold tracking-wider w-24 text-center">Status</th>
                        <th scope="col" className="px-4 py-3 font-semibold tracking-wider w-28 text-center">Actions</th>
                    </tr>
                </thead>
                <tbody className="bg-white dark:bg-slate-800 divide-y divide-slate-200 dark:divide-slate-700">
                    {limits.length === 0 ? (
                        <tr>
                            <td colSpan={9} className="px-6 py-8 text-center text-slate-500 dark:text-slate-400">
                                No Non-EBP limits found. Click "Add New Limit" to create one.
                            </td>
                        </tr>
                    ) : (
                        limits.map((item) => (
                            <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50">
                                <td className="px-4 py-3 text-slate-900 dark:text-slate-100 font-medium">{item.issuerName}</td>
                                <td className="px-4 py-3">{item.typeOfDebenture}</td>
                                <td className="px-4 py-3">{item.existingRedeems}</td>
                                <td className="px-4 py-3">{item.financialYear}</td>
                                <td className="px-4 py-3 text-right font-medium">₹{item.amount}</td>
                                <td className="px-4 py-3 text-right">₹{item.utilized}</td>
                                <td className="px-4 py-3 text-right">₹{item.balance}</td>
                                <td className="px-4 py-3 text-center"><StatusBadge status={item.status} /></td>
                                <td className="px-4 py-3">
                                    <div className="flex items-center justify-center space-x-2">
                                        <button onClick={() => onView(item)} className="text-gray-600 hover:text-gray-800 dark:text-gray-400" title="View"><EyeIcon className="w-4 h-4" /></button>
                                        <button onClick={() => onEdit(item)} className="text-blue-600 hover:text-blue-800 dark:text-blue-400" title="Modify"><PencilIcon className="w-4 h-4" /></button>
                                        <button onClick={() => onDelete(item)} className="text-red-600 hover:text-red-800 dark:text-red-400" title="Delete"><TrashIcon className="w-4 h-4" /></button>
                                    </div>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    </div>
);

// Form Component
type FieldConfig = { name: string; label: string; type: 'text' | 'number' | 'select' | 'date' | 'toggle'; options?: { value: string, label: string }[]; required?: boolean; fullWidth?: boolean; }

const LimitForm: React.FC<{ limitType: LimitType, initialData: any, onSave: (data: any) => void, onCancel: () => void } & Omit<LimitManagementProps, 'ratingLimits' | 'trusteeLimits' | 'counterpartyLimits' | 'brLimits' | 'srLimits' | 'onSaveRatingLimit' | 'onSaveTrusteeLimit' | 'onSaveCounterpartyLimit' | 'onSaveBRLimit' | 'onSaveSRLimit' | 'resourcePolicyLimits' | 'isinLimits' | 'onSaveResourcePolicyLimit' | 'onSaveISINLimit' | 'dtdLimits' | 'onSaveDTDLimit'>> = ({ limitType, initialData, onSave, onCancel, ...props }) => {
    const [formData, setFormData] = useState(initialData || {});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        const isCheckbox = type === 'checkbox';
        const checked = (e.target as HTMLInputElement).checked;
        setFormData((prev: any) => ({ ...prev, [name]: isCheckbox ? checked : value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };

    const formFields: Record<Exclude<LimitType, 'DTD' | 'RatingLimit'>, FieldConfig[]> = {
        BRSR: [
            { name: 'resolutionNo', label: 'Resolution No.', type: 'text', required: true },
            { name: 'type', label: 'Resolution Type', type: 'select', options: [{ value: 'BR', label: 'Board Resolution (BR)' }, { value: 'SR', label: 'Special Resolution (SR)' }] },
            { name: 'issuerId', label: 'Issuer', type: 'select', options: props.issuers.map(i => ({ value: i.id, label: i.name })), required: true },
            { name: 'approvedAmount', label: 'Approved Amount (Cr)', type: 'number', required: true },
            { name: 'validFrom', label: 'Valid From', type: 'date', required: true },
            { name: 'validTill', label: 'Valid Till', type: 'date', required: true },
            { name: 'status', label: 'Status', type: 'select', options: Object.values(Status).map(s => ({ value: s, label: s })), required: true },
        ],
        ResourcePolicy: [
            { name: 'nbfcId', label: 'NBFC Name', type: 'select', options: props.issuers.filter(i => i.type === 'NBFC').map(i => ({ value: i.id, label: i.name })), required: true, fullWidth: true },
            { name: 'policyAmount', label: 'Policy Amount (Cr)', type: 'number', required: true },
            { name: 'effectiveDate', label: 'Effective Date', type: 'date', required: true },
            { name: 'expiryDate', label: 'Expiry Date', type: 'date', required: true },
            { name: 'status', label: 'Status', type: 'select', options: Object.values(Status).map(s => ({ value: s, label: s })), required: true },
        ],
        ISIN: [
            { name: 'type', label: 'ISIN Type', type: 'select', options: [{ value: 'MLD', label: 'MLD' }, { value: 'NCD', label: 'NCD' }], required: true },
            { name: 'financialYear', label: 'Financial Year', type: 'date', required: true },
            { name: 'maxAllowed', label: 'Max Allowed', type: 'number', required: true },
            { name: 'status', label: 'Status', type: 'select', options: Object.values(Status).map(s => ({ value: s, label: s })), required: true },
        ],
        NonEBP: [
            { name: 'issuerName', label: 'Issuer Name', type: 'select', options: props.issuers.filter(i => !i.name.includes('Global Corp')).map(i => ({ value: i.name, label: i.name })), required: true },
            {
                name: 'typeOfDebenture', label: 'Type Of Debenture', type: 'select', options: [
                    { value: 'Nonconvertibledebenture', label: 'Nonconvertibledebenture' },
                    { value: 'Convertible', label: 'Convertible' }
                ], required: true
            },
            {
                name: 'existingRedeems', label: 'Existing Redeems', type: 'select', options: [
                    { value: 'NonEBP', label: 'NonEBP' },
                    { value: 'EBP', label: 'EBP' }
                ], required: true
            },
            { name: 'financialYear', label: 'Financial Year', type: 'date', required: true },
            { name: 'amount', label: 'Amount (in crs)', type: 'number', required: true },
            { name: 'utilized', label: 'Utilized (in crs)', type: 'number', required: true },
            { name: 'balance', label: 'Balance (in crs)', type: 'number', required: false },
        ]
    };

    const renderInput = (field: FieldConfig) => {
        const commonClasses = "mt-1 block w-full text-sm rounded-md border border-slate-300 bg-white focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700/50 dark:border-slate-600 dark:placeholder-slate-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500";
        if (field.type === 'select') {
            return (
                <select name={field.name} value={formData[field.name] || ''} onChange={handleChange} required={field.required} className={commonClasses}>
                    <option value="">Select an option</option>
                    {field.options?.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                </select>
            )
        }
        return <input type={field.type} name={field.name} value={formData[field.name] || ''} onChange={handleChange} required={field.required} className={commonClasses} />
    }

    if (limitType === 'DTD' || limitType === 'RatingLimit') return null; // Handled by specialized forms

    return (
        <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 rounded-xl shadow-lg flex-1 flex flex-col">
            <div className="p-6 flex-1">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {(formFields[limitType as Exclude<LimitType, 'DTD'>] || []).map(field => (
                        <div key={field.name} className={field.fullWidth ? 'md:col-span-2' : ''}>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">{field.label}</label>
                            {renderInput(field)}
                        </div>
                    ))}
                </div>
            </div>
            <div className="px-6 py-4 bg-slate-50 dark:bg-slate-700/50 flex justify-end space-x-3 rounded-b-xl">
                <button type="button" onClick={onCancel} className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md shadow-sm hover:bg-slate-50 dark:bg-slate-600 dark:text-slate-200 dark:border-slate-500 dark:hover:bg-slate-500">
                    Cancel
                </button>
                <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700">
                    Save Changes
                </button>
            </div>
        </form>
    );
};

export default LimitManagement;
