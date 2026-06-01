import React, { useState, useEffect } from 'react';
import { PlusIcon, TrashIcon } from '../icons';

interface CouponPayoutRow {
    id: string;
    couponDate: string;
    recordDate: string;
    calculationDate: string;
    payoffValue: string;
    noOfDays: number;
}

interface CouponPayoutGridProps {
    data: CouponPayoutRow[];
    onChange: (data: CouponPayoutRow[]) => void;
}

export const CouponPayoutGrid: React.FC<CouponPayoutGridProps> = ({ data, onChange }) => {
    const handleAddRow = () => {
        const newRow: CouponPayoutRow = {
            id: Date.now().toString(),
            couponDate: '',
            recordDate: '',
            calculationDate: '',
            payoffValue: '',
            noOfDays: 0
        };
        onChange([...data, newRow]);
    };

    const handleRemoveRow = (id: string) => {
        onChange(data.filter(row => row.id !== id));
    };

    const handleRowChange = (id: string, field: keyof CouponPayoutRow, value: any) => {
        const updatedData = data.map(row => {
            if (row.id === id) {
                const updatedRow = { ...row, [field]: value };

                // Auto-calculate Record Date = Coupon Date - 15 days
                if (field === 'couponDate' && value) {
                    const couponDate = new Date(value);
                    if (!isNaN(couponDate.getTime())) {
                        const recordDate = new Date(couponDate);
                        recordDate.setDate(recordDate.getDate() - 15);
                        updatedRow.recordDate = recordDate.toISOString().split('T')[0];
                    }
                }

                return updatedRow;
            }
            return row;
        });
        onChange(updatedData);
    };

    return (
        <div className="rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
            <div className="flex justify-between items-center p-3 bg-slate-50 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-700">
                <h4 className="font-semibold text-slate-700 dark:text-slate-200 text-sm">Coupon Payout Table</h4>
                <button
                    type="button"
                    onClick={handleAddRow}
                    className="flex items-center gap-1 px-2 py-1 text-xs font-medium text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded transition-colors"
                >
                    <PlusIcon className="w-4 h-4" /> Add Row
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="text-xs text-slate-500 uppercase bg-slate-50 dark:bg-slate-800 dark:text-slate-400">
                        <tr>
                            <th className="px-4 py-3">Coupon Date</th>
                            <th className="px-4 py-3">Record Date</th>
                            <th className="px-4 py-3">Accrual Date</th>
                            <th className="px-4 py-3">Payoff Value</th>
                            <th className="px-4 py-3">No. of Days</th>
                            <th className="px-4 py-3 text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                        {data.map((row) => (
                            <tr key={row.id} className="bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/50">
                                <td className="px-4 py-2">
                                    <input
                                        type="date"
                                        value={row.couponDate}
                                        onChange={(e) => handleRowChange(row.id, 'couponDate', e.target.value)}
                                        className="bg-transparent border border-slate-300 dark:border-slate-600 rounded px-2 py-1 text-slate-900 dark:text-white w-full focus:outline-none focus:border-blue-500"
                                    />
                                </td>
                                <td className="px-4 py-2">
                                    <input
                                        type="date"
                                        value={row.recordDate}
                                        onChange={(e) => handleRowChange(row.id, 'recordDate', e.target.value)}
                                        className="bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded px-2 py-1 text-slate-500 dark:text-slate-400 w-full cursor-not-allowed"
                                        readOnly
                                    />
                                </td>
                                <td className="px-4 py-2">
                                    <input
                                        type="date"
                                        value={row.calculationDate}
                                        onChange={(e) => handleRowChange(row.id, 'calculationDate', e.target.value)}
                                        className="bg-transparent border border-slate-300 dark:border-slate-600 rounded px-2 py-1 text-slate-900 dark:text-white w-full focus:outline-none focus:border-blue-500"
                                    />
                                </td>
                                <td className="px-4 py-2">
                                    <input
                                        type="number"
                                        value={row.payoffValue}
                                        onChange={(e) => handleRowChange(row.id, 'payoffValue', e.target.value)}
                                        className="bg-transparent border border-slate-300 dark:border-slate-600 rounded px-2 py-1 text-slate-900 dark:text-white w-full focus:outline-none focus:border-blue-500"
                                        placeholder="0.00"
                                    />
                                </td>
                                <td className="px-4 py-2">
                                    <input
                                        type="number"
                                        value={row.noOfDays}
                                        onChange={(e) => handleRowChange(row.id, 'noOfDays', parseInt(e.target.value) || 0)}
                                        className="bg-transparent border border-slate-300 dark:border-slate-600 rounded px-2 py-1 text-slate-900 dark:text-white w-full focus:outline-none focus:border-blue-500"
                                    />
                                </td>
                                <td className="px-4 py-2 text-right">
                                    <button
                                        type="button"
                                        onClick={() => handleRemoveRow(row.id)}
                                        className="text-red-500 hover:text-red-700 p-1 rounded hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                                    >
                                        <TrashIcon className="w-4 h-4" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

interface OptionScheduleRow {
    id: string;
    optionDate: string;
    irrOnIssuePrice: number;
}

interface OptionScheduleGridProps {
    data: OptionScheduleRow[];
    onChange: (data: OptionScheduleRow[]) => void;
}

export const OptionScheduleGrid: React.FC<OptionScheduleGridProps> = ({ data, onChange }) => {
    const handleAddRow = () => {
        const newRow: OptionScheduleRow = {
            id: Date.now().toString(),
            optionDate: '',
            irrOnIssuePrice: 0
        };
        onChange([...data, newRow]);
    };

    const handleRemoveRow = (id: string) => {
        onChange(data.filter(row => row.id !== id));
    };

    const handleRowChange = (id: string, field: keyof OptionScheduleRow, value: any) => {
        const updatedData = data.map(row => {
            if (row.id === id) {
                return { ...row, [field]: value };
            }
            return row;
        });
        onChange(updatedData);
    };

    return (
        <div className="rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
            <div className="flex justify-between items-center p-3 bg-slate-50 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-700">
                <h4 className="font-semibold text-slate-700 dark:text-slate-200 text-sm">Option Schedule</h4>
                <button
                    type="button"
                    onClick={handleAddRow}
                    className="flex items-center gap-1 px-2 py-1 text-xs font-medium text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded transition-colors"
                >
                    <PlusIcon className="w-4 h-4" /> Add Row
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="text-xs text-slate-500 uppercase bg-slate-50 dark:bg-slate-800 dark:text-slate-400">
                        <tr>
                            <th className="px-4 py-3">Option Date</th>
                            <th className="px-4 py-3">Options IRR On Issue Price (%)</th>
                            <th className="px-4 py-3 text-right">Edit</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                        {data.map((row) => (
                            <tr key={row.id} className="bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/50">
                                <td className="px-4 py-2">
                                    <input
                                        type="date"
                                        value={row.optionDate}
                                        onChange={(e) => handleRowChange(row.id, 'optionDate', e.target.value)}
                                        className="bg-transparent border border-slate-300 dark:border-slate-600 rounded px-2 py-1 text-slate-900 dark:text-white w-full focus:outline-none focus:border-blue-500"
                                    />
                                </td>
                                <td className="px-4 py-2">
                                    <input
                                        type="number"
                                        value={row.irrOnIssuePrice}
                                        onChange={(e) => handleRowChange(row.id, 'irrOnIssuePrice', parseFloat(e.target.value))}
                                        className="bg-transparent border border-slate-300 dark:border-slate-600 rounded px-2 py-1 text-slate-900 dark:text-white w-full focus:outline-none focus:border-blue-500"
                                        placeholder="0.00"
                                    />
                                </td>
                                <td className="px-4 py-2 text-right">
                                    <button
                                        type="button"
                                        onClick={() => handleRemoveRow(row.id)}
                                        className="text-red-500 hover:text-red-700 p-1 rounded hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                                    >
                                        <TrashIcon className="w-4 h-4" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

interface ChargeRow {
    id: string;
    chargeType: string;
    amount: number;
}

interface ChargesGridProps {
    data: ChargeRow[];
    onChange: (data: ChargeRow[]) => void;
}

export const ChargesGrid: React.FC<ChargesGridProps> = ({ data, onChange }) => {
    const handleAddRow = () => {
        const newRow: ChargeRow = {
            id: Date.now().toString(),
            chargeType: '',
            amount: 0
        };
        onChange([...data, newRow]);
    };

    const handleRemoveRow = (id: string) => {
        onChange(data.filter(row => row.id !== id));
    };

    const handleRowChange = (id: string, field: keyof ChargeRow, value: any) => {
        const updatedData = data.map(row => {
            if (row.id === id) {
                return { ...row, [field]: value };
            }
            return row;
        });
        onChange(updatedData);
    };

    return (
        <div className="rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
            <div className="flex justify-between items-center p-3 bg-slate-50 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-700">
                <h4 className="font-semibold text-slate-700 dark:text-slate-200 text-sm">Charges</h4>
                <button
                    type="button"
                    onClick={handleAddRow}
                    className="flex items-center gap-1 px-2 py-1 text-xs font-medium text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded transition-colors"
                >
                    <PlusIcon className="w-4 h-4" /> Add Row
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="text-xs text-slate-500 uppercase bg-slate-50 dark:bg-slate-800 dark:text-slate-400">
                        <tr>
                            <th className="px-4 py-3">Charge Type</th>
                            <th className="px-4 py-3">Amount</th>
                            <th className="px-4 py-3 text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                        {data.map((row) => (
                            <tr key={row.id} className="bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/50">
                                <td className="px-4 py-2">
                                    <select
                                        value={row.chargeType}
                                        onChange={(e) => handleRowChange(row.id, 'chargeType', e.target.value)}
                                        className="bg-transparent border border-slate-300 dark:border-slate-600 rounded px-2 py-1 text-slate-900 dark:text-white w-full focus:outline-none focus:border-blue-500"
                                    >
                                        <option value="">Select Type</option>
                                        <option value="Brokerage">Brokerage</option>
                                        <option value="Upfront Fees">Upfront Fees</option>
                                        <option value="Subscription Fees">Subscription Fees</option>
                                        <option value="Others">Others</option>
                                    </select>
                                </td>
                                <td className="px-4 py-2">
                                    <input
                                        type="number"
                                        value={row.amount}
                                        onChange={(e) => handleRowChange(row.id, 'amount', parseFloat(e.target.value))}
                                        className="bg-transparent border border-slate-300 dark:border-slate-600 rounded px-2 py-1 text-slate-900 dark:text-white w-full focus:outline-none focus:border-blue-500"
                                        placeholder="0.00"
                                    />
                                </td>
                                <td className="px-4 py-2 text-right">
                                    <button
                                        type="button"
                                        onClick={() => handleRemoveRow(row.id)}
                                        className="text-red-500 hover:text-red-700 p-1 rounded hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                                    >
                                        <TrashIcon className="w-4 h-4" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
