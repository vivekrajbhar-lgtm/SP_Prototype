import React from 'react';
import {
    LayoutDashboard,
    Database,
    ShieldCheck,
    Box,
    Rocket,
    FileText,
    DollarSign,
    BarChart3,
    Mail,
    RefreshCw,
    Users,
    TrendingUp,
    Upload,
    ScrollText
} from 'lucide-react';

export interface NavItemConfig {
    icon?: React.ElementType;
    label: string;
    view?: string;
    children?: NavItemConfig[];
}

export const navItems: NavItemConfig[] = [
    { icon: LayoutDashboard, label: 'Dashboard', view: 'DASHBOARD' },
    {
        icon: Database,
        label: 'Masters',
        children: [
            { label: 'Issuer', view: 'MASTERS_ISSUER' },
            { label: 'Approver Master', view: 'MASTERS_APPROVER' },
            { label: 'Distributor', view: 'MASTERS_DISTRIBUTOR' },
            { label: 'Debenture Trustee', view: 'MASTERS_DEBENTURE_TRUSTEE' },
            { label: 'Rating Master', view: 'MASTERS_RATING_MASTER' },
            { label: 'Registrar', view: 'MASTERS_REGISTRAR' },
            { label: 'Securities', view: 'MASTERS_SECURITIES' },
            { label: 'Referral Rate', view: 'MASTERS_REFERRAL_RATE' },
            { label: 'Client', view: 'MASTERS_CLIENT' },
            { label: 'Trade Calendar', view: 'MASTERS_TRADE_CALENDAR' },
            { label: 'Fixing Level', view: 'MASTERS_FIXING_LEVEL' },
            { label: 'Holiday Calendar', view: 'MASTERS_HOLIDAY_CALENDAR' },
            { label: 'ISIN Mapping', view: 'MASTERS_ISIN_MAPPING' },
            { label: 'Floor And Ceiling Rate', view: 'MASTERS_FLOOR_AND_CEILING_RATE' }
        ]
    },
    { icon: ShieldCheck, label: 'Limit Management', view: 'LIMITS' },
    {
        icon: Box,
        label: 'Product creation',
        children: [
            { label: 'Primary Issuance', view: 'PRIMARY_ISSUANCE' },
            { label: 'Further Issuance', view: 'FURTHER_ISSUANCE' },
            { label: 'Product Search', view: 'ISSUANCE_ACCEPTANCE' }
        ]
    },
    { icon: RefreshCw, label: 'Pending Approvals', view: 'PRODUCT_APPROVAL' },
    {
        icon: Rocket,
        label: 'Launch',
        children: [
            { label: 'Designation', view: 'LAUNCH_DESIGNATION' },
            { label: 'Digital Certificate', view: 'LAUNCH_DIGITAL_CERTIFICATE' },
            { label: 'Additional Document Upload Details', view: 'LAUNCH_ADD_DOC_UPLOAD' },
            { label: 'Launch Termsheet', view: 'LAUNCH_TERMSHEET' },
            { label: 'Subscription', view: 'LAUNCH_SUBSCRIPTION' },
            { label: 'Allotment', view: 'LAUNCH_ALLOTMENT' },
            { label: 'Listing', view: 'LAUNCH_LISTING' },
            { label: 'Welcome Letter', view: 'LAUNCH_WELCOME_LETTER' },
            { label: 'Option Type Field Mapping', view: 'LAUNCH_OPTION_TYPE_MAPPING' },
            { label: 'Valuation Agency Mapper', view: 'LAUNCH_VALUATION_AGENCY_MAPPER' },
            { label: 'Valuation Agency', view: 'LAUNCH_VALUATION_AGENCY' },
            { label: 'ClientRefund', view: 'LAUNCH_CLIENT_REFUND' }
        ]
    },
    {
        icon: FileText,
        label: 'Documents',
        children: [
            { label: 'Download', view: 'DOCUMENTS_DOWNLOAD' }
        ]
    },

    {
        icon: BarChart3,
        label: 'Reports',
        children: [
            { label: 'Reports', view: 'REPORTS_VIEW' }
        ]
    },
    {
        icon: Mail,
        label: 'Letters',
        children: [
            { label: 'Download Letter', view: 'LETTERS' }
        ]
    },

    {
        icon: BarChart3,
        label: 'CouponMonitor',
        children: [
            { label: 'Coupon Entry', view: 'COUPON_ENTRY' },
            { label: 'Coupon Search', view: 'COUPON_SEARCH' }
        ]
    },

    {
        icon: Upload,
        label: 'Term Sheet Upload',
        children: [
            { label: 'Termsheet Upload', view: 'TERM_SHEET_UPLOAD_VIEW' },
            { label: 'GID', view: 'TERM_SHEET_GID' }
        ]
    },

];

export const flattenNavItems = (items: NavItemConfig[], parentLabel?: string): { label: string; view: string; parent?: string }[] => {
    let flat: { label: string; view: string; parent?: string }[] = [];

    items.forEach(item => {
        // Add the item itself if it has a view
        if (item.view) {
            flat.push({ label: item.label, view: item.view, parent: parentLabel });
        }

        // Recursively flatten children
        if (item.children && item.children.length > 0) {
            const childFlat = flattenNavItems(item.children, item.label);
            flat = flat.concat(childFlat);
        }
    });

    return flat;
};
