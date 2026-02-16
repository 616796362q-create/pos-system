"use client";

import React from 'react';
import { useCart } from '@/context/CartContext';
import { Trash2, Plus, Minus, ShoppingCart } from 'lucide-react';

export const CartSidebar = () => {
    const { cart, updateQuantity, total, subtotal, tax, clearCart } = useCart();

    return (
        <div className="flex flex-col h-full bg-white border-l border-gray-200 shadow-xl w-96">
            {/* Header */}
            <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
                <div className="flex items-center gap-2">
                    <ShoppingCart className="text-blue-600" size={20} />
                    <h2 className="font-bold text-lg text-gray-800">Current Order</h2>
                </div>
                <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                    {cart.reduce((acc, item) => acc + item.quantity, 0)} items
                </span>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {cart.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-gray-400">
                        <ShoppingCart size={48} className="mb-2 opacity-50" />
                        <p>Cart is empty</p>
                    </div>
                ) : (
                    cart.map((item) => (
                        <div key={item._id} className="flex justify-between items-start bg-gray-50 p-3 rounded-lg border border-gray-100">
                            <div className="flex-1">
                                <h4 className="font-medium text-gray-800 line-clamp-1">{item.name}</h4>
                                <div className="text-sm text-gray-500">${item.price.toFixed(2)} x {item.quantity}</div>
                            </div>
                            <div className="flex flex-col items-end gap-2">
                                <div className="font-bold text-gray-800">${(item.price * item.quantity).toFixed(2)}</div>
                                <div className="flex items-center gap-2 bg-white rounded-md border border-gray-200 shadow-sm p-1">
                                    <button
                                        onClick={() => updateQuantity(item._id, item.quantity - 1)}
                                        className="p-1 hover:bg-gray-100 rounded text-gray-600"
                                    >
                                        <Minus size={14} />
                                    </button>
                                    <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                                    <button
                                        onClick={() => updateQuantity(item._id, item.quantity + 1)}
                                        className="p-1 hover:bg-gray-100 rounded text-gray-600"
                                    >
                                        <Plus size={14} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Footer / Totals */}
            <div className="p-4 bg-gray-50 border-t border-gray-200">
                <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-gray-600 text-sm">
                        <span>Subtotal</span>
                        <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-600 text-sm">
                        <span>Tax (0%)</span>
                        <span>${tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-900 font-bold text-xl pt-2 border-t border-gray-200">
                        <span>Total</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <button
                        onClick={clearCart}
                        className="px-4 py-3 border border-red-200 text-red-600 rounded-lg hover:bg-red-50 font-medium transition-colors flex items-center justify-center gap-2"
                        disabled={cart.length === 0}
                    >
                        <Trash2 size={18} /> Cancel
                    </button>
                    <button
                        className="px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-bold shadow-lg shadow-blue-200 transition-all transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={cart.length === 0}
                        onClick={() => alert('Proceeding to Payment...')}
                    >
                        Pay Now
                    </button>
                </div>
            </div>
        </div>
    );
};
