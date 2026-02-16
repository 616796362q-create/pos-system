"use client";

import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { Delete, CornerDownLeft } from 'lucide-react';

export const TerminalNumpad = () => {
    const { cart, selectedItemId, updateQuantity, addToCart } = useCart();
    const [inputValue, setInputValue] = useState('');

    const selectedItem = cart.find(item => item._id === selectedItemId);

    const handleNumberClick = (num: string) => {
        if (inputValue.length < 8) {
            setInputValue(prev => prev + num);
        }
    };

    const handleClear = () => {
        setInputValue('');
    };

    const handleEnter = () => {
        if (selectedItemId && inputValue) {
            // If item selected, update quantity
            updateQuantity(selectedItemId, parseInt(inputValue));
            setInputValue('');
        }
    };

    const keys = [
        '7', '8', '9',
        '4', '5', '6',
        '1', '2', '3',
        '.', '0', '00'
    ];

    return (
        <div className="flex flex-col h-full bg-[#dcdcdc] border border-slate-400 p-2">

            <div className="bg-white border inset-2 border-slate-400 p-1 mb-2 h-16 flex flex-col justify-end">
                <span className="text-[10px] text-slate-500 font-bold uppercase">QTY / INPUT</span>
                <span className="text-2xl font-black font-mono text-right">{inputValue}</span>
            </div>

            <div className="flex-1 grid grid-cols-4 gap-1">
                <div className="col-span-3 grid grid-cols-3 gap-1">
                    {keys.map(key => (
                        <button
                            key={key}
                            onClick={() => handleNumberClick(key)}
                            className="bg-[#2d3748] text-white font-bold text-xl rounded-sm shadow-sm active:bg-black active:translate-y-0.5 border-b-4 border-[#1a202c]"
                        >
                            {key}
                        </button>
                    ))}
                </div>
                <div className="col-span-1 grid grid-rows-2 gap-1">
                    <button onClick={handleEnter} className="bg-[#2d3748] text-white font-bold text-lg rounded-sm shadow-sm active:bg-black border-b-4 border-[#1a202c] flex flex-col items-center justify-center">
                        <span className="text-xs">QTY</span>
                    </button>
                    <button onClick={handleClear} className="bg-red-700 text-white font-bold text-lg rounded-sm shadow-sm active:bg-red-900 border-b-4 border-red-900 flex items-center justify-center">
                        <Delete size={20} />
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-2 mt-2 h-16">
                <button className="bg-emerald-600 text-white font-black text-lg rounded-sm shadow-md border-b-4 border-emerald-800 flex items-center justify-center gap-2" onClick={handleEnter}>
                    ENTER <CornerDownLeft size={18} />
                </button>
                <button className="bg-slate-300 text-slate-600 font-bold text-lg rounded-sm shadow-md border-b-4 border-slate-400">
                    Cancel
                </button>
            </div>
        </div>
    );
};
