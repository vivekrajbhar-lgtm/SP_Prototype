import React, { useEffect } from 'react';
import { TechInput, TechSelect } from '../TechComponents';
import { PlusIcon } from '../icons';
import { CouponPayoutGrid } from './NCDGrids';
import { toWords } from '../utils';

interface NCDIssuanceSectionProps {
    formData: any;
    onChange: (field: string, value: any) => void;
    onCalculateCashflow?: () => void;
}

export const NCDIssuanceSection: React.FC<NCDIssuanceSectionProps> = ({ formData, onChange, onCalculateCashflow }) => {

    // Auto-calculate Tenor (Days between Issue Open Date and Redemption Date)
    useEffect(() => {
        if (formData.issueOpenDate && formData.redemptionDate) {
            const start = new Date(formData.issueOpenDate);
            const end = new Date(formData.redemptionDate);

            if (!isNaN(start.getTime()) && !isNaN(end.getTime())) {
                const diffTime = Math.abs(end.getTime() - start.getTime());
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

                if (diffDays !== formData.tenorInDays) {
                    onChange('tenorInDays', diffDays);
                    // Also update tenor text if needed
                    onChange('tenorFromDeemedDateOfAllotment', diffDays); // Mapping to existing field or new one
                }
            }
        }
    }, [formData.issueOpenDate, formData.redemptionDate]);

    // Auto-populate Funds Settlement based on EBP
    useEffect(() => {
        if (formData.biddingPlatform === 'EBP') {
            if (formData.exchangeSelection === 'BSE' && formData.fundsSettlement !== 'ICCL') {
                onChange('fundsSettlement', 'ICCL');
            } else if (formData.exchangeSelection === 'NSE' && formData.fundsSettlement !== 'NCCL') {
                onChange('fundsSettlement', 'NCCL');
            }
        } else if (formData.biddingPlatform === 'NonEBP') {
            // Default for NonEBP
            if (formData.fundsSettlement !== 'RTGS/NEFT/Cheque/Payorder') {
                onChange('fundsSettlement', 'RTGS/NEFT/Cheque/Payorder');
            }
        }
    }, [formData.biddingPlatform, formData.exchangeSelection]);

    // Default GID Date to system date if empty
    useEffect(() => {
        if (!formData.gidDate) {
            onChange('gidDate', new Date().toISOString().split('T')[0]);
        }
    }, []);

    // Auto-populate Issue Type based on Price vs Face Value
    useEffect(() => {
        const faceVal = parseFloat(formData.faceValue) || 0;
        const issuePrice = parseFloat(formData.effectiveIssuePrice) || 0;

        if (faceVal > 0 && issuePrice > 0) {
            if (issuePrice === faceVal) onChange('issueType', 'At Par');
            else if (issuePrice < faceVal) onChange('issueType', 'At Discount');
            else onChange('issueType', 'At Premium');
        }
    }, [formData.faceValue, formData.effectiveIssuePrice]);

    // Auto-calculate Issue Size
    useEffect(() => {
        const base = parseFloat(formData.baseIssue) || 0;
        const green = parseFloat(formData.greenShoe) || 0;
        const total = base + green;

        if (total !== formData.issueSize) {
            onChange('issueSize', total);
        }
    }, [formData.baseIssue, formData.greenShoe]);


    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center pb-2 border-b border-slate-200 dark:border-slate-700">
                <h4 className="text-base font-bold text-slate-800 dark:text-white">
                    Section 2: Issuance Details
                </h4>
            </div>

            {/* ISSUE DETAILS */}
            <h5 className="text-sm font-semibold text-slate-600 dark:text-slate-300">Issue Details</h5>
            {/* ISSUE DETAILS */}
            <h5 className="text-sm font-semibold text-slate-600 dark:text-slate-300">Issue Details</h5>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Base Issue */}
                <div className="space-y-2">
                    <TechInput
                        label="Base Issue (in Cr)"
                        name="baseIssue"
                        type="number"
                        value={formData.baseIssue || ''}
                        onChange={(e) => onChange('baseIssue', e.target.value)}
                    />
                    <p className="text-xs text-slate-500 dark:text-slate-400 italic">
                        {formData.baseIssue ? toWords(Number(formData.baseIssue)) : ''}
                    </p>
                </div>

                {/* Green Shoe */}
                <div className="space-y-2">
                    <TechInput
                        label="Green Shoe (in Cr)"
                        name="greenShoe"
                        type="number"
                        value={formData.greenShoe || ''}
                        onChange={(e) => onChange('greenShoe', e.target.value)}
                    />
                    <p className="text-xs text-slate-500 dark:text-slate-400 italic">
                        {formData.greenShoe ? toWords(Number(formData.greenShoe)) : ''}
                    </p>
                </div>

                {/* Total Issue Size */}
                <div className="space-y-2">
                    <TechInput
                        label="Issue Size (Total) (in Cr)"
                        name="issueSize"
                        type="number"
                        value={formData.issueSize || ''}
                        onChange={() => { }}
                        disabled={true}
                    />
                    <p className="text-xs text-blue-500 dark:text-blue-400 font-medium">
                        {formData.issueSize ? toWords(Number(formData.issueSize)) : ''}
                    </p>
                </div>

                <TechInput
                    label="Effective Issue Price (in Cr)"
                    name="effectiveIssuePrice"
                    type="number"
                    value={formData.effectiveIssuePrice || 100000}
                    onChange={(e) => onChange('effectiveIssuePrice', e.target.value)}
                />

                <TechInput
                    label="Issue Type"
                    name="issueType"
                    value={formData.issueType || 'At Par'}
                    disabled
                    onChange={() => { }}
                />

                <TechInput label="Min Application Size (in Units)" name="minApplicationSize" type="number" value={formData.minApplicationSize || 10000000} onChange={(e) => onChange('minApplicationSize', e.target.value)} />

                <TechInput
                    label="Redemption Value (in Units)"
                    name="redemptionValue"
                    type="number"
                    value={formData.redemptionValue || ''}
                    onChange={(e) => onChange('redemptionValue', e.target.value)}
                />

                <TechInput
                    label="Redemption Type"
                    name="redemptionType"
                    value={formData.redemptionType || ''}
                    onChange={() => { }}
                    disabled
                    placeholder="Auto-calculated"
                />

                <TechInput label="Multiples Of (in Units)" name="multiplesOf" type="number" value={formData.multiplesOf || 100000} onChange={(e) => onChange('multiplesOf', e.target.value)} />
            </div>

            {/* KEY DATES */}
            <h5 className="text-sm font-semibold text-slate-600 dark:text-slate-300 pt-4">Key Dates</h5>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <TechInput label="Issue Open Date" name="issueOpenDate" type="date" value={formData.issueOpenDate || ''} onChange={(e) => onChange('issueOpenDate', e.target.value)} required />
                <TechInput label="Issue Close Date" name="issueCloseDate" type="date" value={formData.issueCloseDate || ''} onChange={(e) => onChange('issueCloseDate', e.target.value)} required />
                <TechInput label="Payin Date (Clear Fund)" name="clearFundDate" type="date" value={formData.clearFundDate || ''} onChange={(e) => onChange('clearFundDate', e.target.value)} required />
                <TechInput label="Allotment Date" name="allotmentDate" type="date" value={formData.allotmentDate || ''} onChange={(e) => onChange('allotmentDate', e.target.value)} required />
                <TechInput label="Redemption Date" name="redemptionDate" type="date" value={formData.redemptionDate || ''} onChange={(e) => onChange('redemptionDate', e.target.value)} required />
                <TechInput label="1st Coupon Date" name="initialFixingDate" type="date" value={formData.initialFixingDate || ''} onChange={(e) => onChange('initialFixingDate', e.target.value)} required />
                <TechInput label="GID Date" name="gidDate" type="date" value={formData.gidDate || ''} onChange={(e) => onChange('gidDate', e.target.value)} />
            </div>

            {/* TENURE */}
            <h5 className="text-sm font-semibold text-slate-600 dark:text-slate-300 pt-4">Tenure</h5>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <TechInput
                    label="Tenor (Days)"
                    name="tenorInDays"
                    value={formData.tenorInDays || ''}
                    disabled
                    onChange={() => { }}
                    placeholder="Calculated"
                />
            </div>


            {/* OPERATIONAL DETAILS */}
            <h5 className="text-sm font-semibold text-slate-600 dark:text-slate-300 pt-4">Operational Details</h5>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Bidding Platform -> EBP */}
                <TechSelect
                    label="EBP"
                    name="biddingPlatform"
                    value={formData.biddingPlatform || 'EBP'}
                    onChange={(e) => onChange('biddingPlatform', e.target.value)}
                    options={['EBP', 'NonEBP']}
                />

                {/* Exchange Selection - Only if EBP */}
                {formData.biddingPlatform === 'EBP' && (
                    <TechSelect
                        label="Bidding Platform"
                        name="exchangeSelection"
                        value={formData.exchangeSelection || 'BSE'}
                        onChange={(e) => onChange('exchangeSelection', e.target.value)}
                        options={['BSE', 'NSE']}
                    />
                )}

                <TechSelect
                    label="Manner of bidding"
                    name="mannerOfAllotment"
                    value={formData.mannerOfAllotment || ''}
                    onChange={(e) => onChange('mannerOfAllotment', e.target.value)}
                    options={['Open book bidding', 'Closed book bidding']}
                />

                <TechSelect
                    label="Issue Mode"
                    name="issueMode"
                    value={formData.issueMode || 'Demat'}
                    onChange={(e) => onChange('issueMode', e.target.value)}
                    options={['Demat', 'Physical', 'Both']}
                    required
                />

                <TechSelect
                    label="Depository"
                    name="depository"
                    value={formData.depository || 'CDSL & NSDL'}
                    onChange={(e) => onChange('depository', e.target.value)}
                    options={['CDSL', 'NSDL', 'CDSL & NSDL']}
                />

                <TechSelect
                    label="Funds Settlement"
                    name="fundsSettlement"
                    value={formData.fundsSettlement || ''}
                    onChange={(e) => onChange('fundsSettlement', e.target.value)}
                    options={['ICCL', 'NCCL', 'RTGS/NEFT/Cheque/Payorder']}
                    disabled={true}
                />

                <TechSelect
                    label="RTA"
                    name="rta"
                    value={formData.rta || 'Kfin Tech'}
                    onChange={(e) => onChange('rta', e.target.value)}
                    options={['Kfin Tech', 'Link Intime', 'Bigshare Services']}
                />
            </div>

            {/* REGULATORY */}
            <h5 className="text-sm font-semibold text-slate-600 dark:text-slate-300 pt-4">Regulatory & Others</h5>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-center pt-6">
                    <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 cursor-pointer">
                        <input
                            type="checkbox"
                            checked={formData.showKidReferenceNo || false}
                            onChange={(e) => onChange('showKidReferenceNo', e.target.checked)}
                            className="w-4 h-4 text-blue-600 rounded border-slate-300 dark:border-slate-600 focus:ring-blue-500"
                        />
                        Show KID Ref No.
                    </label>
                </div>

                <TechSelect
                    label="Type of Placement Memorandum"
                    name="typeOfPlacementMemorandum"
                    value={formData.typeOfPlacementMemorandum || 'Private Placement'}
                    onChange={(e) => onChange('typeOfPlacementMemorandum', e.target.value)}
                    options={['Private Placement', 'Public Placement']}
                    required
                />
            </div>

            {/* COUPON PAYOUTS */}
            <h5 className="text-sm font-semibold text-slate-600 dark:text-slate-300 pt-4">Payout Schedule</h5>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <TechSelect
                    label="Coupon Payout Frequency"
                    name="couponPayoutFrequency"
                    value={formData.couponPayoutFrequency || ''}
                    onChange={(e) => {
                        onChange('couponPayoutFrequency', e.target.value);
                        onChange('couponPaymentFrequencyText', `${e.target.value} and On Maturity`);
                    }}
                    options={['Annual', 'Semi-Annual', 'Monthly', 'Quarterly', 'Interim', 'None', 'On Maturity']}
                />

                <TechInput
                    label="Frequency Text"
                    name="couponPaymentFrequencyText"
                    value={formData.couponPaymentFrequencyText || ''}
                    onChange={(e) => onChange('couponPaymentFrequencyText', e.target.value)}
                    disabled
                />

                <TechInput
                    label="Stub Date"
                    name="stubDate"
                    type="date"
                    value={formData.stubDate || ''}
                    onChange={(e) => onChange('stubDate', e.target.value)}
                />
            </div>
            <div className="pt-4 space-y-2">
                <div className="flex justify-end">
                    <button
                        type="button"
                        onClick={onCalculateCashflow}
                        className="px-3 py-1.5 text-xs font-medium text-white bg-green-600 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors shadow-sm"
                    >
                        Generate Cashflow
                    </button>
                </div>
                <CouponPayoutGrid
                    data={formData.couponPayouts || []}
                    onChange={(data) => onChange('couponPayouts', data)}
                />
            </div>
        </div>
    );
};
