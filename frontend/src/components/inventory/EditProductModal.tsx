"use client";

import React, { useState, useEffect } from 'react';
import { X, Save, Package, DollarSign, Tag, Barcode as BarcodeIcon, Layers } from 'lucide-react';
import axios from 'axios';

interface Product {
    _id: string;
    name: string;
    barcode: string;
    sku?: string;
    sellingPrice: number;
    costPrice: number;
    category: string;
    stockQuantity: number;
}

interface EditProductModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
    product: Product | null;
}

export const EditProductModal: React.FC<EditProductModalProps> = ({ isOpen, onClose, onSuccess, product }) => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({
        name: '',
        barcode: '',
        sku: '',
        sellingPrice: '',
        costPrice: '',
        category: 'General',
        stockQuantity: '0'
    });

    useEffect(() => {
        if (product) {
            setFormData({
                name: product.name || '',
                barcode: product.barcode || '',
                sku: product.sku || '',
                sellingPrice: product.sellingPrice?.toString() || '',
                costPrice: product.costPrice?.toString() || '',
                category: product.category || 'General',
                stockQuantity: product.stockQuantity?.toString() || '0'
            });
        }
    }, [product]);

    if (!isOpen || !product) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await axios.put(`http://127.0.0.1:5000/api/products/${product._id}`, {
                ...formData,
                sellingPrice: parseFloat(formData.sellingPrice),
                costPrice: parseFloat(formData.costPrice),
                stockQuantity: parseInt(formData.stockQuantity)
            });
            onSuccess();
            onClose();
        } catch (err: unknown) {
            if (axios.isAxiosError(err)) {
                console.error('Update Error:', err.response?.data);
                setError(err.response?.data?.message || 'Failed to update product');
            } else {
                console.error('Update Error:', err);
                setError('An unexpected error occurred');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
                {/* Header */}
                <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                    <div className="flex items-center gap-2">
                        <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                            <Package size={20} />
                        </div>
                        <h2 className="text-xl font-bold text-gray-900">Edit Product</h2>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
                        <X size={20} className="text-gray-500" />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    {error && (
                        <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100 font-medium">
                            {error}
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Name */}
                        <div className="md:col-span-2">
                            <label className="block text-sm font-bold text-gray-700 mb-2">Product Name</label>
                            <div className="relative">
                                <Tag className="absolute left-3 top-3 text-gray-400" size={18} />
                                <input
                                    required
                                    type="text"
                                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                                    placeholder="e.g., Organic Bananas"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                        </div>

                        {/* Barcode */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Barcode</label>
                            <div className="relative">
                                <BarcodeIcon className="absolute left-3 top-3 text-gray-400" size={18} />
                                <input
                                    required
                                    type="text"
                                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                                    value={formData.barcode}
                                    onChange={(e) => setFormData({ ...formData, barcode: e.target.value })}
                                />
                            </div>
                        </div>

                        {/* SKU */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">SKU</label>
                            <div className="relative">
                                <Package className="absolute left-3 top-3 text-gray-400" size={18} />
                                <input
                                    type="text"
                                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                                    value={formData.sku}
                                    onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                                />
                            </div>
                        </div>

                        {/* Category */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Category</label>
                            <div className="relative">
                                <Layers className="absolute left-3 top-3 text-gray-400" size={18} />
                                <select
                                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium appearance-none"
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                >
                                    <option value="General">General</option>
                                    <option value="Fruits">Fruits</option>
                                    <option value="Vegetables">Vegetables</option>
                                    <option value="Dairy">Dairy</option>
                                    <option value="Beverages">Beverages</option>
                                    <option value="Bakery">Bakery</option>
                                    <option value="Qalabka Korontada">Qalabka Korontada</option>
                                </select>
                            </div>
                        </div>

                        {/* Cost Price */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Cost Price</label>
                            <div className="relative">
                                <DollarSign className="absolute left-3 top-3 text-gray-400" size={18} />
                                <input
                                    required
                                    type="number"
                                    step="0.01"
                                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                                    value={formData.costPrice}
                                    onChange={(e) => setFormData({ ...formData, costPrice: e.target.value })}
                                />
                            </div>
                        </div>

                        {/* Selling Price */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Selling Price</label>
                            <div className="relative">
                                <DollarSign className="absolute left-3 top-3 text-gray-400" size={18} />
                                <input
                                    required
                                    type="number"
                                    step="0.01"
                                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                                    value={formData.sellingPrice}
                                    onChange={(e) => setFormData({ ...formData, sellingPrice: e.target.value })}
                                />
                            </div>
                        </div>

                        {/* Stock Quantity */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Stock Quantity</label>
                            <div className="relative">
                                <Package className="absolute left-3 top-3 text-gray-400" size={18} />
                                <input
                                    required
                                    type="number"
                                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                                    value={formData.stockQuantity}
                                    onChange={(e) => setFormData({ ...formData, stockQuantity: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="flex gap-3 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 px-4 py-3 border border-gray-200 text-gray-600 rounded-xl font-bold hover:bg-gray-50 transition-all"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-xl font-bold transition-all shadow-lg shadow-blue-200 disabled:opacity-50"
                        >
                            {loading ? 'Updating...' : (
                                <>
                                    <Save size={18} />
                                    Update Product
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
