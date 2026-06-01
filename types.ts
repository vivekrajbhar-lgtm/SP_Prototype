


export enum Status {
    ACTIVE = "Active",
    INACTIVE = "Inactive",
    EXPIRED = "Expired"
}

export enum IssuerType { CORPORATE = "Corporate", NBFC = "NBFC", BANK = "Bank" }
export enum DistributorType { INDIVIDUAL = "Individual", PROPRIETOR = "Proprietor", PARTNERSHIP = "Partnership", PVT_LTD = "Pvt Ltd", PUBLIC_LTD = "Public Ltd", LLP = "LLP", TRUST = "Trust", HUF = "HUF", OTHER = "Other" }
export enum DistributorChannel { WEALTH = "Wealth", RETAIL = "Retail", IFA = "Ifa", BANK = "Bank" }
export enum TrusteeCategory { BANK = "Bank", AMC = "AMC", CORPORATE = "Corporate" }
export enum AssetClass { EQUITY = "Equity", INDEX = "Index", COMMODITY = "Commodity", INTEREST_RATE = "Interest Rate", STOCK_BASKET = "Stock Basket", CUSTOM = "Custom" }
export enum Exchange { NSE = "NSE", BSE = "BSE", MCX = "MCX" }
export enum InvestorCategory { RETAIL = "Retail", HNI = "HNI", INSTITUTIONAL = "Institutional" }
export enum ResolutionType { BR = "BR", SR = "SR" }

export enum ChannelType { INTERNAL = 'Internal', EXTERNAL = 'External' }
export enum ProductType { MLD = 'MLD', NCD = 'NCD' }
export enum ProductStatus {
    DRAFT = 'Draft',
    PENDING_APPROVAL = 'Pending Approval',
    APPROVED = 'Approved',
    REJECTED = 'Rejected',
    ISSUED = 'Issued',
    MATURED = 'Matured'
}

export interface Auditable {
    createdBy: string;
    createdAt: string;
    modifiedBy: string;
    modifiedAt: string;
}

export interface IssuerAddress {
    id: string;
    addressType: string;
    address: string;
    country: string;
    state: string;
    city: string;
    pinCode: string;
    faxNo: string;
    phoneNo: string;
    email: string;
}

export interface IssuerDematInfo {
    id: string;
    depository: string;
    dpName: string;
    dpId: string;
    clientId: string;
    accountFor: string;
}

export interface IssuerBankInfo {
    id: string;
    name: string;
    branch: string;
    accountType: string;
    accountNumber: string;
    ifscCode: string;
    micrCode: string;
    accountFor: string;
    status: string;
}

export interface DistributorRmMapping {
    id: string;
    managerType: string;
    name: string;
    email: string;
    mobile: string;
    status: string;
}

export interface DistributorAddress {
    id: string;
    addressType: string;
    address: string;
    country: string;
    state: string;
    city: string;
    pinCode: string;
    faxNo: string;
    phoneNo: string;
    email: string;
}

export interface DistributorRevenue {
    id: string;
    financialYear: string;
    fromDate: string;
    toDate: string;
    revenueDue: number;
    revenuePaid: number;
    netRevenueDue: number;
}

export interface DistributorAum {
    id: string;
    financialYear: string;
    productCode: string;
    outstandingAum: number;
    grossSales: number;
}

export interface DistributorPartnerInfo {
    id: string;
    partnerName: string;
    designation: string;
    region: string;
    email: string;
    telephone: string;
    mobile: string;
}

export interface DistributorAgreement {
    id: string;
    agreementType: string;
    dateFrom: string;
    dateTo: string;
    uploadDocument: string;
}

export interface RegistrarAddress {
    id: string;
    addressType: string;
    address: string;
    country: string;
    state: string;
    city: string;
    pinCode: string;
    faxNo: string;
    phoneNo: string;
    email: string;
}

export interface BankAccount {
    bankName: string;
    accountNumber: string;
    ifsc: string;
    isPrimary: boolean;
}

export interface ProductRating {
    agency: string;
    rating: string;
}

export interface ProductScenario {
    id: string;
    coupon: string;
    scenario: string;
}

export interface AuditEntry {
    timestamp: string;
    user: string;
    action: string;
}

export interface DistributorDetail {
    id: string;
    distributorName: string;
    modeOfExecution: string;
    pms: string;
    charges: number;
    referralBuiltIn: string;
}

export interface TrailCommissionItem {
    id: string;
    receivingDate: string;
    trailCommission: number;
}

