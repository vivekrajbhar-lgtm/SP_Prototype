import { distributorFields, channelFields, trusteeFields, ratingAgencyFields, assetFields, scripFields, securityOptionFields, indexAgreementFields, resolutionFields, FieldConfig } from '../masters/MastersDashboard';
import { PRODUCT_ISSUANCE_MAPPINGS, SOWField, STATIC_TECH_REQUIREMENTS, WORKFLOW_RULES } from './SOWMappings';

export const SOWDataService = {
    getCombinedSOWData: (): SOWField[] => {
        const masterData = getMastersMetadata();
        return [...PRODUCT_ISSUANCE_MAPPINGS, ...masterData];
    },

    getTechStack: () => {
        return STATIC_TECH_REQUIREMENTS;
    },

    getWorkflowRules: () => {
        return WORKFLOW_RULES;
    }
};

// Helper: Convert MastersDashboard FieldConfig[] to SOWField[]
const convertConfigToSOW = (screenName: string, tableName: string, config: any[]): SOWField[] => {
    return config.map(field => {
        let relationship = '';
        if (field.type === 'select') {
            if (field.options) {
                relationship = `Static List: [${field.options.slice(0, 3).join(', ')}...]`;
            } else {
                relationship = `Foreign Key Lookup (Dynamic) from ${tableName.replace('Tbl_', 'Ref_')}`;
            }
        }

        return {
            screen: screenName,
            section: 'General Info',
            label: field.label,
            variable: field.name,
            dataType: field.type,
            validation: field.required ? 'Required' : 'Optional',
            targetTable: tableName,
            relationship: relationship || undefined,
            businessLogic: field.name === 'code' ? 'Auto-generated sequence' : 'User Input'
        };
    });
};

const getMastersMetadata = (): SOWField[] => {
    const allMasters: SOWField[] = [];

    allMasters.push(...convertConfigToSOW('Master - Distributor', 'Tbl_Master_Distributor', distributorFields));
    allMasters.push(...convertConfigToSOW('Master - Channel', 'Tbl_Master_Channel', channelFields));
    allMasters.push(...convertConfigToSOW('Master - Trustee', 'Tbl_Master_Trustee', trusteeFields));
    allMasters.push(...convertConfigToSOW('Master - Rating Agency', 'Tbl_Master_RatingAgency', ratingAgencyFields));
    allMasters.push(...convertConfigToSOW('Master - Underlying Asset', 'Tbl_Master_UnderlyingAsset', assetFields));
    allMasters.push(...convertConfigToSOW('Master - Scrip', 'Tbl_Master_Scrip', scripFields));
    allMasters.push(...convertConfigToSOW('Master - Security Options', 'Tbl_Master_SecurityOptions', securityOptionFields));
    allMasters.push(...convertConfigToSOW('Master - Index Agreement', 'Tbl_Master_IndexAgreement', indexAgreementFields));
    allMasters.push(...convertConfigToSOW('Master - Resolution', 'Tbl_Master_Resolution', resolutionFields));

    return allMasters;
};
