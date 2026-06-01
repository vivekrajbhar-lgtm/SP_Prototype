import React, { useState, useEffect } from 'react';
import { EmailTemplate, HolidayCalendar, RiskReport, CircuitLimitRevision, ExternalProductMapping, DebentureTrusteeMaster, RatingAgencyMaster, ApproverMaster, ApproverLevel, Issuer, FloorCeilingRate, UnderlyingAsset, ISINMapping, Product } from '../../types';
import { UploadIcon, PlusIcon, TrashIcon, EyeIcon, DownloadIcon, XIcon } from '../icons';
import { DeleteConfirmationModal } from './DeleteConfirmationModal';

const inputClass = "block w-full text-sm rounded-md border border-slate-300 bg-white focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white p-2";
const labelClass = "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1";
const btnClass = "px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-medium";

// --- Email Template Master Removed ---

// --- Holiday Calendar Master Form ---
export const HolidayCalendarForm: React.FC<{
    entity: Partial<HolidayCalendar>;
    onSave: (d: Partial<HolidayCalendar>) => void;
    onCancel: () => void;
    readOnly?: boolean;
}> = ({ entity, onSave, onCancel, readOnly }) => {
    const [form, setForm] = useState<Partial<HolidayCalendar>>(entity || { calendarYears: [] });
    const [year, setYear] = useState('');
    const [holidays, setHolidays] = useState('');

    useEffect(() => {
        setForm(entity || { calendarYears: [] });
    }, [entity]);

    const handleAddYear = () => {
        if (year && holidays) {
            setForm({ ...form, calendarYears: [...(form.calendarYears || []), { year, holidays }] });
            setYear(''); setHolidays('');
        }
    };

    const handleRemoveYear = (idx: number) => {
        const newYears = [...(form.calendarYears || [])];
        newYears.splice(idx, 1);
        setForm({ ...form, calendarYears: newYears });
    };

    return (
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-6 border-b pb-4">
                {entity.id ? (readOnly ? 'View Holiday Calendar' : 'Modify Holiday Calendar') : 'Create New Holiday Calendar'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div>
                    <label className={labelClass}>Name *</label>
                    <input
                        type="text"
                        className={inputClass}
                        value={form.name || ''}
                        onChange={e => setForm({ ...form, name: e.target.value })}
                        disabled={readOnly}
                    />
                </div>
                <div>
                    <label className={labelClass}>Country</label>
                    <select
                        className={inputClass}
                        value={form.country || ''}
                        onChange={e => setForm({ ...form, country: e.target.value })}
                        disabled={readOnly}
                    >
                        <option value="">Select</option>
                        <option value="India">India</option>
                        <option value="USA">USA</option>
                    </select>
                </div>
                <div>
                    <label className={labelClass}>Holiday Type</label>
                    <select
                        className={inputClass}
                        value={form.holidayType || ''}
                        onChange={e => setForm({ ...form, holidayType: e.target.value as any })}
                        disabled={readOnly}
                    >
                        <option value="">Select</option>
                        <option value="RBI Holiday">RBI Holiday</option>
                        <option value="NSC">NSC</option>
                        <option value="BSC">BSC</option>
                    </select>
                </div>
                <div className="col-span-2 space-y-4">
                    <label className={labelClass}>Calendar Years</label>
                    {!readOnly && (
                        <div className="flex space-x-2 items-end">
                            <div className="flex-1">
                                <label className="text-[10px] text-slate-400 uppercase font-bold mb-1 block">Year</label>
                                <input
                                    type="text"
                                    className={inputClass}
                                    value={year}
                                    onChange={e => setYear(e.target.value)}
                                    placeholder="e.g. 2024"
                                />
                            </div>
                            <div className="flex-[3]">
                                <label className="text-[10px] text-slate-400 uppercase font-bold mb-1 block">Holidays (comma sep)</label>
                                <input
                                    type="text"
                                    className={inputClass}
                                    value={holidays}
                                    onChange={e => setHolidays(e.target.value)}
                                    placeholder="Jan 26, Aug 15..."
                                />
                            </div>
                            <button onClick={handleAddYear} title="Add Manual Entry" className="p-2 h-10 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 border border-blue-200">
                                <PlusIcon className="w-5 h-5" />
                            </button>
                            <button
                                onClick={() => {
                                    if (!year || !form.holidayType) {
                                        alert('Please enter a year and select a Holiday Type first.');
                                        return;
                                    }
                                    const mockData: Record<string, string> = {
                                        'RBI Holiday': 'Jan 26 (Republic Day), Mar 25 (Holi), Aug 15 (Independence Day), Oct 2 (Gandhi Jayanti), Nov 1 (Diwali), Dec 25 (Christmas)',
                                        'NSC': 'Jan 26, Mar 8 (Holi), Apr 7 (Good Friday), Apr 14 (Ambedkar Jayanti), Aug 15, Oct 2, Nov 12 (Diwali), Dec 25',
                                        'BSC': 'Jan 26, Mar 8 (Holi), Apr 14 (Ambedkar Jayanti), May 1 (Maharashtra Day), Aug 15, Oct 2, Nov 12, Dec 25'
                                    };
                                    setForm({ ...form, calendarYears: [...(form.calendarYears || []), { year, holidays: mockData[form.holidayType!] || '' }] });
                                    setYear('');
                                }}
                                className="px-3 h-10 bg-green-600 text-white rounded hover:bg-green-700 text-xs font-bold uppercase tracking-wider"
                            >
                                Generate
                            </button>
                        </div>
                    )}
                    <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-slate-50 dark:bg-slate-700 text-slate-500 dark:text-slate-300">
                                <tr>
                                    <th className="p-2">Year</th>
                                    <th className="p-2">Holidays</th>
                                    {!readOnly && <th className="p-2 text-center w-20">Action</th>}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                                {form.calendarYears?.map((item, idx) => (
                                    <tr key={idx} className="dark:text-slate-200">
                                        <td className="p-2">{item.year}</td>
                                        <td className="p-2">{item.holidays}</td>
                                        {!readOnly && (
                                            <td className="p-2 text-center">
                                                <button onClick={() => handleRemoveYear(idx)} className="text-red-600 hover:bg-red-50 p-1 rounded">
                                                    <TrashIcon className="w-4 h-4" />
                                                </button>
                                            </td>
                                        )}
                                    </tr>
                                ))}
                                {(!form.calendarYears || form.calendarYears.length === 0) && (
                                    <tr>
                                        <td colSpan={readOnly ? 2 : 3} className="p-4 text-center text-slate-400 italic">No years configured</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            <div className="flex justify-end space-x-3 pt-4 border-t border-slate-200 dark:border-slate-700">
                <button onClick={onCancel} className="px-4 py-2 border border-slate-300 rounded-md text-slate-700 hover:bg-slate-50">Cancel</button>
                {!readOnly && <button onClick={() => onSave(form)} className={btnClass}>Save Calendar</button>}
            </div>
        </div>
    );
};

// --- Risk Report Mailer ---
export const RiskReportMaster: React.FC<{ data: RiskReport[]; onSave: (d: Partial<RiskReport>) => void; }> = ({ data, onSave }) => {
    const [form, setForm] = useState<Partial<RiskReport>>({});
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [recordToDelete, setRecordToDelete] = useState<RiskReport | null>(null);

    const handleDeleteClick = (item: RiskReport) => {
        setRecordToDelete(item);
        setDeleteModalOpen(true);
    };

    const handleDeleteConfirm = () => {
        if (recordToDelete) {
            alert(`Record deleted successfully (Mock): ${recordToDelete.productCode}`);
        }
        setDeleteModalOpen(false);
        setRecordToDelete(null);
    };

    const handleDeleteCancel = () => {
        setDeleteModalOpen(false);
        setRecordToDelete(null);
    };
    return (
        <div className="p-6 space-y-6">
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 grid grid-cols-2 gap-6">
                <div><label className={labelClass}>Product Code</label><select className={inputClass} value={form.productCode || ''} onChange={e => setForm({ ...form, productCode: e.target.value })}><option value="">Select</option><option value="PROD-001">PROD-001</option><option value="PROD-002">PROD-002</option></select></div>
                <div><label className={labelClass}>Initial Fixing Date</label><input type="date" className={inputClass} value={form.initialFixingDate || ''} onChange={e => setForm({ ...form, initialFixingDate: e.target.value })} /></div>
                <div><label className={labelClass}>Underlying</label><select className={inputClass} value={form.underlying || ''} onChange={e => setForm({ ...form, underlying: e.target.value })}><option value="">Select</option><option value="Nifty 50">Nifty 50</option><option value="Reliance">Reliance</option><option value="HDFC Bank">HDFC Bank</option></select></div>
                <div><label className={labelClass}>Traded AUM</label><input type="text" className={inputClass} value={form.tradedAUM || ''} onChange={e => setForm({ ...form, tradedAUM: e.target.value })} /></div>
                <div><label className={labelClass}>Updated Traded AUM</label><input type="text" className={inputClass} value={form.updatedTradedAUM || ''} onChange={e => setForm({ ...form, updatedTradedAUM: e.target.value })} /></div>
                <div><label className={labelClass}>Closing Spot</label><input type="text" className={inputClass} value={form.closingSpot || ''} onChange={e => setForm({ ...form, closingSpot: e.target.value })} /></div>
                <div className="col-span-2 flex space-x-2">
                    <button onClick={() => onSave({ ...form })} className={btnClass}>Save</button>
                    <button className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 font-medium">Generate Report</button>
                </div>
            </div>

            {/* Risk Reports List */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-4">Risk Reports</h3>
                <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 dark:bg-slate-700 text-slate-500 dark:text-slate-300 font-medium">
                            <tr>
                                <th className="p-3">Product Code</th>
                                <th className="p-3">Underlying</th>
                                <th className="p-3">Traded AUM</th>
                                <th className="p-3">Closing Spot</th>
                                <th className="p-3 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                            {data.length > 0 ? (
                                data.map((item) => (
                                    <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-800">
                                        <td className="p-3">{item.productCode}</td>
                                        <td className="p-3">{item.underlying}</td>
                                        <td className="p-3">{item.tradedAUM}</td>
                                        <td className="p-3">{item.closingSpot}</td>
                                        <td className="p-3 text-center">
                                            <button onClick={() => handleDeleteClick(item)} className="p-1 text-red-600 hover:bg-red-100 rounded" title="Delete">
                                                <TrashIcon className="w-4 h-4" />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={5} className="p-8 text-center text-slate-500 italic">No reports found</td>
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
                itemName={recordToDelete?.productCode}
            />
        </div>
    );
};

// --- Circuit Limit Revision ---
export const CircuitLimitRevisionMaster: React.FC<{ data: CircuitLimitRevision[]; onSave: (d: Partial<CircuitLimitRevision>) => void; }> = ({ data, onSave }) => {
    const [form, setForm] = useState<Partial<CircuitLimitRevision>>({});
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [recordToDelete, setRecordToDelete] = useState<CircuitLimitRevision | null>(null);

    const handleDeleteClick = (item: CircuitLimitRevision) => {
        setRecordToDelete(item);
        setDeleteModalOpen(true);
    };

    const handleDeleteConfirm = () => {
        if (recordToDelete) {
            alert(`Record deleted successfully (Mock): ${recordToDelete.productCode}`);
        }
        setDeleteModalOpen(false);
        setRecordToDelete(null);
    };

    const handleDeleteCancel = () => {
        setDeleteModalOpen(false);
        setRecordToDelete(null);
    };
    return (
        <div className="p-6 space-y-6">
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 grid grid-cols-2 gap-6">
                <div><label className={labelClass}>Product Code</label><select className={inputClass} value={form.productCode || ''} onChange={e => setForm({ ...form, productCode: e.target.value })}><option value="">Select</option><option value="PROD-001">PROD-001</option><option value="PROD-002">PROD-002</option></select></div>
                <div><label className={labelClass}>Scrip Code</label><input type="text" className={inputClass} value={form.scripCode || ''} onChange={e => setForm({ ...form, scripCode: e.target.value })} /></div>
                <div><label className={labelClass}>ISIN</label><input type="text" className={inputClass} value={form.isin || ''} onChange={e => setForm({ ...form, isin: e.target.value })} /></div>
                <div><label className={labelClass}>Unwind Date</label><input type="date" className={inputClass} value={form.unwindDate || ''} onChange={e => setForm({ ...form, unwindDate: e.target.value })} /></div>
                <div><label className={labelClass}>Revised Limit</label><input type="text" className={inputClass} value={form.revisedLimit || ''} onChange={e => setForm({ ...form, revisedLimit: e.target.value })} /></div>
                <div className="col-span-2 flex space-x-2">
                    <button onClick={() => { onSave({ ...form }); setForm({}); }} className={btnClass}>Save</button>
                    <button className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 font-medium">Generate Mail</button>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-medium">Send Mail</button>
                </div>
            </div>

            {/* Circuit Limit Revisions List */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-4">Circuit Limit Revisions</h3>
                <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 dark:bg-slate-700 text-slate-500 dark:text-slate-300 font-medium">
                            <tr>
                                <th className="p-3">Product Code</th>
                                <th className="p-3">Scrip Code</th>
                                <th className="p-3">Revised Limit</th>
                                <th className="p-3 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                            {data.length > 0 ? (
                                data.map((item) => (
                                    <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-800">
                                        <td className="p-3">{item.productCode}</td>
                                        <td className="p-3">{item.scripCode}</td>
                                        <td className="p-3">{item.revisedLimit}</td>
                                        <td className="p-3 text-center">
                                            <button onClick={() => handleDeleteClick(item)} className="p-1 text-red-600 hover:bg-red-100 rounded" title="Delete">
                                                <TrashIcon className="w-4 h-4" />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={4} className="p-8 text-center text-slate-500 italic">No revisions found</td>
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
                itemName={recordToDelete?.productCode}
            />
        </div>
    );
};

// --- External Product Mapping ---
export const ExternalProductMappingMaster: React.FC<{ data: ExternalProductMapping[]; onSave: (d: Partial<ExternalProductMapping>) => void; }> = ({ data, onSave }) => {
    const [form, setForm] = useState<Partial<ExternalProductMapping>>({});
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [recordToDelete, setRecordToDelete] = useState<ExternalProductMapping | null>(null);

    const handleDeleteClick = (item: ExternalProductMapping) => {
        setRecordToDelete(item);
        setDeleteModalOpen(true);
    };

    const handleDeleteConfirm = () => {
        if (recordToDelete) {
            alert(`Record deleted successfully (Mock): ${recordToDelete.productCode}`);
        }
        setDeleteModalOpen(false);
        setRecordToDelete(null);
    };

    const handleDeleteCancel = () => {
        setDeleteModalOpen(false);
        setRecordToDelete(null);
    };
    return (
        <div className="p-6 space-y-6">
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 grid grid-cols-2 gap-6">
                <div><label className={labelClass}>Issuer Name</label><select className={inputClass} value={form.issuerName || ''} onChange={e => setForm({ ...form, issuerName: e.target.value })}><option value="">Select</option><option value="Nuvama">Nuvama</option></select></div>
                <div><label className={labelClass}>ISIN *</label><input type="text" className={inputClass} value={form.isin || ''} onChange={e => setForm({ ...form, isin: e.target.value })} /></div>
                <div><label className={labelClass}>Allotment Date *</label><input type="date" className={inputClass} value={form.allotmentDate || ''} onChange={e => setForm({ ...form, allotmentDate: e.target.value })} /></div>
                <div><label className={labelClass}>Product Code</label><select className={inputClass} value={form.productCode || ''} onChange={e => setForm({ ...form, productCode: e.target.value })}><option value="">Select</option><option value="PROD-001">PROD-001</option><option value="PROD-002">PROD-002</option></select></div>
                <div><label className={labelClass}>Redemption Date *</label><input type="date" className={inputClass} value={form.redemptionDate || ''} onChange={e => setForm({ ...form, redemptionDate: e.target.value })} /></div>
                <div><label className={labelClass}>Type Of Debenture *</label><select className={inputClass} value={form.typeOfDebenture || ''} onChange={e => setForm({ ...form, typeOfDebenture: e.target.value })}><option value="">Select</option><option value="MLD">MLD</option><option value="NCD">NCD</option></select></div>
                <div><label className={labelClass}>Listing Status *</label><select className={inputClass} value={form.listingStatus || ''} onChange={e => setForm({ ...form, listingStatus: e.target.value })}><option value="">Select</option><option value="Listed">Listed</option></select></div>
                <div><label className={labelClass}>Traded AUM *</label><input type="number" className={inputClass} value={form.tradedAUM || ''} onChange={e => setForm({ ...form, tradedAUM: Number(e.target.value) })} /></div>
                <div><label className={labelClass}>Remarks</label><input type="text" className={inputClass} value={form.remarks || ''} onChange={e => setForm({ ...form, remarks: e.target.value })} /></div>
                <div className="flex items-center"><input type="checkbox" className="mr-2" checked={form.isOutsideSystemTrade || false} onChange={e => setForm({ ...form, isOutsideSystemTrade: e.target.checked })} /><label className={labelClass}>Is Outside System Trade</label></div>
                <div className="col-span-2"><button onClick={() => onSave({ ...form })} className={btnClass}>Save</button></div>
            </div>

            {/* External Product Mappings List */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-4">External Product Mappings</h3>
                <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 dark:bg-slate-700 text-slate-500 dark:text-slate-300 font-medium">
                            <tr>
                                <th className="p-3">Issuer Name</th>
                                <th className="p-3">ISIN</th>
                                <th className="p-3">Product Code</th>
                                <th className="p-3 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                            {data.length > 0 ? (
                                data.map((item) => (
                                    <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-800">
                                        <td className="p-3">{item.issuerName}</td>
                                        <td className="p-3">{item.isin}</td>
                                        <td className="p-3">{item.productCode}</td>
                                        <td className="p-3 text-center">
                                            <button onClick={() => handleDeleteClick(item)} className="p-1 text-red-600 hover:bg-red-100 rounded" title="Delete">
                                                <TrashIcon className="w-4 h-4" />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={4} className="p-8 text-center text-slate-500 italic">No mappings found</td>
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
                itemName={recordToDelete?.productCode}
            />
        </div>
    );
};

// --- Debenture Trustee Form ---
export const DebentureTrusteeForm: React.FC<{
    entity: Partial<DebentureTrusteeMaster>;
    onSave: (d: Partial<DebentureTrusteeMaster>) => void;
    onCancel: () => void;
    readOnly?: boolean;
}> = ({ entity, onSave, onCancel, readOnly }) => {
    const [form, setForm] = useState<Partial<DebentureTrusteeMaster>>(entity || { addressList: [] });
    const [addrForm, setAddrForm] = useState<any>({});
    const [showAddressForm, setShowAddressForm] = useState(false);

    useEffect(() => {
        setForm(entity || { addressList: [] });
    }, [entity]);

    const handleAddAddress = () => {
        if (addrForm.addressType && addrForm.address && addrForm.country && addrForm.pinCode) {
            setForm({ ...form, addressList: [...(form.addressList || []), addrForm] });
            setAddrForm({});
            setShowAddressForm(false);
        } else {
            alert('Please fill required address fields: Address Type, Address, Country, Pin Code');
        }
    };

    const handleRemoveAddress = (idx: number) => {
        const newList = [...(form.addressList || [])];
        newList.splice(idx, 1);
        setForm({ ...form, addressList: newList });
    };

    const handleCancelAddress = () => {
        setAddrForm({});
        setShowAddressForm(false);
    };

    return (
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 space-y-6">
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-6 border-b pb-4">
                {entity.id ? (readOnly ? 'View Debenture Trustee' : 'Modify Debenture Trustee') : 'Create New Debenture Trustee'}
            </h3>
            {/* Main Trustee Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div><label className={labelClass}>Short Name <span className="text-red-500">*</span></label><input type="text" className={inputClass} value={form.debentureTrusteeShortName || ''} onChange={e => setForm({ ...form, debentureTrusteeShortName: e.target.value })} disabled={readOnly} /></div>
                <div><label className={labelClass}>Name <span className="text-red-500">*</span></label><input type="text" className={inputClass} value={form.debentureTrusteeName || ''} onChange={e => setForm({ ...form, debentureTrusteeName: e.target.value })} disabled={readOnly} /></div>
                <div><label className={labelClass}>Website <span className="text-red-500">*</span></label><input type="text" className={inputClass} value={form.website || ''} onChange={e => setForm({ ...form, website: e.target.value })} disabled={readOnly} /></div>
                <div><label className={labelClass}>Contact Person <span className="text-red-500">*</span></label><input type="text" className={inputClass} value={form.contactPerson || ''} onChange={e => setForm({ ...form, contactPerson: e.target.value })} disabled={readOnly} /></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div><label className={labelClass}>Designation</label><input type="text" className={inputClass} value={form.designation || ''} onChange={e => setForm({ ...form, designation: e.target.value })} disabled={readOnly} /></div>
                <div><label className={labelClass}>Effective From <span className="text-red-500">*</span></label><input type="date" className={inputClass} value={form.withEffectiveFrom || ''} onChange={e => setForm({ ...form, withEffectiveFrom: e.target.value })} disabled={readOnly} /></div>
                <div><label className={labelClass}>DTD Image Upload</label>
                    <div className="flex items-center space-x-2">
                        <input type="file" className={inputClass} onChange={e => setForm({ ...form, dtdImageUpload: e.target.files?.[0]?.name })} disabled={readOnly} />
                        <button type="button" className="p-2 border rounded-md hover:bg-slate-50 transition-colors" title="Download Template">
                            <DownloadIcon className="w-4 h-4 text-blue-600" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Address Section */}
            <div className="border-t pt-4">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-medium text-slate-900 dark:text-white">Address</h3>
                    {!showAddressForm && !readOnly && (
                        <button onClick={() => setShowAddressForm(true)} className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 flex items-center space-x-1">
                            <PlusIcon className="w-4 h-4" />
                            <span>Add</span>
                        </button>
                    )}
                </div>

                {/* Address Form (shown when adding) */}
                {showAddressForm && (
                    <div className="bg-slate-50 dark:bg-slate-700 p-4 rounded-lg mb-4 space-y-4">
                        <div className="grid grid-cols-4 gap-4">
                            <div>
                                <label className={labelClass}>Address Type <span className="text-red-500">*</span></label>
                                <select className={inputClass} value={addrForm.addressType || ''} onChange={e => setAddrForm({ ...addrForm, addressType: e.target.value })}>
                                    <option value="">Select</option>
                                    <option value="Registered">Registered</option>
                                    <option value="Corporate">Corporate</option>
                                    <option value="Branch">Branch</option>
                                </select>
                            </div>
                            <div>
                                <label className={labelClass}>Address <span className="text-red-500">*</span></label>
                                <textarea className={inputClass} rows={1} value={addrForm.address || ''} onChange={e => setAddrForm({ ...addrForm, address: e.target.value })} />
                            </div>
                            <div>
                                <label className={labelClass}>Country <span className="text-red-500">*</span></label>
                                <select className={inputClass} value={addrForm.country || ''} onChange={e => setAddrForm({ ...addrForm, country: e.target.value })}>
                                    <option value="">Select</option>
                                    <option value="India">India</option>
                                    <option value="USA">USA</option>
                                    <option value="UK">UK</option>
                                </select>
                            </div>
                            <div>
                                <label className={labelClass}>State</label>
                                <select className={inputClass} value={addrForm.state || ''} onChange={e => setAddrForm({ ...addrForm, state: e.target.value })}>
                                    <option value="">Select</option>
                                    <option value="Maharashtra">Maharashtra</option>
                                    <option value="Delhi">Delhi</option>
                                    <option value="Karnataka">Karnataka</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-4 gap-4">
                            <div>
                                <label className={labelClass}>City</label>
                                <select className={inputClass} value={addrForm.city || ''} onChange={e => setAddrForm({ ...addrForm, city: e.target.value })}>
                                    <option value="">Select</option>
                                    <option value="Mumbai">Mumbai</option>
                                    <option value="Delhi">Delhi</option>
                                    <option value="Bangalore">Bangalore</option>
                                </select>
                            </div>
                            <div>
                                <label className={labelClass}>Pin Code <span className="text-red-500">*</span></label>
                                <input type="text" className={inputClass} value={addrForm.pinCode || ''} onChange={e => setAddrForm({ ...addrForm, pinCode: e.target.value })} />
                            </div>
                            <div>
                                <label className={labelClass}>Fax No</label>
                                <input type="text" className={inputClass} value={addrForm.faxNo || ''} onChange={e => setAddrForm({ ...addrForm, faxNo: e.target.value })} />
                            </div>
                            <div>
                                <label className={labelClass}>Phone No</label>
                                <input type="text" className={inputClass} value={addrForm.phoneNo || ''} onChange={e => setAddrForm({ ...addrForm, phoneNo: e.target.value })} />
                            </div>
                        </div>

                        <div className="grid grid-cols-4 gap-4">
                            <div>
                                <label className={labelClass}>Email</label>
                                <input type="email" className={inputClass} value={addrForm.email || ''} onChange={e => setAddrForm({ ...addrForm, email: e.target.value })} />
                            </div>
                        </div>

                        <div className="flex justify-end space-x-2">
                            <button onClick={handleAddAddress} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Save Row</button>
                            <button onClick={handleCancelAddress} className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">Cancel Row</button>
                        </div>
                    </div>
                )}

                {/* Address List Display */}
                {form.addressList && form.addressList.length > 0 && (
                    <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
                        <table className="w-full text-sm">
                            <thead className="bg-slate-50 dark:bg-slate-700 text-slate-500 dark:text-slate-300">
                                <tr>
                                    <th className="px-3 py-2 text-left border-r dark:border-slate-600">Type</th>
                                    <th className="px-3 py-2 text-left border-r dark:border-slate-600">Address</th>
                                    <th className="px-3 py-2 text-left border-r dark:border-slate-600">Country</th>
                                    <th className="px-3 py-2 text-left border-r dark:border-slate-600">State</th>
                                    <th className="px-3 py-2 text-left border-r dark:border-slate-600">City</th>
                                    <th className="px-3 py-2 text-left border-r dark:border-slate-600">Pin</th>
                                    {!readOnly && <th className="px-3 py-2 text-center">Action</th>}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                                {form.addressList.map((addr, idx) => (
                                    <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800 dark:text-slate-300">
                                        <td className="px-3 py-2 border-r dark:border-slate-600 whitespace-nowrap">{addr.addressType}</td>
                                        <td className="px-3 py-2 border-r dark:border-slate-600">{addr.address}</td>
                                        <td className="px-3 py-2 border-r dark:border-slate-600">{addr.country}</td>
                                        <td className="px-3 py-2 border-r dark:border-slate-600">{addr.state}</td>
                                        <td className="px-3 py-2 border-r dark:border-slate-600">{addr.city}</td>
                                        <td className="px-3 py-2 border-r dark:border-slate-600">{addr.pinCode}</td>
                                        {!readOnly && (
                                            <td className="px-3 py-2 text-center">
                                                <button onClick={() => handleRemoveAddress(idx)} className="text-red-600 hover:bg-red-50 p-1 rounded">
                                                    <TrashIcon className="w-4 h-4" />
                                                </button>
                                            </td>
                                        )}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Main Save/Cancel Buttons */}
            <div className="flex justify-end space-x-3 pt-6 border-t border-slate-200 dark:border-slate-700">
                <button onClick={onCancel} className="px-4 py-2 border border-slate-300 rounded-md text-slate-700 hover:bg-slate-50">Cancel</button>
                {!readOnly && <button onClick={() => onSave(form)} className={btnClass}>Save Trustee</button>}
            </div>
        </div>
    );
};

// --- Rating Agency ---
// --- Rating Agency Form ---
export const RatingAgencyForm: React.FC<{
    entity: Partial<RatingAgencyMaster>;
    onSave: (d: Partial<RatingAgencyMaster>) => void;
    onCancel: () => void;
    readOnly?: boolean;
}> = ({ entity, onSave, onCancel, readOnly }) => {
    const [form, setForm] = useState<Partial<RatingAgencyMaster>>(entity || { addressList: [] });
    const [addrForm, setAddrForm] = useState<any>({});
    const [showAddressForm, setShowAddressForm] = useState(false);

    useEffect(() => {
        setForm(entity || { addressList: [] });
    }, [entity]);

    const handleAddAddress = () => {
        if (addrForm.addressType && addrForm.address && addrForm.country && addrForm.pinCode) {
            setForm({ ...form, addressList: [...(form.addressList || []), addrForm] });
            setAddrForm({});
            setShowAddressForm(false);
        } else {
            alert('Please fill required address fields: Address Type, Address, Country, Pin Code');
        }
    };

    const handleRemoveAddress = (idx: number) => {
        if (readOnly) return;
        const newList = [...(form.addressList || [])];
        newList.splice(idx, 1);
        setForm({ ...form, addressList: newList });
    };

    const handleCancelAddress = () => {
        setAddrForm({});
        setShowAddressForm(false);
    };

    const handleSubmit = () => {
        if (!form.agencyName) {
            alert('Please enter an Agency Name.');
            return;
        }

        let updatedForm = { ...form };

        // Auto-generate code if it's currently empty, missing, or purely placeholder
        if (!updatedForm.agencyCode || updatedForm.agencyCode.trim() === '' || updatedForm.agencyCode === 'Auto-generated on save') {
            const words = form.agencyName.trim().split(/\s+/);
            const initials = words.filter(w => w.length > 0).slice(0, 3).map(w => w[0].toUpperCase()).join('');
            const randomNum = Math.floor(1000 + Math.random() * 9000);
            updatedForm.agencyCode = initials ? `${initials}-${randomNum}` : `AGN-${randomNum}`;
        }

        onSave(updatedForm);
    };

    return (
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 space-y-6">
            <h3 className="text-xl font-bold text-orange-500 flex items-center border-b pb-4">
                <span className="mr-2">☰</span> {entity.id ? (readOnly ? 'View Rating Master' : 'Modify Rating Master') : 'Create New Rating Master'}
            </h3>

            {/* Main Agency Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                    <label className={labelClass}>Agency Code <span className="text-red-500">*</span></label>
                    <input
                        type="text"
                        className={`${inputClass} bg-slate-100 dark:bg-slate-800/50 cursor-not-allowed`}
                        value={form.agencyCode || ''}
                        placeholder={!entity.id ? "Auto-generated on save" : ""}
                        disabled={true}
                    />
                </div>
                <div><label className={labelClass}>Agency Name <span className="text-red-500">*</span></label><input type="text" className={inputClass} value={form.agencyName || ''} onChange={e => setForm({ ...form, agencyName: e.target.value })} disabled={readOnly} /></div>
                <div><label className={labelClass}>Website</label><input type="text" className={inputClass} value={form.website || ''} onChange={e => setForm({ ...form, website: e.target.value })} disabled={readOnly} /></div>
                <div><label className={labelClass}>With Effective From</label><input type="date" className={inputClass} value={form.withEffectiveFrom || ''} onChange={e => setForm({ ...form, withEffectiveFrom: e.target.value })} disabled={readOnly} /></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div><label className={labelClass}>Contact Person</label><input type="text" className={inputClass} value={form.contactPerson || ''} onChange={e => setForm({ ...form, contactPerson: e.target.value })} disabled={readOnly} /></div>
                <div><label className={labelClass}>Contact Phone No 1</label><input type="text" className={inputClass} value={form.contactPhoneNo1 || ''} onChange={e => setForm({ ...form, contactPhoneNo1: e.target.value })} disabled={readOnly} /></div>
                <div><label className={labelClass}>Contact Phone No 2</label><input type="text" className={inputClass} value={form.contactPhoneNo2 || ''} onChange={e => setForm({ ...form, contactPhoneNo2: e.target.value })} disabled={readOnly} /></div>
                <div><label className={labelClass}>Email</label><input type="email" className={inputClass} value={form.email || ''} onChange={e => setForm({ ...form, email: e.target.value })} disabled={readOnly} /></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="lg:col-span-1">
                    <label className={labelClass}>Upload Rating Agency</label>
                    <div className="flex items-center space-x-2">
                        <input type="file" className={inputClass} onChange={e => setForm({ ...form, uploadRatingAgency: e.target.files?.[0]?.name })} disabled={readOnly} />
                        <button type="button" className="p-2 border rounded-md hover:bg-slate-50 transition-colors" title="Download Template">
                            <UploadIcon className="w-4 h-4 text-blue-600" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Address Section */}
            <div className="border-t pt-4">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-medium text-slate-900 dark:text-white">Address</h3>
                    {!showAddressForm && !readOnly && (
                        <div className="flex space-x-2">
                            <button onClick={() => setShowAddressForm(true)} className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded border border-slate-300" title="Add Address">
                                <PlusIcon className="w-4 h-4" />
                            </button>
                        </div>
                    )}
                </div>

                {/* Address Form (shown when adding) */}
                {showAddressForm && (
                    <div className="bg-slate-50 dark:bg-slate-700 p-5 rounded-xl border border-blue-200 dark:border-blue-900/50 mb-4 space-y-4 shadow-inner">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            <div>
                                <label className={labelClass}>Address Type <span className="text-red-500">*</span></label>
                                <select className={inputClass} value={addrForm.addressType || ''} onChange={e => setAddrForm({ ...addrForm, addressType: e.target.value })}>
                                    <option value="">Select</option>
                                    <option value="Registered">Registered</option>
                                    <option value="Corporate">Corporate</option>
                                    <option value="Branch">Branch</option>
                                </select>
                            </div>
                            <div className="lg:col-span-2">
                                <label className={labelClass}>Address <span className="text-red-500">*</span></label>
                                <textarea className={inputClass} rows={1} value={addrForm.address || ''} onChange={e => setAddrForm({ ...addrForm, address: e.target.value })} />
                            </div>
                            <div>
                                <label className={labelClass}>Country <span className="text-red-500">*</span></label>
                                <select className={inputClass} value={addrForm.country || ''} onChange={e => setAddrForm({ ...addrForm, country: e.target.value })}>
                                    <option value="">Select</option>
                                    <option value="India">India</option>
                                    <option value="USA">USA</option>
                                    <option value="UK">UK</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            <div>
                                <label className={labelClass}>State</label>
                                <select className={inputClass} value={addrForm.state || ''} onChange={e => setAddrForm({ ...addrForm, state: e.target.value })}>
                                    <option value="">Select</option>
                                    <option value="Maharashtra">Maharashtra</option>
                                    <option value="Delhi">Delhi</option>
                                    <option value="Karnataka">Karnataka</option>
                                </select>
                            </div>
                            <div>
                                <label className={labelClass}>City</label>
                                <select className={inputClass} value={addrForm.city || ''} onChange={e => setAddrForm({ ...addrForm, city: e.target.value })}>
                                    <option value="">Select</option>
                                    <option value="Mumbai">Mumbai</option>
                                    <option value="Delhi">Delhi</option>
                                    <option value="Bangalore">Bangalore</option>
                                </select>
                            </div>
                            <div>
                                <label className={labelClass}>Pin Code <span className="text-red-500">*</span></label>
                                <input type="text" className={inputClass} value={addrForm.pinCode || ''} onChange={e => setAddrForm({ ...addrForm, pinCode: e.target.value })} />
                            </div>
                            <div>
                                <label className={labelClass}>Fax No</label>
                                <input type="text" className={inputClass} value={addrForm.faxNo || ''} onChange={e => setAddrForm({ ...addrForm, faxNo: e.target.value })} />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
                            <div>
                                <label className={labelClass}>Phone No</label>
                                <input type="text" className={inputClass} value={addrForm.phoneNo || ''} onChange={e => setAddrForm({ ...addrForm, phoneNo: e.target.value })} />
                            </div>
                            <div>
                                <label className={labelClass}>Email</label>
                                <input type="email" className={inputClass} value={addrForm.email || ''} onChange={e => setAddrForm({ ...addrForm, email: e.target.value })} />
                            </div>
                        </div>

                        <div className="flex justify-end space-x-2 pt-2">
                            <button onClick={handleCancelAddress} className="px-4 py-2 border border-slate-300 rounded-md text-slate-700 hover:bg-slate-50 transition-colors">Cancel Row</button>
                            <button onClick={handleAddAddress} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors shadow-sm">Save Row</button>
                        </div>
                    </div>
                )}

                {/* Address List Table */}
                <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-xl">
                    <table className="w-full text-sm">
                        <thead className="bg-slate-50 dark:bg-slate-700/50 text-slate-500 dark:text-slate-300 font-semibold border-b border-slate-200 dark:border-slate-700">
                            <tr>
                                <th className="px-4 py-3 text-left">Address Type</th>
                                <th className="px-4 py-3 text-left">Address</th>
                                <th className="px-4 py-3 text-left">Country</th>
                                <th className="px-4 py-3 text-left">State</th>
                                <th className="px-4 py-3 text-left">City</th>
                                <th className="px-4 py-3 text-left">Pin Code</th>
                                <th className="px-4 py-3 text-left">Fax No</th>
                                <th className="px-4 py-3 text-left">Phone No</th>
                                <th className="px-4 py-3 text-left">Email</th>
                                {!readOnly && <th className="px-4 py-3 text-center w-20">Edit</th>}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                            {form.addressList && form.addressList.length > 0 ? (
                                form.addressList.map((addr, idx) => (
                                    <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors dark:text-slate-300">
                                        <td className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">{addr.addressType}</td>
                                        <td className="px-4 py-3 max-w-xs truncate">{addr.address}</td>
                                        <td className="px-4 py-3">{addr.country}</td>
                                        <td className="px-4 py-3">{addr.state}</td>
                                        <td className="px-4 py-3">{addr.city}</td>
                                        <td className="px-4 py-3">{addr.pinCode}</td>
                                        <td className="px-4 py-3">{addr.faxNo || '-'}</td>
                                        <td className="px-4 py-3">{addr.phoneNo || '-'}</td>
                                        <td className="px-4 py-3">{addr.email || '-'}</td>
                                        {!readOnly && (
                                            <td className="px-4 py-3 text-center">
                                                <button onClick={() => handleRemoveAddress(idx)} className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors" title="Delete Row">
                                                    <TrashIcon className="w-4 h-4" />
                                                </button>
                                            </td>
                                        )}
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={10} className="px-4 py-8 text-center text-slate-400 italic">No records found</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Main Save/Cancel Buttons */}
            <div className="flex justify-end space-x-3 pt-6 border-t border-slate-200 dark:border-slate-700">
                <button onClick={onCancel} className="px-6 py-2 border border-slate-300 rounded-md text-slate-700 hover:bg-slate-50 transition-colors">Cancel</button>
                {!readOnly && <button onClick={() => onSave(form)} className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors shadow-md font-semibold">Save Rating Agency</button>}
            </div>
        </div>
    );
};
// --- Referral Rate Form ---
export const ReferralRateForm: React.FC<{
    entity: Partial<any>;
    onSave: (d: any) => void;
    onCancel: () => void;
    readOnly?: boolean;
}> = ({ entity, onSave, onCancel, readOnly }) => {
    const [form, setForm] = useState<any>(entity || {});

    useEffect(() => {
        setForm(entity || {});
    }, [entity]);

    return (
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 space-y-6">
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-6 border-b pb-4">
                {entity.id ? (readOnly ? 'View Referral Rate' : 'Modify Referral Rate') : 'Create New Referral Rate'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                    <label className={labelClass}>Referral Entity <span className="text-red-500">*</span></label>
                    <select
                        className={inputClass}
                        value={form.referralEntity || ''}
                        onChange={e => setForm({ ...form, referralEntity: e.target.value })}
                        disabled={readOnly}
                    >
                        <option value="">Select</option>
                        <option value="Entity A">Entity A</option>
                        <option value="Entity B">Entity B</option>
                    </select>
                </div>
                <div>
                    <label className={labelClass}>Asset Type <span className="text-red-500">*</span></label>
                    <select
                        className={inputClass}
                        value={form.assetType || ''}
                        onChange={e => setForm({ ...form, assetType: e.target.value })}
                        disabled={readOnly}
                    >
                        <option value="">Select</option>
                        <option value="Debt">Debt</option>
                        <option value="Equity">Equity</option>
                    </select>
                </div>
                <div>
                    <label className={labelClass}>From Date <span className="text-red-500">*</span></label>
                    <input
                        type="date"
                        className={inputClass}
                        value={form.fromDate || ''}
                        onChange={e => setForm({ ...form, fromDate: e.target.value })}
                        disabled={readOnly}
                    />
                </div>
                <div>
                    <label className={labelClass}>To Date <span className="text-red-500">*</span></label>
                    <input
                        type="date"
                        className={inputClass}
                        value={form.toDate || ''}
                        onChange={e => setForm({ ...form, toDate: e.target.value })}
                        disabled={readOnly}
                    />
                </div>
                <div>
                    <label className={labelClass}>Rate (%) <span className="text-red-500">*</span></label>
                    <input
                        type="number"
                        className={inputClass}
                        value={form.rate || ''}
                        onChange={e => setForm({ ...form, rate: e.target.value })}
                        disabled={readOnly}
                    />
                </div>
                <div>
                    <label className={labelClass}>Referral Rate File</label>
                    <div className="flex items-center space-x-2">
                        <input
                            type="file"
                            className={inputClass}
                            onChange={e => setForm({ ...form, referralRateFile: e.target.files?.[0]?.name })}
                            disabled={readOnly}
                        />
                        <button type="button" className="p-2 border rounded-md hover:bg-slate-50 transition-colors" title="Download Template">
                            <DownloadIcon className="w-4 h-4 text-blue-600" />
                        </button>
                    </div>
                </div>
            </div>

            <div className="flex justify-end space-x-3 pt-6 border-t border-slate-200 dark:border-slate-700">
                <button onClick={onCancel} className="px-4 py-2 border border-slate-300 rounded-md text-slate-700 hover:bg-slate-50">Cancel</button>
                {!readOnly && <button onClick={() => onSave(form)} className={btnClass}>Save Referral Rate</button>}
            </div>
        </div>
    );
};

const MOCK_APPROVERS = [
    { name: 'John Doe', email: 'john.doe@example.com' },
    { name: 'Jane Smith', email: 'jane.smith@example.com' },
    { name: 'Admin User', email: 'admin@example.com' },
    { name: 'Risk Manager', email: 'risk@example.com' },
    { name: 'Compliance Officer', email: 'compliance@example.com' }
];

export const ApproverForm: React.FC<{
    entity: Partial<ApproverMaster>;
    onSave: (d: Partial<ApproverMaster>) => void; // Fix type definition
    onCancel: () => void;
    readOnly?: boolean;
    issuers: Issuer[];
}> = ({ entity, onSave, onCancel, readOnly, issuers }) => {
    // Initialize form with proper levels structure
    const [form, setForm] = useState<Partial<ApproverMaster>>({
        ...entity,
        levels: entity.levels || [] // Ensure levels is initialized
    });

    const [newApproverName, setNewApproverName] = useState('');
    const [newApproverEmail, setNewApproverEmail] = useState('');
    const [activeLevelIndex, setActiveLevelIndex] = useState<number | null>(null);

    useEffect(() => {
        setForm({
            ...entity,
            levels: entity.levels || []
        });
    }, [entity]);

    const handleAddLevel = () => {
        const currentLevels = form.levels || [];
        const nextLevel = currentLevels.length + 1;
        setForm({
            ...form,
            levels: [...currentLevels, { level: nextLevel, approvers: [] }]
        });
    };

    const handleRemoveLevel = (index: number) => {
        const currentLevels = [...(form.levels || [])];
        currentLevels.splice(index, 1);
        // Re-assign levels to ensure 1, 2, 3 sequence
        const reordered = currentLevels.map((lvl, i) => ({ ...lvl, level: i + 1 }));
        setForm({ ...form, levels: reordered });
    };

    const handleAddApproverToLevel = (levelIndex: number) => {
        if (!newApproverName || !newApproverEmail) return;

        const currentLevels = [...(form.levels || [])];
        const targetLevel = currentLevels[levelIndex];

        targetLevel.approvers.push({ name: newApproverName, email: newApproverEmail });

        setForm({ ...form, levels: currentLevels });
        setNewApproverName('');
        setNewApproverEmail('');
        setActiveLevelIndex(null); // Close input
    };

    const handleRemoveApproverFromLevel = (levelIndex: number, approverIndex: number) => {
        const currentLevels = [...(form.levels || [])];
        currentLevels[levelIndex].approvers.splice(approverIndex, 1);
        setForm({ ...form, levels: currentLevels });
    };

    return (
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-6 border-b pb-4">
                {entity.id ? (readOnly ? 'View Approver Config' : 'Modify Approver Config') : 'Create New Approver Config'}
            </h3>
            <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                    <label className={labelClass}>Entity *</label>
                    <select
                        className={inputClass}
                        value={form.issuerId || ''}
                        onChange={e => setForm({ ...form, issuerId: e.target.value })}
                        disabled={readOnly}
                    >
                        <option value="">Select Entity</option>
                        {issuers.map(i => <option key={i.id} value={i.id}>{i.name}</option>)}
                    </select>
                </div>
                <div>
                    <label className={labelClass}>Product Type *</label>
                    <select
                        className={inputClass}
                        value={form.productType || ''}
                        onChange={e => setForm({ ...form, productType: e.target.value as any })}
                        disabled={readOnly}
                    >
                        <option value="">Select</option>
                        <option value="MLD">MLD</option>
                        <option value="NCD">NCD</option>
                    </select>
                </div>
            </div>

            <div className="mb-6 space-y-4">
                <div className="flex justify-between items-center">
                    <h4 className="text-md font-semibold text-slate-700 dark:text-slate-200">Approval Levels</h4>
                    {!readOnly && (
                        <button onClick={handleAddLevel} className="flex items-center text-sm text-blue-600 hover:text-blue-800">
                            <PlusIcon className="w-4 h-4 mr-1" /> Add Level
                        </button>
                    )}
                </div>

                <div className="space-y-4">
                    {(form.levels || []).map((level, levelIdx) => (
                        <div key={levelIdx} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 bg-slate-50 dark:bg-slate-800/50">
                            <div className="flex justify-between items-center mb-3">
                                <h5 className="font-medium text-slate-800 dark:text-slate-200">Level {level.level}</h5>
                                {!readOnly && (
                                    <button onClick={() => handleRemoveLevel(levelIdx)} className="text-red-500 hover:text-red-700 text-xs">
                                        Remove Level
                                    </button>
                                )}
                            </div>

                            {/* Approvers List */}
                            <ul className="space-y-2 mb-3">
                                {level.approvers.map((app, appIdx) => (
                                    <li key={appIdx} className="flex justify-between items-center bg-white dark:bg-slate-700 p-2 rounded border border-slate-100 dark:border-slate-600 text-sm">
                                        <span>{app.name} <span className="text-slate-400">({app.email})</span></span>
                                        {!readOnly && (
                                            <button onClick={() => handleRemoveApproverFromLevel(levelIdx, appIdx)} className="text-slate-400 hover:text-red-500">
                                                <XIcon className="w-3 h-3" />
                                            </button>
                                        )}
                                    </li>
                                ))}
                                {level.approvers.length === 0 && <li className="text-slate-400 text-xs italic">No approvers in this level</li>}
                            </ul>

                            {/* Add Approver Input */}
                            {!readOnly && (
                                <div className="mt-2">
                                    {activeLevelIndex === levelIdx ? (
                                        <div className="flex flex-col sm:flex-row gap-2">
                                            <select
                                                className={inputClass}
                                                value={newApproverName}
                                                onChange={e => {
                                                    const selected = MOCK_APPROVERS.find(a => a.name === e.target.value);
                                                    setNewApproverName(e.target.value);
                                                    setNewApproverEmail(selected?.email || '');
                                                }}
                                            >
                                                <option value="">Select Approver</option>
                                                {MOCK_APPROVERS.map(a => <option key={a.name} value={a.name}>{a.name}</option>)}
                                            </select>
                                            <input
                                                type="email"
                                                className={`${inputClass} bg-slate-100 cursor-not-allowed`}
                                                placeholder="Email"
                                                value={newApproverEmail}
                                                readOnly
                                            />
                                            <div className="flex gap-1">
                                                <button onClick={() => handleAddApproverToLevel(levelIdx)} className="bg-green-600 text-white p-2 rounded hover:bg-green-700">OK</button>
                                                <button onClick={() => setActiveLevelIndex(null)} className="bg-gray-300 text-gray-700 p-2 rounded hover:bg-gray-400">Cancel</button>
                                            </div>
                                        </div>
                                    ) : (
                                        <button
                                            onClick={() => {
                                                setActiveLevelIndex(levelIdx);
                                                setNewApproverName('');
                                                setNewApproverEmail('');
                                            }}
                                            className="text-xs text-blue-600 hover:underline flex items-center"
                                        >
                                            <PlusIcon className="w-3 h-3 mr-1" /> Add Approver
                                        </button>
                                    )}
                                </div>
                            )}
                        </div>
                    ))}
                    {(form.levels || []).length === 0 && (
                        <p className="text-center text-slate-400 py-4 italic">No approval levels defined.</p>
                    )}
                </div>
            </div>

            <div className="flex justify-end space-x-3 pt-6 border-t border-slate-200 dark:border-slate-700">
                <button onClick={onCancel} className="px-4 py-2 border border-slate-300 rounded-md text-slate-700 hover:bg-slate-50">Cancel</button>
                {!readOnly && <button onClick={() => onSave(form)} className={btnClass}>Save Configuration</button>}
            </div>
        </div>
    );
};

// --- Floor And Ceiling Rate Form ---
export const FloorCeilingRateForm: React.FC<{
    entity: Partial<FloorCeilingRate>;
    onSave: (d: Partial<FloorCeilingRate>) => void;
    onCancel: () => void;
    readOnly?: boolean;
    assets: UnderlyingAsset[];
}> = ({ entity, onSave, onCancel, readOnly, assets }) => {
    const [form, setForm] = useState<Partial<FloorCeilingRate>>(entity || {});

    useEffect(() => { setForm(entity || {}); }, [entity]);

    return (
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-6 border-b pb-4">
                {entity.id ? (readOnly ? 'View Rate' : 'Modify Rate') : 'Create New Floor/Ceiling Rate'}
            </h3>
            <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                    <label className={labelClass}>Product Code/Asset</label>
                    <select
                        className={inputClass}
                        value={form.productCode || ''}
                        onChange={e => setForm({ ...form, productCode: e.target.value })}
                        disabled={readOnly}
                    >
                        <option value="">Select Asset</option>
                        {assets.map(a => <option key={a.id} value={a.assetCode}>{a.name} ({a.assetCode})</option>)}
                    </select>
                </div>
                <div />
                <div>
                    <label className={labelClass}>Floor Rate (%)</label>
                    <input
                        type="number"
                        className={inputClass}
                        value={form.floorRate || ''}
                        onChange={e => setForm({ ...form, floorRate: parseFloat(e.target.value) })}
                        disabled={readOnly}
                    />
                </div>
                <div>
                    <label className={labelClass}>Ceiling Rate (%)</label>
                    <input
                        type="number"
                        className={inputClass}
                        value={form.ceilingRate || ''}
                        onChange={e => setForm({ ...form, ceilingRate: parseFloat(e.target.value) })}
                        disabled={readOnly}
                    />
                </div>
            </div>
            <div className="flex justify-end space-x-3 pt-6 border-t border-slate-200 dark:border-slate-700">
                <button onClick={onCancel} className="px-4 py-2 border border-slate-300 rounded-md text-slate-700 hover:bg-slate-50">Cancel</button>
                {!readOnly && <button onClick={() => onSave(form)} className={btnClass}>Save Rate</button>}
            </div>
        </div>
    );
};
// --- ISIN Mapping Form ---
export const ISINMappingForm: React.FC<{
    entity: Partial<ISINMapping>;
    onSave: (d: Partial<ISINMapping>) => void;
    onCancel: () => void;
    readOnly?: boolean;
    products: Product[];
}> = ({ entity, onSave, onCancel, readOnly, products }) => {
    const [form, setForm] = useState<Partial<ISINMapping>>(entity || {});

    useEffect(() => {
        setForm(entity || {});
    }, [entity]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = () => {
        if (!form.productCode || !form.isin) {
            alert('Please fill in all required fields.');
            return;
        }
        onSave(form);
    };

    return (
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 space-y-6">
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-6 border-b pb-4">
                {entity.id ? (readOnly ? 'View ISIN Mapping' : 'Modify ISIN Mapping') : 'Create New ISIN Mapping'}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className={labelClass}>Product Code <span className="text-red-500">*</span></label>
                    <select
                        name="productCode"
                        value={form.productCode || ''}
                        onChange={handleChange}
                        className={inputClass}
                        disabled={readOnly}
                    >
                        <option value="">Select Product</option>
                        {products.map(p => (
                            <option key={p.id} value={p.productCode}>{p.productCode} - {p.name}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className={labelClass}>ISIN <span className="text-red-500">*</span></label>
                    <input
                        type="text"
                        name="isin"
                        value={form.isin || ''}
                        onChange={handleChange}
                        className={inputClass}
                        placeholder="Enter ISIN (e.g. INE123A01012)"
                        disabled={readOnly}
                    />
                </div>
            </div>

            <div className="flex justify-end space-x-3 pt-6 border-t border-slate-200 dark:border-slate-700">
                <button
                    onClick={onCancel}
                    className="px-6 py-2 border border-slate-300 rounded-md text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                >
                    Cancel
                </button>
                {!readOnly && (
                    <button
                        onClick={handleSave}
                        className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors shadow-md font-semibold"
                    >
                        Save Mapping
                    </button>
                )}
            </div>
        </div>
    );
};