export interface Issuer extends Auditable { id: string; issuerCode: string; name: string; type: IssuerType; category?: string; description?: string; webAddress?: string; shortName?: string; incorporationDate?: string; pan?: string; cin?: string; riskCategory?: string; effectiveFrom?: string; insurancePolicy?: string; addresses?: IssuerAddress[]; dematInfos?: IssuerDematInfo[]; bankInfos?: IssuerBankInfo[]; sebiRegNo?: string; rating?: string; ratingAgencyId?: string; ratingDate?: string; contactPerson?: string; email?: string; phone?: string; address?: string; validFrom?: string; validTill?: string; status: Status; }
export interface Distributor extends Auditable { id: string; distributorCode: string; name: string; type: DistributorType; channelId: string; channel?: DistributorChannel; pan?: string; modeOfExecution?: string; riskCategory?: string; entity?: string; relationshipManager?: string; sebiRegNo?: string; regValidTill?: string; effectiveFrom?: string; oneDriveLink?: string; lob?: string; screeningCategory?: string; amlStatus?: string; rmMappings?: DistributorRmMapping[]; addresses?: DistributorAddress[]; revenues?: DistributorRevenue[]; aums?: DistributorAum[]; partnerInfos?: DistributorPartnerInfo[]; agreements?: DistributorAgreement[]; contactPerson?: string; emails?: string[]; phone?: string; address?: string; validFrom?: string; validTill?: string; status: Status; kycDocument?: string; }
export interface Trustee extends Auditable { id: string; trusteeCode: string; name: string; category: TrusteeCategory; sebiRegNo?: string; contactPerson?: string; email?: string; phone?: string; address?: string; validFrom?: string; validTill?: string; status: Status; }
export interface UnderlyingAsset extends Auditable { id: string; assetCode: string; name: string; assetClass: AssetClass; exchange?: Exchange; isin?: string; currency: 'INR' | 'USD'; validity?: string; status: Status; }
export interface RatingAgency extends Auditable { id: string; agencyCode: string; name: string; licenseNo?: string; contactPerson?: string; email?: string; phone?: string; validFrom?: string; validTill?: string; status: Status; }
export interface Channel extends Auditable { id: string; channelCode: string; name: string; type: ChannelType; distributorId?: string; region?: string; zone?: string; contactDetails?: string; validFrom?: string; validTill?: string; status: Status; }
export interface Investor extends Auditable { id: string; investorCode: string; name: string; pan: string; address?: string; email?: string; phone?: string; category: InvestorCategory; kycStatus: 'Verified' | 'Pending'; validFrom?: string; validTill?: string; status: Status; bankAccounts: BankAccount[]; }
export interface Resolution extends Auditable { id: string; resolutionCode: string; issuerId: string; type: ResolutionType; approvalDate: string; validity: string; description: string; status: 'Active' | 'Expired'; }
export interface Registrar extends Auditable { id: string; registrarCode: string; registrarName: string; registrationId?: string; entityName?: string; contactPerson?: string; designation?: string; effectiveFrom?: string; status: Status; website?: string; rtaImage?: string; rtaAgreement?: string; addresses?: RegistrarAddress[]; }
export interface IndexAgreement extends Auditable { id: string; indexName: string; exchange: string; agreementDate: string; description?: string; status: Status; }
export interface Scrip extends Auditable { id: string; scripCode: string; scripName: string; isin: string; exchange: Exchange; faceValue?: number; status: Status; }
export interface SecurityOptionMaster extends Auditable { id: string; optionName: string; description: string; status: Status; }

// --- NEW LIMIT MANAGEMENT TYPES ---

export type CreditRating = 'AAA' | 'AA+' | 'AA' | 'A+' | 'A' | 'BBB' | 'BB' | 'B' | 'C' | 'D';
export type Currency = 'INR' | 'USD';
export type ApplicableEntityType = 'Issuer' | 'Investor';
export type ProductCategory = 'Equity Linked' | 'Debt Linked' | 'Commodity Linked' | 'Hybrid';

export interface RatingLimit extends Auditable {
    id: string;
    name: string;
    ratingGrade: CreditRating;
    ratingAgencyId: string;
    maxExposure: number;
    minAcceptableRating?: CreditRating;
    validFrom: string;
    validTill: string;
    linkedIssuerIds: string[];
    currency: Currency;
    utilizedAmount: number;
    breachThreshold: number;
    status: Status;
    remarks?: string;
}

// Rating Limit Management Types
export interface RatingLimitDetail {
    id: string;
    issuanceMode: string;
    tier: string;
    debentureType: string;
    typeOfSecurity: string;
}

export interface RatingLimitDescription {
    id: string;
    ratingDescription: string;
    ratingFullName: string;
    ratingLetterDate: string;
    ratingLetterNumber: string;
    ratingRationalDate: string;
    ratingRationalLetterNumber: string;
}

export interface RatingUsageResource {
    id: string;
    productCode: string;
    issueDate: string;
    allotmentDate: string;
    redemptionDate: string;
    amount: number;
}

export interface RatingLimitSet {
    id: string;
    creditLimit: number;
    validFrom: string;
    validTo: string;
    utilizedLimit: number;
    availableLimit: number;
    availableLimitAsOn: number;
    resources: RatingUsageResource[];
}

export interface RatingLimitMaster extends Auditable {
    id: string;
    agencyCode: string;
    agencyName: string;
    issuerName: string;
    creditRating: string;
    sysStatus: string;
    address: string;
    remarks?: string;
    pressRelease?: string;
    existingRatingLimit?: string;
    ratingReport?: string;
    ratingLetter?: string;
    ratingDetails: RatingLimitDetail[];
    ratingDescriptions: RatingLimitDescription[];
    ratingLimitSets: RatingLimitSet[];
}

