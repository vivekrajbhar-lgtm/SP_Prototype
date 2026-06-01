

import React from 'react';
import { Subscription, Product, Investor } from '../../types';

interface InvestorManagementProps {
    subscriptions: Subscription[];
    products: Product[];
    investors: Investor[];
}

const InvestorManagement: React.FC<InvestorManagementProps> = ({ subscriptions, products, investors }) => {

    const getProductDetails = (productId: string) => products.find(p => p.id === productId);
    const getInvestorDetails = (investorId: string) => investors.find(i => i.id === investorId);

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Investor Holdings</h1>
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
                <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
                    <thead className="text-xs text-slate-700 uppercase bg-slate-50 dark:bg-slate-700 dark:text-slate-300">
                        <tr>
                            <th scope="col" className="px-6 py-3">Investor Name</th>
                            <th scope="col" className="px-6 py-3">Investor Type</th>
                            <th scope="col" className="px-6 py-3">Product Name</th>
                            <th scope="col" className="px-6 py-3">Invested Amount (₹)</th>
                            <th scope="col" className="px-6 py-3">Maturity Date</th>
                            <th scope="col" className="px-6 py-3">KYC Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {subscriptions.filter(s => s.status === 'Approved').map(sub => {
                            const product = getProductDetails(sub.productId);
                            const investor = getInvestorDetails(sub.investorId);
                            const maturityDate = product ? new Date(new Date(product.subscriptionEnd).setFullYear(new Date(product.subscriptionEnd).getFullYear() + product.tenure)).toLocaleDateString() : 'N/A';

                            return (
                                <tr key={sub.id} className="bg-white border-b dark:bg-slate-800 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600">
                                    <td className="px-6 py-4 font-medium text-slate-900 dark:text-white whitespace-nowrap">{sub.investorName}</td>
                                    <td className="px-6 py-4">{investor?.category || 'N/A'}</td>
                                    <td className="px-6 py-4">{product?.name || 'N/A'}</td>
                                    <td className="px-6 py-4">{sub.amount.toLocaleString()}</td>
                                    <td className="px-6 py-4">{maturityDate}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${investor?.kycStatus === 'Verified' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                                            }`}>
                                            {investor?.kycStatus || 'N/A'}
                                        </span>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default InvestorManagement;