"use client";

import React, { useState, useEffect } from 'react';

import { AddProductModal } from '@/components/inventory/AddProductModal';
import { EditProductModal } from '@/components/inventory/EditProductModal';
import axios from 'axios';
import {
    Package,
    Plus,
    Search,
    Filter,
    MoreVertical,
    Edit,
    Trash2,
    AlertTriangle,
    ArrowUpDown,
    Loader2
} from 'lucide-react';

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

export default function InventoryPage() {
    const [searchTerm, setSearchTerm] = useState('');
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [dbStatus, setDbStatus] = useState<'online' | 'offline' | 'error'>('online');

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000';
            const res = await axios.get(`${API_URL}/api/products`);
            setProducts(res.data.products || []);
            setDbStatus(res.data.dbStatus || 'online');
        } catch (error) {
            console.error('Error fetching products:', error);
            setDbStatus('error');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const filteredItems = products.filter(item =>
        (item.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (item.barcode || '').toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleDelete = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            try {
                const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
                await axios.delete(`${API_URL}/api/products/${id}`);
                fetchProducts();
            } catch (error) {
                alert('Failed to delete product');
            }
        }
    };

    return (
        <div className="flex flex-col gap-6 max-w-[1600px] mx-auto">
            {/* Clean Background - No Mesh */}

            {/* Database Warning */}
            {dbStatus === 'offline' && (
                <div className="bg-amber-50/90 backdrop-blur-sm border border-amber-200 p-4 rounded-xl flex items-center gap-4 animate-pulse shadow-lg">
                    <div className="bg-amber-100 p-2 rounded-lg text-amber-600">
                        <AlertTriangle size={24} />
                    </div>
                    <div>
                        <h3 className="font-bold text-amber-900">Database Offline (Temporary Mode)</h3>
                        <p className="text-amber-700 text-sm">Xogta aad hadda galiso waxay ku kaydsantahay Memory-ga. Haddii aad server-ka damiso waa ay baxaysaa.</p>
                    </div>
                </div>
            )}

            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black text-gray-900 tracking-tight">Inventory Management</h1>
                    <p className="text-gray-500 font-medium">Manage your products, stock levels, and pricing.</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl transition-all shadow-lg shadow-blue-600/30 font-bold hover:scale-105 active:scale-95"
                >
                    <Plus size={20} strokeWidth={3} />
                    <span>Add New Product</span>
                </button>
            </div>

            {/* Filters & Search */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search by name or barcode..."
                        className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium  text-sm"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-600 transition-all font-medium text-sm">
                        <Filter size={16} />
                        <span>Filters</span>
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-600 transition-all font-medium text-sm">
                        <ArrowUpDown size={16} />
                        <span>Sort</span>
                    </button>
                </div>
            </div>

            {/* Inventory Table */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden min-h-[400px]">
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20 text-slate-400 gap-2">
                        <Loader2 className="animate-spin text-blue-500" size={32} />
                        <p className="font-medium text-sm">Loading inventory...</p>
                    </div>
                ) : filteredItems.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                        <Package size={48} className="mb-2 opacity-50" />
                        <p className="font-medium">No products found</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr>
                                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50">Product</th>
                                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50">Category</th>
                                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50">Barcode</th>
                                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50">Price</th>
                                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50">Stock</th>
                                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50">Status</th>
                                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {filteredItems.map((item) => {
                                    const isLowStock = item.stockQuantity <= 5 && item.stockQuantity > 0;
                                    const isOutOfStock = item.stockQuantity === 0;

                                    return (
                                        <tr key={item._id} className="hover:bg-blue-50/30 transition-colors group">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 bg-white border border-gray-100 rounded-xl flex items-center justify-center text-blue-500 shadow-sm">
                                                        <Package size={20} strokeWidth={2} />
                                                    </div>
                                                    <span className="text-gray-900 font-bold">{item.name}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-gray-500 text-sm font-medium">{item.category}</td>
                                            <td className="px-6 py-4">
                                                <div className="flex flex-col">
                                                    <span className="text-gray-400 text-[10px] font-bold tracking-wider uppercase">Barcode: {item.barcode}</span>
                                                    {item.sku && <span className="text-blue-400 text-[10px] font-bold tracking-wider uppercase">SKU: {item.sku}</span>}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-gray-900 font-black">${(item.sellingPrice || 0).toFixed(2)}</td>
                                            <td className="px-6 py-4">
                                                <span className={`text-sm font-bold ${isLowStock ? 'text-orange-600' : isOutOfStock ? 'text-red-600' : 'text-emerald-600'}`}>
                                                    {item.stockQuantity} units
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wide border ${isOutOfStock ? 'bg-red-50 text-red-600 border-red-100' :
                                                    isLowStock ? 'bg-orange-50 text-orange-600 border-orange-100' :
                                                        'bg-emerald-50 text-emerald-600 border-emerald-100'
                                                    }`}>
                                                    {isOutOfStock ? 'Out of Stock' : isLowStock ? 'Low Stock' : 'In Stock'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button
                                                        onClick={() => {
                                                            setSelectedProduct(item);
                                                            setIsEditModalOpen(true);
                                                        }}
                                                        className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                                                    >
                                                        <Edit size={16} />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(item._id)}
                                                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            <AddProductModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSuccess={fetchProducts}
            />

            <EditProductModal
                isOpen={isEditModalOpen}
                onClose={() => {
                    setIsEditModalOpen(false);
                    setSelectedProduct(null);
                }}
                onSuccess={fetchProducts}
                product={selectedProduct}
            />
        </div>
    );
}
