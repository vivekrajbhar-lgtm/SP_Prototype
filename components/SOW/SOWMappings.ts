export interface SOWField {
    screen: string;
    section: string;
    label: string;
    variable: string;
    dataType: string;
    validation: string;
    targetTable: string;
    relationship?: string;
    businessLogic?: string;
    dependencies?: string;
}

export const WORKFLOW_RULES = [
    {
        State: 'Draft',
        Trigger: 'User creates new product',
        Action: 'Initial State',
        Role: 'Maker',
        Permissions: 'Can Edit: ALL'
    },
    {
        State: 'Pending Approval',
        Trigger: 'User clicks "Submit for Approval"',
        Action: 'Status update to PENDING_APPROVAL',
        Role: 'Maker -> Checker',
        Permissions: 'Can Edit: NONE (Locked)'
    },
    {
        State: 'Approved',
        Trigger: 'Checker clicks "Approve"',
        Action: 'Status update to APPROVED. Product becomes live.',
        Role: 'Checker',
        Permissions: 'Can Edit: Limited (Post-approval fields)'
    },
    {
        State: 'Rejected',
        Trigger: 'Checker clicks "Reject"',
        Action: 'Status update to REJECTED. Returns to Maker.',
        Role: 'Checker',
        Permissions: 'Can Edit: ALL (To fix issues)'
    }
];