// ISIN Mapping
export interface ISINMapping extends Auditable {
    id: string;
    productCode: string;
    isin: string;
}

// Client Source
export interface ClientSource extends Auditable {
    id: string;
    name: string;
    remarks?: string;
}

// Client Onboarding
export interface ClientAddress {
    id: string;
    addressType: string;
    address: string;
    country: string;
    state: string;
    city: string;
    pinCode: string;
    faxNo?: string;
    phoneNo?: string;
}

export interface ClientBankDetail {
    id: string;
    name: string;
    branch: string;
    accountType: string;
    accountNumber: string;
    ifscCode: string;
    micrCode?: string;
    accountFor: string;
}

export interface ClientDematDetail {
    id: string;
    depository: string;
    dpName: string;
    dpId: string;
    clientId: string;
}

export interface ClientOnboarding extends Auditable {
    id: string;
    clientCode?: string;
    clientType: string;
    dateOfBirthIncorporation: string;
    pan: string;
    ssnUid?: string;
    entity?: string;
    title?: string;
    firstName: string;
    middleName?: string;
    lastName?: string;
    suffix?: string;
    nationality?: string;
    riskCategory?: string;
    source?: string;
    remarks?: string;
    accountStatus?: string;
    fatherSpouseName?: string;
    mobile?: string;
    lob: string;
    oneDriveLink?: string;
    lastKycDate?: string;

    // Related data
    addresses: ClientAddress[];
    bankDetails: ClientBankDetail[];
    anmolStatus?: string;
    amlLink?: string;
    dematDetails: ClientDematDetail[];
    emails?: string[];
}
export interface TrusteeLimit extends Auditable {
    id: string;
    trusteeId: string;
    maxProducts: number;
    maxTotalValue: number;
    validFrom: string;
    validTill: string;
    productCategory: ProductCategory;
    issuerId: string;
    utilizedValue: number;
    utilizedProducts: number;
    threshold: number;
    status: Status;
    remarks?: string;
}

// --- DTD Limit Complex Structure ---

export interface DTDResourceUsage {
    id: string;
    productCode: string;
    issueDate?: string;
    allotmentDate?: string;
    redemptionDate?: string;
    amount: number;
}

export interface DTDLimitSet {
    id: string;
    amount: number; // Amount of DTD (in Crs)
    securityCoverMultiple?: number;
    securityForDtd?: number;
    utilizedLimit?: number;
    availableLimit?: number;
    availableLimitToday?: number;
    resources: DTDResourceUsage[];
}

export interface DTDTrusteeDetail {
    id: string;
    dtdDate?: string;
    dtAgreementDate?: string;
    consentLetterDate?: string;
    consentLetterRefNo?: string;
    acceptanceFees?: number;
    annualServiceCharges?: number;
}

export interface DTDLimit extends Auditable {
    id: string;
    limitCode?: string; // Unique DTD limit code (e.g., DTD-20251201-001)
    dohLimitCode?: string; // DOH limit code if applicable
    availableDohLimit?: number; // Mock data for available DOH limit
    maturityDate?: string; // For code generation (e.g., 2026-09-21)
    trusteeId: string; // Debenture Trustee Name
    issuerId: string; // Issuer Name
    securityType: string; // Type Of Security
    securityDescription?: string;
    dtaaWeblink?: string;
    address: string;
    status: Status; // Sys Status
    consentLetterRemarks?: string;
    dtdCopyRemarks?: string;
    guarantorDetails?: string;
    existingDtdLimit?: string;
    securityClause?: string;

    // Files
    consentLetterFile?: string;
    dtdCopyFile?: string;
    flowChartFile?: string;
    corpGuaranteeFile?: string;

    // Toggles
    allowCgTracking: boolean;
    allowDohTracking: boolean;
    allowPledgeDeedTracking: boolean;
    stopUtilisationTracking: boolean;

    // Sub-tables
    trusteeDetails: DTDTrusteeDetail[];
    limitSets: DTDLimitSet[];
}

export interface CounterpartyLimit extends Auditable {
    id: string;
    entityName: string;
    productType: string;
    limitAmount: number;
    utilizedLimit: number;
    effectiveDate: string;
    expiryDate: string;
    counterpartyId: string;
    counterpartyType: 'Distributor' | 'Investor';
    status: Status;
    remarks?: string;
}

export interface BRLimit extends Auditable {
    id: string;
    resolutionNo: string;
    resolutionDate: string;
    approvedAmount: number;
    purpose: string;
    validFrom: string;
    validTill: string;
    issuerId: string;
    productIds: string[];
    utilizedAmount: number;
    status: Status;
    attachment?: string;
    remarks?: string;
}

export enum SpecialResolutionType {
    ORDINARY = 'Ordinary',
    SPECIAL = 'Special',
}

