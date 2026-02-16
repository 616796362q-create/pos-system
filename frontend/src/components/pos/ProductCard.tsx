"use client";

import React from 'react';
import { Product, useCart } from '@/context/CartContext';
import { Plus, Package } from 'lucide-react';

interface ProductCardProps {
    product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    const { addToCart } = useCart();

    const isLowStock = product.stock <= 5;
    const isOutOfStock = product.stock === 0;

    return (
        <div
            className="group relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col p-3 overflow-hidden"
            onClick={() => !isOutOfStock && addToCart(product)}
        >
            {/* Status Badge */}
            <div className="absolute top-2 right-2 z-10">
                {isOutOfStock ? (
                    <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">OUT OF STOCK</span>
                ) : isLowStock ? (
                    <span className="bg-orange-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">LOW STOCK</span>
                ) : null}
            </div>

            {/* Visual Icon / Image Placeholder */}
            <div className={`h-28 ${isOutOfStock ? 'bg-gray-100' : 'bg-slate-50 group-hover:bg-blue-50'} rounded-xl mb-3 flex items-center justify-center text-slate-300 group-hover:text-blue-200 transition-colors`}>
                <Package size={40} strokeWidth={1.5} />
            </div>

            <div className="flex-1">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">SKU: {product.barcode}</p>
                <h3 className="font-bold text-gray-900 line-clamp-2 leading-tight mb-2 group-hover:text-blue-700 transition-colors">{product.name}</h3>
            </div>

            <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-50">
                <div className="flex flex-col">
                    <span className="text-sm font-bold text-gray-900">${product.price.toFixed(2)}</span>
                    <span className="text-[10px] text-gray-400">Available: {product.stock}</span>
                </div>

                <button
                    className={`p-2 rounded-xl transition-all ${isOutOfStock
                            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                            : 'bg-slate-900 text-white hover:bg-blue-600 shadow-sm hover:shadow-blue-200'
                        }`}
                    onClick={(e) => {
                        e.stopPropagation();
                        if (!isOutOfStock) addToCart(product);
                    }}
                    disabled={isOutOfStock}
                >
                    <Plus size={18} />
                </button>
            </div>
        </div>
    );
};