export const PRODUCT_ISSUANCE_MAPPINGS: SOWField[] = [
    // --- 1. Product Master & Details ---
    {
        screen: 'Product Issuance',
        section: 'Product Master',
        label: 'Issuer',
        variable: 'issuerId',
        dataType: 'UUID',
        validation: 'Required',
        targetTable: 'Tbl_Product_Master',
        relationship: 'Foreign Key: Tbl_Master_Issuer(ID)'
    },
    {
        screen: 'Product Issuance',
        section: 'Product Master',
        label: 'Product Code',
        variable: 'productCode',
        dataType: 'String',
        validation: 'Auto-Generated / Read Only',
        targetTable: 'Tbl_Product_Master',
        businessLogic: 'Format: {IssuerCode}/{Type}/{FY}/{Series}/{Deal}. E.g. NUVA/MLD/24-25/01/A'
    },
    {
        screen: 'Product Issuance',
        section: 'Product Master',
        label: 'Product Name',
        variable: 'productName',
        dataType: 'String',
        validation: 'Required, Max 100 chars',
        targetTable: 'Tbl_Product_Master',
        businessLogic: 'Manual Input'
    },
    {
        screen: 'Product Issuance',
        section: 'Product Master',
        label: 'Marketing Name',
        variable: 'marketingName',
        dataType: 'String',
        validation: 'Optional',
        targetTable: 'Tbl_Product_Master'
    },
    {
        screen: 'Product Issuance',
        section: 'Product Master',
        label: 'Debenture Type',
        variable: 'typeOfDebenture',
        dataType: 'Enum',
        validation: 'Required',
        targetTable: 'Tbl_Product_Master',
        relationship: 'Static Enum: [MarketLinkedDebenture, NonConvertibleDebenture]'
    },
    {
        screen: 'Product Issuance',
        section: 'Product Master',
        label: 'Principal Type',
        variable: 'productTypeDetail',
        dataType: 'Enum',
        validation: 'Optional',
        targetTable: 'Tbl_Product_Master',
        relationship: 'Static Enum: [Principal Protected, Non Principal Protected]'
    },
    {
        screen: 'Product Issuance',
        section: 'Product Master',
        label: 'Issuance Type',
        variable: 'issuanceType',
        dataType: 'Enum',
        validation: 'Required',
        targetTable: 'Tbl_Product_Master',
        relationship: 'Static Enum: [EquityLinkedDebenture, DebtLinkedDebenture]'
    },
    {
        screen: 'Product Issuance',
        section: 'Product Master',
        label: 'Instrument Name',
        variable: 'instrumentName',
        dataType: 'String',
        validation: 'Required',
        targetTable: 'Tbl_Product_Master'
    },
    {
        screen: 'Product Issuance',
        section: 'Product Structure',
        label: 'Tenure (Months)',
        variable: 'tenure',
        dataType: 'Integer',
        validation: 'Required (NCD only)',
        targetTable: 'Tbl_Product_Master',
        businessLogic: 'Applicable only if Type=NCD'
    },
    {
        screen: 'Product Issuance',
        section: 'Product Structure',
        label: 'Asset Type',
        variable: 'assetType',
        dataType: 'Enum',
        validation: 'Optional (MLD only)',
        targetTable: 'Tbl_Product_Master',
        relationship: 'Static Enum: [Equity, Debt, Gold, Commodity, Hybrid]'
    },
    {
        screen: 'Product Issuance',
        section: 'Product Structure',
        label: 'Option Type',
        variable: 'optionType',
        dataType: 'Enum',
        validation: 'Optional (MLD only)',
        targetTable: 'Tbl_Product_Master',
        relationship: 'Static Enum: [All Weather Equity, Participation, Barrier, Digital, Fixed Income Note, Commodity Linked Note]'
    },
    {
        screen: 'Product Issuance',
        section: 'Product Structure',
        label: 'Rate Type',
        variable: 'rateType',
        dataType: 'Enum',
        validation: 'Required (NCD Only)',
        targetTable: 'Tbl_Product_Master',
        relationship: 'Static Enum: [Fixed, Floating]',
        businessLogic: 'Used to determine if Fixed Rate or Benchmark+Spread is used.'
    },
    {
        screen: 'Product Issuance',
        section: 'Product Structure',
        label: 'Rate (%)',
        variable: 'ratePercentage',
        dataType: 'Decimal',
        validation: 'Required (Fixed Rate Type)',
        targetTable: 'Tbl_Product_Master'
    },
    {
        screen: 'Product Issuance',
        section: 'Product Structure',
        label: 'Benchmark',
        variable: 'benchmark',
        dataType: 'Enum',
        validation: 'Required (Floating Rate Type)',
        targetTable: 'Tbl_Product_Master',
        relationship: 'Static Enum: [T-Bill, MIBOR, SOFR]'
    },
    {
        screen: 'Product Issuance',
        section: 'Product Structure',
        label: 'Spread (%)',
        variable: 'spread',
        dataType: 'Decimal',
        validation: 'Required (Floating Rate Type)',
        targetTable: 'Tbl_Product_Master'
    },
    {
        screen: 'Product Issuance',
        section: 'Product Structure',
        label: 'Face Value',
        variable: 'faceValue',
        dataType: 'Decimal',
        validation: 'Required',
        targetTable: 'Tbl_Product_Master'
    },
    {
        screen: 'Product Issuance',
        section: 'Product Structure',
        label: 'Capital Protection (%)',
        variable: 'capitalProtection',
        dataType: 'Decimal',
        validation: 'Optional',
        targetTable: 'Tbl_Product_Master'
    },
    {
        screen: 'Product Issuance',
        section: 'Product Structure',
        label: 'Redemption Type',
        variable: 'redemptionType',
        dataType: 'Enum',
        validation: 'Required',
        targetTable: 'Tbl_Product_Master',
        relationship: 'Static Enum: [AT PAR, At Premium, At Discount]'
    },
    {
        screen: 'Product Issuance',
        section: 'Product Structure',
        label: 'Redemption Value',
        variable: 'redemptionValue',
        dataType: 'Decimal',
        validation: 'Required',
        targetTable: 'Tbl_Product_Master'
    },
    {
        screen: 'Product Issuance',
        section: 'Product Structure',
        label: 'Options on the Note',
        variable: 'optionsOnTheNote',
        dataType: 'Enum',
        validation: 'Required',
        targetTable: 'Tbl_Product_Master',
        relationship: 'Static Enum: [None, Call Option, Put Option]',
        businessLogic: 'Only applicable to MLD products. Removed for NCD.'
    },
    {
        screen: 'Product Issuance',
        section: 'Product Structure',
        label: 'Early Redemption',
        variable: 'earlyRedemption',
        dataType: 'Enum',
        validation: 'Required',
        targetTable: 'Tbl_Product_Master',
        relationship: 'Static Enum: [Allowed, Not Allowed]'
    },
    {
        screen: 'Product Issuance',
        section: 'Product Structure',
        label: 'Buy Back',
        variable: 'buyBack',
        dataType: 'Enum',
        validation: 'Required',
        targetTable: 'Tbl_Product_Master',
        relationship: 'Static Enum: [Allowed, Not Allowed]'
    },
    {
        screen: 'Product Issuance',
        section: 'Underlying Assets',
        label: 'Underlying Assets List',
        variable: 'underlyingWeightage',
        dataType: 'JSON Array',
        validation: 'Required',
        targetTable: 'Tbl_Product_Underlying_Map',
        businessLogic: 'Stores [{underlyingId, weightage}] array'
    },
    // --- 2. Listing & Security ---
    {
        screen: 'Product Issuance',
        section: 'Listing & Security',
        label: 'Listing Status',
        variable: 'listingStatus',
        dataType: 'Enum',
        validation: 'Optional',
        targetTable: 'Tbl_Product_Master',
        relationship: 'Static Enum: [Listed, Unlisted, To be listed]'
    },
    {
        screen: 'Product Issuance',
        section: 'Listing & Security',
        label: 'ISIN',
        variable: 'isin',
        dataType: 'String',
        validation: 'Required, Max 12 chars',
        targetTable: 'Tbl_Product_Master'
    },
    {
        screen: 'Product Issuance',
        section: 'Listing & Security',
        label: 'Listing Exchange',
        variable: 'listingExchange',
        dataType: 'Enum',
        validation: 'Required',
        targetTable: 'Tbl_Product_Master',
        relationship: 'Static Enum: [Bse, Nse]'
    },
    {
        screen: 'Product Issuance',
        section: 'Listing & Security',
        label: 'Type Of Security',
        variable: 'typeOfSecurity',
        dataType: 'Enum',
        validation: 'Optional',
        targetTable: 'Tbl_Product_Master',
        relationship: 'Static Enum: [Secured, Unsecured, Covered, Fixed Asset]'
    },
    {
        screen: 'Product Issuance',
        section: 'Listing & Security',
        label: 'Tier',
        variable: 'tier',
        dataType: 'Enum',
        validation: 'Required',
        targetTable: 'Tbl_Product_Master',
        relationship: 'Static Enum: [Tier 1 - Others, Tier 2]'
    },
    // --- 3. Primary Issuance Details ---
    {
        screen: 'Product Issuance',
        section: 'Issue Details',
        label: 'Issue Size',
        variable: 'issueSize',
        dataType: 'Decimal',
        validation: 'Optional',
        targetTable: 'Tbl_Product_Issuance'
    },
    {
        screen: 'Product Issuance',
        section: 'Issue Details',
        label: 'Effective Issue Price (in Cr)',
        variable: 'effectiveIssuePrice',
        dataType: 'Decimal',
        validation: 'Required',
        targetTable: 'Tbl_Product_Issuance'
    },
    {
        screen: 'Product Issuance',
        section: 'Issue Details',
        label: 'Manner of bidding',
        variable: 'mannerOfAllotment',
        dataType: 'Enum',
        validation: 'Required (NCD)',
        targetTable: 'Tbl_Product_Issuance',
        relationship: 'Static Enum: [Open book bidding, Closed book bidding]'
    },
    {
        screen: 'Product Issuance',
        section: 'Issue Details',
        label: 'Bidding Platform',
        variable: 'biddingPlatform',
        dataType: 'Enum',
        validation: 'Required (NCD)',
        targetTable: 'Tbl_Product_Issuance',
        relationship: 'Static Enum: [EBP, Others]',
        businessLogic: 'Defaults to EBP'
    },
    {
        screen: 'Product Issuance',
        section: 'Issue Details',
        label: 'Exchange Selection',
        variable: 'exchangeSelection',
        dataType: 'Enum',
        validation: 'Required (NCD)',
        targetTable: 'Tbl_Product_Issuance',
        relationship: 'Static Enum: [BSE, NSE]',
        businessLogic: 'Defaults to BSE'
    },
    {
        screen: 'Product Issuance',
        section: 'Issue Details',
        label: 'Issue Type',
        variable: 'issueType',
        dataType: 'Enum',
        validation: 'Optional',
        targetTable: 'Tbl_Product_Issuance',
        relationship: 'Static Enum: [AtDiscount, AtPar, AtPremium]'
    },
    {
        screen: 'Product Issuance',
        section: 'Issue Details',
        label: 'Min Application Size',
        variable: 'minApplicationSize',
        dataType: 'Decimal',
        validation: 'Required',
        targetTable: 'Tbl_Product_Issuance'
    },
    {
        screen: 'Product Issuance',
        section: 'Issue Details',
        label: 'Multiples Of',
        variable: 'multiplesOf',
        dataType: 'Decimal',
        validation: 'Optional',
        targetTable: 'Tbl_Product_Issuance'
    },
    {
        screen: 'Product Issuance',
        section: 'Key Dates',
        label: 'Launch Date',
        variable: 'launchDate',
        dataType: 'Date',
        validation: 'Required',
        targetTable: 'Tbl_Product_Dates'
    },
    {
        screen: 'Product Issuance',
        section: 'Key Dates',
        label: 'Issue Open Date',
        variable: 'issueOpenDate',
        dataType: 'Date',
        validation: 'Required',
        targetTable: 'Tbl_Product_Dates'
    },
    {
        screen: 'Product Issuance',
        section: 'Key Dates',
        label: 'Issue Close Date',
        variable: 'issueCloseDate',
        dataType: 'Date',
        validation: 'Required',
        targetTable: 'Tbl_Product_Dates'
    },
    {
        screen: 'Product Issuance',
        section: 'Key Dates',
        label: 'Clear Fund Date',
        variable: 'clearFundDate',
        dataType: 'Date',
        validation: 'Required',
        targetTable: 'Tbl_Product_Dates'
    },
    {
        screen: 'Product Issuance',
        section: 'Key Dates',
        label: 'Allotment Date',
        variable: 'allotmentDate',
        dataType: 'Date',
        validation: 'Required',
        targetTable: 'Tbl_Product_Dates'
    },
    {
        screen: 'Product Issuance',
        section: 'Key Dates',
        label: 'Redemption Date',
        variable: 'redemptionDate',
        dataType: 'Date',
        validation: 'Required',
        targetTable: 'Tbl_Product_Dates'
    },
    {
        screen: 'Product Issuance',
        section: 'Key Dates',
        label: 'Early Redemption Date',
        variable: 'earlyRedemptionDate',
        dataType: 'Date',
        validation: 'Optional',
        targetTable: 'Tbl_Product_Dates'
    },
    {
        screen: 'Product Issuance',
        section: 'Key Dates',
        label: 'Record Date',
        variable: 'recordDate',
        dataType: 'Date',
        validation: 'Optional',
        targetTable: 'Tbl_Product_Dates'
    },
    {
        screen: 'Product Issuance',
        section: 'Key Dates',
        label: 'GID Date',
        variable: 'gidDate',
        dataType: 'Date',
        validation: 'Optional',
        targetTable: 'Tbl_Product_Dates'
    },
    {
        screen: 'Product Issuance',
        section: 'Tenure',
        label: 'Tenor in Days',
        variable: 'tenorInDays',
        dataType: 'Integer',
        validation: 'Required',
        targetTable: 'Tbl_Product_Dates'
    },
    {
        screen: 'Product Issuance',
        section: 'Tenure',
        label: 'Tenor from Deemed Date',
        variable: 'tenorFromDeemedDateOfAllotment',
        dataType: 'Integer',
        validation: 'Required',
        targetTable: 'Tbl_Product_Dates'
    },
    {
        screen: 'Product Issuance',
        section: 'Operational Details',
        label: 'Funds Settlement',
        variable: 'fundsSettlement',
        dataType: 'Enum',
        validation: 'Required',
        targetTable: 'Tbl_Product_Issuance',
        relationship: 'Static Enum: [Cheque, NEFT, RTGS]'
    },
    {
        screen: 'Product Issuance',
        section: 'Operational Details',
        label: 'Stub Date',
        variable: 'stubDate',
        dataType: 'Date',
        validation: 'Optional (NCD)',
        targetTable: 'Tbl_Product_Issuance',
        businessLogic: 'Applicable for NCD frequency adjustment.'
    },
    {
        screen: 'Product Issuance',
        section: 'Operational Details',
        label: 'RTA',
        variable: 'rta',
        dataType: 'String',
        validation: 'Required',
        targetTable: 'Tbl_Product_Issuance',
        relationship: 'Static List: [KFin Technologies, Link Intime]'
    },
    {
        screen: 'Product Issuance',
        section: 'Operational Details',
        label: 'Depository',
        variable: 'depository',
        dataType: 'String',
        validation: 'Required',
        targetTable: 'Tbl_Product_Issuance',
        relationship: 'Static Enum: [NSDLCDSL, CSDL]'
    },
    {
        screen: 'Product Issuance',
        section: 'Operational Details',
        label: 'Issue Mode',
        variable: 'issueMode',
        dataType: 'Enum',
        validation: 'Required',
        targetTable: 'Tbl_Product_Issuance',
        relationship: 'Static Enum: [Dematerialized, Physical]'
    },
    {
        screen: 'Product Issuance',
        section: 'Operational Details',
        label: 'Trading Mode',
        variable: 'tradingMode',
        dataType: 'Enum',
        validation: 'Required',
        targetTable: 'Tbl_Product_Issuance',
        relationship: 'Static Enum: [Dematerialized, Physical]'
    },
    // --- 4. Underlying Performance & Payouts ---
    {
        screen: 'Product Issuance',
        section: 'Performance',
        label: 'Initial Fixing Dates',
        variable: 'initialFixingDates',
        dataType: 'Text (Comma Separated)',
        validation: 'Optional',
        targetTable: 'Tbl_Product_Performance'
    },
    {
        screen: 'Product Issuance',
        section: 'Performance',
        label: 'Initial Fixing Description',
        variable: 'initialFixingLevelDescription',
        dataType: 'Text',
        validation: 'Optional',
        targetTable: 'Tbl_Product_Performance'
    },
    {
        screen: 'Product Issuance',
        section: 'Performance',
        label: 'Final Fixing Dates',
        variable: 'finalFixingDates',
        dataType: 'Text (Comma Separated)',
        validation: 'Optional',
        targetTable: 'Tbl_Product_Performance'
    },
    {
        screen: 'Product Issuance',
        section: 'Performance',
        label: 'Final Fixing Description',
        variable: 'finalFixingLevelDescription',
        dataType: 'Text',
        validation: 'Optional',
        targetTable: 'Tbl_Product_Performance'
    },
    {
        screen: 'Product Issuance',
        section: 'Payouts',
        label: 'Total BI (IRR)',
        variable: 'totalIRR',
        dataType: 'Decimal',
        validation: 'Optional',
        targetTable: 'Tbl_Product_Performance'
    },
    {
        screen: 'Product Issuance',
        section: 'Payouts',
        label: 'Participation Rate (%)',
        variable: 'participationRate',
        dataType: 'Decimal',
        validation: 'Optional',
        targetTable: 'Tbl_Product_Performance'
    },
    // --- 5. DTD/Rating ---
    {
        screen: 'Product Issuance',
        section: 'DTD/Rating',
        label: 'Debenture Trustee',
        variable: 'trusteeId',
        dataType: 'UUID',
        validation: 'Required',
        targetTable: 'Tbl_Product_Ratings',
        relationship: 'Foreign Key: Tbl_Master_Trustee(ID)'
    },
    {
        screen: 'Product Issuance',
        section: 'Ratings',
        label: 'Rating Agency',
        variable: 'ratingAgency',
        dataType: 'UUID',
        validation: 'Required',
        targetTable: 'Tbl_Product_Ratings',
        relationship: 'Foreign Key: Tbl_Master_RatingAgency(ID)'
    },
    {
        screen: 'Product Issuance',
        section: 'Ratings',
        label: 'Rating Value',
        variable: 'rating',
        dataType: 'String',
        validation: 'Optional',
        targetTable: 'Tbl_Product_Ratings'
    },
    {
        screen: 'Product Issuance',
        section: 'Ratings',
        label: 'Available Rating Limit',
        variable: 'availableRatingLimit',
        dataType: 'Decimal',
        validation: 'Optional',
        targetTable: 'Tbl_Product_Ratings'
    },
    {
        screen: 'Product Issuance',
        section: 'DTD/Rating',
        label: 'Dual Rating',
        variable: 'dualRating',
        dataType: 'Boolean',
        validation: 'Optional',
        targetTable: 'Tbl_Product_Ratings'
    },
    {
        screen: 'Product Issuance',
        section: 'DTD/Rating',
        label: 'Accrual Date',
        variable: 'accrualDate',
        dataType: 'Date',
        validation: 'Required (Cashflow)',
        targetTable: 'Tbl_Product_Cashflow',
        businessLogic: 'Renamed from Calculation Date.'
    },
    // --- 6. Commission & Charges ---
    {
        screen: 'Product Issuance',
        section: 'Commission',
        label: 'TPA Remarks',
        variable: 'tpaRemarks',
        dataType: 'String',
        validation: 'Optional',
        targetTable: 'Tbl_Product_Charges'
    },
    {
        screen: 'Product Issuance',
        section: 'Commission',
        label: 'Placement Charges',
        variable: 'placementCharges',
        dataType: 'String',
        validation: 'Optional',
        targetTable: 'Tbl_Product_Charges'
    },
    {
        screen: 'Product Issuance',
        section: 'Commission',
        label: 'Placement Charges Entity',
        variable: 'placementChargesEntity',
        dataType: 'String',
        validation: 'Optional',
        targetTable: 'Tbl_Product_Charges'
    },
    {
        screen: 'Product Issuance',
        section: 'Commission',
        label: 'Mode of Execution',
        variable: 'modeOfExecution',
        dataType: 'Enum',
        validation: 'Required',
        targetTable: 'Tbl_Product_Charges',
        relationship: 'Static Enum: [PMS, Direct]',
        businessLogic: 'Removed Internal/External options.'
    },
    {
        screen: 'Product Issuance',
        section: 'Commission',
        label: 'Trailer Commission (%)',
        variable: 'trailerCommission',
        dataType: 'Decimal',
        validation: 'Optional',
        targetTable: 'Tbl_Product_Charges'
    },
    {
        screen: 'Product Issuance',
        section: 'Commission',
        label: 'Inbuilt Charges',
        variable: 'inbuiltCharges',
        dataType: 'Decimal',
        validation: 'Optional',
        targetTable: 'Tbl_Product_Charges'
    },
    // --- 7. Trade Screen ---
    {
        screen: 'Trade',
        section: 'Risk Report',
        label: 'Legal Risk',
        variable: 'riskData.legalRisk',
        dataType: 'String',
        validation: 'Required',
        targetTable: 'Tbl_Product_Trade_Risk',
        businessLogic: 'Input from Risk Report Checklist'
    },
    {
        screen: 'Trade',
        section: 'Risk Report',
        label: 'Product Description',
        variable: 'riskData.productDescription',
        dataType: 'String',
        validation: 'Required',
        targetTable: 'Tbl_Product_Trade_Risk'
    },
    {
        screen: 'Trade',
        section: 'Risk Report',
        label: 'Pricing Approval',
        variable: 'riskData.pricingApproval',
        dataType: 'String',
        validation: 'Required',
        targetTable: 'Tbl_Product_Trade_Risk'
    },
    {
        screen: 'Trade',
        section: 'Risk Report',
        label: 'IV (%)',
        variable: 'riskData.iv',
        dataType: 'Decimal',
        validation: 'Required',
        targetTable: 'Tbl_Product_Trade_Risk'
    },
    {
        screen: 'Trade',
        section: 'Risk Report',
        label: 'Rfr (%)',
        variable: 'riskData.rfr',
        dataType: 'Decimal',
        validation: 'Required',
        targetTable: 'Tbl_Product_Trade_Risk'
    },
    {
        screen: 'Trade',
        section: 'Risk Report',
        label: 'Low Risk Return (%)',
        variable: 'riskData.lowRiskReturn',
        dataType: 'Decimal',
        validation: 'Required',
        targetTable: 'Tbl_Product_Trade_Risk'
    },
    {
        screen: 'Trade',
        section: 'Pricing Parameters',
        label: 'Pricing Parameters Config',
        variable: 'pricingParams',
        dataType: 'JSON Array',
        validation: 'Optional',
        targetTable: 'Tbl_Product_Trade_Pricing',
        businessLogic: 'Stores [{name, value}] key-value pairs'
    },
    {
        screen: 'Trade',
        section: 'Position Parameters',
        label: 'Position Parameters Config',
        variable: 'positionParams',
        dataType: 'JSON Array',
        validation: 'Optional',
        targetTable: 'Tbl_Product_Trade_Positions',
        businessLogic: 'Stores detailed trade position rows'
    }
];

export const STATIC_TECH_REQUIREMENTS = [
    { Category: 'Frontend', Technology: 'React 18', Description: 'Component-based UI library' },
    { Category: 'Language', Technology: 'TypeScript', Description: 'Statically typed JavaScript for type safety' },
    { Category: 'Build Tool', Technology: 'Vite', Description: 'Next-generation frontend tooling' },
    { Category: 'Styling', Technology: 'Tailwind CSS', Description: 'Utility-first CSS framework' },
    { Category: 'State Management', Technology: 'React Context API', Description: 'Global state handling for Auth/Theme' },
    { Category: 'File Export', Technology: 'SheetJS (xlsx) + docx', Description: 'Client-side file generation' },
    { Category: 'Master Feature', Technology: 'Record Duplication', Description: 'Plus icon feature for Distributor & Client masters to pre-fill creation forms.' }
];
