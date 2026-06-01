import React, { useState, useEffect } from 'react';
import { TechInput } from '../TechComponents';
import { Product } from '../../types';
import { PlusIcon, PencilIcon, TrashIcon } from '../icons';

interface PricingParam {
    name: string;
    value: string;
}

interface TradeScreenProps {
    formData: Product;
    onChange: (field: string, value: any) => void;
}

interface PositionParamRow {
    notional: string;
    symbol: string;
    option: string;
    fixingDates: string;
    finalFixing: string;
    redemption: string;
    type: string;
    strike: string;
    participation: string;
    direction: string;
    quantity: string;
    volatility: string;
    rfr: string;
    days: string;
    initiationSpot: string;
    capGLevel: string;
    rangeAccuralLevel: string;
    coupon: string;
    startDate: string;
    expiry: string;
    observationDatesApplicable: string;
    observationDates: string;
    contingentObservationDate: string;
    binaryDetails: string;
    barrierDetails: string;
    shoutCalls: string;
    lookbackDetails: string;
    autocallDetails: string;
    oneTouch: string;
    doubleBarrier: string;
}

const DEFAULT_POSITION_ROW: PositionParamRow = {
    notional: '10000000',
    symbol: 'Nifty 50 Index',
    option: 'Put',
    fixingDates: '29-04-2022',
    finalFixing: '27-02-2025',
    redemption: '11-Sep-2025',
    type: 'Vanilla',
    strike: '100',
    participation: '100',
    direction: 'Long',
    quantity: '100',
    volatility: '15.25000',
    rfr: '5.50000',
    days: '1231',
    initiationSpot: '100.00000',
    capGLevel: '0.00000',
    rangeAccuralLevel: '0.00000',
    coupon: '50.00000',
    startDate: '29-Apr-2022',
    expiry: '24-Apr-2025',
    observationDatesApplicable: 'No',
    observationDates: '',
    contingentObservationDate: '',
    binaryDetails: 'No',
    barrierDetails: 'No',
    shoutCalls: 'No',
    lookbackDetails: 'No',
    autocallDetails: 'No',
    oneTouch: 'No',
    doubleBarrier: 'No'
};

