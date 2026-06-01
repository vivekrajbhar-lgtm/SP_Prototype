

import React, { useState, useCallback } from 'react';
import { Product, Issuer, Trustee, UnderlyingAsset, ProductType, ProductStatus } from '../../types';
import { generateProductName } from '../../services/geminiService';
import { PlusIcon, SparklesIcon } from '../icons';

interface ProductCreationProps {
    products: Product[];
    setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
    issuers: Issuer[];
    trustees: Trustee[];
    assets: UnderlyingAsset[];
}

const ProductCreation: React.FC<ProductCreationProps> = ({ products, setProducts, issuers, trustees, assets }) => {
    const [newProduct, setNewProduct] = useState<Partial<Product>>({
        // capitalProtection: true,
        type: ProductType.NCD,
        tenure: 3,
        status: ProductStatus.DRAFT,
    });
    const [isGeneratingName, setIsGeneratingName] = useState(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        const isCheckbox = type === 'checkbox';
        const checked = (e.target as HTMLInputElement).checked;
        setNewProduct(prev => ({ ...prev, [name]: isCheckbox ? checked : value }));
    };

    const handleGenerateName = useCallback(async () => {
        if (!newProduct.issuerId || !newProduct.assetId || !newProduct.type || !newProduct.tenure) {
            alert("Please select Issuer, Asset, Type, and Tenure first.");
            return;
        }
        
        const selectedIssuer = issuers.find(i => i.id === newProduct.issuerId);
        const selectedAsset = assets.find(a => a.id === newProduct.assetId);

        if (selectedIssuer && selectedAsset) {
            setIsGeneratingName(true);
            try {
                // This call is now incorrect as generateProductName is removed
                // const name = await generateProductName(selectedIssuer, selectedAsset, newProduct.type, newProduct.tenure);
                // setNewProduct(prev => ({ ...prev, name }));
            } catch (error) {
                console.error(error);
            } finally {
                setIsGeneratingName(false);
            }
        }
    }, [newProduct, issuers, assets]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const fullProduct: Product = {
            id: `P${String(products.length + 1).padStart(3, '0')}`,
            ...newProduct
        } as Product;
        // setProducts(prev => [...prev, fullProduct]);
        setNewProduct({ type: ProductType.NCD, tenure: 3, status: ProductStatus.DRAFT });
    };

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Product Creation (DEPRECATED)</h1>
        </div>
    );
};

export default ProductCreation;