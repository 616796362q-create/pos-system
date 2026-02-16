"use client";

import React, { useState } from 'react';
import { Search, Package, Tag } from 'lucide-react';

interface Product {
    _id: string;
    name: string;
    price: number;
    stock: number;
    barcode: string;
    image?: string;
    category?: string;
}

interface ProductGridProps {
    products: Product[];
    onAddToCart: (product: Product) => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({ products, onAddToCart }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string>('All');

    // Extract unique categories
    const categories = ['All', ...Array.from(new Set(products.map(p => p.category || 'General')))];

    const filteredProducts = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.barcode.includes(searchTerm);
        const matchesCategory = selectedCategory === 'All' || (product.category || 'General') === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="flex flex-col h-full bg-[#f8fafc] rounded-3xl overflow-hidden shadow-sm border border-slate-200">
            {/* Search & Filter Header */}
            <div className="p-4 bg-white border-b border-slate-100 flex flex-col gap-4">
                <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                    <input
                        type="text"
                        placeholder="Search products..."
                        className="w-full pl-12 pr-4 py-3 rounded-xl bg-slate-50 border-none focus:ring-2 focus:ring-blue-500/20 text-slate-700 font-medium transition-all"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                {/* Categories - Horizontal Scroll */}
                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${selectedCategory === cat
                                    ? 'bg-blue-600 text-white shadow-md shadow-blue-200'
                                    : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Grid Content */}
            <div className="flex-1 overflow-y-auto p-4">
                {filteredProducts.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-slate-400 opacity-60">
                        <Package size={48} className="mb-2" />
                        <p className="font-bold">No products found</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                        {filteredProducts.map(product => (
                            <button
                                key={product._id}
                                onClick={() => onAddToCart(product)}
                                className="group bg-white p-3 rounded-2xl border border-slate-100 hover:border-blue-500/30 hover:shadow-lg hover:shadow-blue-500/5 transition-all text-left flex flex-col h-[140px] relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <div className="bg-blue-500 text-white p-1 rounded-full">
                                        <Tag size={12} />
                                    </div>
                                </div>

                                <div className="flex-1">
                                    <h3 className="font-bold text-slate-700 text-sm leading-tight line-clamp-2 mb-1">
                                        {product.name}
                                    </h3>
                                    <p className="text-[10px] text-slate-400 font-mono">{product.barcode}</p>
                                </div>

                                <div className="mt-auto flex justify-between items-end">
                                    <div>
                                        <p className="text-[10px] text-slate-400 uppercase font-bold">Price</p>
                                        <p className="text-lg font-black text-slate-900">${product.price.toFixed(2)}</p>
                                    </div>
                                    <div className={`text-[10px] font-bold px-2 py-1 rounded-md ${product.stock > 10 ? 'bg-green-100 text-green-700' :
                                            product.stock > 0 ? 'bg-amber-100 text-amber-700' :
                                                'bg-red-100 text-red-700'
                                        }`}>
                                        {product.stock} left
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};