export interface SRLimit extends Auditable {
    id: string;
    resolutionNo: string;
    approvalDate: string;
    approvedAmount: number;
    resolutionType: SpecialResolutionType;
    validFrom: string;
    validTill: string;
    issuerId: string;
    linkedBRLimitId?: string;
    utilizedAmount: number;
    attachment?: string;
    status: Status;
    remarks?: string;
}

export interface ResourcePolicyLimit extends Auditable {
    id: string;
    nbfcId: string;
    policyAmount: number;
    utilizedAmount: number;
    effectiveDate: string;
    expiryDate: string;
    status: Status;
}

export interface ISINLimit extends Auditable {
    id: string;
    type: 'MLD' | 'NCD';
    maxAllowed: number;
    utilized: number;
    status: Status;
}

// --- END NEW LIMIT MANAGEMENT TYPES ---
export interface TermsheetHistoryEntry {
    id: string;
    fileName: string;
    uploadedBy: string;
    uploadDate: string;
    downloadPath: string;
}

export interface PricingParam {
    name: string;
    value: string;
}

export interface AutocallLeg {
    id: string;
    barrier: number;
    tenure: string;
    coupon: number;
}

export interface DigitalStripLeg {
    id: string;
    lowerBound: number;
    higherBound: number;
    coupon: number;
    sequenceId: number;
}

export type ConditionOperator = 'Greater Than' | 'Greater Than or Equal' | 'Less Than' | 'Less Than or Equal' | 'Equal';

export interface Product extends Auditable {
    id: string;
    productCode: string;
    parentProductCode?: string; // For Further Issuance tracking
    financialYear?: string; // User selected FY (e.g., 2025-26)
    name: string;
    type: ProductType;
    status: ProductStatus;
    issuerId: string;
    trusteeId: string;
    assetId: string;
    rating?: string;
    availableRatingLimit?: number;
    availableDohLimit?: number; // Fetched from DTD Limit code
    tenure: number;
    issueSize: number;
    faceValue: number;
    coupon?: string;
    frequency?: 'Monthly' | 'Quarterly' | 'Annually' | 'At Maturity';
    subscriptionStart: string;
    subscriptionEnd: string;
    allotmentDate?: string;
    recordDate?: string;
    redemptionDate?: string;
    isin?: string;
    isDummy: boolean;
    typeOfDebenture?: string;
    productTypeDetail?: string;
    gidDate?: string;
    showKidReferenceNo?: boolean;
    kidReferenceNo?: string;
    typeOfPlacementMemorandum?: string;
    underwriters?: string;
    typeOfSecurity?: string;
    security?: string;
    securityCover?: number;
    optionType?: string;
    customOptionType?: boolean;
    assetType?: string;
    isPrincipalApproved?: boolean;
    issueSizeInWords?: string;
    launchDate?: string;
    issueOpenDate?: string;
    issueCloseDate?: string;
    clearFundDate?: string;
    earlyRedemptionDate?: string;
    underlying?: string;
    underlyingWeightage?: { id: string; underlying: string; securityWeightage: number }[];
    initialFixingDates?: string;
    initialFixingLevelDescription?: string;
    iflMultiplier?: number;
    finalFixingDates?: string;
    finalFixingLevelDescription?: string;
    fflMultiplier?: number;
    totalIRR?: number;
    participationRate?: number;
    paymentStartDate?: string;
    paymentEndDate?: string;
    couponPayout?: number;
    scenarioAnalysisUpload?: string;
    preTermsheetUpload?: string;
    postTermsheetUpload?: string;
    couponPayoutFrequency?: string;
    couponPaymentFrequencyText?: string;
    additionalEarlyRedemptionFields?: boolean;
    redemptionValueFormula?: string;
    couponPayouts?: { id: string; couponDate: string; recordDate: string; calculationDate: string; payoffValue: string; noOfDays: number }[];
    couponScenarios?: ProductScenario[];
    selectedScenarioId?: string;
    generatedTermSheet?: string;
    complianceLetter?: string;
    kidDocument?: string;
    gidDocument?: string;
    corporateActionLetter?: string;

    // Digital Strip Fields
    digitalStripLegs?: DigitalStripLeg[];
    maxCouponTrigger?: number;
    maxCouponRate?: number;
    conditionOperator?: ConditionOperator;
    auditTrail: AuditEntry[];
    readyForApproval?: boolean; // Tracks if product has been authorized twice (ready for approval screen)
    optionsSelection?: string;
    callOptionDate?: string;
    callOptionRemarks?: string;
    callNotificationTime?: string;
    callOptionDateText?: string;
    callOptionType?: string;
    callOptionPriceRemark?: string;
    callOptionYield?: boolean;
    callOptionDates?: { id: string; optionDate: string; irrOnIssuePrice: number }[];
    putOptionDate?: string;
    putOptionRemarks?: string;
    putNotificationTime?: string;
    putOptionDateText?: string;
    putOptionType?: string;
    putOptionPriceRemark?: string;
    putOptionYield?: boolean;
    putOptionDates?: { id: string; optionDate: string; irrOnIssuePrice: number }[];
    tpaRemarks?: string;
    placementCharges?: string;
    placementChargesEntity?: string;
    inbuiltCharges?: number;
    referralInbuiltCharge?: string;
    uploadCustomTermSheet?: string;
    isPartialUpload?: boolean;
    distributorDetails?: DistributorDetail[];
    trailCommissions?: TrailCommissionItem[];
    distributorCharges?: number;
    referralPartnerCharges?: number;
    initialFixingDate?: string;
    finalFixingDate?: string;
    dualRating?: boolean;
    otherRatings?: ProductRating[];
    creditRatingIsValid?: boolean;
    creditRatingValidation?: string;
    blockCgLimit?: string;
    blockCgRemark?: string;
    dtdLimitCode?: string; // Reference to DTD limit code
    dohLimitCode?: string; // Reference to DOH limit code
    complianceChecks: { dtdLimit: boolean; brsrLimit: boolean; resourcePolicy: boolean; isinLimit: boolean; nonEbpLimit: boolean; trusteeLimit: boolean; ratingLimit: boolean; };

