import React, { useState, useEffect } from 'react';
import { Plus, Search, Trash2, Save, X, Edit2, CheckSquare, Square } from 'lucide-react';
import { LaunchSubscriptionData, Status, Address, HolderDetail, BankDetail, ClientDemat, Issuer, Product, ClientOnboarding, ProductType } from '../../types';

interface LaunchSubscriptionProps {
    data: LaunchSubscriptionData[];
    onSave: (data: Partial<LaunchSubscriptionData>) => void;
    onDelete: (id: string) => void;
    issuers: Issuer[];
    products: Product[];
    clients: ClientOnboarding[];
}

const LaunchSubscription: React.FC<LaunchSubscriptionProps> = ({ data = [], onSave, onDelete, issuers = [], products = [], clients = [] }) => {
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [formData, setFormData] = useState<Partial<LaunchSubscriptionData>>({});
    const [isEditing, setIsEditing] = useState(false);
    const [activeTab, setActiveTab] = useState<'CLIENT' | 'PRODUCT' | 'TRADE' | 'POSITION'>('CLIENT');

    const selectedProduct = products.find(p =>
        p.id === formData.issuance ||
        p.name === formData.issuance ||
        p.productCode === formData.issuance
    );
    const isMLD = selectedProduct?.type === ProductType.MLD;
    const isNCD = selectedProduct?.type === ProductType.NCD;

    // Switch tab if current one becomes hidden
    useEffect(() => {
        if (activeTab === 'TRADE' && isNCD) {
            setActiveTab('CLIENT');
        }
        if (activeTab === 'POSITION' && !isMLD) {
            setActiveTab('CLIENT');
        }
    }, [isNCD, isMLD, activeTab]);

    // Auto-fetch logic for Client selection
    useEffect(() => {
        if (formData.client) {
            const client = clients.find(c => c.name === formData.client);
            if (client) {
                setFormData(prev => ({
                    ...prev,
                    clientFirstName: client.name.split(' ')[0] || '',
                    clientMiddleName: client.name.split(' ').length > 2 ? client.name.split(' ')[1] : '',
                    clientLastName: client.name.split(' ').slice(client.name.split(' ').length > 2 ? 2 : 1).join(' ') || '',
                    clientPan: client.pan || '',
                    clientDob: client.dob || '',
                    clientType: 'Individual', // Placeholder
                    nationality: 'Indian', // Mock
                    addresses: [
                        {
                            id: 'addr1',
                            addressType: 'Permanent',
                            address: `${client.address?.line1 || ''}, ${client.address?.city || ''}`,
                            country: client.address?.country || 'India',
                            state: client.address?.state || '',
                            city: client.address?.city || '',
                            pinCode: client.address?.pin || '',
                            faxNo: '',
                            phoneNo: client.mobile || '',
                            email: client.email || ''
                        }
                    ],
                    holders: [
                        {
                            id: 'h1',
                            holder: 'Self',
                            firstName: client.name.split(' ')[0] || '',
                            middleName: '',
                            lastName: client.name.split(' ').slice(1).join(' ') || '',
                            pan: client.pan || '',
                            uid: '',
                            dob: client.dob || '',
                            gender: 'Male',
                            amlDetails: 'Verified'
                        }
                    ],
                    executionClientDemat: client.dematDetails?.map((d, i) => ({
                        id: `d${i}`,
                        depository: d.depository || '',
                        dpName: d.dpName || '',
                        dpId: d.dpId || '',
                        clientId: d.clientId || '',
                        debentures: '0'
                    })) || [],
                    executionClientBank: client.bankDetails?.map((b, i) => ({
                        id: `b${i}`,
                        name: b.bankName || '',
                        branch: b.branch || '',
                        accountNumber: b.accountNumber || '',
                        accountType: b.accountType || '',
                        ifscCode: b.ifsc || '',
                        micrCode: '',
                        transactionId: '',
                        fundTransferMode: 'RTGS',
                        utr: '',
                        chequeNo: '',
                        chequeDate: '',
                        fundsReceived: '0',
                        fundsAllocated: '0',
                        accountFor: 'Self'
                    })) || []
                }));
            }
        }
    }, [formData.client, clients]);

    // Auto-fetch logic for Product (Issuance) selection
    useEffect(() => {
        if (formData.issuance) {
            const product = products.find(p =>
                p.id === formData.issuance ||
                p.name === formData.issuance ||
                p.productCode === formData.issuance
            );
            if (product) {
                const isProdMLD = product.type === ProductType.MLD;
                setFormData(prev => ({
                    ...prev,
                    faceValue: product.faceValue?.toString() || '',
                    issueSize: product.issueSize?.toString() || '',
                    issueOpenDate: product.issueOpenDate || '',
                    issueCloseDate: product.issueCloseDate || '',
                    allotmentDate: product.allotmentDate || '',
                    redemptionDate: product.redemptionDate || '',
                    tenorInDays: product.tenorInDays?.toString() || '',
                    multiplesOf: product.multiplesOf?.toString() || '',
                    effectiveIssuePrice: product.effectiveIssuePrice?.toString() || '',
                    // Position Parameters Details (MLD only) auto-fill
                    symbol: isProdMLD ? product.productCode : prev.symbol,
                    underlyingCurrency: isProdMLD ? product.underlying : prev.underlyingCurrency,
                    optionCallPut: isProdMLD ? (product.optionType as any) : prev.optionCallPut,
                    strike: isProdMLD ? product.strike?.toString() : prev.strike,
                    participation: isProdMLD ? product.participationRate?.toString() : prev.participation,
                    direction: isProdMLD ? 'Long' : prev.direction, // Mock
                    quantity: isProdMLD ? prev.units || '0' : prev.quantity,
                    isinLife: isProdMLD ? product.tenure?.toString() : prev.isinLife,
                    ir: isProdMLD ? product.totalIRR?.toString() : prev.ir,
                    referenceSpot: isProdMLD ? '100' : prev.referenceSpot, // Mock
                    coupon: isProdMLD ? product.coupon : prev.coupon,
                    startDate: isProdMLD ? (product.initialFixingDates ? product.initialFixingDates.split(',')[0].trim() : prev.startDate) : prev.startDate,
                    expiry: isProdMLD ? (product.finalFixingDates ? product.finalFixingDates.split(',').pop()?.trim() : prev.expiry) : prev.expiry,
                    ppObservationDates: isProdMLD ? product.initialFixingDates : prev.ppObservationDates,
                    barrierDetails: isProdMLD ? product.barrier?.toString() : prev.barrierDetails,
                    autocallDetails: isProdMLD ? JSON.stringify(product.autocallLegs) : prev.autocallDetails,
                    notionalTranche: isProdMLD ? '10000000' : prev.notionalTranche,
                    optionType: isProdMLD ? 'Vanilla' : prev.optionType,
                    volatility: prev.volatility,
                    rfr: prev.rfr,
                }));
            }
        }
    }, [formData.issuance, products]);

    // Calculation Logic for Quantity
    useEffect(() => {
        if (isMLD && formData.participation && formData.notionalTranche && formData.referenceSpot) {
            const pr = parseFloat(formData.participation) || 0;
            const notional = parseFloat(formData.notionalTranche) || 0;
            const spot = parseFloat(formData.referenceSpot) || 0;
            if (spot !== 0) {
                const qty = ((pr * notional) / spot).toFixed(2);
                setFormData(prev => ({ ...prev, quantity: qty }));
            }
        }
    }, [formData.participation, formData.notionalTranche, formData.referenceSpot, isMLD]);

    const handleSelect = (item: LaunchSubscriptionData) => {
        setSelectedId(item.id);
        setFormData({ ...item });
        setIsEditing(true);
    };

    const handleAddNew = () => {
        setSelectedId('NEW');
        setFormData({
            status: Status.ACTIVE,
            entity: 'NWIL',
            issuance: '',
            client: '',
            executionDate: new Date().toISOString().split('T')[0],
            addresses: [],
            holders: [],
            initialFixingDateDetails: [],
            finalFixingDateDetails: [],
            executionClientDemat: [],
            executionClientBank: [],
            entityBankDetails: []
        });
        setIsEditing(true);
        setActiveTab('CLIENT');
    };

    const handleSaveLocal = () => {
        onSave(formData);
        setFormData({});
        setIsEditing(false);
        setSelectedId(null);
    };

    const handleDeleteLocal = () => {
        if (selectedId && selectedId !== 'NEW') {
            onDelete(selectedId);
            setSelectedId(null);
            setFormData({});
            setIsEditing(false);
        }
    };

    const handleChange = (field: keyof LaunchSubscriptionData, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const filteredData = data.filter(item =>
        item.client?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.issuance?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="flex h-[calc(100vh-150px)] bg-slate-50 dark:bg-slate-900 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 shadow-sm">
            {/* Sidebar List */}
            <div className="w-1/4 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 flex flex-col">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-800">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">Subscription</span>
                    <button onClick={handleAddNew} className="p-1.5 bg-blue-100 text-blue-600 rounded hover:bg-blue-200 transition">
                        <Plus className="w-4 h-4" />
                    </button>
                </div>
                <div className="p-4 border-b border-slate-200 dark:border-slate-700">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                        <input type="text" placeholder="Search..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-9 pr-4 py-2 text-sm border rounded-md dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {filteredData.map(item => (
                        <div key={item.id} onClick={() => handleSelect(item)}
                            className={`px-4 py-3 cursor-pointer text-sm border-l-4 transition-colors ${selectedId === item.id ? 'bg-blue-50 border-blue-500' : 'border-transparent hover:bg-slate-50'}`}>
                            <div className="font-medium text-slate-900 dark:text-slate-200">{item.client || 'Unknown Client'}</div>
                            <div className="text-xs text-slate-400">{item.issuance}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Main Content Form */}
            <div className="flex-1 bg-white dark:bg-slate-800 flex flex-col overflow-hidden">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center bg-white dark:bg-slate-800 z-10 h-[65px]">
                    <h2 className="text-lg font-semibold text-red-500">Subscription</h2>
                    {isEditing && (
                        <div className="flex space-x-2">
                            {selectedId !== 'NEW' && <button onClick={handleDeleteLocal} className="px-3 py-1.5 text-sm text-red-600 border border-red-200 rounded hover:bg-red-50"><Trash2 className="w-4 h-4 inline" /> Delete</button>}
                            <button onClick={handleSaveLocal} className="px-3 py-1.5 text-sm text-white bg-blue-600 rounded hover:bg-blue-700"><Save className="w-4 h-4 inline" /> Save</button>
                        </div>
                    )}
                </div>

                <div className="flex-1 overflow-y-auto">
                    <div className="p-8 max-w-6xl space-y-8">
                        {isEditing ? (
                            <>
                                {/* Tab Navigation */}
                                <div className="flex border-b border-slate-200 dark:border-slate-700">
                                    <button onClick={() => setActiveTab('CLIENT')}
                                        className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 ${activeTab === 'CLIENT' ? 'border-blue-500 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>
                                        Client Details
                                    </button>
                                    <button onClick={() => setActiveTab('PRODUCT')}
                                        className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 ${activeTab === 'PRODUCT' ? 'border-blue-500 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>
                                        Product Details
                                    </button>
                                    {!isNCD && (
                                        <button onClick={() => setActiveTab('TRADE')}
                                            className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 ${activeTab === 'TRADE' ? 'border-blue-500 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>
                                            Trade
                                        </button>
                                    )}
                                    {isMLD && (
                                        <button onClick={() => setActiveTab('POSITION')}
                                            className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 ${activeTab === 'POSITION' ? 'border-blue-500 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>
                                            Position Parameters
                                        </button>
                                    )}
                                </div>

                                {activeTab === 'CLIENT' && (
                                    <div className="space-y-8">
                                        {/* Header Section */}
                                        <div className="grid grid-cols-4 gap-4">
                                            <div>
                                                <label className="block text-xs font-medium text-slate-500 mb-1">Entity</label>
                                                <select className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600 dark:text-white"
                                                    value={formData.entity || ''} onChange={e => handleChange('entity', e.target.value)}>
                                                    <option value="">Select Entity</option>
                                                    {issuers.map(i => <option key={i.id} value={i.name}>{i.name}</option>)}
                                                </select>
                                            </div>
                                            <div><label className="block text-xs font-medium text-slate-500 mb-1">Order Id</label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600 dark:text-white" value={formData.orderId || ''} onChange={e => handleChange('orderId', e.target.value)} /></div>
                                            <div><label className="block text-xs font-medium text-slate-500 mb-1">Execution Date</label><input type="date" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600 dark:text-white" value={formData.executionDate || ''} onChange={e => handleChange('executionDate', e.target.value)} /></div>
                                            <div><label className="block text-xs font-medium text-slate-500 mb-1">Application No</label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600 dark:text-white" value={formData.applicationNo || ''} onChange={e => handleChange('applicationNo', e.target.value)} /></div>
                                            <div>
                                                <label className="block text-xs font-medium text-slate-500 mb-1">Issuance <span className="text-red-500">*</span></label>
                                                <select className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600 dark:text-white"
                                                    value={formData.issuance || ''} onChange={e => handleChange('issuance', e.target.value)}>
                                                    <option value="">Select Product</option>
                                                    {products.map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
                                                </select>
                                            </div>
                                            <div>
                                                <label className="block text-xs font-medium text-slate-500 mb-1">Client <span className="text-red-500">*</span></label>
                                                <select className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600 dark:text-white"
                                                    value={formData.client || ''} onChange={e => handleChange('client', e.target.value)}>
                                                    <option value="">Select Client</option>
                                                    {clients.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                                                </select>
                                            </div>
                                        </div>

                                        {/* Client Details */}
                                        <div className="border border-slate-200 dark:border-slate-700 rounded p-4">
                                            <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-4 border-b pb-2">Client Details</h3>
                                            <div className="grid grid-cols-4 gap-4 mb-4">
                                                <input type="text" placeholder="First Name" className="p-2 border rounded" value={formData.clientFirstName || ''} onChange={e => handleChange('clientFirstName', e.target.value)} />
                                                <input type="text" placeholder="Middle Name" className="p-2 border rounded" value={formData.clientMiddleName || ''} onChange={e => handleChange('clientMiddleName', e.target.value)} />
                                                <input type="text" placeholder="Last Name" className="p-2 border rounded" value={formData.clientLastName || ''} onChange={e => handleChange('clientLastName', e.target.value)} />
                                                <input type="text" placeholder="PAN" className="p-2 border rounded" value={formData.clientPan || ''} onChange={e => handleChange('clientPan', e.target.value)} />
                                                <input type="text" placeholder="UID" className="p-2 border rounded" value={formData.clientUid || ''} onChange={e => handleChange('clientUid', e.target.value)} />
                                                <input type="date" placeholder="DOB" className="p-2 border rounded" value={formData.clientDob || ''} onChange={e => handleChange('clientDob', e.target.value)} />
                                                <select className="p-2 border rounded" value={formData.clientType || ''} onChange={e => handleChange('clientType', e.target.value)}>
                                                    <option value="">Client Type</option><option value="Individual">Individual</option><option value="Corporate">Corporate</option>
                                                </select>
                                                <input type="text" placeholder="Nationality" className="p-2 border rounded" value={formData.nationality || ''} onChange={e => handleChange('nationality', e.target.value)} />
                                            </div>
                                            <div className="mt-4 overflow-x-auto">
                                                <h4 className="text-xs font-semibold mb-2 text-slate-600">Address</h4>
                                                <table className="w-full text-xs text-left border border-slate-200 dark:border-slate-700">
                                                    <thead className="bg-slate-50 dark:bg-slate-800">
                                                        <tr>
                                                            <th className="p-2 border border-slate-200 dark:border-slate-700">Type</th>
                                                            <th className="p-2 border border-slate-200 dark:border-slate-700">Address</th>
                                                            <th className="p-2 border border-slate-200 dark:border-slate-700">Country</th>
                                                            <th className="p-2 border border-slate-200 dark:border-slate-700">State/City/Pin</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {formData.addresses?.map((addr, idx) => (
                                                            <tr key={idx}>
                                                                <td className="p-2 border border-slate-200 dark:border-slate-700">{addr.addressType}</td>
                                                                <td className="p-2 border border-slate-200 dark:border-slate-700">{addr.address}</td>
                                                                <td className="p-2 border border-slate-200 dark:border-slate-700">{addr.country}</td>
                                                                <td className="p-2 border border-slate-200 dark:border-slate-700">{addr.state}, {addr.city}, {addr.pinCode}</td>
                                                            </tr>
                                                        )) || <tr><td colSpan={4} className="p-4 text-center italic text-slate-400">No address found.</td></tr>}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>

                                        {/* Holder Details */}
                                        <div className="border border-slate-200 dark:border-slate-700 rounded p-4">
                                            <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2 border-b pb-2">Holder Details</h3>
                                            <div className="mt-2 overflow-x-auto">
                                                <table className="w-full text-xs text-left border border-slate-200 dark:border-slate-700">
                                                    <thead className="bg-slate-50 dark:bg-slate-800">
                                                        <tr>
                                                            <th className="p-2 border border-slate-200 dark:border-slate-700">Holder</th>
                                                            <th className="p-2 border border-slate-200 dark:border-slate-700">Name</th>
                                                            <th className="p-2 border border-slate-200 dark:border-slate-700">PAN</th>
                                                            <th className="p-2 border border-slate-200 dark:border-slate-700">DOB</th>
                                                            <th className="p-2 border border-slate-200 dark:border-slate-700">Gender</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {formData.holders?.map((h, idx) => (
                                                            <tr key={idx}>
                                                                <td className="p-2 border border-slate-200 dark:border-slate-700">{h.holder}</td>
                                                                <td className="p-2 border border-slate-200 dark:border-slate-700">{h.firstName} {h.lastName}</td>
                                                                <td className="p-2 border border-slate-200 dark:border-slate-700">{h.pan}</td>
                                                                <td className="p-2 border border-slate-200 dark:border-slate-700">{h.dob}</td>
                                                                <td className="p-2 border border-slate-200 dark:border-slate-700">{h.gender}</td>
                                                            </tr>
                                                        )) || <tr><td colSpan={5} className="p-4 text-center italic text-slate-400">No holders found.</td></tr>}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {activeTab === 'PRODUCT' && (
                                    <div className="space-y-8">
                                        <div className="border border-slate-200 dark:border-slate-700 rounded p-4">
                                            <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-4 border-b pb-2">Product Details</h3>
                                            <div className="grid grid-cols-4 gap-4 mb-6">
                                                <div><label className="text-xs text-slate-500">Face Value</label><input type="text" className="w-full p-2 border rounded" value={formData.faceValue || ''} onChange={e => handleChange('faceValue', e.target.value)} /></div>
                                                <div><label className="text-xs text-slate-500">Issue Size</label><input type="text" className="w-full p-2 border rounded" value={formData.issueSize || ''} onChange={e => handleChange('issueSize', e.target.value)} /></div>
                                                <div><label className="text-xs text-slate-500">Issue Open</label><input type="date" className="w-full p-2 border rounded" value={formData.issueOpenDate || ''} onChange={e => handleChange('issueOpenDate', e.target.value)} /></div>
                                                <div><label className="text-xs text-slate-500">Issue Close</label><input type="date" className="w-full p-2 border rounded" value={formData.issueCloseDate || ''} onChange={e => handleChange('issueCloseDate', e.target.value)} /></div>
                                                <div><label className="text-xs text-slate-500">Allotment Date</label><input type="date" className="w-full p-2 border rounded" value={formData.allotmentDate || ''} onChange={e => handleChange('allotmentDate', e.target.value)} /></div>
                                                <div><label className="text-xs text-slate-500">Redemption Date</label><input type="date" className="w-full p-2 border rounded" value={formData.redemptionDate || ''} onChange={e => handleChange('redemptionDate', e.target.value)} /></div>
                                            </div>

                                            <h4 className="text-xs font-semibold mb-2 text-slate-600 dark:text-slate-400">Initial Fixing Date</h4>
                                            <div className="overflow-x-auto mb-4">
                                                <table className="w-full text-xs text-left border border-slate-200 dark:border-slate-700">
                                                    <thead className="bg-slate-50 dark:bg-slate-800">
                                                        <tr>
                                                            <th className="p-2 border">Name</th><th className="p-2 border">Branch</th><th className="p-2 border">A/C No</th><th className="p-2 border">Txn Id</th><th className="p-2 border">Funds Received</th><th className="p-2 border">Type</th><th className="p-2 border">IFSC</th><th className="p-2 border">Account For</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {formData.initialFixingDateDetails?.map((b, i) => (
                                                            <tr key={i}><td className="p-2 border">{b.name}</td><td className="p-2 border">{b.branch}</td><td className="p-2 border">{b.accountNumber}</td><td className="p-2 border">{b.transactionId}</td><td className="p-2 border">{b.fundsReceived}</td><td className="p-2 border">{b.accountType}</td><td className="p-2 border">{b.ifscCode}</td><td className="p-2 border">{b.accountFor}</td></tr>
                                                        )) || <tr><td colSpan={8} className="p-4 text-center italic">No data.</td></tr>}
                                                    </tbody>
                                                </table>
                                            </div>

                                            <h4 className="text-xs font-semibold mb-2 text-slate-600 dark:text-slate-400">Final Fixing Date</h4>
                                            <div className="overflow-x-auto">
                                                <table className="w-full text-xs text-left border border-slate-200 dark:border-slate-700">
                                                    <thead className="bg-slate-50 dark:bg-slate-800">
                                                        <tr><th className="p-2 border text-center">Fixing Date</th></tr>
                                                    </thead>
                                                    <tbody>
                                                        <tr><td className="p-4 text-center italic text-slate-400">No data available.</td></tr>
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {activeTab === 'TRADE' && !isNCD && (
                                    <div className="space-y-8">
                                        {/* Execution Details */}
                                        <div className="border border-slate-200 dark:border-slate-700 rounded p-4">
                                            <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-4 border-b pb-2">Execution Details</h3>
                                            <h4 className="text-xs font-semibold mb-2">Client Demat</h4>
                                            <div className="overflow-x-auto mb-6">
                                                <table className="w-full text-xs text-left border border-slate-200 dark:border-slate-700">
                                                    <thead className="bg-slate-50 dark:bg-slate-800">
                                                        <tr>
                                                            <th className="p-2 border">Depository</th><th className="p-2 border">DP Name</th><th className="p-2 border">DP Id</th><th className="p-2 border">Client ID</th><th className="p-2 border">Debentures</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {formData.executionClientDemat?.map((d, i) => (
                                                            <tr key={i}><td className="p-2 border">{d.depository}</td><td className="p-2 border">{d.dpName}</td><td className="p-2 border">{d.dpId}</td><td className="p-2 border">{d.clientId}</td><td className="p-2 border">{d.debentures}</td></tr>
                                                        )) || <tr><td colSpan={5} className="p-4 text-center italic">No demat found.</td></tr>}
                                                    </tbody>
                                                </table>
                                            </div>
                                            <h4 className="text-xs font-semibold mb-2">Client Bank</h4>
                                            <div className="overflow-x-auto">
                                                <table className="w-full text-xs text-left border border-slate-200 dark:border-slate-700">
                                                    <thead className="bg-slate-50 dark:bg-slate-800">
                                                        <tr>
                                                            <th className="p-2 border">Bank Name</th><th className="p-2 border">Branch</th><th className="p-2 border">A/C No</th><th className="p-2 border">UTR/Cheque</th><th className="p-2 border">Allocated</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {formData.executionClientBank?.map((b, i) => (
                                                            <tr key={i}><td className="p-2 border">{b.name}</td><td className="p-2 border">{b.branch}</td><td className="p-2 border">{b.accountNumber}</td><td className="p-2 border">{b.utr || b.chequeNo || 'N/A'}</td><td className="p-2 border">{b.fundsAllocated}</td></tr>
                                                        )) || <tr><td colSpan={5} className="p-4 text-center italic">No bank found.</td></tr>}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>

                                        {/* Entity Bank & Charges */}
                                        <div className="border border-slate-200 dark:border-slate-700 rounded p-4">
                                            <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-4 border-b pb-2">Entity Bank & Charges</h3>
                                            <div className="grid grid-cols-4 gap-4 mb-4">
                                                <div><label className="text-xs text-slate-500">Principal</label><input type="text" className="w-full p-2 border rounded" value={formData.principalAmount || ''} onChange={e => handleChange('principalAmount', e.target.value)} /></div>
                                                <div><label className="text-xs text-slate-500">Premium</label><input type="text" className="w-full p-2 border rounded" value={formData.premium || ''} onChange={e => handleChange('premium', e.target.value)} /></div>
                                                <div><label className="text-xs text-slate-500">Units</label><input type="text" className="w-full p-2 border rounded" value={formData.units || ''} onChange={e => handleChange('units', e.target.value)} /></div>
                                                <div><label className="text-xs text-slate-500">Charges Type</label><input type="text" className="w-full p-2 border rounded" value={formData.chargesType || ''} onChange={e => handleChange('chargesType', e.target.value)} /></div>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {activeTab === 'POSITION' && isMLD && (
                                    <div className="space-y-6">
                                        <div className="border border-slate-200 dark:border-slate-700 rounded p-4">
                                            <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-4 border-b pb-2">Position Parameters Details</h3>
                                            <div className="grid grid-cols-4 gap-4">
                                                <div><label className="text-xs text-slate-500">Notional Tranche</label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900" value={formData.notionalTranche || ''} onChange={e => handleChange('notionalTranche', e.target.value)} /></div>
                                                <div><label className="text-xs text-slate-500">Symbol</label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900 bg-slate-100" value={formData.symbol || ''} readOnly /></div>
                                                <div>
                                                    <label className="text-xs text-slate-500">Option Right</label>
                                                    <select className="w-full p-2 border rounded dark:bg-slate-900" value={formData.optionCallPut || ''} onChange={e => handleChange('optionCallPut', e.target.value)}>
                                                        <option value="">Select</option><option value="Call">Call</option><option value="Put">Put</option>
                                                    </select>
                                                </div>
                                                <div>
                                                    <label className="text-xs text-slate-500">Option Type</label>
                                                    <select className="w-full p-2 border rounded dark:bg-slate-900" value={formData.optionType || ''} onChange={e => handleChange('optionType', e.target.value)}>
                                                        <option value="Vanilla">Vanilla</option><option value="Exotic">Exotic</option>
                                                    </select>
                                                </div>
                                                <div>
                                                    <label className="text-xs text-slate-500">Direction</label>
                                                    <select className="w-full p-2 border rounded dark:bg-slate-900" value={formData.direction || ''} onChange={e => handleChange('direction', e.target.value)}>
                                                        <option value="Long">Long</option><option value="Short">Short</option>
                                                    </select>
                                                </div>
                                                <div><label className="text-xs text-slate-500">Initial Fixing Dates</label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900 bg-slate-100" value={formData.ppObservationDates || ''} readOnly /></div>
                                                <div><label className="text-xs text-slate-500">Final Fixing Dates</label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900 bg-slate-100" value={selectedProduct?.finalFixingDates || ''} readOnly /></div>
                                                <div><label className="text-xs text-slate-500">Redemption Date</label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900 bg-slate-100" value={formData.redemptionDate || ''} readOnly /></div>
                                                <div><label className="text-xs text-slate-500">Start Date</label><input type="date" className="w-full p-2 border rounded dark:bg-slate-900 bg-slate-100" value={formData.startDate || ''} readOnly /></div>
                                                <div><label className="text-xs text-slate-500">Expiry Date</label><input type="date" className="w-full p-2 border rounded dark:bg-slate-900 bg-slate-100" value={formData.expiry || ''} readOnly /></div>
                                                <div><label className="text-xs text-slate-500">Initiation Spot</label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900" value={formData.referenceSpot || ''} onChange={e => handleChange('referenceSpot', e.target.value)} /></div>
                                                <div><label className="text-xs text-slate-500">Strike</label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900" value={formData.strike || ''} onChange={e => handleChange('strike', e.target.value)} /></div>
                                                <div><label className="text-xs text-slate-500">Participation (PR)</label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900" value={formData.participation || ''} onChange={e => handleChange('participation', e.target.value)} /></div>
                                                <div><label className="text-xs text-slate-500">Quantity</label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900 bg-slate-100" value={formData.quantity || ''} readOnly /></div>
                                                <div><label className="text-xs text-slate-500">Volatility</label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900" value={formData.volatility || ''} onChange={e => handleChange('volatility', e.target.value)} /></div>
                                                <div><label className="text-xs text-slate-500">Risk Free Rate (Rfr)</label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900" value={formData.rfr || ''} onChange={e => handleChange('rfr', e.target.value)} /></div>
                                                <div><label className="text-xs text-slate-500">Coupon</label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900" value={formData.coupon || ''} onChange={e => handleChange('coupon', e.target.value)} /></div>
                                            </div>
                                            <div className="grid grid-cols-2 gap-4 mt-6">
                                                <div><label className="text-xs text-slate-500">Observation Dates</label><textarea className="w-full p-2 border rounded dark:bg-slate-900" value={formData.ppObservationDates || ''} onChange={e => handleChange('ppObservationDates', e.target.value)} rows={2} /></div>
                                                <div><label className="text-xs text-slate-500">Contingent Observation</label><textarea className="w-full p-2 border rounded dark:bg-slate-900" value={formData.contingentObservationDates || ''} onChange={e => handleChange('contingentObservationDates', e.target.value)} rows={2} /></div>
                                                <div><label className="text-xs text-slate-500">Binary Details</label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900" value={formData.binaryDetails || ''} onChange={e => handleChange('binaryDetails', e.target.value)} /></div>
                                                <div><label className="text-xs text-slate-500">Barrier Details</label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900" value={formData.barrierDetails || ''} onChange={e => handleChange('barrierDetails', e.target.value)} /></div>
                                                <div><label className="text-xs text-slate-500">Autocall Details</label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900" value={formData.autocallDetails || ''} onChange={e => handleChange('autocallDetails', e.target.value)} /></div>
                                                <div><label className="text-xs text-slate-500">Flexible Barrier</label><input type="text" className="w-full p-2 border rounded dark:bg-slate-900" value={formData.flexibleBarrier || ''} onChange={e => handleChange('flexibleBarrier', e.target.value)} /></div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </>
                        ) : (
                            <div className="flex flex-col items-center justify-center min-h-[400px] text-slate-400">
                                <Search className="w-12 h-12 mb-4 opacity-20" />
                                <p>Select a subscription to edit or click + to add new.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LaunchSubscription;
