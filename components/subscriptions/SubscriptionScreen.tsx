
import React, { useState } from 'react';
import { Subscription, Product, Distributor, Investor } from '../../types';
import { PlusIcon, CheckCircleIcon, XIcon } from '../icons';

interface SubscriptionScreenProps {
    subscriptions: Subscription[];
    onSaveSubscription: (sub: Partial<Subscription>) => void;
    products: Product[];
    distributors: Distributor[];
    investors: Investor[];
}

const inputStyles = "block w-full text-sm rounded-md border border-slate-300 bg-white focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700/50 dark:border-slate-600 dark:placeholder-slate-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 disabled:bg-slate-200 dark:disabled:bg-slate-600";

const SubscriptionModal: React.FC<{
    isOpen: boolean;
    onClose: () => void;
    onSave: (sub: Partial<Subscription>) => void;
    products: Product[];
    investors: Investor[];
}> = ({ isOpen, onClose, onSave, products, investors }) => {
    const [formData, setFormData] = useState<Partial<Subscription>>({ status: 'Pending' });
    const [selectedInvestor, setSelectedInvestor] = useState<Investor | null>(null);

    if (!isOpen) return null;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        if (name === 'investorId') {
            const investor = investors.find(i => i.id === value);
            setSelectedInvestor(investor || null);
        }
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
        onClose();
        setFormData({ status: 'Pending' });
        setSelectedInvestor(null);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center">
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg w-full max-w-lg">
                <div className="flex justify-between items-center p-6 border-b border-slate-200 dark:border-slate-700">
                    <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">New Subscription</h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><XIcon className="w-6 h-6" /></button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Product</label>
                            <select name="productId" onChange={handleChange} required className={`mt-1 ${inputStyles}`}>
                                <option value="">Select a Product</option>
                                {products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Investor</label>
                            <select name="investorId" onChange={handleChange} required className={`mt-1 ${inputStyles}`}>
                                <option value="">Select an Investor</option>
                                {investors.map(i => <option key={i.id} value={i.id}>{i.name} ({i.pan})</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Amount (₹)</label>
                            <input type="number" name="amount" onChange={handleChange} required className={`mt-1 ${inputStyles}`} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">UTR Number</label>
                            <input type="text" name="utr" onChange={handleChange} required className={`mt-1 ${inputStyles}`} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Bank Account</label>
                            <select name="bankAccountNumber" onChange={handleChange} required disabled={!selectedInvestor} className={`mt-1 ${inputStyles}`}>
                                <option value="">{selectedInvestor ? 'Select Account' : 'Select Investor First'}</option>
                                {selectedInvestor?.bankAccounts.map(acc => <option key={acc.accountNumber} value={acc.accountNumber}>{acc.bankName} - {acc.accountNumber} {acc.isPrimary ? '(Primary)' : ''}</option>)}
                            </select>
                        </div>
                    </div>
                    <div className="px-6 py-4 bg-slate-50 dark:bg-slate-700/50 flex justify-end space-x-3 rounded-b-xl">
                        <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md shadow-sm hover:bg-slate-50 dark:bg-slate-600 dark:text-slate-200 dark:border-slate-500 dark:hover:bg-slate-500">Cancel</button>
                        <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700">Submit Subscription</button>
                    </div>
                </form>
            </div>
        </div>
    );
};


const SubscriptionScreen: React.FC<SubscriptionScreenProps> = ({ subscriptions, onSaveSubscription, products, distributors, investors }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleApproval = (sub: Subscription, status: 'Approved' | 'Rejected') => {
        // Mock limit check
        if (status === 'Approved') {
            const availableLimit = products.find(p => p.id === sub.productId)?.issueSize || 0; // in Cr
            const currentSubscriptionTotal = subscriptions
                .filter(s => s.productId === sub.productId && s.status === 'Approved')
                .reduce((sum, s) => sum + s.amount, 0);

            if ((currentSubscriptionTotal + sub.amount) / 10000000 > availableLimit) {
                alert('Subscription rejected due to limit breach.');
                onSaveSubscription({ ...sub, status: 'Rejected' });
                return;
            }
        }
        onSaveSubscription({ ...sub, status });
    };

    const getProductName = (id: string) => products.find(p => p.id === id)?.name || 'N/A';

    return (
        <div className="space-y-6">
            <SubscriptionModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={onSaveSubscription}
                products={products}
                investors={investors}
            />
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Investor Subscriptions</h1>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                    <PlusIcon className="w-5 h-5 mr-2" />
                    New Subscription
                </button>
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
                        <thead className="text-xs text-slate-700 uppercase bg-slate-50 dark:bg-slate-700 dark:text-slate-300">
                            <tr>
                                <th scope="col" className="px-6 py-3 font-semibold tracking-wider">Investor</th>
                                <th scope="col" className="px-6 py-3 font-semibold tracking-wider">Product</th>
                                <th scope="col" className="px-6 py-3 font-semibold tracking-wider">Amount (₹)</th>
                                <th scope="col" className="px-6 py-3 font-semibold tracking-wider">UTR No.</th>
                                <th scope="col" className="px-6 py-3 font-semibold tracking-wider">Status</th>
                                <th scope="col" className="px-6 py-3 text-center font-semibold tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {subscriptions.map((sub, index) => (
                                <tr key={sub.id} className={`border-b dark:border-slate-700 ${index % 2 === 0 ? 'bg-white dark:bg-slate-800' : 'bg-slate-50 dark:bg-slate-800/50'} hover:bg-slate-100 dark:hover:bg-slate-700`}>
                                    <td className="px-6 py-4 font-medium text-slate-800 dark:text-slate-200 whitespace-nowrap">{investors.find(i => i.id === sub.investorId)?.name || 'N/A'}</td>
                                    <td className="px-6 py-4">{getProductName(sub.productId)}</td>
                                    <td className="px-6 py-4">{sub.amount.toLocaleString()}</td>
                                    <td className="px-6 py-4 font-mono">{sub.utr}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${sub.status === 'Approved' ? 'bg-green-100 text-green-800 dark:bg-green-800/50 dark:text-green-300' :
                                            sub.status === 'Pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-800/50 dark:text-yellow-300' :
                                                'bg-red-100 text-red-800 dark:bg-red-800/50 dark:text-red-300'
                                            }`}>
                                            {sub.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        {sub.status === 'Pending' ? (
                                            <div className="flex items-center justify-center space-x-2">
                                                <button onClick={() => handleApproval(sub, 'Approved')} className="text-green-500 hover:text-green-700" title="Approve"><CheckCircleIcon className="w-4 h-4" /></button>
                                                <button onClick={() => handleApproval(sub, 'Rejected')} className="text-red-500 hover:text-red-700" title="Reject"><XIcon className="w-4 h-4" /></button>
                                            </div>
                                        ) : (
                                            <span className="text-slate-400">-</span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default SubscriptionScreen;
