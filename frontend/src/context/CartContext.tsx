"use client";

import React, { createContext, useContext, useState } from 'react';

export interface Product {
    _id: string;
    name: string;
    price: number; // sellingPrice
    barcode: string;
    stock: number; // stockQuantity
}

export interface CartItem extends Product {
    quantity: number;
}

interface CartContextType {
    cart: CartItem[];
    addToCart: (product: Product) => void;
    removeFromCart: (productId: string) => void;
    updateQuantity: (productId: string, quantity: number) => void;
    updateItem: (productId: string, updates: Partial<CartItem>) => void;
    clearCart: () => void;
    total: number;
    subtotal: number;
    tax: number;
    selectedItemId: string | null;
    setSelectedItemId: (id: string | null) => void;
    dbStatus: 'online' | 'offline' | 'error';
    setDbStatus: (status: 'online' | 'offline' | 'error') => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
    const [dbStatus, setDbStatus] = useState<'online' | 'offline' | 'error'>('online');

    // Calculate totals
    const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const taxRate = 0.05; // 5% VAT as requested
    const tax = subtotal * taxRate;
    const total = subtotal + tax;

    const addToCart = (product: Product) => {
        setCart((prevCart) => {
            const existingItem = prevCart.find((item) => item._id === product._id);
            if (existingItem) {
                setSelectedItemId(product._id);
                return prevCart.map((item) =>
                    item._id === product._id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            setSelectedItemId(product._id);
            return [...prevCart, { ...product, quantity: 1 }];
        });
    };

    const removeFromCart = (productId: string) => {
        setCart((prevCart) => prevCart.filter((item) => item._id !== productId));
    };

    const updateQuantity = (productId: string, quantity: number) => {
        if (quantity <= 0) {
            removeFromCart(productId);
            return;
        }
        setCart((prevCart) =>
            prevCart.map((item) =>
                item._id === productId ? { ...item, quantity } : item
            )
        );
    };

    const updateItem = (productId: string, updates: Partial<CartItem>) => {
        setCart((prevCart) =>
            prevCart.map((item) =>
                item._id === productId ? { ...item, ...updates } : item
            )
        );
    };

    const clearCart = () => {
        setCart([]);
    };

    return (
        <CartContext.Provider
            value={{
                cart,
                addToCart,
                removeFromCart,
                updateQuantity,
                updateItem,
                clearCart,
                total,
                subtotal,
                tax,
                selectedItemId,
                setSelectedItemId,
                dbStatus,
                setDbStatus,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};
