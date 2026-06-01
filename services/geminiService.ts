
import { GoogleGenAI } from "@google/genai";
import type { Product, Issuer, UnderlyingAsset } from '../types';

if (!process.env.API_KEY) {
  console.warn("API_KEY environment variable not set. AI features will be disabled.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export const generateProductName = async (
    issuer: Issuer,
    asset: UnderlyingAsset,
    productType: string,
    tenure: number
): Promise<string> => {
    if (!process.env.API_KEY) {
        // FIX: Changed asset.code to asset.assetCode
        return `${issuer.name.toUpperCase().split(' ').join('')}_${asset.assetCode}_${productType}_${tenure}Y_SP001`;
    }
    try {
        const prompt = `Generate a structured product name. The format is ISSUER_ASSETCODE_PRODUCTTYPE_TENURE_UNIQUEID.
        - Issuer: ${issuer.name}
        // FIX: Changed asset.code to asset.assetCode
        - Asset Code: ${asset.assetCode}
        - Product Type: ${productType}
        - Tenure: ${tenure} years
        Generate one name only. Example: NUVAWEALTH_NIFTY50_ELD_3Y_CP001`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });

        return response.text.trim();
    } catch (error) {
        console.error("Error generating product name:", error);
        // FIX: Changed asset.code to asset.assetCode
        return `${issuer.name.toUpperCase()}_${asset.assetCode}_${productType}_${tenure}Y_ERROR`;
    }
};

export const generateRiskSummary = async (products: Product[], limits: any): Promise<string> => {
    if (!process.env.API_KEY) {
        return "API key not configured. Cannot generate risk summary.";
    }
    try {
        const prompt = `
        Analyze the following structured products data and limits to provide a concise risk summary for a financial manager.
        Highlight key areas of concern such as expiring resolutions, nearing limits, and concentration risks.

        Current Date: ${new Date().toLocaleDateString()}

        Products Data:
        ${JSON.stringify(products, null, 2)}

        Limits Data:
        ${JSON.stringify(limits, null, 2)}

        Generate a bulleted list of actionable insights and potential risks.
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        
        return response.text;
    } catch (error) {
        console.error("Error generating risk summary:", error);
        return "Failed to generate risk summary due to an API error.";
    }
};