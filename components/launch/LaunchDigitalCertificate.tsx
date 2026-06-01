import React, { useState, useEffect } from 'react';
import { Plus, Search, Trash2, Save, X } from 'lucide-react';
import { DigitalCertificate, Status } from '../../types';
// import { TechInput, TechSelect } from '../TechComponents'; // Commented out for Safe Mode

interface LaunchDigitalCertificateProps {
    certificates: DigitalCertificate[];
    onSave: (data: Partial<DigitalCertificate>) => void;
    onDelete: (id: string) => void;
}

const LaunchDigitalCertificate: React.FC<LaunchDigitalCertificateProps> = ({ certificates = [], onSave, onDelete }) => {
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [formData, setFormData] = useState<Partial<DigitalCertificate>>({});
    const [isEditing, setIsEditing] = useState(false);

    // Filter certificates
    const filteredCertificates = certificates.filter(item =>
        item.certificateCode?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.signatoryName?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleSelect = (item: DigitalCertificate) => {
        setSelectedId(item.id);
        setFormData({ ...item });
        setIsEditing(true);
    };

    const handleAddNew = () => {
        console.log("Handle Add New Clicked");
        setSelectedId('NEW');
        setFormData({
            certificateCode: `DSC${String(certificates.length + 1).padStart(3, '0')}`,
            certificateStatus: 'Active',
            entity: 'Nuvama Wealth and Investment Limited',
            signatoryName: '',
            designation: '',
            location: '',
            remarks: '',
            certificateIssuer: '',
            price: '',
            purchaseOrderNumber: '',
            purchaseDate: '',
            certificateExpiry: '',
            certificatePath: '',
            certificatePassword: '',
            membershipNumber: '',
            address: ''
        });
        setIsEditing(true);
    };

    const handleSaveLocal = () => {
        if (!formData.certificateCode || !formData.signatoryName) return;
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

    return (
        <div className="flex h-[calc(100vh-150px)] bg-slate-50 dark:bg-slate-900 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 shadow-sm">
            {/* Sidebar List */}
            <div className="w-1/4 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 flex flex-col">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-800">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">Digital Certificate</span>
                    <button
                        onClick={handleAddNew}
                        className="p-1.5 bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300 rounded hover:bg-blue-200 dark:hover:bg-blue-800 transition"
                        title="Add New Certificate"
                    >
                        <Plus className="w-4 h-4" />
                    </button>
                </div>

                <div className="p-4 border-b border-slate-200 dark:border-slate-700">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                        <input
                            type="text"
                            placeholder="Type here to search..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-9 pr-4 py-2 text-sm border border-slate-300 dark:border-slate-600 rounded-md bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto">
                    {filteredCertificates.map(item => (
                        <div
                            key={item.id}
                            onClick={() => handleSelect(item)}
                            className={`px-4 py-3 cursor-pointer text-sm border-l-4 transition-colors ${selectedId === item.id
                                ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-500 text-blue-700 dark:text-blue-300 font-medium'
                                : 'border-transparent text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700/50'
                                }`}
                        >
                            <div className="font-medium">{item.signatoryName || 'Unknown Signatory'}</div>
                            <div className="text-xs text-slate-400">{item.certificateCode}</div>
                        </div>
                    ))}
                    {filteredCertificates.length === 0 && (
                        <div className="p-4 text-center text-xs text-slate-400 dark:text-slate-500 italic">
                            No certificates found
                        </div>
                    )}
                </div>
            </div>

            {/* Main Content Form */}
            <div className="flex-1 bg-white dark:bg-slate-800 flex flex-col overflow-y-auto">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center sticky top-0 bg-white dark:bg-slate-800 z-10 h-[65px]">
                    <div className="flex items-center gap-2">
                        <div className="text-slate-400">
                            <span className="text-xl">≡</span>
                        </div>
                        <h2 className="text-lg font-semibold text-red-500 dark:text-red-400">Digital Certificate</h2>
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

                <div className="p-8 max-w-5xl">
                    {isEditing ? (
                        <div className="grid grid-cols-3 gap-6">
                            {/* Row 1 */}
                            <div className="col-span-1">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">
                                    Certificate Code
                                </label>
                                <input
                                    type="text"
                                    value={formData.certificateCode || ''}
                                    onChange={(e) => setFormData({ ...formData, certificateCode: e.target.value })}
                                    className="w-full p-2 border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                                />
                            </div>
                            <div className="col-span-1">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">
                                    Entity
                                </label>
                                <select
                                    value={formData.entity || ''}
                                    onChange={(e) => setFormData({ ...formData, entity: e.target.value })}
                                    className="w-full p-2 border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                                >
                                    <option value="">Select Entity</option>
                                    <option value="Nuvama Wealth and Investment Limited">Nuvama Wealth and Investment Limited</option>
                                    <option value="Nuvama Clearing Services">Nuvama Clearing Services</option>
                                    <option value="Nuvama Asset Management">Nuvama Asset Management</option>
                                </select>
                            </div>
                            <div className="col-span-1">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">
                                    Signatory Name
                                </label>
                                <input
                                    type="text"
                                    value={formData.signatoryName || ''}
                                    onChange={(e) => setFormData({ ...formData, signatoryName: e.target.value })}
                                    className="w-full p-2 border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                                />
                            </div>

                            {/* Row 2 */}
                            <div className="col-span-1">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">
                                    Designation
                                </label>
                                <select
                                    value={formData.designation || ''}
                                    onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                                    className="w-full p-2 border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                                >
                                    <option value="">Select Designation</option>
                                    <option value="Director">Director</option>
                                    <option value="Authorised Signatory">Authorised Signatory</option>
                                    <option value="Company Secretary">Company Secretary</option>
                                    <option value="CFO">CFO</option>
                                </select>
                            </div>
                            <div className="col-span-1">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">
                                    Location
                                </label>
                                <input
                                    type="text"
                                    value={formData.location || ''}
                                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                    className="w-full p-2 border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                                />
                            </div>
                            <div className="col-span-1">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">
                                    Remarks
                                </label>
                                <input
                                    type="text"
                                    value={formData.remarks || ''}
                                    onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
                                    className="w-full p-2 border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                                />
                            </div>

                            {/* Row 3 */}
                            <div className="col-span-1">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">
                                    Certificate Issuer
                                </label>
                                <input
                                    type="text"
                                    value={formData.certificateIssuer || ''}
                                    onChange={(e) => setFormData({ ...formData, certificateIssuer: e.target.value })}
                                    className="w-full p-2 border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                                />
                            </div>
                            <div className="col-span-1">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">
                                    Price
                                </label>
                                <input
                                    type="text"
                                    value={formData.price || ''}
                                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                    className="w-full p-2 border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                                />
                            </div>
                            <div className="col-span-1">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">
                                    Purchase Order Number
                                </label>
                                <input
                                    type="text"
                                    value={formData.purchaseOrderNumber || ''}
                                    onChange={(e) => setFormData({ ...formData, purchaseOrderNumber: e.target.value })}
                                    className="w-full p-2 border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                                />
                            </div>

                            {/* Row 4 */}
                            <div className="col-span-1">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">
                                    Purchase Date
                                </label>
                                <input
                                    type="date"
                                    value={formData.purchaseDate || ''}
                                    onChange={(e) => setFormData({ ...formData, purchaseDate: e.target.value })}
                                    className="w-full p-2 border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                                />
                            </div>
                            <div className="col-span-1">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">
                                    Certificate Expiry
                                </label>
                                <input
                                    type="date"
                                    value={formData.certificateExpiry || ''}
                                    onChange={(e) => setFormData({ ...formData, certificateExpiry: e.target.value })}
                                    className="w-full p-2 border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                                />
                            </div>
                            <div className="col-span-1">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">
                                    Certificate Path
                                </label>
                                <input
                                    type="text"
                                    value={formData.certificatePath || ''}
                                    onChange={(e) => setFormData({ ...formData, certificatePath: e.target.value })}
                                    placeholder="Upload path or URL"
                                    className="w-full p-2 border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                                />
                            </div>

                            {/* Row 5 */}
                            <div className="col-span-1">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">
                                    Certificate Password
                                </label>
                                <input
                                    type="password"
                                    value={formData.certificatePassword || ''}
                                    onChange={(e) => setFormData({ ...formData, certificatePassword: e.target.value })}
                                    className="w-full p-2 border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                                />
                            </div>
                            <div className="col-span-1">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">
                                    Certificate Status
                                </label>
                                <select
                                    value={formData.certificateStatus || ''}
                                    onChange={(e) => setFormData({ ...formData, certificateStatus: e.target.value })}
                                    className="w-full p-2 border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                                >
                                    <option value="Active">Active</option>
                                    <option value="Expired">Expired</option>
                                    <option value="Revoked">Revoked</option>
                                </select>
                            </div>
                            <div className="col-span-1">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">
                                    Membership Number
                                </label>
                                <input
                                    type="text"
                                    value={formData.membershipNumber || ''}
                                    onChange={(e) => setFormData({ ...formData, membershipNumber: e.target.value })}
                                    className="w-full p-2 border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                                />
                            </div>

                            {/* Row 6 */}
                            <div className="col-span-3">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">
                                    Address
                                </label>
                                <input
                                    type="text"
                                    value={formData.address || ''}
                                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                    className="w-full p-2 border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                                />
                            </div>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full text-slate-400 mt-20">
                            <p>Select a certificate to edit or click + to add new.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default LaunchDigitalCertificate;
