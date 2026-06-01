
import React, { useState, useCallback } from 'react';
import { Product, Subscription, Issuer, Investor, ProductStatus } from '../../types';
import { generateRiskSummary } from '../../services/geminiService';
import { SparklesIcon, CalendarIcon, CheckBadgeIcon } from '../icons';

interface ReportingDashboardProps {
    products: Product[];
    limits: any;
    subscriptions: Subscription[];
    issuers: Issuer[];
    investors: Investor[];
}

const DashboardCard: React.FC<{ title: string; value: string; }> = ({ title, value }) => (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
        <h4 className="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">{title}</h4>
        <p className="mt-1 text-3xl font-semibold text-slate-900 dark:text-slate-100">{value}</p>
    </div>
);

const ReportingDashboard: React.FC<ReportingDashboardProps> = ({ products, limits, subscriptions, issuers, investors }) => {
    const [riskSummary, setRiskSummary] = useState('');
    const [isLoadingSummary, setIsLoadingSummary] = useState(false);

    const totalAUM = subscriptions
        .filter(s => s.status === 'Approved')
        .reduce((sum, s) => sum + s.amount, 0);
    
    const handleGenerateSummary = useCallback(async () => {
        setIsLoadingSummary(true);
        try {
            const summary = await generateRiskSummary(products, limits);
            setRiskSummary(summary);
        } catch (error) {
            setRiskSummary("An error occurred while generating the summary.");
        } finally {
            setIsLoadingSummary(false);
        }
    }, [products, limits]);
    
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Reporting & Risk Dashboard</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <DashboardCard title="Total AUM" value={`₹${(totalAUM / 10000000).toFixed(2)} Cr`} />
                <DashboardCard title="Active Products" value={products.filter(p => p.status === ProductStatus.ISSUED).length.toString()} />
                <DashboardCard title="Total Investors" value={investors.length.toString()} />
                <DashboardCard title="Active Issuers" value={issuers.filter(i => i.status === 'Active').length.toString()} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">AI-Powered Risk Summary</h3>
                        <button
                            onClick={handleGenerateSummary}
                            disabled={isLoadingSummary}
                            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
                        >
                            <SparklesIcon className={`w-5 h-5 mr-2 ${isLoadingSummary ? 'animate-spin' : ''}`} />
                            {isLoadingSummary ? 'Generating...' : 'Generate Summary'}
                        </button>
                    </div>
                    {isLoadingSummary ? (
                        <div className="flex justify-center items-center h-48">
                            <div className="animate-pulse flex space-x-4 w-full">
                                <div className="rounded-full bg-slate-200 dark:bg-slate-700 h-10 w-10"></div>
                                <div className="flex-1 space-y-6 py-1">
                                    <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded"></div>
                                    <div className="space-y-3">
                                        <div className="grid grid-cols-3 gap-4">
                                            <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded col-span-2"></div>
                                            <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded col-span-1"></div>
                                        </div>
                                        <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="prose prose-slate dark:prose-invert max-w-none p-4 bg-slate-50 dark:bg-slate-900/50 rounded-lg min-h-[12rem]">
                            {riskSummary ? (
                                <pre className="whitespace-pre-wrap font-sans text-sm">{riskSummary}</pre>
                            ) : (
                                <p className="text-slate-500 dark:text-slate-400">Click the button to generate an AI-powered risk summary based on current data.</p>
                            )}
                        </div>
                    )}
                </div>
                <div className="space-y-6">
                     <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
                        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-4 flex items-center"><CalendarIcon className="w-5 h-5 mr-2 text-blue-500"/> Trade Calendar</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Upcoming record dates and trade holidays will be displayed here.</p>
                        {/* Placeholder for calendar */}
                     </div>
                     <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
                        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-4 flex items-center"><CheckBadgeIcon className="w-5 h-5 mr-2 text-green-500"/> Compliance Tracker</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Tracking for expiring certificates and compliance deadlines.</p>
                        {/* Placeholder for tracker */}
                     </div>
                </div>
            </div>
             <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg">
                <div className="p-6 border-b border-slate-200 dark:border-slate-700">
                    <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">Live Products Overview</h3>
                </div>
                 <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
                        <thead className="text-xs text-slate-700 uppercase bg-slate-50 dark:bg-slate-700 dark:text-slate-300">
                            <tr>
                                <th className="px-6 py-3 font-semibold tracking-wider">Product Name</th>
                                <th className="px-6 py-3 font-semibold tracking-wider">ISIN</th>
                                <th className="px-6 py-3 font-semibold tracking-wider">Total Investment (Cr)</th>
                                <th className="px-6 py-3 font-semibold tracking-wider">Maturity Date</th>
                            </tr>
                        </thead>
                        <tbody>
                        {products.filter(p => p.status === ProductStatus.ISSUED).map((p, index) => {
                            const totalInvestment = subscriptions.filter(s => s.productId === p.id && s.status === 'Approved').reduce((acc, s) => acc + s.amount, 0);
                            return (
                                <tr key={p.id} className={`border-b dark:border-slate-700 ${index % 2 === 0 ? 'bg-white dark:bg-slate-800' : 'bg-slate-50 dark:bg-slate-800/50'} hover:bg-slate-100 dark:hover:bg-slate-700`}>
                                    <td className="px-6 py-4 font-medium text-slate-800 dark:text-slate-200">{p.name}</td>
                                    <td className="px-6 py-4 font-mono">{p.isin}</td>
                                    <td className="px-6 py-4">₹{(totalInvestment / 10000000).toFixed(2)}</td>
                                    <td className="px-6 py-4">{p.redemptionDate}</td>
                                </tr>
                            )
                        })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ReportingDashboard;
