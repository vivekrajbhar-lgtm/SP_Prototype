import React, { useEffect } from 'react';
import { TechInput, TechSelect } from '../TechComponents';

interface NCDProductSectionProps {
    formData: any;
    onChange: (field: string, value: any) => void;
    issuers: any[];
}

export const NCDProductSection: React.FC<NCDProductSectionProps> = ({ formData, onChange, issuers }) => {

    // Auto-generate Security Name: Rate% Issuer Year
    useEffect(() => {
        if (!formData.rate || !formData.issuerId) return;

        const issuer = issuers.find(i => i.id === formData.issuerId);
        const issuerName = issuer ? (issuer.shortName || issuer.name) : '';
        const year = formData.redemptionDate ? new Date(formData.redemptionDate).getFullYear() : '';

        // Only generate if we have at least Rate and Issuer. Year might be missing initially.
        if (issuerName) {
            const secName = `${formData.rate}% ${issuerName} ${year}`.trim();
            if (secName !== formData.name) {
                onChange('name', secName);
            }
        }
    }, [formData.rate, formData.issuerId, formData.redemptionDate, issuers]);

    // Auto-calculate Redemption Type based on Redemption Value
    useEffect(() => {
        const val = parseFloat(formData.redemptionValue as any);
        const faceVal = parseFloat(formData.faceValue as any) || 100000; // Default par 100k

        let type = '';
        if (!isNaN(val)) {
            if (val > faceVal) type = 'Premium';
            else if (val < faceVal) type = 'Discount';
            else type = 'At Par';

            if (type !== formData.redemptionType) {
                onChange('redemptionType', type);
            }
        }
    }, [formData.redemptionValue, formData.faceValue]);

    return (
        <div className="space-y-6">
            <h4 className="text-base font-bold text-slate-800 dark:text-white pb-2 border-b border-slate-200 dark:border-slate-700">
                Section 1: Product Details
            </h4>

            {/* IDENTITY */}
            <h5 className="text-sm font-semibold text-slate-600 dark:text-slate-300">Product Identity</h5>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <TechInput
                    label="Product Code"
                    name="productCode"
                    value={formData.productCode || ''}
                    onChange={() => { }}
                    disabled={true}
                    placeholder="Auto-populated"
                />

                <TechInput
                    label="Security Name (Auto-Generated)"
                    name="name"
                    value={formData.name || ''}
                    onChange={(e) => onChange('name', e.target.value)}
                    placeholder="Rate% Issuer Year"
                    disabled
                />

                <TechSelect
                    label="Type of Debenture"
                    name="typeOfDebenture"
                    value={formData.typeOfDebenture || ''}
                    onChange={(e) => onChange('typeOfDebenture', e.target.value)}
                    options={['MarketLinkedDebenture', 'NonConvertibleDebenture']}
                    required
                    disabled={true}
                />

                <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1 block ml-1">
                        Issuer <span className="text-blue-500">*</span>
                    </label>
                    <select
                        value={formData.issuerId || ''}
                        onChange={(e) => onChange('issuerId', e.target.value)}
                        className="bg-white dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-sm rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 block w-full p-2"
                    >
                        <option value="">Select Issuer</option>
                        {issuers.map(i => <option key={i.id} value={i.id}>{i.name}</option>)}
                    </select>
                </div>

                <TechSelect
                    label="Instrument Name"
                    name="instrumentName"
                    value={formData.instrumentName || 'Redeemable'}
                    onChange={(e) => onChange('instrumentName', e.target.value)}
                    options={['Redeemable', 'Non-Redeemable']}
                />
            </div>

            {/* STRUCTURE */}
            <h5 className="text-sm font-semibold text-slate-600 dark:text-slate-300 pt-4">Product Structure</h5>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <TechSelect
                    label="Rate Type"
                    name="rateType"
                    value={formData.rateType || 'Fixed'}
                    onChange={(e) => onChange('rateType', e.target.value)}
                    options={['Fixed', 'Floating']}
                    required
                />

                {(formData.rateType === 'Fixed' || !formData.rateType) && (
                    <TechInput
                        label="Rate (%)"
                        name="rate"
                        type="number"
                        step="0.01"
                        value={formData.rate || ''}
                        onChange={(e) => onChange('rate', e.target.value)}
                    />
                )}

                {formData.rateType === 'Floating' && (
                    <>
                        <TechSelect
                            label="Benchmark"
                            name="benchmark"
                            value={formData.benchmark || ''}
                            onChange={(e) => onChange('benchmark', e.target.value)}
                            options={['T-Bill', 'MIBOR', 'SOFR']}
                            required
                        />
                        <TechInput
                            label="Spread"
                            name="spread"
                            type="number"
                            step="0.01"
                            value={formData.spread || ''}
                            onChange={(e) => onChange('spread', e.target.value)}
                            required
                        />
                    </>
                )}

                <TechInput
                    label="Face Value"
                    name="faceValue"
                    type="number"
                    value={formData.faceValue || 100000}
                    onChange={(e) => onChange('faceValue', e.target.value)}
                    required
                />

                <TechSelect
                    label="Early Redemption"
                    name="earlyRedemption"
                    value={formData.earlyRedemption || ''}
                    onChange={(e) => onChange('earlyRedemption', e.target.value)}
                    options={['Allowed', 'Not Allowed']}
                />

                <TechSelect
                    label="Buy Back"
                    name="buyBack"
                    value={formData.buyBack || ''}
                    onChange={(e) => onChange('buyBack', e.target.value)}
                    options={['Allowed', 'Not Allowed']}
                    required
                />
            </div>

            {/* LISTING & SECURITY */}
            <h5 className="text-sm font-semibold text-slate-600 dark:text-slate-300 pt-4">Listing & Security</h5>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <TechSelect
                    label="Listing Status"
                    name="listingStatus"
                    value={formData.listingStatus || ''}
                    onChange={(e) => onChange('listingStatus', e.target.value)}
                    options={['Listed', 'Unlisted']}
                    required
                />

                {formData.listingStatus === 'Listed' && (
                    <TechSelect
                        label="Listing Exchange"
                        name="listingExchange"
                        value={formData.listingExchange || ''}
                        onChange={(e) => onChange('listingExchange', e.target.value)}
                        options={['NSE', 'BSE', 'NSE & BSE']}
                    />
                )}

                <TechSelect
                    label="Type of Security"
                    name="typeOfSecurity"
                    value={formData.typeOfSecurity || ''}
                    onChange={(e) => onChange('typeOfSecurity', e.target.value)}
                    options={['Secured', 'Unsecured', 'Tier I Unsecured', 'Tier II Unsecured', 'Perpetual']}
                    required
                />

                <TechSelect
                    label="Security Details"
                    name="securityDetails"
                    value={formData.securityDetails || ''}
                    onChange={(e) => onChange('securityDetails', e.target.value)}
                    options={['Hypothecation of receivables', 'Hypothecation of Shares', 'Pledge of Current Investments', 'Pledge of Non Current Investments', 'Fixed Asset']}
                />

                <TechSelect
                    label="Seniority"
                    name="seniority"
                    value={formData.seniority || 'Senior'}
                    onChange={(e) => onChange('seniority', e.target.value)}
                    options={['Senior', 'Subordinate – Tier 1', 'Additional – Tier 1', 'Subordinate – Tier 2', 'Subordinate – Tier 2 – Upper', 'Subordinate – Tier 2 – Lower', 'Subordinate – Tier 3', 'Perpetual']}
                />

                <TechInput
                    label="ISIN"
                    name="isin"
                    value={formData.isin || ''}
                    onChange={() => { }}
                    disabled={true}
                    placeholder="Added externally"
                />
            </div>
        </div>
    );
};
