
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Header from './components/Header';
import MastersDashboard from './components/masters/MastersDashboard';
import LimitManagement from './components/limits/LimitManagement';
import ProductIssuance from './components/products/ProductIssuance';
import SubscriptionScreen from './components/subscriptions/SubscriptionScreen';
import InvestorManagement from './components/investors/InvestorManagement';
import ReportingDashboard from './components/reporting/ReportingDashboard';
// Imports
import ProductSearch from './components/products/ProductSearch';
import ProductApproval from './components/products/ProductApproval';

import {
    Issuer, Distributor, Trustee, UnderlyingAsset, RatingAgency, RatingLimit,
    CounterpartyLimit, Resolution, Product, Subscription, IssuerType,
    ChannelType, ProductType, Status, Channel, Investor, Auditable, DistributorType,
    TrusteeCategory, AssetClass, Exchange, InvestorCategory, ResolutionType, TrusteeLimit,
    BRLimit, SRLimit, SpecialResolutionType, ProductStatus, ResourcePolicyLimit, ISINLimit, NonEBPLimit,
    Registrar, IndexAgreement, Scrip, SecurityOptionMaster, DTDLimit, ClientSource, ClientOnboarding, TradeCalendarEntry, FloorCeilingRate, TermsheetCustomization, TemplateUpload, ReferralRate,
    EmailTemplate, HolidayCalendar, RiskReport, CircuitLimitRevision, ExternalProductMapping, DebentureTrusteeMaster, RatingAgencyMaster,
    FixingLevelData, MarketDataMapping, ProductObservation, Designation, ApproverMaster,
    AdditionalDocumentUpload, LaunchTermsheetData, LaunchSubscriptionData, LaunchAllotmentData, LaunchListingData,
    LaunchOptionTypeMappingData, LaunchValuationAgencyMappingData, LaunchValuationAgencyData,
    RatingLimitMaster, ISINMapping
} from './types';
import { HomeIcon, DatabaseIcon, ShieldCheckIcon, CubeIcon, ClipboardListIcon, UserGroupIcon, DocumentReportIcon, PencilIcon } from './components/icons';


import Login from './components/Login';

// Launch components
// Launch components
import LaunchDesignation from './components/launch/LaunchDesignation';
import LaunchDigitalCertificate from './components/launch/LaunchDigitalCertificate';
import LaunchAddDocUpload from './components/launch/LaunchAddDocUpload';
import LaunchTermsheet from './components/launch/LaunchTermsheet';
import LaunchSubscription from './components/launch/LaunchSubscription';
import LaunchAllotment from './components/launch/LaunchAllotment';
import LaunchListing from './components/launch/LaunchListing';
import LaunchOptionTypeFieldMapping from './components/launch/LaunchOptionTypeFieldMapping';
import LaunchValuationAgencyMapper from './components/launch/LaunchValuationAgencyMapper';
import LaunchValuationAgency from './components/launch/LaunchValuationAgency';
import LaunchClientRefund from './components/launch/LaunchClientRefund';
import LaunchWelcomeLetter from './components/launch/LaunchWelcomeLetter';
import CouponEntry from './components/coupons/CouponEntry';
import CouponSearch from './components/coupons/CouponSearch';
import SecretarialDocumentsDownload from './components/documents/SecretarialDocumentsDownload';
import ReportGeneration from './components/reporting/ReportGeneration';
import TermsheetTemplatesUpload from './components/termsheets/TermsheetTemplatesUpload';
import TermsheetGID from './components/termsheets/TermsheetGID';
import DownloadLetters from './components/letters/DownloadLetters';
import { CouponEntryData, CouponSearchData, TermsheetTemplateData, LaunchWelcomeLetterData, LaunchClientRefundData, DigitalCertificate, TermsheetGIDData } from './types';


const LaunchPlaceholder: React.FC<{ title: string }> = ({ title }) => (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-10 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900 mb-6">
            <PencilIcon className="w-8 h-8 text-blue-600 dark:text-blue-300" />
        </div>
        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">{title.replace(/LAUNCH_|MASTERS_/g, '').replace(/_/g, ' ')}</h3>
        <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            The details for this screen will be provided soon.
        </p>
    </div>
);