    // Extended properties
    marketingName?: string;
    effectiveIssuePrice?: number;
    issueType?: string;
    instrumentName?: string;
    issuanceType?: string;
    buyBack?: string;
    issueMode?: string;
    listingExchange?: string;
    depository?: string;
    tradingMode?: string;
    tier?: string;
    listingStatus?: string;
    minApplicationSize?: number;
    multiplesOf?: number;
    fundsSettlement?: string;
    redemptionValue?: number;
    redemptionType?: string;
    earlyRedemption?: string;
    capitalProtection?: number;
    optionsOnTheNote?: string;
    rta?: string;
    tenorInDays?: number;
    tenorFromDeemedDateOfAllotment?: number;
    debtEquityRatioPrior?: number;
    equityPrior?: number;
    longTermDebtPrior?: number;
    debtEquityRatioPost?: number;
    equityPost?: number;
    longTermDebtPost?: number;
    dtEffectiveDate?: string;
    dtdAmount?: number;
    ratingAgency?: string;
    observationSeries?: { id?: string; seriesName?: string; observationDate?: string }[];
    scenarios?: any[];

    // NCD Phase 2 Fields
    ncdCharges?: { id: string; chargeType: string; amount: number }[];
    optionSchedule?: { id: string; optionDate: string; irrOnIssuePrice: number }[];
    finalYield?: number;
    callPremiumType?: string;
    callPremiumValue?: number;
    callOptionCheckBox?: boolean;
    putPremiumType?: string;
    putPremiumValue?: number;
    putOptionCheckBox?: boolean;
    rate?: number;
    termsheetHistory?: TermsheetHistoryEntry[];
    pricingParams?: PricingParam[];
    // MLD Product Specification Fields
    lowerStrike?: number;
    higherStrike?: number;
    digitalStrike?: number;
    digitalCoupon?: number;
    maxCouponThroughPR?: number;
    maxCoupon?: number;
    downsideBarrierStrike?: number;
    decayMultiple?: number;
    catchup?: boolean;
    maxLossStrike?: number;
    maxLoss?: number;
    refinancingRate?: number;
    couponAsOnRedemptionDate?: number;
    couponAsOnCallPutDate?: number;
    callPutOptionPrice?: number;
    redemptionAmount?: number;
    maxCouponOnCallPutDate?: number;
    maxCouponOnMaturity?: number;
    isDigital?: boolean;
    barrier?: number;
    strike?: number;
    rebateCoupon?: number;
    fixedCoupon?: number;
    autocallLegs?: AutocallLeg[];
    rateType?: string;
    benchmark?: string;
    spread?: number;
    stubDate?: string;
    mannerOfAllotment?: string;
    biddingPlatform?: string;
    exchangeSelection?: string;
}

export interface Subscription extends Auditable { id: string; productId: string; investorId: string; investorName: string; investorPan: string; channel: string; distributorId: string; amount: number; status: 'Pending' | 'Approved' | 'Rejected'; utr?: string; bankAccountNumber?: string; }

export interface TradeCalendarEntry extends Auditable {
    id: string;
    date: string;
    entity: string;
    optionType: string;
    marketingName: string;
    productType: string;
    listing: string;
    offer: string;
    expectedAum: string;
    mode: string;
    typeOfSecurity: string;
    mapRmInEnrolledUsers?: string;
    distributor?: string;
    productCode?: string;
    comments?: string;
}

export interface FloorCeilingRate extends Auditable {
    id: string;
    productCode: string;
    floorRate: number;
    ceilingRate: number;
}

export interface TermsheetModification extends Auditable {
    id: string;
    hashtag: string;
    hashtags?: string;
    modificationType: string;
    evalStatement: string;
    isMultiple: boolean;
}

export interface ConditionalMustache extends Auditable {
    id: string;
    hashtag: string;
    productType: string;
    listing: string;
    typeOfSecurity: string;
    typeOfDebenture: string;
    optionType: string;
    issuer: string;
    evalFunction: string;
    replacementHTML: string;
    defaultHTML: string;
}

export interface InvisibleHashtag extends Auditable {
    id: string;
    hashtag: string;
}

