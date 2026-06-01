import React, { useMemo, useState } from 'react';
import { Product, ProductStatus } from '../../types';
import { CheckCircleIcon, XIcon, EyeIcon } from '../icons';
import { TechInput, TechTextarea } from '../TechComponents';


interface ProductApprovalProps {
    products: Product[];
    onSaveProduct: (p: Partial<Product>) => void;
    onViewProduct: (p: Product) => void;
}

const StatusTag: React.FC<{ status: ProductStatus }> = ({ status }) => {
    // ...
}


// Reusable Modal for Status Update
const StatusUpdateModal: React.FC<{
    isOpen: boolean;
    type: 'approve' | 'reject';
    onClose: () => void;
    onConfirm: (comments: string) => void;
}> = ({ isOpen, type, onClose, onConfirm }) => {
    const [comments, setComments] = useState('');
    const [error, setError] = useState('');

    if (!isOpen) return null;

    const handleConfirm = () => {
        if (type === 'reject' && !comments.trim()) {
            setError('Comments are required for rejection.');
            return;
        }
        onConfirm(comments);
        setComments('');
        setError('');
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl max-w-md w-full mx-4 p-6">
                <h3 className={`text-lg font-bold mb-4 ${type === 'approve' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                    {type === 'approve' ? 'Approve Product' : 'Reject Product'}
                </h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                    {type === 'approve'
                        ? 'Are you sure you want to approve this product? You can add optional comments below.'
                        : 'Are you sure you want to reject this product? Please provide a reason.'}
                </p>
                <div className="mb-4">
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                        Comments {type === 'reject' && <span className="text-red-500">*</span>}
                    </label>
                    <textarea
                        className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-blue-500"
                        rows={3}
                        value={comments}
                        onChange={(e) => {
                            setComments(e.target.value);
                            setError('');
                        }}
                        placeholder={type === 'approve' ? "Optional approval notes..." : "Reason for rejection..."}
                    />
                    {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
                </div>
                <div className="flex justify-end space-x-3">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-700 rounded hover:bg-slate-200 dark:hover:bg-slate-600"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleConfirm}
                        className={`px-4 py-2 text-white rounded font-medium ${type === 'approve' ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'}`}
                    >
                        {type === 'approve' ? 'Confirm Approval' : 'Confirm Rejection'}
                    </button>
                </div>
            </div>
        </div>
    );
};

const ProductApproval: React.FC<ProductApprovalProps> = ({ products, onSaveProduct, onViewProduct }) => {
    const [activeTab, setActiveTab] = useState<'pending' | 'approved' | 'rejected'>('pending');
    const [searchTerm, setSearchTerm] = useState('');

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalType, setModalType] = useState<'approve' | 'reject'>('approve');
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

    const filteredProducts = useMemo(() => {
        // ... (keep existing filter logic)
        return products.filter(p => {
            // Main tab filter
            if (activeTab === 'pending' && (p.status !== ProductStatus.PENDING_APPROVAL || !p.readyForApproval)) return false;
            if (activeTab === 'approved' && p.status !== ProductStatus.APPROVED) return false;
            if (activeTab === 'rejected' && p.status !== ProductStatus.REJECTED) return false;

            // Search filter
            if (searchTerm && !p.productCode.toLowerCase().includes(searchTerm.toLowerCase()) && !p.name?.toLowerCase().includes(searchTerm.toLowerCase())) {
                return false;
            }
            return true;
        });
    }, [products, activeTab, searchTerm]);

    const initiateAction = (product: Product, type: 'approve' | 'reject') => {
        setSelectedProduct(product);
        setModalType(type);
        setIsModalOpen(true);
    };

    const handleConfirmAction = (comments: string) => {
        if (!selectedProduct) return;

        const newStatus = modalType === 'approve' ? ProductStatus.APPROVED : ProductStatus.REJECTED;
        const actionText = modalType === 'approve' ? 'Approved' : 'Rejected';

        const updatedProduct = {
            ...selectedProduct,
            status: newStatus,
            auditTrail: [
                ...(selectedProduct.auditTrail || []),
                {
                    timestamp: new Date().toISOString(),
                    user: 'approval.manager',
                    action: `Product ${actionText}. Comments: ${comments || 'None'}`
                }
            ]
        };
        onSaveProduct(updatedProduct);
        setSelectedProduct(null);
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Product Approval</h1>

            {/* KEEP TABS AND SEARCH AS IS */}
            {/* ... */}
            <div className="border-b border-slate-200 dark:border-slate-700">
                <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                    {['pending', 'approved', 'rejected'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab as any)}
                            className={`
                                group inline-flex items-center py-4 px-1 border-b-2 font-medium text-sm capitalize
                                ${activeTab === tab
                                    ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                                    : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300 dark:text-slate-400 dark:hover:text-slate-300'}
                            `}
                        >
                            {tab}
                            <span className={`ml-3 py-0.5 px-2.5 rounded-full text-xs font-medium ${activeTab === tab ? 'bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-200' : 'bg-slate-100 text-slate-900 dark:bg-slate-700 dark:text-slate-300'}`}>
                                {products.filter(p => {
                                    if (tab === 'pending') return p.status === ProductStatus.PENDING_APPROVAL;
                                    if (tab === 'approved') return p.status === ProductStatus.APPROVED;
                                    if (tab === 'rejected') return p.status === ProductStatus.REJECTED;
                                    return false;
                                }).length}
                            </span>
                        </button>
                    ))}
                </nav>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
                <div className="flex justify-between mb-4">
                    <input
                        type="text"
                        placeholder="Search by Product Code or Name..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full max-w-md px-4 py-2 border border-slate-300 rounded-md dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                    />
                </div>
                {/* ... TABLE ... */}
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
                        <thead className="text-xs text-slate-700 uppercase bg-slate-50 dark:bg-slate-700 dark:text-slate-300">
                            <tr>
                                <th className="px-6 py-3 font-semibold tracking-wider">Product Code</th>
                                <th className="px-6 py-3 font-semibold tracking-wider">Name</th>
                                <th className="px-6 py-3 font-semibold tracking-wider">Status</th>
                                <th className="px-6 py-3 font-semibold tracking-wider">Issue Size</th>
                                <th className="px-6 py-3 font-semibold tracking-wider text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredProducts.length > 0 ? (
                                filteredProducts.map((p, index) => (
                                    <tr key={p.id} className={`border-b dark:border-slate-700 ${index % 2 === 0 ? 'bg-white dark:bg-slate-800' : 'bg-slate-50 dark:bg-slate-800/50'} hover:bg-slate-100 dark:hover:bg-slate-700`}>
                                        <td className="px-6 py-4 font-mono text-slate-800 dark:text-slate-200">{p.productCode}</td>
                                        <td className="px-6 py-4">{p.name || 'N/A'}</td>
                                        <td className="px-6 py-4"><StatusTag status={p.status} /></td>
                                        <td className="px-6 py-4">₹{(p.issueSize || 0).toLocaleString()}</td>
                                        <td className="px-6 py-4 text-center">
                                            <div className="flex items-center justify-center space-x-3">
                                                <button
                                                    onClick={() => onViewProduct(p)}
                                                    className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                                                    title="View Details"
                                                >
                                                    <EyeIcon className="w-5 h-5" />
                                                </button>

                                                {activeTab === 'pending' && (
                                                    <>
                                                        <button
                                                            onClick={() => initiateAction(p, 'approve')}
                                                            className="text-green-600 hover:text-green-800 dark:text-green-400"
                                                            title="Approve"
                                                        >
                                                            <CheckCircleIcon className="w-5 h-5" />
                                                        </button>
                                                        <button
                                                            onClick={() => initiateAction(p, 'reject')}
                                                            className="text-red-600 hover:text-red-800 dark:text-red-400"
                                                            title="Reject"
                                                        >
                                                            <XIcon className="w-5 h-5" />
                                                        </button>
                                                    </>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={5} className="px-6 py-8 text-center text-slate-500 dark:text-slate-400">
                                        No products found in {activeTab}
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Status Update Modal */}
            <StatusUpdateModal
                isOpen={isModalOpen}
                type={modalType}
                onClose={() => setIsModalOpen(false)}
                onConfirm={handleConfirmAction}
            />
        </div>
    );
};

export default ProductApproval;
