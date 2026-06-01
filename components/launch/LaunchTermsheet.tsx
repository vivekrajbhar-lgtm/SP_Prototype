import React, { useState } from 'react';
import { Plus, Search, Trash2, Save, X, Edit2, CheckSquare, Square } from 'lucide-react';
import { LaunchTermsheetData, Status, InvestmentDetail, Issuer, Product } from '../../types';

interface LaunchTermsheetProps {
    data: LaunchTermsheetData[];
    onSave: (data: Partial<LaunchTermsheetData>) => void;
    onDelete: (id: string) => void;
    issuers: Issuer[];
    products: Product[];
}

const LaunchTermsheet: React.FC<LaunchTermsheetProps> = ({ data = [], onSave, onDelete, issuers = [], products = [] }) => {
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [formData, setFormData] = useState<Partial<LaunchTermsheetData>>({});
    const [isEditing, setIsEditing] = useState(false);

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentDetail, setCurrentDetail] = useState<Partial<InvestmentDetail>>({});
    const [editingDetailId, setEditingDetailId] = useState<string | null>(null);

    const handleSelect = (item: LaunchTermsheetData) => {
        setSelectedId(item.id);
        setFormData({ ...item });
        setIsEditing(true);
    };

    const handleAddNew = () => {
        setSelectedId('NEW');
        setFormData({
            entity: 'NWIL',
            issuance: '',
            status: Status.ACTIVE,
            investmentDetails: []
        });
        setIsEditing(true);
    };

    const handleSaveLocal = () => {
        if (!formData.issuance) return;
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

    // Modal Handlers
    const openAddModal = () => {
        setCurrentDetail({
            applicationNumber: '',
            investorName: '',
            pan: '',
            investorType: '',
            distributor: '',
            externalRm: '',
            mailerType: '',
            investmentAmount: '',
            lob: 'Global Investment Solution',
            email: '',
            launchMailStatus: false,
            filePath: '',
            anmolStatus: '',
            link: ''
        });
        setEditingDetailId(null);
        setIsModalOpen(true);
    };

    const openEditModal = (detail: InvestmentDetail) => {
        setCurrentDetail({ ...detail });
        setEditingDetailId(detail.id);
        setIsModalOpen(true);
    };

    const saveDetail = () => {
        const newDetail = { ...currentDetail } as InvestmentDetail;
        let updatedDetails = [...(formData.investmentDetails || [])];

        if (editingDetailId) {
            updatedDetails = updatedDetails.map(d => d.id === editingDetailId ? { ...newDetail, id: editingDetailId } : d);
        } else {
            updatedDetails.push({ ...newDetail, id: Date.now().toString() });
        }

        setFormData({ ...formData, investmentDetails: updatedDetails });
        setIsModalOpen(false);
    };

    const deleteDetail = (id: string) => {
        const updatedDetails = (formData.investmentDetails || []).filter(d => d.id !== id);
        setFormData({ ...formData, investmentDetails: updatedDetails });
    };

    const filteredData = data.filter(item =>
        item.entity?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.issuance?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="flex h-[calc(100vh-150px)] bg-slate-50 dark:bg-slate-900 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 shadow-sm">
            {/* Sidebar List */}
            <div className="w-1/4 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 flex flex-col">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-800">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">Launch Termsheet</span>
                    <button
                        onClick={handleAddNew}
                        className="p-1.5 bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300 rounded hover:bg-blue-200 dark:hover:bg-blue-800 transition"
                        title="Add New Termsheet"
                    >
                        <Plus className="w-4 h-4" />
                    </button>
                </div>

                <div className="p-4 border-b border-slate-200 dark:border-slate-700">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                        <input
                            type="text"
                            placeholder="Search..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-9 pr-4 py-2 text-sm border border-slate-300 dark:border-slate-600 rounded-md bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto">
                    {filteredData.map(item => (
                        <div
                            key={item.id}
                            onClick={() => handleSelect(item)}
                            className={`px-4 py-3 cursor-pointer text-sm border-l-4 transition-colors ${selectedId === item.id
                                ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-500 text-blue-700 dark:text-blue-300 font-medium'
                                : 'border-transparent text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700/50'
                                }`}
                        >
                            <div className="font-medium">{item.entity || 'Unknown Entity'}</div>
                            <div className="text-xs text-slate-400">{item.issuance || 'No Issuance'}</div>
                        </div>
                    ))}
                    {filteredData.length === 0 && (
                        <div className="p-4 text-center text-xs text-slate-400 dark:text-slate-500 italic">
                            No Item found
                        </div>
                    )}
                </div>
            </div>

            {/* Main Content Form */}
            <div className="flex-1 bg-white dark:bg-slate-800 flex flex-col overflow-y-auto relative">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center sticky top-0 bg-white dark:bg-slate-800 z-10 h-[65px]">
                    <div className="flex items-center gap-2">
                        <div className="text-slate-400">
                            <span className="text-xl">≡</span>
                        </div>
                        <h2 className="text-lg font-semibold text-red-500 dark:text-red-400">Launch Termsheet</h2>
                    </div>
                    {isEditing && (
                        <div className="flex space-x-2">
                            {selectedId !== 'NEW' && (
                                <button
                                    onClick={handleDeleteLocal}
                                    className="px-3 py-1.5 text-sm text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/30 rounded border border-red-200 dark:border-red-800 transition flex items-center gap-1"
                                >
                                    <Trash2 className="w-4 h-4" /> Delete
                                </button>
                            )}
                            <button
                                onClick={handleSaveLocal}
                                className="px-3 py-1.5 text-sm text-white bg-blue-600 hover:bg-blue-700 rounded shadow-sm transition flex items-center gap-1"
                            >
                                <Save className="w-4 h-4" /> Save
                            </button>
                        </div>
                    )}
                </div>

                <div className="p-8 max-w-6xl">
                    {isEditing ? (
                        <div className="flex flex-col gap-8">
                            {/* Top Section */}
                            <div className="grid grid-cols-2 gap-8">
                                <div className="col-span-1">
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">
                                        Entity
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.entity || ''}
                                        onChange={(e) => setFormData({ ...formData, entity: e.target.value })}
                                        className="w-full p-2 border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                                        placeholder="Use Dropdown"
                                        readOnly
                                        hidden
                                    />
                                    <select
                                        value={formData.entity || ''}
                                        onChange={(e) => setFormData({ ...formData, entity: e.target.value })}
                                        className="w-full p-2 border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                                    >
                                        <option value="">Select Entity</option>
                                        {issuers.map(i => (
                                            <option key={i.id} value={i.name}>{i.name}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="col-span-1">
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">
                                        Issuance <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        value={formData.issuance || ''}
                                        onChange={(e) => setFormData({ ...formData, issuance: e.target.value })}
                                        className="w-full p-2 border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                                    >
                                        <option value="">Select Product</option>
                                        {products.map(p => (
                                            <option key={p.id} value={p.productCode}>{p.productCode} - {p.securityName}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* Investment Details Table Section */}
                            <div>
                                <h3 className="text-md font-semibold text-orange-500 mb-2">Investment Details</h3>
                                <div className="border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
                                    {/* Toolbar */}
                                    <div className="p-2 bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
                                        <button
                                            onClick={openAddModal}
                                            className="p-1 px-3 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded shadow-sm hover:bg-slate-50 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200"
                                        >
                                            <Plus className="w-4 h-4" />
                                        </button>
                                    </div>

                                    {/* Table */}
                                    <div className="overflow-x-auto">
                                        <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
                                            <thead className="bg-slate-50 dark:bg-slate-800">
                                                <tr>
                                                    <th className="px-3 py-2 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Application Number</th>
                                                    <th className="px-3 py-2 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Investor Name</th>
                                                    <th className="px-3 py-2 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">PAN</th>
                                                    <th className="px-3 py-2 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Amount</th>
                                                    <th className="px-3 py-2 text-center text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                                                    <th className="px-3 py-2 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody className="bg-white dark:bg-slate-900 divide-y divide-slate-200 dark:divide-slate-700">
                                                {formData.investmentDetails?.map((detail) => (
                                                    <tr key={detail.id}>
                                                        <td className="px-3 py-2 whitespace-nowrap text-sm text-slate-900 dark:text-white">{detail.applicationNumber}</td>
                                                        <td className="px-3 py-2 whitespace-nowrap text-sm text-slate-900 dark:text-white">{detail.investorName}</td>
                                                        <td className="px-3 py-2 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400">{detail.pan}</td>
                                                        <td className="px-3 py-2 whitespace-nowrap text-sm text-slate-900 dark:text-white">{detail.investmentAmount}</td>
                                                        <td className="px-3 py-2 whitespace-nowrap text-sm text-center">
                                                            {detail.launchMailStatus ? <CheckSquare className="w-4 h-4 inline text-green-500" /> : <Square className="w-4 h-4 inline text-slate-300" />}
                                                        </td>
                                                        <td className="px-3 py-2 whitespace-nowrap text-right text-sm font-medium">
                                                            <button onClick={() => openEditModal(detail)} className="text-blue-600 hover:text-blue-900 mr-2"><Edit2 className="w-4 h-4" /></button>
                                                            <button onClick={() => deleteDetail(detail.id)} className="text-red-600 hover:text-red-900"><Trash2 className="w-4 h-4" /></button>
                                                        </td>
                                                    </tr>
                                                ))}
                                                {(!formData.investmentDetails || formData.investmentDetails.length === 0) && (
                                                    <tr>
                                                        <td colSpan={6} className="px-3 py-8 text-center text-sm text-slate-500 italic">No data to display.</td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full text-slate-400 mt-20">
                            <p>Select a termsheet to edit or click + to add new.</p>
                        </div>
                    )}
                </div>

                {/* Modal */}
                {isModalOpen && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                        <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
                            <div className="flex justify-between items-center p-4 border-b border-slate-200 dark:border-slate-700">
                                <h3 className="text-lg font-semibold text-orange-500">Investment Details</h3>
                                <button onClick={() => setIsModalOpen(false)}><X className="w-6 h-6 text-slate-500" /></button>
                            </div>
                            <div className="p-6 grid grid-cols-3 gap-6">
                                {/* Row 1 */}
                                <div>
                                    <label className="block text-xs font-medium text-slate-500 mb-1">Application Number</label>
                                    <input type="text" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600"
                                        value={currentDetail.applicationNumber || ''} onChange={e => setCurrentDetail({ ...currentDetail, applicationNumber: e.target.value })} />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-slate-500 mb-1">Investor Name <span className="text-red-500">*</span></label>
                                    <input type="text" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600"
                                        value={currentDetail.investorName || ''} onChange={e => setCurrentDetail({ ...currentDetail, investorName: e.target.value })} />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-slate-500 mb-1">PAN <span className="text-red-500">*</span></label>
                                    <input type="text" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600"
                                        value={currentDetail.pan || ''} onChange={e => setCurrentDetail({ ...currentDetail, pan: e.target.value })} />
                                </div>

                                {/* Row 2 */}
                                <div>
                                    <label className="block text-xs font-medium text-slate-500 mb-1">Investor Type</label>
                                    <select className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600"
                                        value={currentDetail.investorType || ''} onChange={e => setCurrentDetail({ ...currentDetail, investorType: e.target.value })}>
                                        <option value="">Select</option>
                                        <option value="Individual">Individual</option>
                                        <option value="Corporate">Corporate</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-slate-500 mb-1">Distributor</label>
                                    <input type="text" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600"
                                        value={currentDetail.distributor || ''} onChange={e => setCurrentDetail({ ...currentDetail, distributor: e.target.value })} />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-slate-500 mb-1">External RM</label>
                                    <input type="text" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600"
                                        value={currentDetail.externalRm || ''} onChange={e => setCurrentDetail({ ...currentDetail, externalRm: e.target.value })} />
                                </div>

                                {/* Row 3 */}
                                <div>
                                    <label className="block text-xs font-medium text-slate-500 mb-1">Mailer Type</label>
                                    <select className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600"
                                        value={currentDetail.mailerType || ''} onChange={e => setCurrentDetail({ ...currentDetail, mailerType: e.target.value })}>
                                        <option value="">Select</option>
                                        <option value="Email">Email</option>
                                        <option value="Physical">Physical</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-slate-500 mb-1">Investment Amount</label>
                                    <input type="text" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600"
                                        value={currentDetail.investmentAmount || ''} onChange={e => setCurrentDetail({ ...currentDetail, investmentAmount: e.target.value })} />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-slate-500 mb-1">Lob</label>
                                    <input type="text" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600"
                                        value={currentDetail.lob || 'Global Investment Solution'} onChange={e => setCurrentDetail({ ...currentDetail, lob: e.target.value })} />
                                </div>

                                {/* Row 4 - AML */}
                                <div className="col-span-3 border p-3 rounded dark:border-slate-600">
                                    <h4 className="text-sm font-semibold mb-2">AML Details</h4>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-medium text-slate-500 mb-1">Anmol Status</label>
                                            <select className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600"
                                                value={currentDetail.anmolStatus || ''} onChange={e => setCurrentDetail({ ...currentDetail, anmolStatus: e.target.value })}>
                                                <option value="">Select</option>
                                                <option value="Verified">Verified</option>
                                                <option value="Pending">Pending</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium text-slate-500 mb-1">Link</label>
                                            <input type="text" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600"
                                                value={currentDetail.link || ''} onChange={e => setCurrentDetail({ ...currentDetail, link: e.target.value })} />
                                        </div>
                                    </div>
                                </div>

                                {/* Row 5 */}
                                <div>
                                    <label className="block text-xs font-medium text-slate-500 mb-1">Email</label>
                                    <input type="email" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600"
                                        value={currentDetail.email || ''} onChange={e => setCurrentDetail({ ...currentDetail, email: e.target.value })} />
                                </div>
                                <div className="flex items-center pt-5">
                                    <input type="checkbox" className="mr-2"
                                        checked={currentDetail.launchMailStatus || false} onChange={e => setCurrentDetail({ ...currentDetail, launchMailStatus: e.target.checked })} />
                                    <label className="text-sm text-slate-700 dark:text-slate-200">Launch Mail Status</label>
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-slate-500 mb-1">File Path</label>
                                    <input type="text" className="w-full p-2 border rounded dark:bg-slate-900 dark:border-slate-600"
                                        value={currentDetail.filePath || ''} onChange={e => setCurrentDetail({ ...currentDetail, filePath: e.target.value })} />
                                </div>
                            </div>
                            <div className="p-4 border-t border-slate-200 dark:border-slate-700 flex justify-end gap-2">
                                <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 border rounded hover:bg-slate-50 dark:hover:bg-slate-700">Cancel</button>
                                <button onClick={saveDetail} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Accept</button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default LaunchTermsheet;