export interface TableInfo extends Auditable {
    id: string;
    tableHashtag: string;
    tableColumns: string;
    tableHeader: string;
}

export interface ChronologicalTableInfo extends Auditable {
    id: string;
    tableCollectionName: string;
    fieldName: string;
    independentParam: string;
    dependentParam: string;
    captionHeader: string;
    independentParamHeader: string;
    dependentParamHeaderPrefix: string;
    dependentParamHeaderSuffix: string;
    limit: string;
}

export interface TermsheetCustomization extends Auditable {
    id: string;
    mustacheName: string;
    modifications: TermsheetModification[];
    conditionalMustaches: ConditionalMustache[];
    invisibleHashtags: InvisibleHashtag[];
    tableInfos: TableInfo[];
    chronologicalTableInfos: ChronologicalTableInfo[];
}

export interface TemplateUpload extends Auditable {
    id: string;
    schema: string;
    filePath: string;
    templateFile?: File | string;
    remark?: string;
}

export interface ReferralRate extends Auditable {
    id: string;
    referralEntity: string;
    assetType: string;
    fromDate: string;
    toDate: string;
    rate: string;
    referralRateFile?: File | string;
}

// Fixing Level Master Interfaces
export interface FixingLevelData extends Auditable {
    id: string;
    underlying: string;
    valueDate: string;
    level: number;
}

export interface ContractMapping {
    dataSource: string;
    instrumentSummary: string;
}

export interface MarketDataMapping extends Auditable {
    id: string;
    underlying: string;
    contractMapping: ContractMapping[];
}

export interface InitialFixingLevel {
    initialFixingDate: string;
    initialFixingLevel: number;
}

export interface FinalFixingLevel {
    finalFixingDate: string;
    finalFixingLevel: number;
}

export interface ObservationLevel {
    observationDate: string;
    observationLevel: number;
}

export interface ProductObservation extends Auditable {
    id: string;
    productCode: string;
    underlying: string;
    initialFixingLevels: InitialFixingLevel[];
    finalFixingLevels: FinalFixingLevel[];
    observationLevels: ObservationLevel[];
}

export interface EmailTemplate extends Auditable {
    id: string;
    templateType?: string;
    fromEmail?: string;
    description?: string;
    isActive?: boolean;
    subject: string;
    body: string;
    toEmailList?: { email: string }[];
}

export interface HolidayCalendar extends Auditable {
    id: string;
    name: string;
    holidayType?: 'RBI Holiday' | 'NSC' | 'BSC';
    country?: string;
    calendarYears?: { year: string; holidays: string }[];
}

export interface RiskReport extends Auditable {
    id: string;
    productCode?: string;
    initialFixingDate?: string;
    underlying?: string;
    tradedAUM?: number;
    updatedTradedAUM?: number;
    closingSpot?: number;
}

export interface CircuitLimitRevision extends Auditable {
    id: string;
    productCode?: string;
    scripCode?: string;
    isin?: string;
    unwindDate?: string;
    revisedLimit?: number;
}

export interface ApproverLevel {
    level: number;
    approvers: { name: string; email: string; }[];
}

export interface ApproverMaster extends Auditable {
    id: string;
    issuerId: string;
    productType: 'MLD' | 'NCD';
    levels: ApproverLevel[];
}

export interface ExternalProductMapping extends Auditable {
    id: string;
    issuerName?: string;
    isin: string;
    allotmentDate: string;
    productCode?: string;
    redemptionDate: string;
    typeOfDebenture: string;
    listingStatus: string;
    tradedAUM: number;
    remarks?: string;
    dtdLimitSpId?: string;
    ratingLimit1SpId?: string;
    ratingLimit2SpId?: string;
    isOutsideSystemTrade?: boolean;
}

export interface DebentureTrusteeMaster extends Auditable {
    id: string;
    debentureTrusteeShortName: string;
    debentureTrusteeName: string;
    website: string;
    contactPerson: string;
    designation?: string;
    withEffectiveFrom: string;
    dtdImageUpload?: File | string;
    addressList?: {
        addressType?: string;
        address?: string;
        country?: string;
        state?: string;
        city?: string;
        pinCode?: string;
        faxNo?: string;
        phoneNo?: string;
        email?: string;
    }[];
}

export interface RatingAgencyMaster extends Auditable {
    id: string;
    agencyCode: string;
    agencyName: string;
    website?: string;
    withEffectiveFrom?: string;
    contactPerson?: string;
    contactPhoneNo1?: string;
    contactPhoneNo2?: string;
    email?: string;
    uploadRatingAgency?: File | string;
    addressList?: {
        addressType?: string;
        address?: string;
        country?: string;
        state?: string;
        city?: string;
        pinCode?: string;
        faxNo?: string;
        phoneNo?: string;
        email?: string;
    }[];
    status?: Status;
}

export interface Designation extends Auditable {
    id: string;
    designationName: string;
    code: string;
    description: string;
    category: string;
    status: Status;
    remarks?: string;
}

// Removed duplicate DigitalCertificate