export const TradeScreen: React.FC<TradeScreenProps> = ({ formData, onChange }) => {
    // Risk Report Data
    const riskData = formData.riskData || {
        legalRisk: 'OK',
        productDescription: formData.marketingName || 'AWE',
        pricingApproval: 'OK',
        iv: '17.50000',
        rfr: '5.50000',
        lowRiskReturn: '10.85000'
    };

    const handleRiskChange = (field: string, value: string) => {
        onChange('riskData', { ...riskData, [field]: value });
    };

    // Pricing Parameters Data
    const [pricingParams, setPricingParams] = useState<PricingParam[]>(formData.pricingParams || [
        { name: 'Ref Spot', value: '17102.55' },
        { name: 'Issue Price', value: '92.41%' },
        { name: 'Total BI', value: '1.9%' }
    ]);

    useEffect(() => {
        onChange('pricingParams', pricingParams);
    }, [pricingParams]);

    const handlePricingParamChange = (index: number, field: keyof PricingParam, value: string) => {
        const newParams = [...pricingParams];
        newParams[index] = { ...newParams[index], [field]: value };
        setPricingParams(newParams);
    };

    const addPricingParamRow = () => {
        setPricingParams([...pricingParams, { name: '', value: '' }]);
    };

    const removePricingParamRow = () => {
        if (pricingParams.length > 0) {
            setPricingParams(pricingParams.slice(0, -1));
        }
    };

    // Position Parameters Data
    const [positionParams, setPositionParams] = useState<PositionParamRow[]>(formData.positionParams || [
        { ...DEFAULT_POSITION_ROW, strike: '113.29305', participation: '9.88587', quantity: '988587.000000001' },
        { ...DEFAULT_POSITION_ROW, strike: '108.23532', participation: '9.88587', direction: 'Short', quantity: '-988587.000000000', volatility: '16.00000' }
    ]);

    useEffect(() => {
        onChange('positionParams', positionParams);
    }, [positionParams]);

    const handlePositionChange = (index: number, field: keyof PositionParamRow, value: string) => {
        const newParams = [...positionParams];
        newParams[index] = { ...newParams[index], [field]: value };
        setPositionParams(newParams);
    };

    const addPositionRow = () => {
        setPositionParams([...positionParams, { ...DEFAULT_POSITION_ROW }]);
    };

    const removePositionRow = () => {
        if (positionParams.length > 0) {
            setPositionParams(positionParams.slice(0, -1));
        }
    };

    return (
        <div className="space-y-6">
            {/* 1. Risk Report Checklist */}
            <div className="bg-white dark:bg-[#1E293B] rounded-xl shadow-lg p-6 border border-slate-200 dark:border-slate-700">
                <h4 className="text-base font-bold text-slate-800 dark:text-white pb-2 border-b border-slate-200 dark:border-slate-700 mb-4">
                    Risk Report Check List
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <TechInput label="Legal Risk" name="legalRisk" value={riskData.legalRisk} onChange={(e) => handleRiskChange('legalRisk', e.target.value)} required />
                    <TechInput label="Product Description" name="productDescription" value={riskData.productDescription} onChange={(e) => handleRiskChange('productDescription', e.target.value)} required />
                    <TechInput label="Pricing Approval" name="pricingApproval" value={riskData.pricingApproval} onChange={(e) => handleRiskChange('pricingApproval', e.target.value)} required />
                    <TechInput label="IV(%)" name="iv" value={riskData.iv} onChange={(e) => handleRiskChange('iv', e.target.value)} required type="number" />
                    <TechInput label="Rfr(%)" name="rfr" value={riskData.rfr} onChange={(e) => handleRiskChange('rfr', e.target.value)} required type="number" />
                    <TechInput label="Low Risk Return(%)" name="lowRiskReturn" value={riskData.lowRiskReturn} onChange={(e) => handleRiskChange('lowRiskReturn', e.target.value)} required type="number" />
                </div>
            </div>

            {/* 2. Pricing Parameters Details */}
            <div className="bg-white dark:bg-[#1E293B] rounded-xl shadow-lg p-6 border border-slate-200 dark:border-slate-700">
                <div className="flex justify-between items-center mb-4">
                    <h4 className="text-base font-bold text-slate-800 dark:text-white">Pricing Parameters Details</h4>
                    <div className="flex gap-2">
                        <button onClick={addPricingParamRow} className="p-1 border rounded text-slate-500 hover:bg-slate-50 group" title="Add Row">
                            <PlusIcon className="w-4 h-4 group-hover:text-blue-600" />
                        </button>
                        <button onClick={removePricingParamRow} className="p-1 border rounded text-slate-500 hover:bg-slate-50 group px-2 font-bold" title="Remove Last Row">-</button>
                    </div>
                </div>
                <div className="overflow-x-auto border rounded-lg border-slate-200 dark:border-slate-700">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 dark:bg-slate-800 text-xs uppercase font-semibold text-slate-600 dark:text-slate-300">
                            <tr>
                                <th className="px-4 py-3">Parameter Name</th>
                                <th className="px-4 py-3">Value</th>
                                <th className="px-4 py-3 text-right">Edit</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                            {pricingParams.map((param, idx) => (
                                <tr key={idx} className="bg-white dark:bg-slate-900 group hover:bg-slate-50 dark:hover:bg-slate-800/50">
                                    <td className="px-4 py-2">
                                        <input
                                            className="w-full bg-transparent border border-transparent hover:border-slate-300 dark:hover:border-slate-600 rounded px-1 focus:ring-1 focus:ring-blue-500"
                                            value={param.name}
                                            onChange={(e) => handlePricingParamChange(idx, 'name', e.target.value)}
                                            placeholder="Enter Parameter Name"
                                        />
                                    </td>
                                    <td className="px-4 py-2">
                                        <input
                                            className="w-full bg-transparent border border-transparent hover:border-slate-300 dark:hover:border-slate-600 rounded px-1 focus:ring-1 focus:ring-blue-500"
                                            value={param.value}
                                            onChange={(e) => handlePricingParamChange(idx, 'value', e.target.value)}
                                            placeholder="Enter Value"
                                        />
                                    </td>
                                    <td className="px-4 py-2 text-right">
                                        <button className="text-blue-600 hover:text-blue-800"><PencilIcon className="w-4 h-4" /></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* 3. Position Parameters Details */}
            <div className="bg-white dark:bg-[#1E293B] rounded-xl shadow-lg p-6 border border-slate-200 dark:border-slate-700">
                <div className="flex justify-between items-center mb-4">
                    <h4 className="text-base font-bold text-slate-800 dark:text-white">Position Parameters Details</h4>
                    <div className="flex gap-2">
                        <button onClick={addPositionRow} className="p-1 border rounded text-slate-500 hover:bg-slate-50 group" title="Add Row">
                            <PlusIcon className="w-5 h-5 group-hover:text-blue-600" />
                        </button>
                        <button onClick={removePositionRow} className="p-1 border rounded text-slate-500 hover:bg-slate-50 group" title="Remove Last Row">
                            -
                        </button>
                    </div>
                </div>

                {/* Constrain width to prevent page expansion */}
                <div className="w-full max-w-[85vw] lg:max-w-[70vw] xl:max-w-[calc(100vw-400px)] overflow-hidden border rounded-lg border-slate-200 dark:border-slate-700 mx-auto">
                    <div className="overflow-x-auto pb-4 custom-scrollbar">
                        <table className="w-full text-sm text-left whitespace-nowrap min-w-[2500px]">
                            <thead className="bg-slate-50 dark:bg-slate-800 text-xs uppercase font-semibold text-slate-600 dark:text-slate-300 sticky top-0 z-10">
                                <tr>
                                    <th className="px-4 py-3 bg-slate-50 dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700">Notional Tranche</th>
                                    <th className="px-4 py-3 min-w-[150px]">Symbol</th>
                                    <th className="px-4 py-3">Option</th>
                                    <th className="px-4 py-3 min-w-[120px]">Initial Fixing Dates</th>
                                    <th className="px-4 py-3 min-w-[120px]">Final Fixing Dates</th>
                                    <th className="px-4 py-3 min-w-[120px]">Redemption Date</th>
                                    <th className="px-4 py-3">Option Type</th>
                                    <th className="px-4 py-3">Strike</th>
                                    <th className="px-4 py-3">Participation</th>
                                    <th className="px-4 py-3">Direction</th>
                                    <th className="px-4 py-3">Quantity</th>
                                    <th className="px-4 py-3">Volatility</th>
                                    <th className="px-4 py-3">Rfr</th>
                                    <th className="px-4 py-3">Days</th>
                                    <th className="px-4 py-3">Initiation Spot</th>
                                    <th className="px-4 py-3">Cap G Level</th>
                                    <th className="px-4 py-3">Range Accural Level</th>
                                    <th className="px-4 py-3">Coupon</th>
                                    <th className="px-4 py-3 min-w-[120px]">Start Date</th>
                                    <th className="px-4 py-3 min-w-[120px]">Expiry</th>
                                    <th className="px-4 py-3">Obs Dates Applicable</th>
                                    <th className="px-4 py-3 min-w-[150px]">Observation Dates</th>
                                    <th className="px-4 py-3 min-w-[150px]">Contingent Obs Date</th>
                                    <th className="px-4 py-3">Binary Details</th>
                                    <th className="px-4 py-3">Barrier Details</th>
                                    <th className="px-4 py-3">Shout Calls</th>
                                    <th className="px-4 py-3">Lookback Details</th>
                                    <th className="px-4 py-3">Autocall Details</th>
                                    <th className="px-4 py-3">One Touch</th>
                                    <th className="px-4 py-3">Double Barrier</th>
                                    <th className="px-4 py-3 text-right bg-slate-50 dark:bg-slate-800 sticky right-0 z-20 border-l border-slate-200 dark:border-slate-700 shadow-[-2px_0_5px_-2px_rgba(0,0,0,0.1)]">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200 dark:divide-slate-700 text-slate-700 dark:text-slate-300">
                                {positionParams.map((row, idx) => (
                                    <tr key={idx} className="bg-white dark:bg-slate-900 group hover:bg-slate-50 dark:hover:bg-slate-800/50">
                                        <td className="px-2 py-2 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-700 group-hover:bg-slate-50 dark:group-hover:bg-slate-800">
                                            <input className="w-full bg-transparent border-none focus:ring-0 p-0 text-sm font-medium" value={row.notional} onChange={(e) => handlePositionChange(idx, 'notional', e.target.value)} />
                                        </td>
                                        <td className="px-2 py-2"><input className="w-full bg-transparent border border-transparent hover:border-slate-300 dark:hover:border-slate-600 rounded px-1 focus:ring-1 focus:ring-blue-500" value={row.symbol} onChange={(e) => handlePositionChange(idx, 'symbol', e.target.value)} /></td>
                                        <td className="px-2 py-2"><input className="w-full bg-transparent border border-transparent hover:border-slate-300 dark:hover:border-slate-600 rounded px-1 focus:ring-1 focus:ring-blue-500" value={row.option} onChange={(e) => handlePositionChange(idx, 'option', e.target.value)} /></td>
                                        <td className="px-2 py-2"><input type="date" className="w-full bg-transparent border border-transparent hover:border-slate-300 dark:hover:border-slate-600 rounded px-1 focus:ring-1 focus:ring-blue-500" value={row.fixingDates} onChange={(e) => handlePositionChange(idx, 'fixingDates', e.target.value)} /></td>
                                        <td className="px-2 py-2"><input type="date" className="w-full bg-transparent border border-transparent hover:border-slate-300 dark:hover:border-slate-600 rounded px-1 focus:ring-1 focus:ring-blue-500" value={row.finalFixing} onChange={(e) => handlePositionChange(idx, 'finalFixing', e.target.value)} /></td>
                                        <td className="px-2 py-2"><input type="date" className="w-full bg-transparent border border-transparent hover:border-slate-300 dark:hover:border-slate-600 rounded px-1 focus:ring-1 focus:ring-blue-500" value={row.redemption} onChange={(e) => handlePositionChange(idx, 'redemption', e.target.value)} /></td>
                                        <td className="px-2 py-2"><input className="w-full bg-transparent border border-transparent hover:border-slate-300 dark:hover:border-slate-600 rounded px-1 focus:ring-1 focus:ring-blue-500" value={row.type} onChange={(e) => handlePositionChange(idx, 'type', e.target.value)} /></td>
                                        <td className="px-2 py-2"><input className="w-full bg-transparent border border-transparent hover:border-slate-300 dark:hover:border-slate-600 rounded px-1 focus:ring-1 focus:ring-blue-500" value={row.strike} onChange={(e) => handlePositionChange(idx, 'strike', e.target.value)} /></td>
                                        <td className="px-2 py-2"><input className="w-full bg-transparent border border-transparent hover:border-slate-300 dark:hover:border-slate-600 rounded px-1 focus:ring-1 focus:ring-blue-500" value={row.participation} onChange={(e) => handlePositionChange(idx, 'participation', e.target.value)} /></td>
                                        <td className="px-2 py-2"><input className="w-full bg-transparent border border-transparent hover:border-slate-300 dark:hover:border-slate-600 rounded px-1 focus:ring-1 focus:ring-blue-500" value={row.direction} onChange={(e) => handlePositionChange(idx, 'direction', e.target.value)} /></td>
                                        <td className="px-2 py-2"><input className="w-full bg-transparent border border-transparent hover:border-slate-300 dark:hover:border-slate-600 rounded px-1 focus:ring-1 focus:ring-blue-500" value={row.quantity} onChange={(e) => handlePositionChange(idx, 'quantity', e.target.value)} /></td>
                                        <td className="px-2 py-2"><input className="w-full bg-transparent border border-transparent hover:border-slate-300 dark:hover:border-slate-600 rounded px-1 focus:ring-1 focus:ring-blue-500" value={row.volatility} onChange={(e) => handlePositionChange(idx, 'volatility', e.target.value)} /></td>
                                        <td className="px-2 py-2"><input className="w-full bg-transparent border border-transparent hover:border-slate-300 dark:hover:border-slate-600 rounded px-1 focus:ring-1 focus:ring-blue-500" value={row.rfr} onChange={(e) => handlePositionChange(idx, 'rfr', e.target.value)} /></td>
                                        <td className="px-2 py-2"><input className="w-full bg-transparent border border-transparent hover:border-slate-300 dark:hover:border-slate-600 rounded px-1 focus:ring-1 focus:ring-blue-500" value={row.days} onChange={(e) => handlePositionChange(idx, 'days', e.target.value)} /></td>
                                        <td className="px-2 py-2"><input className="w-full bg-transparent border border-transparent hover:border-slate-300 dark:hover:border-slate-600 rounded px-1 focus:ring-1 focus:ring-blue-500" value={row.initiationSpot} onChange={(e) => handlePositionChange(idx, 'initiationSpot', e.target.value)} /></td>
                                        <td className="px-2 py-2"><input className="w-full bg-transparent border border-transparent hover:border-slate-300 dark:hover:border-slate-600 rounded px-1 focus:ring-1 focus:ring-blue-500" value={row.capGLevel} onChange={(e) => handlePositionChange(idx, 'capGLevel', e.target.value)} /></td>
                                        <td className="px-2 py-2"><input className="w-full bg-transparent border border-transparent hover:border-slate-300 dark:hover:border-slate-600 rounded px-1 focus:ring-1 focus:ring-blue-500" value={row.rangeAccuralLevel} onChange={(e) => handlePositionChange(idx, 'rangeAccuralLevel', e.target.value)} /></td>
                                        <td className="px-2 py-2"><input className="w-full bg-transparent border border-transparent hover:border-slate-300 dark:hover:border-slate-600 rounded px-1 focus:ring-1 focus:ring-blue-500" value={row.coupon} onChange={(e) => handlePositionChange(idx, 'coupon', e.target.value)} /></td>
                                        <td className="px-2 py-2"><input type="date" className="w-full bg-transparent border border-transparent hover:border-slate-300 dark:hover:border-slate-600 rounded px-1 focus:ring-1 focus:ring-blue-500" value={row.startDate} onChange={(e) => handlePositionChange(idx, 'startDate', e.target.value)} /></td>
                                        <td className="px-2 py-2"><input type="date" className="w-full bg-transparent border border-transparent hover:border-slate-300 dark:hover:border-slate-600 rounded px-1 focus:ring-1 focus:ring-blue-500" value={row.expiry} onChange={(e) => handlePositionChange(idx, 'expiry', e.target.value)} /></td>
                                        <td className="px-2 py-2"><input className="w-full bg-transparent border border-transparent hover:border-slate-300 dark:hover:border-slate-600 rounded px-1 focus:ring-1 focus:ring-blue-500" value={row.observationDatesApplicable} onChange={(e) => handlePositionChange(idx, 'observationDatesApplicable', e.target.value)} /></td>
                                        <td className="px-2 py-2"><input className="w-full bg-transparent border border-transparent hover:border-slate-300 dark:hover:border-slate-600 rounded px-1 focus:ring-1 focus:ring-blue-500" value={row.observationDates} onChange={(e) => handlePositionChange(idx, 'observationDates', e.target.value)} /></td>
                                        <td className="px-2 py-2"><input className="w-full bg-transparent border border-transparent hover:border-slate-300 dark:hover:border-slate-600 rounded px-1 focus:ring-1 focus:ring-blue-500" value={row.contingentObservationDate} onChange={(e) => handlePositionChange(idx, 'contingentObservationDate', e.target.value)} /></td>
                                        <td className="px-2 py-2"><input className="w-full bg-transparent border border-transparent hover:border-slate-300 dark:hover:border-slate-600 rounded px-1 focus:ring-1 focus:ring-blue-500" value={row.binaryDetails} onChange={(e) => handlePositionChange(idx, 'binaryDetails', e.target.value)} /></td>
                                        <td className="px-2 py-2"><input className="w-full bg-transparent border border-transparent hover:border-slate-300 dark:hover:border-slate-600 rounded px-1 focus:ring-1 focus:ring-blue-500" value={row.barrierDetails} onChange={(e) => handlePositionChange(idx, 'barrierDetails', e.target.value)} /></td>
                                        <td className="px-2 py-2"><input className="w-full bg-transparent border border-transparent hover:border-slate-300 dark:hover:border-slate-600 rounded px-1 focus:ring-1 focus:ring-blue-500" value={row.shoutCalls} onChange={(e) => handlePositionChange(idx, 'shoutCalls', e.target.value)} /></td>
                                        <td className="px-2 py-2"><input className="w-full bg-transparent border border-transparent hover:border-slate-300 dark:hover:border-slate-600 rounded px-1 focus:ring-1 focus:ring-blue-500" value={row.lookbackDetails} onChange={(e) => handlePositionChange(idx, 'lookbackDetails', e.target.value)} /></td>
                                        <td className="px-2 py-2"><input className="w-full bg-transparent border border-transparent hover:border-slate-300 dark:hover:border-slate-600 rounded px-1 focus:ring-1 focus:ring-blue-500" value={row.autocallDetails} onChange={(e) => handlePositionChange(idx, 'autocallDetails', e.target.value)} /></td>
                                        <td className="px-2 py-2"><input className="w-full bg-transparent border border-transparent hover:border-slate-300 dark:hover:border-slate-600 rounded px-1 focus:ring-1 focus:ring-blue-500" value={row.oneTouch} onChange={(e) => handlePositionChange(idx, 'oneTouch', e.target.value)} /></td>
                                        <td className="px-2 py-2"><input className="w-full bg-transparent border border-transparent hover:border-slate-300 dark:hover:border-slate-600 rounded px-1 focus:ring-1 focus:ring-blue-500" value={row.doubleBarrier} onChange={(e) => handlePositionChange(idx, 'doubleBarrier', e.target.value)} /></td>
                                        <td className="px-4 py-2 sticky right-0 bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-700 z-10 text-right group-hover:bg-slate-50 dark:group-hover:bg-slate-800">
                                            <button className="text-blue-600 hover:text-blue-800 p-1"><PencilIcon className="w-4 h-4" /></button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};
