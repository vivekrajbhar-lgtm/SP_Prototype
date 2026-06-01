import React, { useState, useMemo } from 'react';
import {
    DocumentTextIcon,
    UserGroupIcon,
    BanknotesIcon,
    ClockIcon,
    SearchIcon,
    PlusIcon,
    DocumentReportIcon
} from './icons';
import { FileBarChart, Users, Wallet, Clock, CheckCircle2 } from 'lucide-react';
import StatCard from './ui/StatCard';
import ProgressBar from './ui/ProgressBar';
import { Product, ProductStatus } from '../types';

interface DashboardProps {
    setActiveView: (view: string) => void;
    products: Product[];
}

const Dashboard: React.FC<DashboardProps> = ({ setActiveView, products }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [showISINDetails, setShowISINDetails] = useState(false);
    const [displayYears, setDisplayYears] = useState(10);
    const [dashboardType, setDashboardType] = useState('Common Dashboard');

    // Calculate Metrics for Current Financial Year
    const metrics = useMemo(() => {
        const today = new Date();
        const currentYear = today.getFullYear();
        const currentMonth = today.getMonth(); // 0-11
        // FY starts April 1st.
        // If current month is Jan-March (0-2), FY started prev year April.
        // If current month is April-Dec (3-11), FY started this year April.
        const fyStartYear = currentMonth < 3 ? currentYear - 1 : currentYear;
        const fyStartDate = new Date(fyStartYear, 3, 1); // April 1st
        const fyEndDate = new Date(fyStartYear + 1, 2, 31); // March 31st next year

        let mldCount = 0;
        let ncdCount = 0;

        products.forEach(p => {
            if (p.status === ProductStatus.ISSUED || p.status === ProductStatus.APPROVED) {
                const allotmentDate = p.allotmentDate ? new Date(p.allotmentDate) : null;
                if (allotmentDate && allotmentDate >= fyStartDate && allotmentDate <= fyEndDate) {
                    if (p.typeOfDebenture === 'MarketLinkedDebenture' || p.type === 'MLD') {
                        mldCount++;
                    } else if (p.typeOfDebenture === 'NonConvertibleDebenture' || p.type === 'NCD') {
                        ncdCount++;
                    }
                }
            }
        });

        // 1. Logic:
        // In a year max 9 MLD can be issued if There are no NCD Issued 
        // and even if 1 NCD issued the max MLD can be issued is 5.
        // If no MLD issued the max NCD can issued is 9. 
        // User clarified: if even if one MLD issued the max NCD can still be issued 9 in a year.
        const maxMLDAllowed = ncdCount === 0 ? 9 : 5;
        const maxNCDAllowed = 9;
        const totalISINAllowed = 14;
        const totalISINUsed = mldCount + ncdCount;

        return { mldCount, ncdCount, maxMLDAllowed, maxNCDAllowed, totalISINAllowed, totalISINUsed };
    }, [products]);

    // Calculate ISIN Maturity Data for Future Years
    const isinMaturityData = useMemo(() => {
        const currentYear = new Date().getFullYear();
        const data = [];

        for (let i = 0; i < displayYears; i++) {
            const year = currentYear + i;
            let mldMaturityCount = 0;
            let ncdMaturityCount = 0;

            products.forEach(p => {
                if (p.redemptionDate) {
                    const maturityYear = new Date(p.redemptionDate).getFullYear();
                    if (maturityYear === year) {
                        const isMLD = p.typeOfDebenture === 'MarketLinkedDebenture' || p.type === 'MLD';
                        if (isMLD) {
                            mldMaturityCount++;
                        } else {
                            ncdMaturityCount++;
                        }
                    }
                }
            });

            data.push({
                year,
                mld: mldMaturityCount,
                ncd: ncdMaturityCount,
                total: mldMaturityCount + ncdMaturityCount
            });
        }

        return data;
    }, [products, displayYears]);

    // Find max value for chart scaling (stacked total)
    const maxMaturity = useMemo(() => {
        const highestValue = Math.max(...isinMaturityData.map(d => d.total), 1);
        // Ensure we have some headroom, round up to near nice number
        return Math.ceil(highestValue / 5) * 5 || 5;
    }, [isinMaturityData]);

    const tradeEvents = [
        { name: 'ICICI MLD Series 45', entity: 'ICICI Bank', date: '2024-11-20', status: 'Pending' },
        { name: 'HDFC NCD Series 12', entity: 'HDFC Ltd', date: '2024-11-22', status: 'Scheduled' },
        { name: 'Bajaj MLD Series 8', entity: 'Bajaj Finance', date: '2024-11-25', status: 'Pending' },
        { name: 'Tata NCD Series 34', entity: 'Tata Capital', date: '2024-11-28', status: 'Scheduled' },
    ];

    const filteredEvents = tradeEvents.filter(event =>
        event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.entity.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            {/* Dashboard Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Dashboard</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Structured Products Management Overview</p>
                </div>
                <div className="flex flex-col items-end gap-3 w-full sm:w-auto">
                    <div className="flex items-center space-x-2 w-full sm:w-auto">
                        <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Dashboard Type:</label>
                        <select
                            value={dashboardType}
                            onChange={(e) => setDashboardType(e.target.value)}
                            className="bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 rounded-md text-sm font-medium p-2 shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none min-w-[180px]"
                        >
                            <option value="Common Dashboard">Common Dashboard</option>
                            <option value="Product Dashboard">Product Dashboard</option>
                            <option value="Compliance Dashboard">Compliance Dashboard</option>
                            <option value="Mid Office Dashboard">Mid Office Dashboard</option>
                        </select>
                    </div>
                    <div className="flex space-x-3">
                        <button
                            onClick={() => setActiveView('FURTHER_ISSUANCE')}
                            className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 rounded-md text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 shadow-sm transition-colors"
                        >
                            New Further Issuance
                        </button>
                        <button
                            onClick={() => setActiveView('PRIMARY_ISSUANCE')}
                            className="px-4 py-2 bg-black text-white rounded-md text-sm font-medium hover:bg-slate-800 shadow-sm flex items-center transition-colors"
                        >
                            Create New Product
                        </button>
                    </div>
                </div>
            </div>

            {dashboardType === 'Common Dashboard' ? (
                <>
                    {/* Summary Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* ISIN Utilization */}
                        <div onClick={() => setShowISINDetails(!showISINDetails)} className="cursor-pointer">
                            <StatCard
                                title="ISIN Utilization"
                                value={`${String(metrics.totalISINUsed).padStart(2, '0')}/${String(metrics.totalISINAllowed).padStart(2, '0')}`}
                                subtext={`MLD: ${metrics.mldCount}/${metrics.maxMLDAllowed} | NCD: ${metrics.ncdCount}/${metrics.maxNCDAllowed}`}
                                trend="neutral"
                                icon={FileBarChart}
                                colorClass="bg-blue-600"
                            />
                        </div>

                        {/* Issued MLD / NCD - Merged Card */}
                        <div onClick={() => setActiveView('PRIMARY_ISSUANCE')} className="cursor-pointer">
                            <StatCard
                                title="Issued MLD / NCD"
                                value={`${metrics.mldCount} / ${metrics.ncdCount}`}
                                subtext="Current FY"
                                trend="neutral"
                                trendValue=""
                                icon={CheckCircle2}
                                colorClass="bg-purple-500"
                            />
                        </div>

                        {/* Pending Approvals - Replaced Drafts */}
                        <div onClick={() => setActiveView('PRODUCT_APPROVAL')} className="cursor-pointer">
                            <StatCard
                                title="Pending Approvals"
                                value="8"
                                subtext="vs last month"
                                trend="down"
                                trendValue="-3"
                                icon={Clock}
                                colorClass="bg-orange-500"
                            />
                        </div>
                    </div>

                    {/* Charts Section */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* ISIN Utilization */}
                        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">ISIN Maturity by Year</h3>
                                <div className="flex items-center space-x-2">
                                    <span className="text-xs text-slate-500">Show:</span>
                                    <select
                                        value={displayYears}
                                        onChange={(e) => setDisplayYears(parseInt(e.target.value))}
                                        className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded px-2 py-1 text-xs font-medium text-slate-600 dark:text-slate-300 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                    >
                                        <option value={5}>Upcoming 5 Years</option>
                                        <option value={10}>Upcoming 10 Years</option>
                                        <option value={15}>Upcoming 15 Years</option>
                                        <option value={20}>Upcoming 20 Years</option>
                                    </select>
                                </div>
                            </div>
                            <div className="flex items-end justify-between h-56 space-x-2 px-4 relative mt-8">
                                {/* Mock Bar Chart - Dynamic Stacked */}
                                {isinMaturityData.map((d, i) => (
                                    <div key={i} className="flex flex-col items-center flex-1 z-10 h-full justify-end">
                                        <div className="w-full flex flex-col items-center justify-end h-44 group relative">
                                            {/* Stacked Bar Container */}
                                            <div className="w-full max-w-[24px] sm:max-w-[32px] flex flex-col-reverse rounded-t-sm overflow-hidden cursor-pointer" style={{ height: `${(d.total / maxMaturity) * 100}%` }}>
                                                {/* NCD Portion (Bottom) */}
                                                <div
                                                    className="w-full bg-purple-500 hover:bg-purple-400 transition-all"
                                                    style={{ height: `${(d.ncd / d.total) * 100}%` }}
                                                    title={`NCD: ${d.ncd}`}
                                                ></div>

                                                {/* MLD Portion (Top) */}
                                                <div
                                                    className="w-full bg-blue-500 hover:bg-blue-400 transition-all"
                                                    style={{ height: `${(d.mld / d.total) * 100}%` }}
                                                    title={`MLD: ${d.mld}`}
                                                ></div>
                                            </div>

                                            {/* Value text on top of bar */}
                                            {d.total > 0 && <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400 mb-1">{d.total}</span>}

                                            {/* Tooltip on hover */}
                                            <div className="absolute -top-16 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] p-2 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20 whitespace-nowrap shadow-xl">
                                                <div className="font-bold border-b border-slate-700 pb-1 mb-1">{d.year} Maturity</div>
                                                <div className="flex items-center"><div className="w-2 h-2 bg-blue-500 mr-1.5"></div> MLD: {d.mld}</div>
                                                <div className="flex items-center"><div className="w-2 h-2 bg-purple-500 mr-1.5"></div> NCD: {d.ncd}</div>
                                                <div className="font-bold pt-1 mt-1 border-t border-slate-700">Total: {d.total}</div>
                                            </div>
                                        </div>
                                        <span className="text-[10px] text-slate-500 mt-2 font-medium">{d.year}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="flex justify-center mt-6 space-x-4">
                                <div className="flex items-center">
                                    <div className="w-2.5 h-2.5 bg-blue-500 rounded-sm mr-2"></div>
                                    <span className="text-[10px] text-slate-500 font-medium font-inter">MLD Maturities</span>
                                </div>
                                <div className="flex items-center">
                                    <div className="w-2.5 h-2.5 bg-purple-500 rounded-sm mr-2"></div>
                                    <span className="text-[10px] text-slate-500 font-medium font-inter">NCD Maturities</span>
                                </div>
                            </div>
                        </div>

                        {/* Limit Utilization */}
                        <div
                            onClick={() => setActiveView('LIMITS')}
                            className="modern-card p-6 cursor-pointer hover:border-blue-300 transition-colors"
                        >
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="font-bold text-slate-800 dark:text-slate-100 text-lg">Limit Utilization (₹ Cr)</h3>
                                <button className="text-blue-600 text-sm font-medium hover:underline">View Policy</button>
                            </div>

                            <div className="space-y-4">
                                <ProgressBar label="BR Limit" value={75} max={100} color="bg-blue-600" />
                                <ProgressBar label="SR Limit" value={60} max={100} color="bg-blue-500" />
                                <ProgressBar label="Rating Limit" value={45} max={100} color="bg-purple-600" />
                                <ProgressBar label="DOH Limit (Catalyst)" value={90} max={100} color="bg-blue-400" />
                            </div>
                        </div>
                    </div>

                    {/* Compliance Section */}
                    <div className="grid grid-cols-1 gap-6">


                        {/* Compliance Alerts */}
                        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
                            <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-6">Compliance Alerts</h3>
                            <div className="space-y-4">
                                <div
                                    onClick={() => setActiveView('LIMITS_DTD')}
                                    className="p-4 border border-red-100 bg-red-50 dark:bg-red-900/20 dark:border-red-900/50 rounded-lg flex items-start cursor-pointer hover:bg-red-100 transition-colors"
                                >
                                    <svg className="w-5 h-5 text-red-600 mt-0.5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                    <div>
                                        <div className="flex items-center mb-1">
                                            <span className="text-xs font-bold px-2 py-0.5 rounded bg-red-600 text-white mr-2">Critical</span>
                                            <span className="text-xs text-slate-500">ICICI Bank</span>
                                        </div>
                                        <p className="text-sm font-medium text-slate-800 dark:text-slate-200">DOH-2024-045 expiring in 5 days</p>
                                    </div>
                                </div>

                                <div
                                    className="p-4 border border-red-100 bg-red-50 dark:bg-red-900/20 dark:border-red-900/50 rounded-lg flex items-start cursor-pointer hover:bg-red-100 transition-colors"
                                >
                                    <svg className="w-5 h-5 text-red-600 mt-0.5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                    <div>
                                        <div className="flex items-center mb-1">
                                            <span className="text-xs font-bold px-2 py-0.5 rounded bg-orange-600 text-white mr-2">Warning</span>
                                            <span className="text-xs text-slate-500">Rating Agency</span>
                                        </div>
                                        <p className="text-sm font-medium text-slate-800 dark:text-slate-200">Rating Limit NWFL/AAA/2025 expiring in 15 days</p>
                                    </div>
                                </div>

                                <div
                                    onClick={() => setActiveView('LIMITS_ISIN')}
                                    className="p-4 border border-yellow-100 bg-yellow-50 dark:bg-yellow-900/20 dark:border-yellow-900/50 rounded-lg flex items-start cursor-pointer hover:bg-yellow-100 transition-colors"
                                >
                                    <svg className="w-5 h-5 text-yellow-600 mt-0.5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                                    <div>
                                        <div className="flex items-center mb-1">
                                            <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-800 text-white mr-2">Warning</span>
                                            <span className="text-xs text-slate-500">HDFC Ltd</span>
                                        </div>
                                        <p className="text-sm font-medium text-slate-800 dark:text-slate-200">ISIN limit reaching threshold (12/14 used)</p>
                                    </div>
                                </div>

                                <div
                                    onClick={() => setActiveView('LIMITS_RESOURCE')}
                                    className="p-4 border border-blue-100 bg-blue-50 dark:bg-blue-900/20 dark:border-blue-900/50 rounded-lg flex items-start cursor-pointer hover:bg-blue-100 transition-colors">
                                    <svg className="w-5 h-5 text-blue-600 mt-0.5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                    <div>
                                        <div className="flex items-center mb-1">
                                            <span className="text-xs font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-800 mr-2">Info</span>
                                            <span className="text-xs text-slate-500">Bajaj Finance</span>
                                        </div>
                                        <p className="text-sm font-medium text-slate-800 dark:text-slate-200">Board Resolution renewal required</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Trade Calendar Table */}
                    <div
                        onClick={() => setActiveView('MASTERS_TRADE_CALENDAR')}
                        className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
                    >
                        <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
                            <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">Upcoming Trade Calendar & Fixings</h3>
                            <span className="text-xs text-blue-600 dark:text-blue-400 font-medium hover:underline">View Calendar</span>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-slate-50 dark:bg-slate-700 text-slate-500 dark:text-slate-300 font-medium">
                                    <tr>
                                        <th className="px-6 py-3">Product Name</th>
                                        <th className="px-6 py-3">Entity</th>
                                        <th className="px-6 py-3">Date</th>
                                        <th className="px-6 py-3">Status</th>
                                        <th className="px-6 py-3 text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                                    {filteredEvents.map((event, index) => (
                                        <tr key={index} className="hover:bg-slate-50 dark:hover:bg-slate-700/50">
                                            <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">{event.name}</td>
                                            <td className="px-6 py-4 text-slate-600 dark:text-slate-300">{event.entity}</td>
                                            <td className="px-6 py-4 text-slate-600 dark:text-slate-300">{event.date}</td>
                                            <td className="px-6 py-4">
                                                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${event.status === 'Pending'
                                                    ? 'bg-slate-900 text-white dark:bg-slate-600'
                                                    : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
                                                    }`}>
                                                    {event.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <button
                                                    onClick={() => setActiveView('PRIMARY_ISSUANCE')}
                                                    className="text-sm font-medium text-slate-900 hover:text-blue-600 dark:text-white dark:hover:text-blue-400"
                                                >
                                                    View Details
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                    {filteredEvents.length === 0 && (
                                        <tr>
                                            <td colSpan={5} className="px-6 py-8 text-center text-slate-500">No trade events found matching your search.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </>
            ) : (
                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-20 flex flex-col items-center justify-center text-center">
                    <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-full mb-6 text-blue-600 dark:text-blue-400">
                        <DocumentReportIcon className="w-12 h-12" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-3">{dashboardType}</h2>
                    <p className="text-slate-500 dark:text-slate-400 max-w-md">
                        This specific dashboard view is currently being configured and will be available based on your user role permissions in the next update.
                    </p>
                    <button
                        onClick={() => setDashboardType('Common Dashboard')}
                        className="mt-8 text-blue-600 font-semibold hover:underline"
                    >
                        Return to Common Dashboard
                    </button>
                </div>
            )
            }
        </div>
    );
};

export default Dashboard;