export interface AdditionalDocumentUpload extends Auditable {
    id: string;
    termsheetAdditionalFileType: string;
    entity: string;
    remarks: string;
    uploadPath: string; // File path or URL
    productCode?: string;
    status: Status;
}

export interface InvestmentDetail {
    id: string;
    applicationNumber: string;
    investorName: string;
    pan: string;
    investorType: string;
    distributor: string;
    externalRm: string;
    mailerType: string;
    investmentAmount: string;
    lob: string;
    email: string;
    launchMailStatus: boolean;
    filePath: string;
    anmolStatus?: string; // AML Details
    link?: string;        // AML Details
}

export interface LaunchTermsheetData extends Auditable {
    id: string;
    entity: string;
    issuance: string;
    status: Status;
    investmentDetails: InvestmentDetail[];
}

export interface Address {
    id: string;
    addressType: string;
    address: string;
    country: string;
    state: string;
    city: string;
    pinCode: string;
    faxNo: string;
    phoneNo: string;
    email: string;
}

export interface ISINLimit {
    id: string;
    isin: string;
    limitAmount: number;
    utilizedAmount: number;
    financialYear: string;
    status: Status;
    createdBy: string;
    createdAt: string;
    modifiedBy: string;
    modifiedAt: string;
}

export interface NonEBPLimit {
    id: string;
    issuerName: string;
    typeOfDebenture: string;
    existingRedeems: string;
    financialYear: string;
    amount: number;
    utilized: number;
    balance: number;
    status: Status;
    createdBy: string;
    createdAt: string;
    modifiedBy: string;
    modifiedAt: string;
}

export interface HolderDetail {
    id: string;
    holder: string;
    firstName: string;
    middleName: string;
    lastName: string;
    pan: string;
    uid: string;
    dob: string;
    gender: string;
    amlDetails: string;
}

export interface BankDetail {
    id: string;
    name: string; // Bank Name
    branch: string;
    accountNumber: string;
    transactionId: string;
    fundsReceived: string;
    accountType: string;
    ifscCode: string;
    micrCode: string;
    accountFor: string;
    // For specific tables (Execution Details) additions:
    fundTransferMode?: string;
    utr?: string;
    chequeNo?: string;
    chequeDate?: string;
    fundsAllocated?: string;
}

export interface ClientDemat {
    id: string;
    depository: string;
    dpName: string;
    dpId: string;
    clientId: string;
    debentures: string;
}

export interface LaunchSubscriptionData extends Auditable {
    id: string;
    entity: string;
    orderId: string;
    executionDate: string;
    applicationNo: string;
    issuance: string;
    client: string;

    // Client Details Section
    clientFirstName: string;
    clientMiddleName: string;
    clientLastName: string;
    clientPan: string;
    clientUid: string;
    clientDob: string;
    clientType: string;
    nationality: string;
    gender: string;
    riskCategory: string;
    individualSubType: string;
    occupation: string;
    subCategory: string;
    addresses: Address[];

    // Holder Details Section
    holders: HolderDetail[];

    // Product Details Section
    faceValue: string;
    issueSize: string;
    minApplicationSize: string;
    issueOpenDate?: string;
    issueCloseDate?: string;
    initialFixingDate?: string;
    finalFixingDate?: string;
    allotmentDate?: string;
    clearFundDate: string;
    redemptionDate: string;
    tenorInDays: string;
    multiplesOf: string;
    placementCharges: string;
    effectiveIssuePrice: string;

    // Fixing Dates & Initial Bank
    initialFixingDateDetails: BankDetail[];
    finalFixingDateDetails: BankDetail[]; // Assuming similar structure

    // Distributor
    distributorCode: string;
    distributorName: string;
    salesPerson: string;
    internalRm: string;

    // Execution Details
    executionClientDemat: ClientDemat[];
    executionClientBank: BankDetail[];

    // Entity Bank Section
    entityBankDetails: BankDetail[]; // Assuming re-use or similar
    // Or simpler flat fields if it's just one block
    principalAmount: string;
    issuePriceAmount: string;
    premium: string;
    discount: string;
    units: string;
    fundsReceivedFromClient: string;
    clientRefund: string;
    eclFunding: boolean;
    tdsApplicable: boolean;
    executionRemarks: string;

    // Placement Charges (Bottom)
    chargesType: string;
    chargesRemarks: string;

    // Position Parameters Details (MLD only)
    symbol?: string;
    underlyingCurrency?: string;
    optionCallPut?: 'Call' | 'Put';
    strike?: string;
    participation?: string;
    direction?: string;
    quantity?: string;
    isinLife?: string;
    ir?: string;
    referenceSpot?: string;
    coupon?: string;
    startDate?: string;
    expiry?: string;
    ppObservationDates?: string;
    contingentObservationDates?: string;
    binaryDetails?: string;
    barrierDetails?: string;
    autocallDetails?: string;
    flexibleBarrier?: string;
    notionalTranche?: string;
    optionType?: string;
    volatility?: string;
    rfr?: string;

    status: Status;
}