const App: React.FC = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [activeView, setActiveView] = useState('DASHBOARD');
    const [isSidebarOpen, setIsSidebarOpen] = useState(true); // Open by default
    const [isDarkMode, setIsDarkMode] = useState(true); // Default to dark mode

    const toggleDarkMode = () => {
        setIsDarkMode(!isDarkMode);
    };

    // Apply dark mode class to document root
    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDarkMode]);


    const now = new Date().toISOString();
    const currentUser = "admin";

    const createAuditable = (): Auditable => ({
        createdAt: now,
        createdBy: currentUser,
        modifiedAt: now,
        modifiedBy: currentUser
    });

    const updateAuditable = (existing: Auditable): Auditable => ({
        ...existing,
        modifiedAt: now,
        modifiedBy: currentUser
    });

    // MOCK DATA
    const [issuers, setIssuers] = useState<Issuer[]>([
        { id: 'I001', issuerCode: 'NWMW', name: 'Nuvama Wealth Management Limited', description: 'Nuvama Wealth Management Limited', webAddress: 'www.nuvama.com', shortName: 'Nuvama Wealth', type: IssuerType.CORPORATE, category: 'Corporate', incorporationDate: '2000-01-01', pan: 'XYZZZ1234A', riskCategory: 'Low', effectiveFrom: '2024-01-01', sebiRegNo: 'SEBI001', rating: 'AAA', ratingAgencyId: 'RA01', ratingDate: '2024-01-01', contactPerson: 'Contact', email: 'contact@nuvama.com', phone: '123-456-7890', address: 'Mumbai', validFrom: '2024-01-01', validTill: '2029-12-31', status: Status.ACTIVE, addresses: [], dematInfos: [], bankInfos: [], ...createAuditable() },
        { id: 'I002', issuerCode: 'NWFL', name: 'Nuvama Wealth Finance Limited', description: 'Nuvama Wealth Finance Limited', webAddress: 'www.nuvama.com', shortName: 'Nuvama', type: IssuerType.NBFC, category: 'NBFC', incorporationDate: '2000-01-01', pan: 'ABCDE1234F', riskCategory: 'Low', effectiveFrom: '2024-01-01', sebiRegNo: 'SEBI987', rating: 'AAA', ratingAgencyId: 'RA01', ratingDate: '2024-01-01', contactPerson: 'Ramesh Kumar', email: 'contact@nuvama.com', phone: '123-456-7890', address: 'Mumbai, India', validFrom: '2024-01-01', validTill: '2029-12-31', status: Status.ACTIVE, addresses: [], dematInfos: [], bankInfos: [], ...createAuditable() },
        { id: 'I003', issuerCode: 'NWIL', name: 'Nuvama Wealth and Investment Limited', description: 'Nuvama Wealth and Investment Limited', webAddress: 'www.nuvama.com', shortName: 'Nuvama Inv', type: IssuerType.CORPORATE, category: 'Corporate', incorporationDate: '2000-01-01', pan: 'XYZZZ1234B', riskCategory: 'Low', effectiveFrom: '2024-01-01', sebiRegNo: 'SEBI002', rating: 'AAA', ratingAgencyId: 'RA01', ratingDate: '2024-01-01', contactPerson: 'Contact', email: 'contact@nuvama.com', phone: '123-456-7890', address: 'Mumbai', validFrom: '2024-01-01', validTill: '2029-12-31', status: Status.ACTIVE, addresses: [], dematInfos: [], bankInfos: [], ...createAuditable() },
        { id: 'I004', issuerCode: 'NCSL', name: 'Nuvama Clearing Services Limited', description: 'Nuvama Clearing Services Limited', webAddress: 'www.nuvama.com', shortName: 'Nuvama Clearing', type: IssuerType.CORPORATE, category: 'Corporate', incorporationDate: '2000-01-01', pan: 'XYZZZ1234C', riskCategory: 'Low', effectiveFrom: '2024-01-01', sebiRegNo: 'SEBI003', rating: 'AAA', ratingAgencyId: 'RA01', ratingDate: '2024-01-01', contactPerson: 'Contact', email: 'contact@nuvama.com', phone: '123-456-7890', address: 'Mumbai', validFrom: '2024-01-01', validTill: '2029-12-31', status: Status.ACTIVE, addresses: [], dematInfos: [], bankInfos: [], ...createAuditable() },
        { id: 'I005', issuerCode: 'NCSL2', name: 'Nuvama Custodial Services Limited', description: 'Nuvama Custodial Services Limited', webAddress: 'www.nuvama.com', shortName: 'Nuvama Custodial', type: IssuerType.CORPORATE, category: 'Corporate', incorporationDate: '2000-01-01', pan: 'XYZZZ1234D', riskCategory: 'Low', effectiveFrom: '2024-01-01', sebiRegNo: 'SEBI004', rating: 'AAA', ratingAgencyId: 'RA01', ratingDate: '2024-01-01', contactPerson: 'Contact', email: 'contact@nuvama.com', phone: '123-456-7890', address: 'Mumbai', validFrom: '2024-01-01', validTill: '2029-12-31', status: Status.ACTIVE, addresses: [], dematInfos: [], bankInfos: [], ...createAuditable() },
    ]);
    const [distributors, setDistributors] = useState<Distributor[]>([
        { id: 'D001', distributorCode: 'WP01', name: 'Wealth Partners Inc', type: DistributorType.PUBLIC_LTD, channelId: 'C002', sebiRegNo: 'SEBI-DIST-123', contactPerson: 'John Doe', email: 'john.d@wealth.com', phone: '555-0011', address: 'Bangalore, India', validFrom: '2023-01-01', validTill: '2025-12-31', status: Status.ACTIVE, kycDocument: 'kyc_wp.pdf', pan: 'ABCDE1234Z', lob: 'Nuvama Wealth Management', screeningCategory: 'NonIndividual', amlStatus: 'Verified', rmMappings: [], addresses: [], revenues: [], aums: [], partnerInfos: [], agreements: [], ...createAuditable() },
        { id: 'D002', distributorCode: 'RM01', name: 'RM Desk - Internal', type: DistributorType.INDIVIDUAL, channelId: 'C001', contactPerson: 'Jane Smith', email: 'jane.s@internal.com', phone: '555-0022', address: 'Mumbai, India', validFrom: '2022-01-01', validTill: '2026-12-31', status: Status.ACTIVE, rmMappings: [], addresses: [], revenues: [], aums: [], partnerInfos: [], agreements: [], ...createAuditable() },
    ]);
    const [registrars, setRegistrars] = useState<Registrar[]>([
        { id: 'R001', registrarCode: 'KFin001', registrarName: 'KFin Technologies', status: Status.ACTIVE, addresses: [], ...createAuditable() },
        { id: 'R002', registrarCode: 'LINK000101', registrarName: 'Link Intime', status: Status.ACTIVE, addresses: [], ...createAuditable() }
    ]);
    const [channels, setChannels] = useState<Channel[]>([
        { id: 'C001', channelCode: 'C-INT', name: 'Direct Sales', type: ChannelType.INTERNAL, distributorId: 'D002', region: 'West', status: Status.ACTIVE, ...createAuditable() },
        { id: 'C002', channelCode: 'C-EXT', name: 'Broking Firms', type: ChannelType.EXTERNAL, distributorId: 'D001', region: 'Pan-India', status: Status.ACTIVE, ...createAuditable() },
    ]);
    const [trustees, setTrustees] = useState<Trustee[]>([
        { id: 'T001', trusteeCode: 'IDBI-T', name: 'Catalyst', category: TrusteeCategory.BANK, sebiRegNo: 'SEBI-TRUST-001', contactPerson: 'Mr. Rao', email: 'trustee@idbi.com', phone: '222-333-4444', address: 'Mumbai, India', validFrom: '2020-01-01', validTill: '2027-01-01', status: Status.ACTIVE, ...createAuditable() },
        { id: 'T002', trusteeCode: 'AXIS-T', name: 'Axis Trustee Services', category: TrusteeCategory.BANK, sebiRegNo: 'SEBI-TRUST-002', contactPerson: 'Ms. Iyer', email: 'contact@axistrustee.com', phone: '111-555-9999', address: 'Mumbai, India', validFrom: '2019-01-01', validTill: '2029-01-01', status: Status.ACTIVE, ...createAuditable() },
    ]);
    const [assets, setAssets] = useState<UnderlyingAsset[]>([
        { id: 'A001', name: 'Nifty 50 Index', assetClass: AssetClass.INDEX, assetCode: 'NIFTY50', exchange: Exchange.NSE, isin: 'NA', currency: 'INR', status: Status.ACTIVE, ...createAuditable() },
        { id: 'A002', name: '10-Year G-Sec Yield', assetClass: AssetClass.INTEREST_RATE, assetCode: 'GSEC10Y', currency: 'INR', status: Status.ACTIVE, ...createAuditable() },
    ]);
    const [indexAgreements, setIndexAgreements] = useState<IndexAgreement[]>([{ id: 'IA001', indexName: 'Nifty 50', exchange: 'NSE', agreementDate: '2023-01-01', status: Status.ACTIVE, ...createAuditable() }]);
    const [scrips, setScrips] = useState<Scrip[]>([{ id: 'SC001', scripCode: 'RELIANCE', scripName: 'Reliance Industries', isin: 'INE002A01018', exchange: Exchange.NSE, status: Status.ACTIVE, ...createAuditable() }]);
    const [securityOptions, setSecurityOptions] = useState<SecurityOptionMaster[]>([{ id: 'SO001', optionName: 'Call Option', description: 'Right to buy', status: Status.ACTIVE, ...createAuditable() }]);
    const [ratingAgencies, setRatingAgencies] = useState<RatingAgency[]>([
        { id: 'RA01', agencyCode: 'CARE', name: 'CARE', licenseNo: 'LIC-01', contactPerson: 'Support', email: 'support@crisil.com', phone: '111-222-333', validFrom: '2000-01-01', validTill: '2030-12-31', status: Status.ACTIVE, ...createAuditable() },
        { id: 'RA02', agencyCode: 'ICRA', name: 'ICRA', licenseNo: 'LIC-02', status: Status.ACTIVE, ...createAuditable() },
    ]);
    const [investors, setInvestors] = useState<Investor[]>([
        { id: 'INV001', investorCode: 'ALJO', name: 'Alice Johnson', pan: 'JKLMN9876P', address: 'Pune, India', email: 'alice@email.com', phone: '555-1234', category: InvestorCategory.HNI, kycStatus: 'Verified', status: Status.ACTIVE, bankAccounts: [{ bankName: 'HDFC', accountNumber: '...1234', ifsc: 'HDFC0001', isPrimary: true }, { bankName: 'ICICI', accountNumber: '...5678', ifsc: 'ICIC0002', isPrimary: false }], ...createAuditable() },
        { id: 'INV002', investorCode: 'BOWI', name: 'Bob Williams', pan: 'PQRST1234Z', address: 'Bangalore, India', email: 'bob@email.com', phone: '555-5678', category: InvestorCategory.RETAIL, kycStatus: 'Verified', status: Status.ACTIVE, bankAccounts: [{ bankName: 'Axis Bank', accountNumber: '...9988', ifsc: 'AXIS0001', isPrimary: true }], ...createAuditable() },
    ]);
    const [resolutions, setResolutions] = useState<Resolution[]>([
        { id: 'RES01', resolutionCode: 'BR/2024/05/01', issuerId: 'I001', type: ResolutionType.BR, approvalDate: '2024-05-15', validity: '2025-06-30', description: 'Standard annual limit resolution', status: 'Active', ...createAuditable() },
        { id: 'RES02', resolutionCode: 'SR/2024/06/01', issuerId: 'I001', type: ResolutionType.SR, approvalDate: '2024-06-01', validity: '2025-12-31', description: 'Special approval for NCD series', status: 'Active', ...createAuditable() },
    ]);

    // NEW LIMITS MOCK DATA
    const [ratingLimits, setRatingLimits] = useState<RatingLimit[]>([
        { id: 'RL001', name: 'AAA Issuer Limit FY25', ratingGrade: 'AAA', ratingAgencyId: 'RA01', maxExposure: 200, utilizedAmount: 120, breachThreshold: 90, linkedIssuerIds: ['I001'], currency: 'INR', validFrom: '2024-04-01', validTill: '2025-03-31', status: Status.ACTIVE, ...createAuditable() },
    ]);

    const [trusteeLimits, setTrusteeLimits] = useState<TrusteeLimit[]>([
        { id: 'TL001', trusteeId: 'T001', maxProducts: 10, maxTotalValue: 100, utilizedProducts: 3, utilizedValue: 35, threshold: 80, productCategory: 'Debt Linked', issuerId: 'I001', validFrom: '2024-01-01', validTill: '2025-12-31', status: Status.ACTIVE, ...createAuditable() },
    ]);

    const [counterpartyLimits, setCounterpartyLimits] = useState<CounterpartyLimit[]>([
        { id: 'CL001', counterpartyId: 'D001', counterpartyType: 'Distributor', entityName: 'Wealth Partners Inc', productType: 'NCD', limitAmount: 25, utilizedLimit: 10, effectiveDate: '2024-01-01', expiryDate: '2024-12-31', status: Status.ACTIVE, ...createAuditable() },
        { id: 'CL002', counterpartyId: 'INV001', counterpartyType: 'Investor', entityName: 'Alice Johnson', productType: 'MLD', limitAmount: 5, utilizedLimit: 5, effectiveDate: '2024-02-01', expiryDate: '2025-01-31', status: Status.ACTIVE, ...createAuditable() },
    ]);

    // New Detailed DTD Limits
    const [dtdLimits, setDtdLimits] = useState<DTDLimit[]>([
        {
            id: 'DTDL001',
            limitCode: 'NWFL/DTD/26.09.21/1',
            dohLimitCode: 'DOH-001',
            availableDohLimit: 50.0,
            maturityDate: '2026-09-21',
            trusteeId: 'T001',
            issuerId: 'I001',
            securityType: 'Secured',
            address: 'Mumbai, India',
            status: Status.ACTIVE,
            allowCgTracking: false,
            allowDohTracking: false,
            allowPledgeDeedTracking: false,
            stopUtilisationTracking: false,
            trusteeDetails: [
                { id: 'td1', dtdDate: '2024-01-01', dtAgreementDate: '2024-01-01', consentLetterDate: '2024-01-05', consentLetterRefNo: 'REF123', acceptanceFees: 50000, annualServiceCharges: 10000 }
            ],
            limitSets: [
                {
                    id: 'ls1',
                    amount: 100,
                    securityCoverMultiple: 1.5,
                    securityForDtd: 150,
                    utilizedLimit: 20,
                    availableLimit: 80,
                    availableLimitToday: 80,
                    resources: []
                }
            ],
            ...createAuditable()
        },
        {
            id: 'DTDL002',
            limitCode: 'NWFL/DTD/27.03.31/2',
            dohLimitCode: 'DOH-002',
            availableDohLimit: 125.5,
            maturityDate: '2027-03-31',
            trusteeId: 'T001',
            issuerId: 'I001',
            securityType: 'Unsecured',
            address: 'Delhi, India',
            status: Status.ACTIVE,
            allowCgTracking: false,
            allowDohTracking: true,
            allowPledgeDeedTracking: false,
            stopUtilisationTracking: false,
            trusteeDetails: [],
            limitSets: [],
            ...createAuditable()
        }
    ]);

    const [brLimits, setBrLimits] = useState<BRLimit[]>([
        { id: 'BRL01', resolutionNo: 'BR/2024/05/01', resolutionDate: '2024-05-15', approvedAmount: 1000, purpose: 'General corporate purposes FY25', validFrom: '2024-06-01', validTill: '2025-05-31', issuerId: 'I001', productIds: ['P001'], utilizedAmount: 250, status: Status.ACTIVE, attachment: 'br_2024_01.pdf', ...createAuditable() },
    ]);

    const [srLimits, setSrLimits] = useState<SRLimit[]>([
        { id: 'SRL01', resolutionNo: 'SR/2024/06/01', approvalDate: '2024-06-01', approvedAmount: 2500, resolutionType: SpecialResolutionType.SPECIAL, validFrom: '2024-06-01', validTill: '2025-12-31', issuerId: 'I001', linkedBRLimitId: 'BRL01', utilizedAmount: 1800, status: Status.ACTIVE, ...createAuditable() },
    ]);

    const [resourcePolicyLimits, setResourcePolicyLimits] = useState<ResourcePolicyLimit[]>([
        { id: 'RPL01', nbfcId: 'I001', policyAmount: 5000, utilizedAmount: 2250, effectiveDate: '2024-01-01', expiryDate: '2024-12-31', status: Status.ACTIVE, ...createAuditable() }
    ]);

    const [isinLimits, setIsinLimits] = useState<ISINLimit[]>([
        { id: 'ISIN001', type: 'NCD', isin: 'INE123A01012', financialYear: '2024-04-01', maxAllowed: 100, utilized: 60, limitAmount: 100, expiryDate: '2025-03-31', status: Status.ACTIVE, ...createAuditable() },
        { id: 'ISIN002', type: 'MLD', isin: 'INE456B02023', financialYear: '2024-04-01', maxAllowed: 50, utilized: 20, limitAmount: 50, expiryDate: '2025-03-31', status: Status.ACTIVE, ...createAuditable() },
    ]);

    const [nonEBPLimits, setNonEBPLimits] = useState<NonEBPLimit[]>([
        { id: 'NEBP001', issuerName: 'Nuvama Wealth Finance Limited', typeOfDebenture: 'Nonconvertibledebenture', existingRedeems: 'NonEBP', financialYear: '2024-04-01', amount: 100, utilized: 60, balance: 40, status: Status.ACTIVE, ...createAuditable() },
        { id: 'NEBP002', issuerName: 'Nuvama Wealth Management Limited', typeOfDebenture: 'Convertible', existingRedeems: 'EBP', financialYear: '2024-04-01', amount: 75, utilized: 30, balance: 45, status: Status.ACTIVE, ...createAuditable() },
    ]);

    const [products, setProducts] = useState<Product[]>([
        {
            id: 'P001',
            productCode: 'DBG501A',
            name: '42M-All Weather Equity-(0-568.75)F',
            type: ProductType.MLD,
            status: ProductStatus.ISSUED,
            issuerId: 'I001',
            trusteeId: 'T001',
            assetId: 'A001',
            rating: 'AAA',
            tenure: 3,
            issueSize: 700000000,
            faceValue: 100000,
            coupon: 'Market Linked',
            frequency: 'At Maturity',
            subscriptionStart: '2025-07-24',
            subscriptionEnd: '2025-07-24',
            allotmentDate: '2025-07-24',
            redemptionDate: '2029-01-22',
            isin: 'INE123A01012',
            isDummy: false,
            typeOfDebenture: 'MarketLinkedDebenture',
            productTypeDetail: 'Principal Protected',
            gidDate: 'NUVA01 JUL 21, 2025',
            showKidReferenceNo: true,
            kidReferenceNo: 'Reference No: NWFL/KID/02/25-26',
            typeOfPlacementMemorandum: 'Private Placement Memorandum',
            underwriters: 'Not Applicable',
            typeOfSecurity: 'Secured',
            optionType: 'All Weather Equity',
            customOptionType: false,
            assetType: 'Equity',
            isPrincipalApproved: false,
            issueSizeInWords: 'Seventy Crore only',
            launchDate: '2025-07-21',
            issueOpenDate: '2025-07-24',
            issueCloseDate: '2025-07-24',
            clearFundDate: '2025-07-24',
            earlyRedemptionDate: '',
            underlying: 'A001',
            underlyingWeightage: [
                { id: 'uw1', underlying: 'Nifty 50 Index', securityWeightage: 100 }
            ],
            initialFixingDates: '24-Jul-2025 28-Aug-2025 30-Sep-2025 28-Oct-2025',
            initialFixingLevelDescription: 'Average of Official Closing Level(s) of Nifty 50 Index as on Initial Fixing Date(s)',
            iflMultiplier: 1.00000,
            finalFixingDates: '25-Apr-2028 30-May-2028 27-Jun-2028 25-Jul-2028',
            finalFixingLevelDescription: 'Average of Official Closing Level(s) of Nifty 50 Index as on Final Fixing Date(s)',
            fflMultiplier: 1.00000,
            totalIRR: 1.75,
            paymentStartDate: '',
            paymentEndDate: '',
            couponPayout: 0,
            couponPayoutFrequency: 'None',
            couponPaymentFrequencyText: 'Bullet',
            additionalEarlyRedemptionFields: false,
            redemptionValueFormula: 'Face Value * (1+Coupon)',
            couponPayouts: [],
            couponScenarios: [
                { id: 'cs1', coupon: 'Max (0.00%, Min(45.5%, 568.75% * (Underlying Performance -5%)))', scenario: '' }
            ],
            observationSeries: [],
            marketingName: 'AWE',
            effectiveIssuePrice: 96000,
            issueType: 'AtDiscount',
            instrumentName: 'Secured Redeemable Non-convertible Debentures',
            issuanceType: 'EquityLinkedDebenture',
            buyBack: 'Allowed',
            issueMode: 'Dematerialized',
            listingExchange: 'Bse',
            depository: 'NSDLCDSL',
            tradingMode: 'Dematerialized',
            tier: 'Tier 1 - Others',
            listingStatus: 'Listed',
            participationRate: 568.75,
            minApplicationSize: 1000000,
            multiplesOf: 1000000,
            recordDate: '2029-01-07',
            fundsSettlement: 'Cheque',
            redemptionType: 'AT PAR',
            redemptionValue: 100000,
            earlyRedemption: 'Allowed',
            capitalProtection: 100,
            optionsOnTheNote: 'None',
            rta: 'KFin Technologies Limited',
            tenorInDays: 1278,
            tenorFromDeemedDateOfAllotment: 1278,
            debtEquityRatioPrior: 4.00,
            equityPrior: 796.69,
            longTermDebtPrior: 3183.95,
            debtEquityRatioPost: 4.08,
            equityPost: 796.69,
            longTermDebtPost: 3253.95,
            dtEffectiveDate: '2024-08-20',
            dtdAmount: 302.31,
            ratingAgency: 'CARE',
            availableRatingLimit: 500.00,
            blockCgLimit: 'NO',
            blockCgRemark: 'no',
            creditRatingIsValid: true,
            creditRatingValidation: 'The credit rating is valid as on date of issuance.',
            dualRating: false,
            otherRatings: [],
            complianceChecks: { dtdLimit: true, brsrLimit: true, resourcePolicy: true, isinLimit: true, nonEbpLimit: true, trusteeLimit: true, ratingLimit: true },
            scenarios: [],
            auditTrail: [
                { timestamp: '2024-06-25T10:00:00Z', user: 'product.team', action: 'Product Created' },
                { timestamp: '2024-06-25T11:00:00Z', user: 'compliance.officer', action: 'Compliance Validated' },
                { timestamp: '2024-06-26T14:00:00Z', user: 'manager.approver', action: 'Approved for Issuance' },
            ],
            ...createAuditable()
        },
        {
            id: 'P002',
            productCode: 'NCD2025A',
            name: 'Nifty 50 Principal Protected Note - 36 Months',
            type: ProductType.MLD,
            status: ProductStatus.PENDING_APPROVAL,
            issuerId: 'I002',
            trusteeId: 'T002',
            assetId: 'A001',
            rating: 'AA+',
            tenure: 3,
            issueSize: 500000000,
            faceValue: 100000,
            coupon: 'Market Linked',
            frequency: 'At Maturity',
            subscriptionStart: '2025-12-15',
            subscriptionEnd: '2025-12-20',
            allotmentDate: '2025-12-22',
            redemptionDate: '2028-12-22',
            isin: 'INE456B02034',
            isDummy: false,
            typeOfDebenture: 'MarketLinkedDebenture',
            productTypeDetail: 'Principal Protected',
            gidDate: 'GCF DEC 15, 2025',
            showKidReferenceNo: true,
            kidReferenceNo: 'Reference No: GCF/KID/12/25-26',
            typeOfPlacementMemorandum: 'Private Placement Memorandum',
            underwriters: 'Not Applicable',
            typeOfSecurity: 'Secured',
            optionType: 'Call',
            customOptionType: false,
            assetType: 'Equity',
            isPrincipalApproved: false,
            issueSizeInWords: 'Fifty Crore only',
            launchDate: '2025-12-10',
            issueOpenDate: '2025-12-15',
            issueCloseDate: '2025-12-20',
            clearFundDate: '2025-12-22',
            earlyRedemptionDate: '',
            underlying: 'Nifty 50',
            underlyingWeightage: [
                { id: 'uw2', underlying: 'Nifty 50 Index', securityWeightage: 100 }
            ],
            initialFixingDates: '15-Dec-2025 16-Dec-2025 17-Dec-2025',
            initialFixingLevelDescription: 'Average of Official Closing Level(s) of Nifty 50 Index',
            iflMultiplier: 1.00000,
            finalFixingDates: '15-Nov-2028 16-Nov-2028 17-Nov-2028',
            finalFixingLevelDescription: 'Average of Official Closing Level(s) of Nifty 50 Index',
            fflMultiplier: 1.00000,
            totalIRR: 2.5,
            paymentStartDate: '',
            paymentEndDate: '',
            couponPayout: 0,
            couponPayoutFrequency: 'None',
            couponPaymentFrequencyText: 'Bullet',
            additionalEarlyRedemptionFields: false,
            redemptionValueFormula: 'Face Value * (1 + Max(0%, 120% * Performance))',
            couponPayouts: [],
            couponScenarios: [
                { id: 'cs2', coupon: 'Max (0.00%, 120% * Underlying Performance)', scenario: 'Bull Market' }
            ],
            observationSeries: [],
            marketingName: 'NIFTY-PP',
            effectiveIssuePrice: 100000,
            issueType: 'AtPar',
            instrumentName: 'Secured Redeemable Non-convertible Debentures',
            issuanceType: 'EquityLinkedDebenture',
            buyBack: 'Not Allowed',
            issueMode: 'Dematerialized',
            listingExchange: 'Bse',
            depository: 'NSDLCDSL',
            tradingMode: 'Dematerialized',
            tier: 'Tier 1 - Others',
            listingStatus: 'To Be Listed',
            participationRate: 120.00,
            minApplicationSize: 1000000,
            multiplesOf: 100000,
            recordDate: '2028-12-07',
            fundsSettlement: 'NEFT/RTGS',
            redemptionType: 'AT PAR',
            redemptionValue: 100000,
            earlyRedemption: 'Not Allowed',
            capitalProtection: 100,
            optionsOnTheNote: 'None',
            rta: 'Link Intime India',
            tenorInDays: 1098,
            tenorFromDeemedDateOfAllotment: 1098,
            debtEquityRatioPrior: 3.5,
            equityPrior: 650.00,
            longTermDebtPrior: 2275.00,
            debtEquityRatioPost: 3.58,
            equityPost: 650.00,
            longTermDebtPost: 2325.00,
            dtEffectiveDate: '2025-11-30',
            dtdAmount: 250.00,
            ratingAgency: 'ICRA',
            availableRatingLimit: 350.00,
            blockCgLimit: 'NO',
            blockCgRemark: '',
            creditRatingIsValid: true,
            creditRatingValidation: 'The credit rating is valid as on date of issuance.',
            dualRating: false,
            otherRatings: [],
            complianceChecks: { dtdLimit: true, brsrLimit: true, resourcePolicy: true, isinLimit: true, nonEbpLimit: true, trusteeLimit: true, ratingLimit: true },
            scenarios: [],
            auditTrail: [
                { timestamp: '2025-11-28T09:00:00Z', user: 'product.team', action: 'Product Created' },
                { timestamp: '2025-11-28T10:30:00Z', user: 'compliance.officer', action: 'Submitted for Approval' },
            ],
            ...createAuditable()
        },
        {
            id: 'P003',
            productCode: 'MLD-APP-001',
            name: 'Nifty 50 Linked MLD - Series 3',
            type: ProductType.MLD,
            status: ProductStatus.APPROVED,
            issuerId: 'I001',
            trusteeId: 'T001',
            assetId: 'A001',
            rating: 'AAA',
            tenure: 2,
            issueSize: 250000000,
            faceValue: 1000000,
            coupon: 'Market Linked',
            frequency: 'At Maturity',
            subscriptionStart: '2025-08-01',
            subscriptionEnd: '2025-08-10',
            allotmentDate: '2025-08-15',
            redemptionDate: '2027-08-15',
            isin: 'INE123A01013',
            isDummy: false,
            typeOfDebenture: 'MarketLinkedDebenture',
            productTypeDetail: 'Principal Protected',
            gidDate: 'NUVA01 AUG 01, 2025',
            showKidReferenceNo: true,
            kidReferenceNo: 'Reference No: NWFL/KID/03/25-26',
            typeOfPlacementMemorandum: 'Private Placement Memorandum',
            underwriters: 'Not Applicable',
            typeOfSecurity: 'Secured',
            optionType: 'Call',
            customOptionType: false,
            assetType: 'Equity',
            isPrincipalApproved: true,
            issueSizeInWords: 'Twenty Five Crore only',
            launchDate: '2025-08-01',
            issueOpenDate: '2025-08-01',
            issueCloseDate: '2025-08-10',
            clearFundDate: '2025-08-15',
            earlyRedemptionDate: '',
            underlying: 'Nifty 50',
            underlyingWeightage: [],
            initialFixingDates: '',
            initialFixingLevelDescription: '',
            iflMultiplier: 1,
            finalFixingDates: '',
            finalFixingLevelDescription: '',
            fflMultiplier: 1,
            totalIRR: 0,
            paymentStartDate: '',
            paymentEndDate: '',
            couponPayout: 0,
            couponPayoutFrequency: 'None',
            couponPaymentFrequencyText: '',
            additionalEarlyRedemptionFields: false,
            redemptionValueFormula: '',
            couponPayouts: [],
            couponScenarios: [],
            observationSeries: [],
            marketingName: 'MLD-APP',
            effectiveIssuePrice: 1000000,
            issueType: 'AtPar',
            instrumentName: '',
            issuanceType: 'EquityLinkedDebenture',
            buyBack: 'Allowed',
            issueMode: 'Dematerialized',
            listingExchange: 'Bse',
            depository: 'NSDLCDSL',
            tradingMode: 'Dematerialized',
            tier: '',
            listingStatus: 'Listed',
            participationRate: 100,
            minApplicationSize: 1000000,
            multiplesOf: 1000000,
            recordDate: '',
            fundsSettlement: '',
            redemptionType: 'AT PAR',
            redemptionValue: 1000000,
            earlyRedemption: 'Allowed',
            capitalProtection: 100,
            optionsOnTheNote: '',
            rta: '',
            tenorInDays: 730,
            tenorFromDeemedDateOfAllotment: 730,
            debtEquityRatioPrior: 0,
            equityPrior: 0,
            longTermDebtPrior: 0,
            debtEquityRatioPost: 0,
            equityPost: 0,
            longTermDebtPost: 0,
            dtEffectiveDate: '',
            dtdAmount: 0,
            ratingAgency: '',
            availableRatingLimit: 0,
            blockCgLimit: '',
            blockCgRemark: '',
            creditRatingIsValid: true,
            creditRatingValidation: '',
            dualRating: false,
            otherRatings: [],
            complianceChecks: {},
            scenarios: [],
            auditTrail: [
                { timestamp: '2025-06-01T10:00:00Z', user: 'product.team', action: 'Product Created' },
                { timestamp: '2025-06-02T11:00:00Z', user: 'approver', action: 'Approved' }
            ],
            ...createAuditable()
        },
        {
            id: 'P004',
            productCode: 'NCD-REJ-001',
            name: 'High Yield NCD - Series 5',
            type: ProductType.NCD,
            status: ProductStatus.REJECTED,
            issuerId: 'I002',
            trusteeId: 'T002',
            assetId: 'A002',
            rating: 'AA-',
            tenure: 5,
            issueSize: 100000000,
            faceValue: 100000,
            coupon: 'Fixed 12%',
            frequency: 'Monthly',
            subscriptionStart: '2025-09-01',
            subscriptionEnd: '2025-09-05',
            allotmentDate: '2025-09-10',
            redemptionDate: '2030-09-10',
            isin: 'INE456B02035',
            isDummy: false,
            typeOfDebenture: 'NonConvertibleDebenture',
            productTypeDetail: '',
            gidDate: '',
            showKidReferenceNo: false,
            kidReferenceNo: '',
            typeOfPlacementMemorandum: '',
            underwriters: '',
            typeOfSecurity: 'Unsecured',
            optionType: '',
            customOptionType: false,
            assetType: 'Debt',
            isPrincipalApproved: false,
            issueSizeInWords: '',
            launchDate: '2025-09-01',
            issueOpenDate: '2025-09-01',
            issueCloseDate: '2025-09-05',
            clearFundDate: '2025-09-10',
            earlyRedemptionDate: '',
            underlying: '',
            underlyingWeightage: [],
            initialFixingDates: '',
            initialFixingLevelDescription: '',
            iflMultiplier: 0,
            finalFixingDates: '',
            finalFixingLevelDescription: '',
            fflMultiplier: 0,
            totalIRR: 12,
            paymentStartDate: '',
            paymentEndDate: '',
            couponPayout: 0,
            couponPayoutFrequency: 'Monthly',
            couponPaymentFrequencyText: '',
            additionalEarlyRedemptionFields: false,
            redemptionValueFormula: '',
            couponPayouts: [],
            couponScenarios: [],
            observationSeries: [],
            marketingName: 'High Yield NCD',
            effectiveIssuePrice: 100000,
            issueType: 'AtPar',
            instrumentName: '',
            issuanceType: 'PlainVanilla',
            buyBack: '',
            issueMode: '',
            listingExchange: 'Bse',
            depository: '',
            tradingMode: '',
            tier: '',
            listingStatus: 'Unlisted',
            participationRate: 0,
            minApplicationSize: 0,
            multiplesOf: 0,
            recordDate: '',
            fundsSettlement: '',
            redemptionType: 'AT PAR',
            redemptionValue: 100000,
            earlyRedemption: '',
            capitalProtection: 0,
            optionsOnTheNote: '',
            rta: '',
            tenorInDays: 0,
            tenorFromDeemedDateOfAllotment: 0,
            debtEquityRatioPrior: 0,
            equityPrior: 0,
            longTermDebtPrior: 0,
            debtEquityRatioPost: 0,
            equityPost: 0,
            longTermDebtPost: 0,
            dtEffectiveDate: '',
            dtdAmount: 0,
            ratingAgency: '',
            availableRatingLimit: 0,
            blockCgLimit: '',
            blockCgRemark: '',
            creditRatingIsValid: true,
            creditRatingValidation: '',
            dualRating: false,
            otherRatings: [],
            complianceChecks: {},
            scenarios: [],
            auditTrail: [
                { timestamp: '2025-07-01T10:00:00Z', user: 'product.team', action: 'Product Created' },
                { timestamp: '2025-07-02T14:30:00Z', user: 'risk.manager', action: 'Product Rejected. Comments: Risk too high for retail.' }
            ],
            ...createAuditable()
        },
        {
            id: 'P005',
            productCode: 'NCD-2027-B',
            name: 'Corporate NCD 2027',
            type: ProductType.NCD,
            status: ProductStatus.ISSUED,
            issuerId: 'I001',
            redemptionDate: '2027-11-20',
            typeOfDebenture: 'NonConvertibleDebenture',
            ...createAuditable()
        },
        {
            id: 'P006',
            productCode: 'NCD-2028-C',
            name: 'Infrastructure NCD 2028',
            type: ProductType.NCD,
            status: ProductStatus.ISSUED,
            issuerId: 'I002',
            redemptionDate: '2028-05-15',
            typeOfDebenture: 'NonConvertibleDebenture',
            ...createAuditable()
        },
        {
            id: 'P007',
            productCode: 'MLD-2030-D',
            name: 'Nifty Multiplier MLD 2030',
            type: ProductType.MLD,
            status: ProductStatus.ISSUED,
            issuerId: 'I001',
            redemptionDate: '2030-03-10',
            typeOfDebenture: 'MarketLinkedDebenture',
            ...createAuditable()
        },
        {
            id: 'P008',
            productCode: 'NCD-2026-E',
            name: 'Short Term NCD 2026',
            type: ProductType.NCD,
            status: ProductStatus.ISSUED,
            issuerId: 'I003',
            redemptionDate: '2026-10-01',
            typeOfDebenture: 'NonConvertibleDebenture',
            ...createAuditable()
        },
        {
            id: 'P009',
            productCode: 'MLD-2026-F',
            name: 'Gold Linked MLD 2026',
            type: ProductType.MLD,
            status: ProductStatus.ISSUED,
            issuerId: 'I004',
            redemptionDate: '2026-12-15',
            typeOfDebenture: 'MarketLinkedDebenture',
            ...createAuditable()
        },
        {
            id: 'P110',
            productCode: 'NCD-2029-G',
            name: 'Long Term NCD 2029',
            type: ProductType.NCD,
            status: ProductStatus.ISSUED,
            issuerId: 'I001',
            redemptionDate: '2029-06-20',
            typeOfDebenture: 'NonConvertibleDebenture',
            ...createAuditable()
        }
    ]);
    const [subscriptions, setSubscriptions] = useState<Subscription[]>([
        { id: 'S001', productId: 'P001', investorId: 'INV001', investorName: 'Alice Johnson', investorPan: 'JKLMN9876P', channel: 'Internal', distributorId: 'D002', amount: 500000, status: 'Approved', utr: 'HDFC123456', bankAccountNumber: '...1234', ...createAuditable() },
    ]);

    const [clientSources, setClientSources] = useState<ClientSource[]>([]);
    const [clientOnboardings, setClientOnboardings] = useState<ClientOnboarding[]>([
        {
            id: 'CL001',
            clientCode: 'C1001',
            name: 'Rahul Sharma',
            pan: 'ABCDE1234F',
            status: Status.ACTIVE,
            dob: '1985-05-15',
            email: 'rahul.s@example.com',
            mobile: '9876543210',
            address: { line1: '123 Main St', city: 'Mumbai', state: 'Maharashtra', pin: '400001', country: 'India' },
            bankDetails: [{ bankName: 'HDFC Bank', accountNumber: '1234567890', ifsc: 'HDFC0000123', branch: 'Mumbai Main', accountType: 'Savings' }],
            dematDetails: [{ dpId: 'IN300123', clientId: '12345678', dpName: 'Zerodha', depository: 'NSDL' }],
            ...createAuditable()
        },
        {
            id: 'CL002',
            clientCode: 'C1002',
            name: 'Priya Patel',
            pan: 'PQRST5678G',
            status: Status.ACTIVE,
            dob: '1990-08-20',
            email: 'priya.p@example.com',
            mobile: '9988776655',
            address: { line1: '456 Park Ave', city: 'Ahmedabad', state: 'Gujarat', pin: '380001', country: 'India' },
            bankDetails: [{ bankName: 'ICICI Bank', accountNumber: '9876543210', ifsc: 'ICIC0000456', branch: 'Ahmedabad CG Road', accountType: 'Current' }],
            dematDetails: [{ dpId: '12044700', clientId: '87654321', dpName: 'Angel One', depository: 'CDSL' }],
            ...createAuditable()
        }
    ]);
    const [tradeCalendars, setTradeCalendars] = useState<TradeCalendarEntry[]>([]);
    const [floorCeilingRates, setFloorCeilingRates] = useState<FloorCeilingRate[]>([]);
    const [termsheetCustomizations, setTermsheetCustomizations] = useState<TermsheetCustomization[]>([]);
    const [templateUploads, setTemplateUploads] = useState<TemplateUpload[]>([]);
    const [referralRates, setReferralRates] = useState<ReferralRate[]>([]);
    const [emailTemplates, setEmailTemplates] = useState<EmailTemplate[]>([]);
    const [holidayCalendars, setHolidayCalendars] = useState<HolidayCalendar[]>([]);
    const [riskReports, setRiskReports] = useState<RiskReport[]>([]);
    const [circuitLimitRevisions, setCircuitLimitRevisions] = useState<CircuitLimitRevision[]>([]);
    const [externalProductMappings, setExternalProductMappings] = useState<ExternalProductMapping[]>([]);
    const [debentureTrustees, setDebentureTrustees] = useState<DebentureTrusteeMaster[]>([]);
    const [ratingAgenciesMaster, setRatingAgenciesMaster] = useState<RatingAgencyMaster[]>([]);
    const [ratingLimitMasters, setRatingLimitMasters] = useState<RatingLimitMaster[]>([]);
    const [isinMappings, setIsinMappings] = useState<ISINMapping[]>([
        { id: 'IM001', productCode: 'DBG501A', isin: 'INE123A01012', ...createAuditable() },
    ]);

    const onSaveISINMapping = (mapping: Partial<ISINMapping>) => {
        if (mapping.id) {
            setIsinMappings(prev => prev.map(m => m.id === mapping.id ? { ...m, ...mapping, ...updateAuditable(m) } : m));
        } else {
            const newMapping: ISINMapping = {
                ...mapping as any,
                id: `IM${Date.now()}`,
                ...createAuditable()
            };
            setIsinMappings(prev => [...prev, newMapping]);
        }
    };
    const [fixingLevels, setFixingLevels] = useState<FixingLevelData[]>([
        { id: 'FL001', underlying: 'Nifty 50', valueDate: '2025-01-15', level: 24500.75, ...createAuditable() },
        { id: 'FL002', underlying: 'Nifty Bank', valueDate: '2025-01-15', level: 52300.25, ...createAuditable() },
        { id: 'FL003', underlying: 'Sensex', valueDate: '2025-01-15', level: 81200.50, ...createAuditable() },
        { id: 'FL004', underlying: 'Nifty 50', valueDate: '2025-01-16', level: 24550.00, ...createAuditable() },
        { id: 'FL005', underlying: 'S&P 500', valueDate: '2025-01-15', level: 5100.30, ...createAuditable() },
    ]);
    const [marketDataMappings, setMarketDataMappings] = useState<MarketDataMapping[]>([
        {
            id: 'MDM001',
            underlying: 'Nifty 50',
            contractMapping: [
                { dataSource: 'NSE', instrumentSummary: 'NIFTY 50 INDEX' },
                { dataSource: 'Bloomberg', instrumentSummary: 'NIFTY IND' }
            ],
            ...createAuditable()
        },
        {
            id: 'MDM002',
            underlying: 'Nifty Bank',
            contractMapping: [
                { dataSource: 'NSE', instrumentSummary: 'NIFTY BANK INDEX' }
            ],
            ...createAuditable()
        },
        {
            id: 'MDM003',
            underlying: 'S&P 500',
            contractMapping: [
                { dataSource: 'CME', instrumentSummary: 'ES' },
                { dataSource: 'Bloomberg', instrumentSummary: 'SPX INDEX' }
            ],
            ...createAuditable()
        },
    ]);
    const [productObservations, setProductObservations] = useState<ProductObservation[]>([
        {
            id: 'PO001',
            productCode: 'DBG501A',
            underlying: 'Nifty 50',
            initialFixingLevels: [
                { initialFixingDate: '2025-01-15', initialFixingLevel: 24500.75 },
                { initialFixingDate: '2025-01-16', initialFixingLevel: 24550.00 }
            ],
            finalFixingLevels: [
                { finalFixingDate: '2028-01-15', finalFixingLevel: 28500.00 }
            ],
            observationLevels: [
                { observationDate: '2026-01-15', observationLevel: 26000.00 },
                { observationDate: '2027-01-15', observationLevel: 27200.00 }
            ],
            ...createAuditable()
        },
        {
            id: 'PO002',
            productCode: 'NCD2026-02',
            underlying: 'Nifty Bank',
            initialFixingLevels: [
                { initialFixingDate: '2025-12-15', initialFixingLevel: 52300.25 }
            ],
            finalFixingLevels: [
                { finalFixingDate: '2028-12-15', finalFixingLevel: 60000.00 }
            ],
            observationLevels: [],
            ...createAuditable()
        },
    ]);

    const [approvers, setApprovers] = useState<ApproverMaster[]>([
        {
            id: 'AP001',
            issuerId: 'I001',
            productType: 'MLD',
            levels: [
                {
                    level: 1,
                    approvers: [
                        { name: 'John Doe', email: 'john@example.com' }
                    ]
                },
                {
                    level: 2,
                    approvers: [
                        { name: 'Jane Smith', email: 'jane@example.com' }
                    ]
                }
            ],
            ...createAuditable()
        }
    ]);

    // Launch Masters State
    const [designations, setDesignations] = useState<Designation[]>([
        { id: 'DES001', designationName: 'Company Secretary', code: 'CS', description: 'Company Secretary', category: 'Compliance', status: Status.ACTIVE, remarks: 'Key compliance role', ...createAuditable() },
        { id: 'DES002', designationName: 'Senior Vice President', code: 'SVP', description: 'Senior VP', category: 'Management', status: Status.ACTIVE, ...createAuditable() },
        { id: 'DES003', designationName: 'Chief Financial Officer', code: 'CFO', description: 'CFO', category: 'Finance', status: Status.ACTIVE, ...createAuditable() },
        { id: 'DES004', designationName: 'Authorised Signatory', code: 'AS', description: 'Auth Signatory', category: 'Legal', status: Status.ACTIVE, ...createAuditable() },
        { id: 'DES005', designationName: 'Executive Director', code: 'ED', description: 'Exec Director', category: 'Management', status: Status.ACTIVE, ...createAuditable() },
    ]);

    const [certificates, setCertificates] = useState<DigitalCertificate[]>([
        { id: 'DSC001', certificateCode: 'DSC001', entity: 'Nuvama Wealth and Investment Limited', signatoryName: 'Prashant Mody', designation: 'Authorised Signatory', certificateStatus: 'Active', certificatePath: '/certs/pm_dsc.pfx', ...createAuditable() },
        { id: 'DSC002', certificateCode: 'DSC002', entity: 'Nuvama Clearing Services', signatoryName: 'Rohan Jadhav', designation: 'Company Secretary', certificateStatus: 'Active', certificatePath: '/certs/rj_dsc.pfx', ...createAuditable() },
    ]);

    const [additionalDocs, setAdditionalDocs] = useState<AdditionalDocumentUpload[]>([
        {
            id: '1', termsheetAdditionalFileType: 'NonPrincipalProtected Unlisted Secured ApplicationForm', entity: 'NUVA02', remarks: 'Standard Form', uploadPath: 'doc1.pdf', status: Status.ACTIVE,
            ...createAuditable()
        }
    ]);
    const [termsheets, setTermsheets] = useState<LaunchTermsheetData[]>([
        {
            id: '1', entity: 'NWIL', issuance: 'Series A', status: Status.ACTIVE, investmentDetails: [],
            ...createAuditable()
        }
    ]);
    const [launchSubscriptions, setLaunchSubscriptions] = useState<LaunchSubscriptionData[]>([
        {
            id: '1', entity: 'NWIL', issuance: 'Series A', client: 'John Doe', status: Status.ACTIVE,
            orderId: 'ORD001', executionDate: '2025-01-01', applicationNo: 'APP001',
            clientFirstName: 'John', clientMiddleName: '', clientLastName: 'Doe', clientPan: 'ABCDE1234F', clientUid: 'UID001', clientDob: '1980-01-01', clientType: 'Individual', nationality: 'Indian', gender: 'Male', riskCategory: 'High', individualSubType: '', occupation: 'Service', subCategory: '', addresses: [],
            holders: [],
            faceValue: '1000', issueSize: '10000', minApplicationSize: '10', issueOpenDate: '2025-01-01', issueCloseDate: '2025-01-10', allotmentDate: '2025-01-15', clearFundDate: '', redemptionDate: '', tenorInDays: '365', multiplesOf: '1', placementCharges: '', effectiveIssuePrice: '1000', initialFixingDateDetails: [], finalFixingDateDetails: [], distributorCode: '', distributorName: '', salesPerson: '', internalRm: '', executionClientDemat: [], executionClientBank: [], entityBankDetails: [], principalAmount: '', issuePriceAmount: '', premium: '', discount: '', units: '', fundsReceivedFromClient: '', clientRefund: '', eclFunding: false, tdsApplicable: false, executionRemarks: '', chargesType: '', chargesRemarks: '',
            ...createAuditable()
        }
    ]);

    const [launchAllotments, setLaunchAllotments] = useState<LaunchAllotmentData[]>([
        {
            id: '1', entity: 'NWIL', product: 'Product A', orderId: 'ORD001', clientCode: 'CLI001', clientFirstName: 'John', clientMiddleName: '', clientLastName: 'Doe', clientPan: 'ABCDE1234F', clientType: 'Individual', holders: [], addresses: [], dematDetails: [], bankDetails: [], subscribedAmount: '10000', subscribedUnits: '10', placementChargesAmount: '0', premium: '0', discount: '0', clientRefund: '0', allotedAmount: '10000', allotedUnits: '10', status: Status.ACTIVE, ...createAuditable()
        }
    ]);

    const [launchListings, setLaunchListings] = useState<LaunchListingData[]>([
        {
            id: '1', entity: 'NWIL', issuance: 'Series A', furtherIssuancesAllowed: true, isin: 'INE123456789', tempIsin: 'IN898989898', listingDate: '2025-02-01', exchange: 'BSE', linkForUpdation: 'http://link', scripId: 'SCRIP1', group: 'A', symbol: 'SYM', series: 'EQ', allotmentDate: '2025-01-15', redemptionDate: '2026-01-15', status: Status.ACTIVE, ...createAuditable()
        }
    ]);

    // CRUD Handlers
    const handleSave = <T extends { id: string } & Auditable>(
        setter: React.Dispatch<React.SetStateAction<T[]>>,
        prefix: string
    ) => (entity: Partial<T>) => {
        setter(prev => {
            if (entity.id) { // Update
                return prev.map(e => e.id === entity.id ? { ...e, ...entity, ...updateAuditable(e) } as T : e);
            } else { // Create
                const newEntity = {
                    ...entity,
                    id: `${prefix}${Date.now()}`, // Safer ID generation to avoid collisions
                    ...createAuditable()
                } as T;
                return [...prev, newEntity];
            }
        });
    };

    const [optionTypeMappings, setOptionTypeMappings] = useState<LaunchOptionTypeMappingData[]>([{
        id: '1', optionType: 'Vanilla', optionTypesFields: 'Field A', customFields: [], status: Status.ACTIVE, ...createAuditable()
    }]);

    const [agencyMappings, setAgencyMappings] = useState<LaunchValuationAgencyMappingData[]>([{
        id: '1', productCode: 'P001', valuationAgency: 'ICRA', status: Status.ACTIVE, ...createAuditable()
    }]);

    const [valuationAgencies, setValuationAgencies] = useState<LaunchValuationAgencyData[]>([{
        id: '1', agencyCode: 'ICRA', agencyName: 'ICRA Ratings', status: Status.ACTIVE, ...createAuditable()
    }]);

    const [termsheetTemplates, setTermsheetTemplates] = useState<TermsheetTemplateData[]>([{
        id: '1', issuerCode: 'NUV001', templateType: 'Principal Protected', uploadDate: '2025-01-01', document: 'template1.pdf', status: Status.ACTIVE, ...createAuditable()
    }]);

    const [termsheetGIDs, setTermsheetGIDs] = useState<TermsheetGIDData[]>([{
        id: 'GID001',
        entity: 'NWIL',
        gidDate: '2025-01-15',
        inPrincipalApprovalDate: '2025-01-10',
        gidGeneratedBy: 'System',
        gidGenerationTime: '10:30 AM',
        expiryDate: '2025-12-31',
        authorizedSignatory: 'John Doe',
        status: Status.ACTIVE
    }]);

    const [welcomeLetters, setWelcomeLetters] = useState<LaunchWelcomeLetterData[]>([{
        id: '1', entity: 'NWIL', issuance: 'Series A', allotmentDate: '2025-01-01', traded: true, details: [], status: Status.ACTIVE, ...createAuditable()
    }]);

    const [clientRefunds, setClientRefunds] = useState<LaunchClientRefundData[]>([{
        id: '1', productCode: 'P001', refundDetails: [], status: Status.ACTIVE, ...createAuditable()
    }]);

    const [couponEntries, setCouponEntries] = useState<CouponEntryData[]>([{
        id: '1', productCode: 'L3E201A', optionType: 'Vanilla', status: Status.ACTIVE, ...createAuditable()
    }]);

    const [couponSearches, setCouponSearches] = useState<CouponSearchData[]>([]);

    const handleDeleteEntity = <T extends { id: string }>(
        setter: React.Dispatch<React.SetStateAction<T[]>>
    ) => (id: string) => {
        setter(prev => prev.filter(item => item.id !== id));
    };

    const masterDeleteHandlers = {
        Issuer: handleDeleteEntity(setIssuers),
        Distributor: handleDeleteEntity(setDistributors),
        Registrar: handleDeleteEntity(setRegistrars),
        Securities: handleDeleteEntity(setAssets),
        'Security Option Master': handleDeleteEntity(setSecurityOptions),
        'Index Agreement': handleDeleteEntity(setIndexAgreements),
        Scrip: handleDeleteEntity(setScrips),
        Trustee: handleDeleteEntity(setTrustees),
        'Rating Agency': handleDeleteEntity(setRatingAgencies),
        Channel: handleDeleteEntity(setChannels),
        Resolution: handleDeleteEntity(setResolutions),
        'Floor And Ceiling Rate': handleDeleteEntity(setFloorCeilingRates),
        'Referral Rate': handleDeleteEntity(setReferralRates),
        'Holiday Calendar': handleDeleteEntity(setHolidayCalendars),
        'Debenture Trustee Details': handleDeleteEntity(setDebentureTrustees),
        'Approver Master': handleDeleteEntity(setApprovers),
    };

    const [isReadOnlyProduct, setIsReadOnlyProduct] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | undefined>(undefined);

    const handleViewProduct = (product: Product) => {
        setEditingProduct(product);
        setIsReadOnlyProduct(true);
        // Navigate to PRIMARY_ISSUANCE for now as generic detail view
        setActiveView('PRIMARY_ISSUANCE');
    };

    useEffect(() => {
        if (activeView !== 'PRIMARY_ISSUANCE' && activeView !== 'FURTHER_ISSUANCE') {
            setEditingProduct(undefined);
            setIsReadOnlyProduct(false);
        }
    }, [activeView]);

    const renderView = () => {
        switch (activeView) {
            case 'DASHBOARD':
                return <Dashboard setActiveView={setActiveView} products={products} />;
            case 'LIMITS':
                return <LimitManagement
                    ratingLimits={ratingLimits}
                    trusteeLimits={trusteeLimits}
                    counterpartyLimits={counterpartyLimits} onSaveCounterpartyLimit={handleSave(setCounterpartyLimits, 'CL')}
                    brLimits={brLimits} onSaveBRLimit={handleSave(setBrLimits, 'BRL')}
                    srLimits={srLimits} onSaveSRLimit={handleSave(setSrLimits, 'SRL')}
                    resourcePolicyLimits={resourcePolicyLimits} onSaveResourcePolicyLimit={handleSave(setResourcePolicyLimits, 'RPL')}
                    isinLimits={isinLimits} onSaveISINLimit={handleSave(setIsinLimits, 'ISIN')}
                    dtdLimits={dtdLimits} onSaveDTDLimit={handleSave(setDtdLimits, 'DTDL')}
                    nonEBPLimits={nonEBPLimits} onSaveNonEBPLimit={handleSave(setNonEBPLimits, 'NEBP')}
                    ratingLimitMasters={ratingLimitMasters} onSaveRatingLimitMaster={handleSave(setRatingLimitMasters, 'RLM')}
                    issuers={issuers}
                    trustees={trustees}
                    ratingAgencies={ratingAgencies}
                    distributors={distributors}
                    investors={investors}
                    products={products}
                />;
            case 'LIMITS_DTD':
                return <LimitManagement
                    ratingLimits={ratingLimits}
                    trusteeLimits={trusteeLimits}
                    counterpartyLimits={counterpartyLimits} onSaveCounterpartyLimit={handleSave(setCounterpartyLimits, 'CL')}
                    brLimits={brLimits} onSaveBRLimit={handleSave(setBrLimits, 'BRL')}
                    srLimits={srLimits} onSaveSRLimit={handleSave(setSrLimits, 'SRL')}
                    resourcePolicyLimits={resourcePolicyLimits} onSaveResourcePolicyLimit={handleSave(setResourcePolicyLimits, 'RPL')}
                    isinLimits={isinLimits} onSaveISINLimit={handleSave(setIsinLimits, 'ISIN')}
                    dtdLimits={dtdLimits} onSaveDTDLimit={handleSave(setDtdLimits, 'DTDL')}
                    issuers={issuers}
                    trustees={trustees}
                    ratingAgencies={ratingAgencies}
                    distributors={distributors}
                    investors={investors}
                    products={products}
                    initialTab="DTD"
                />;
            case 'LIMITS_ISIN':
                return <LimitManagement
                    ratingLimits={ratingLimits}
                    trusteeLimits={trusteeLimits}
                    counterpartyLimits={counterpartyLimits} onSaveCounterpartyLimit={handleSave(setCounterpartyLimits, 'CL')}
                    brLimits={brLimits} onSaveBRLimit={handleSave(setBrLimits, 'BRL')}
                    srLimits={srLimits} onSaveSRLimit={handleSave(setSrLimits, 'SRL')}
                    resourcePolicyLimits={resourcePolicyLimits} onSaveResourcePolicyLimit={handleSave(setResourcePolicyLimits, 'RPL')}
                    isinLimits={isinLimits} onSaveISINLimit={handleSave(setIsinLimits, 'ISIN')}
                    dtdLimits={dtdLimits} onSaveDTDLimit={handleSave(setDtdLimits, 'DTDL')}
                    issuers={issuers}
                    trustees={trustees}
                    ratingAgencies={ratingAgencies}
                    distributors={distributors}
                    investors={investors}
                    products={products}
                    initialTab="ISIN"
                />;
            case 'LIMITS_RESOURCE':
                return <LimitManagement
                    ratingLimits={ratingLimits}
                    trusteeLimits={trusteeLimits}
                    counterpartyLimits={counterpartyLimits} onSaveCounterpartyLimit={handleSave(setCounterpartyLimits, 'CL')}
                    brLimits={brLimits} onSaveBRLimit={handleSave(setBrLimits, 'BRL')}
                    srLimits={srLimits} onSaveSRLimit={handleSave(setSrLimits, 'SRL')}
                    resourcePolicyLimits={resourcePolicyLimits} onSaveResourcePolicyLimit={handleSave(setResourcePolicyLimits, 'RPL')}
                    isinLimits={isinLimits} onSaveISINLimit={handleSave(setIsinLimits, 'ISIN')}
                    dtdLimits={dtdLimits} onSaveDTDLimit={handleSave(setDtdLimits, 'DTDL')}
                    issuers={issuers}
                    trustees={trustees}
                    ratingAgencies={ratingAgencies}
                    distributors={distributors}
                    investors={investors}
                    products={products}
                    initialTab="ResourcePolicy"
                />;
            case 'PRIMARY_ISSUANCE':
                return <ProductIssuance
                    key="primary"
                    issuanceType="Primary"
                    products={products} onSaveProduct={handleSave(setProducts, 'P')}
                    issuers={issuers}
                    trustees={trustees}
                    assets={assets}
                    ratingLimits={ratingLimits}
                    trusteeLimits={trusteeLimits}
                    brLimits={brLimits}
                    srLimits={srLimits}
                    ratingAgencies={ratingAgencies}
                    dtdLimits={dtdLimits}
                    distributors={distributors}
                    selectedProduct={editingProduct}
                    isReadOnly={isReadOnlyProduct}
                />;
            case 'FURTHER_ISSUANCE':
                return <ProductIssuance
                    key="further"
                    issuanceType="Further"
                    products={products} onSaveProduct={handleSave(setProducts, 'P')}
                    issuers={issuers}
                    trustees={trustees}
                    assets={assets}
                    ratingLimits={ratingLimits}
                    trusteeLimits={trusteeLimits}
                    brLimits={brLimits}
                    srLimits={srLimits}
                    ratingAgencies={ratingAgencies}
                    dtdLimits={dtdLimits}
                    distributors={distributors}
                    selectedProduct={editingProduct}
                    isReadOnly={isReadOnlyProduct}
                />;
            case 'ISSUANCE_ACCEPTANCE':
                return <ProductSearch
                    products={products}
                    onSaveProduct={handleSave(setProducts, 'P')}
                    issuers={issuers}
                    onViewProduct={handleViewProduct}
                />;
            case 'PRODUCT_APPROVAL':
                return <ProductApproval
                    products={products}
                    onSaveProduct={handleSave(setProducts, 'P')}
                    onViewProduct={handleViewProduct}
                />;

            // New placeholder views
            case 'LAUNCH':
                return (
                    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-10 text-center">
                        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">Launch Menu</h3>
                        <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                            Please select an option from the Launch dropdown menu.
                        </p>
                    </div>
                );
            case 'LAUNCH_DESIGNATION':
                return <LaunchDesignation
                    designations={designations}
                    onSave={handleSave(setDesignations, 'DES')}
                    onDelete={handleDeleteEntity(setDesignations)}
                />;
            case 'LAUNCH_DIGITAL_CERTIFICATE':
                return <LaunchDigitalCertificate
                    certificates={certificates}
                    onSave={handleSave(setCertificates, 'DSC')}
                    onDelete={handleDeleteEntity(setCertificates)}
                />;
            case 'LAUNCH_ADD_DOC_UPLOAD':
                return <LaunchAddDocUpload
                    uploads={additionalDocs}
                    onSave={handleSave(setAdditionalDocs, 'DOC')}
                    onDelete={handleDeleteEntity(setAdditionalDocs)}
                    issuers={issuers}
                    products={products}
                />;
            case 'LAUNCH_TERMSHEET':
                return <LaunchTermsheet
                    data={termsheets}
                    onSave={handleSave(setTermsheets, 'TS')}
                    onDelete={handleDeleteEntity(setTermsheets)}
                    issuers={issuers}
                    products={products}
                />;
            case 'LAUNCH_SUBSCRIPTION':
                return <LaunchSubscription
                    data={launchSubscriptions}
                    onSave={handleSave(setLaunchSubscriptions, 'SUB')}
                    onDelete={handleDeleteEntity(setLaunchSubscriptions)}
                    issuers={issuers}
                    products={products}
                    clients={clientOnboardings}
                />;
            case 'LAUNCH_ALLOTMENT':
                return <LaunchAllotment
                    data={launchAllotments}
                    onSave={handleSave(setLaunchAllotments, 'ALL')}
                    onDelete={handleDeleteEntity(setLaunchAllotments)}
                    issuers={issuers}
                    products={products}
                />;
            case 'LAUNCH_LISTING':
                return <LaunchListing
                    data={launchListings}
                    onSave={handleSave(setLaunchListings, 'LIS')}
                    onDelete={handleDeleteEntity(setLaunchListings)}
                    issuers={issuers}
                    products={products}
                />;
            case 'LAUNCH_OPTION_TYPE_MAPPING':
                return <LaunchOptionTypeFieldMapping
                    data={optionTypeMappings}
                    onSave={handleSave(setOptionTypeMappings, 'OTM')}
                    onDelete={handleDeleteEntity(setOptionTypeMappings)}
                />;
            case 'LAUNCH_VALUATION_AGENCY_MAPPER':
                return <LaunchValuationAgencyMapper
                    data={agencyMappings}
                    onSave={handleSave(setAgencyMappings, 'VAM')}
                    onDelete={handleDeleteEntity(setAgencyMappings)}
                />;
            case 'LAUNCH_VALUATION_AGENCY':
                return <LaunchValuationAgency
                    data={valuationAgencies}
                    onSave={handleSave(setValuationAgencies, 'VA')}
                    onDelete={handleDeleteEntity(setValuationAgencies)}
                />;
            case 'LAUNCH_POST_LISTING_SERVICES':
            case 'LAUNCH_CLIENT_REFUND':
                return <LaunchClientRefund
                    data={clientRefunds}
                    onSave={handleSave(setClientRefunds, 'REF')}
                    onDelete={handleDeleteEntity(setClientRefunds)}
                    products={products}
                />;
            case 'LAUNCH_WELCOME_LETTER':
                return <LaunchWelcomeLetter
                    data={welcomeLetters}
                    onSave={handleSave(setWelcomeLetters, 'WL')}
                    onDelete={handleDeleteEntity(setWelcomeLetters)}
                    products={products}
                    issuers={issuers}
                />;
            case 'LAUNCH_OPTION_TYPE_MAPPING':
            case 'LAUNCH_VALUATION_AGENCY_MAPPER':
            case 'LAUNCH_VALUATION_AGENCY':
                return <LaunchPlaceholder title={activeView} />;
            case 'DOCUMENTS':
            case 'DOCUMENTS_DOWNLOAD':
                return <SecretarialDocumentsDownload
                    products={products}
                    issuers={issuers}
                />;
            case 'DISTRIBUTION_COST':

            case 'UNWIND_RESELL':
            case 'FUND_DEVELOPMENT':
                return (
                    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-10 text-center">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900 mb-6">
                            <PencilIcon className="w-8 h-8 text-blue-600 dark:text-blue-300" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">Configuration Pending</h3>
                        <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                            The details for the <strong>{activeView.replace(/_/g, ' ')}</strong> screen will be provided soon.
                        </p>
                    </div>
                );
            case 'REPORTS':
            case 'REPORTS_VIEW':
                return <ReportGeneration />;
            case 'VALUATION':
            case 'COUPON_MONITOR':
            case 'COUPON_ENTRY':
                return <CouponEntry
                    data={couponEntries}
                    onSave={handleSave(setCouponEntries, 'CE')}
                    onDelete={handleDeleteEntity(setCouponEntries)}
                    products={products}
                />;
            case 'COUPON_SEARCH':
                return <CouponSearch
                    data={couponSearches}
                    products={products}
                    assets={assets}
                />;
            case 'BENPOS':
            case 'TERM_SHEET_UPLOAD':
            case 'TERM_SHEET_UPLOAD_VIEW':
                return <TermsheetTemplatesUpload
                    data={termsheetTemplates}
                    onSave={handleSave(setTermsheetTemplates, 'TS')}
                    issuers={issuers}
                />;
            case 'TERM_SHEET_GID':
                return <TermsheetGID
                    data={termsheetGIDs}
                    onSave={handleSave(setTermsheetGIDs, 'GID')}
                    onDelete={handleDeleteEntity(setTermsheetGIDs)}
                    issuers={issuers}
                />;
            case 'LETTERS':
                return <DownloadLetters issuers={issuers} products={products} />;
            case 'SOA':
                return (
                    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-10 text-center">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900 mb-6">
                            <PencilIcon className="w-8 h-8 text-blue-600 dark:text-blue-300" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">Configuration Pending [DEBUG-LIVE]</h3>
                        <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                            The details for the <strong>{activeView.replace(/_/g, ' ')}</strong> screen will be provided soon.
                        </p>
                    </div>
                );
            case 'SUBSCRIPTION':
                return <SubscriptionScreen
                    subscriptions={subscriptions} onSaveSubscription={handleSave(setSubscriptions, 'S')}
                    products={products} distributors={distributors} investors={investors}
                />;
            case 'INVESTORS':
                return <InvestorManagement subscriptions={subscriptions} products={products} investors={investors} />;
            case 'REPORTING':
                return <ReportingDashboard
                    products={products}
                    limits={{ ratingLimits, counterpartyLimits, brLimits, srLimits, resourcePolicyLimits, isinLimits }}
                    subscriptions={subscriptions}
                    issuers={issuers}
                    investors={investors}
                />;
            default:
                if (activeView.startsWith('MASTERS_')) {
                    const masterNameMap: { [key: string]: string } = {
                        'MASTERS_SECURITIES': 'Securities',
                        'MASTERS_ISSUER': 'Issuer',
                        'MASTERS_DISTRIBUTOR': 'Distributor',
                        'MASTERS_DEBENTURE_TRUSTEE': 'Debenture Trustee Details',
                        'MASTERS_REGISTRAR': 'Registrar',
                        'MASTERS_TRUSTEE': 'Trustee',
                        'MASTERS_DEBENTURE_TRUSTEE_DETAILS': 'Debenture Trustee Details',
                        'MASTERS_RATING_MASTER': 'Rating Master',
                        'MASTERS_FIXING_LEVEL': 'Fixing Level',
                        'MASTERS_APPROVER': 'Approver Master',
                        'MASTERS_FLOOR_AND_CEILING_RATE': 'Floor And Ceiling Rate',
                        'MASTERS_TEMPLATE_UPLOAD': 'Template Upload',
                        'MASTERS_EXTERNAL_PRODUCT_MAPPING': 'External Product Mapping',
                        'MASTERS_CLIENT': 'Client',
                        'MASTERS_TRADE_CALENDAR': 'Trade Calendar',
                        'MASTERS_HOLIDAY_CALENDAR': 'Holiday Calendar',
                        'MASTERS_RISK_REPORT_MAILER': 'Risk Report Mailer',
                        'MASTERS_CIRCUIT_LIMIT_REVISION': 'Circuit Limit Revision',
                        'MASTERS_RESOLUTION': 'Resolution',
                        'MASTERS_REFERRAL_RATE': 'Referral Rate',
                        'MASTERS_ISIN_MAPPING': 'ISIN Mapping'
                    };
                    return <MastersDashboard
                        masterName={masterNameMap[activeView]}
                        issuers={issuers} onSaveIssuer={handleSave(setIssuers, 'I')}
                        deleteHandlers={masterDeleteHandlers}
                        distributors={distributors} onSaveDistributor={handleSave(setDistributors, 'D')}
                        registrars={registrars} onSaveRegistrar={handleSave(setRegistrars, 'R')}
                        trustees={trustees} onSaveTrustee={handleSave(setTrustees, 'T')}
                        assets={assets} onSaveAsset={handleSave(setAssets, 'A')}

                        indexAgreements={indexAgreements} onSaveIndexAgreement={handleSave(setIndexAgreements, 'IA')}
                        scrips={scrips} onSaveScrip={handleSave(setScrips, 'SC')}
                        securityOptions={securityOptions} onSaveSecurityOption={handleSave(setSecurityOptions, 'SO')}

                        ratingAgencies={ratingAgencies} onSaveRatingAgency={handleSave(setRatingAgencies, 'RA')}
                        channels={channels} onSaveChannel={handleSave(setChannels, 'C')}
                        investors={investors} onSaveInvestor={handleSave(setInvestors, 'INV')}
                        resolutions={resolutions} onSaveResolution={handleSave(setResolutions, 'RES')}

                        clientSources={clientSources} onSaveClientSource={handleSave(setClientSources, 'CS')}
                        clientOnboardings={clientOnboardings} onSaveClientOnboarding={handleSave(setClientOnboardings, 'CO')}
                        tradeCalendars={tradeCalendars} onSaveTradeCalendar={handleSave(setTradeCalendars, 'TC')}
                        floorCeilingRates={floorCeilingRates} onSaveFloorCeilingRate={handleSave(setFloorCeilingRates, 'FCR')}
                        termsheetCustomizations={termsheetCustomizations} onSaveTermsheetCustomization={handleSave(setTermsheetCustomizations, 'TSC')}
                        templateUploads={templateUploads} onSaveTemplateUpload={handleSave(setTemplateUploads, 'TU')}
                        referralRates={referralRates} onSaveReferralRate={handleSave(setReferralRates, 'RR')}
                        emailTemplates={emailTemplates} onSaveEmailTemplate={handleSave(setEmailTemplates, 'ET')}
                        holidayCalendars={holidayCalendars} onSaveHolidayCalendar={handleSave(setHolidayCalendars, 'HC')}
                        riskReports={riskReports} onSaveRiskReport={handleSave(setRiskReports, 'RRPT')}
                        circuitLimitRevisions={circuitLimitRevisions} onSaveCircuitLimitRevision={handleSave(setCircuitLimitRevisions, 'CLR')}
                        externalProductMappings={externalProductMappings} onSaveExternalProductMapping={handleSave(setExternalProductMappings, 'EPM')}
                        debentureTrustees={debentureTrustees} onSaveDebentureTrustee={handleSave(setDebentureTrustees, 'DT')}
                        ratingAgenciesMaster={ratingAgenciesMaster} onSaveRatingAgencyMaster={handleSave(setRatingAgenciesMaster, 'RAM')}
                        fixingLevels={fixingLevels} onSaveFixingLevel={handleSave(setFixingLevels, 'FL')}
                        marketDataMappings={marketDataMappings} onSaveMarketDataMapping={handleSave(setMarketDataMappings, 'MDM')}
                        productObservations={productObservations} onSaveProductObservation={handleSave(setProductObservations, 'PO')}
                        isinMappings={isinMappings} onSaveISINMapping={onSaveISINMapping} products={products}
                        approvers={approvers} onSaveApprover={handleSave(setApprovers, 'AP')}
                    />;
                }
        }
        return <Dashboard setActiveView={setActiveView} products={products} />;
    };

    if (!isAuthenticated) {
        return <Login onLogin={setIsAuthenticated} />;
    }

    return (
        <div className={`flex ${isDarkMode ? 'dark' : ''} bg-slate-100 dark:bg-slate-900 min-h-screen relative overflow-x-hidden`}>
            <Sidebar
                activeView={activeView}
                setActiveView={setActiveView}
                isOpen={isSidebarOpen}
                toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
            />
            <div className={`flex-1 flex flex-col h-screen transition-all duration-300 ${isSidebarOpen ? 'ml-64' : 'ml-0'}`}>
                <Header
                    setActiveView={setActiveView}
                    isDarkMode={isDarkMode}
                    toggleDarkMode={toggleDarkMode}
                />
                <main className="flex-1 p-8 overflow-y-auto">
                    {renderView()}
                </main>
            </div>
        </div>
    );
};

export default App;