// Launch Termsheet GID Data
export interface TermsheetGIDData {
    id: string;
    entity: string;
    gidDate: string;
    inPrincipalApprovalDate: string;
    gidGeneratedBy: string;
    gidGenerationTime: string;
    expiryDate?: string;
    authorizedSignatory: string;
    status: Status;
}

export interface LaunchAllotmentData extends Auditable {
    id: string;
    productId: string;
    isin: string;
    allotmentDate: string;
    entity: string;
    product: string;
    orderId: string;
    clientCode: string;
    clientFirstName: string;
    clientMiddleName: string;
    clientLastName: string;
    clientPan: string;
    clientType: string;
    subscribedAmount: string;
    subscribedUnits: string;
    placementChargesAmount: string;
    premium: string;
    discount: string;
    clientRefund: string;
    allottedAmount: string;
    allottedUnits: string;
    investorAllotments?: any[];
}

export interface LaunchListingData extends Auditable {
    id: string;
    productId: string;
    entity: string;
    tempIsin: string;
    scripId: string;
    allotmentDate: string;
    issuance: string;
    furtherIssuancesAllowed: boolean;
    listingDate: string;
    exchange: string;
    group: string;
    symbol: string;
    redemptionDate: string;
    isin: string;
    linkForUpdation: string;
    series: string;
    remarks: string;
    fileName?: string;
    status: Status;
}

// Launch Menu Interfaces
export interface CustomField {
    id: string;
    fieldName: string;
    fieldValue: string;
}

export interface LaunchOptionTypeMappingData extends Auditable {
    id: string;
    optionType: string;
    optionTypesFields: string;
    customFields: CustomField[];
    status: Status;
}

export interface LaunchValuationAgencyMappingData extends Auditable {
    id: string;
    productCode: string;
    valuationAgency: string;
    status: Status;
}

export interface LaunchValuationAgencyData extends Auditable {
    id: string;
    agencyCode: string;
    agencyName: string;
    website: string;
    contactPerson: string;
    email: string;
    status: Status;
}

// Removed duplicate WelcomeLetterDetail

// Removed duplicate LaunchWelcomeLetterData

// Removed duplicate RefundDetail

// Removed duplicate LaunchClientRefundData

export interface CouponEntryData extends Auditable {
    id: string;
    productCode: string;
    faceValue: string;
    issueSize: string;
    allotmentDate: string;
    redemptionDate: string;
    optionType: string;
    earlyRedemptionDate: string;
    payoffValue: string;
    irr: string;
    systemGeneratedPayoffValue: string;
    systemGenerated: boolean;
    remarks: string;
    status: Status;
}

export interface CouponSearchData extends Auditable {
    id: string;
    product: string;
    underlying: string;
    optionType: string;
    payoff: string;
    systemPayoff: string;
    irr: string;
    earlyRedemptionDate: string;
    discountRate: string;
    discountedEntries: string;
    days: string;
    rate: string;
    status: Status;
}

export interface SecretarialDocumentDownloadData {
    entity: string;
    issuance: string;
    documentType: string;
    authorizedSignatory: string;
}

export interface ReportGenerationData {
    selectedReport: string;
    availableColumns: string[];
    selectedColumns: string[];
}

export interface TermsheetTemplateData extends Auditable {
    id: string;
    issuerName: string;
    termsheetPart: string;
    productType: string;
    listingStatus: string;
    securityType: string;
    debentureType: string;
    ncdType: string;
    couponType: string;
    dtd: string;
    ratingAgency: string;
    optionType: string;
    fileName: string;
}

export interface DigitalCertificate extends Auditable {
    id: string;
    certificateCode: string;
    certificateStatus: string;
    entity: string;
    signatoryName: string;
    designation: string;
    location: string;
    remarks: string;
    certificateIssuer: string;
    price: string;
    purchaseOrderNumber: string;
    purchaseDate: string;
    certificateExpiry: string;
    certificatePath: string;
    certificatePassword: string;
    membershipNumber: string;
    address: string;
    status: Status;
}

export interface WelcomeLetterDetail {
    id: string;
    distributorName: string;
    distributorCode: string;
    clientName: string;
    clientCode: string;
    address: string;
    email: string;
    courierRefNo: string;
    status: Status;
}

export interface LaunchWelcomeLetterData extends Auditable {
    id: string;
    entity: string;
    issuance: string;
    allotmentDate: string;
    traded: boolean;
    details: WelcomeLetterDetail[];
    status: Status;
}

export interface RefundDetail {
    id: string;
    subscriptionOrderId?: string;
    clientCode: string;
    clientName: string;
    distributorCode: string;
    distributorName: string;
    applicationAmount: string;
    debentures: string;
    effectiveIssuePrice: string;
    allotmentValue: string;
    refundAmount: string;
    refundUtr: string;
    bankName: string;
    accountNumber: string;
    ifsc: string;
    status: Status;
}

export interface LaunchClientRefundData extends Auditable {
    id: string;
    productCode: string;
    refundDetails: RefundDetail[];
    status: Status;
}

export interface SecretarialDocumentDownloadData {
    entity: string;
    issuance: string;
    documentType: string;
    authorizedSignatory: string;
    digitalSign?: boolean;
}
