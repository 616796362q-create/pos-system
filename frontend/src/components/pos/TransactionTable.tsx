import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { Trash2, Edit2, Check, X } from 'lucide-react';

export const TransactionTable = () => {
    const { cart, selectedItemId, setSelectedItemId, removeFromCart, updateItem, updateQuantity } = useCart();
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editField, setEditField] = useState<'name' | 'quantity' | 'price' | null>(null);
    const [editValue, setEditValue] = useState('');

    const startEdit = (id: string, field: 'name' | 'quantity' | 'price', current: string) => {
        setEditingId(id);
        setEditField(field);
        setEditValue(current);
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditField(null);
        setEditValue('');
    };

    const saveEdit = () => {
        if (!editingId) return;
        if (editField === 'name') {
            updateItem(editingId, { name: editValue });
        } else if (editField === 'quantity') {
            const qty = parseInt(editValue);
            if (!isNaN(qty) && qty > 0) {
                updateQuantity(editingId, qty);
            }
        } else if (editField === 'price') {
            const price = parseFloat(editValue);
            if (!isNaN(price) && price >= 0) {
                updateItem(editingId, { price });
            }
        }
        cancelEdit();
    };

    return (
        <div className="flex-1 flex flex-col h-full bg-white border border-slate-500 relative">
            {/* Table Header */}
            <div className="bg-[#4a5568] text-white text-[11px] font-bold uppercase flex items-center h-8 border-b border-black">
                <div className="w-8 border-r border-slate-500 h-full flex items-center justify-center">#</div>
                <div className="flex-1 pl-2 border-r border-slate-500 h-full flex items-center">Item Name</div>
                <div className="w-12 text-center border-r border-slate-500 h-full flex items-center justify-center">Unit</div>
                <div className="w-10 text-center border-r border-slate-500 h-full flex items-center justify-center">Qty</div>
                <div className="w-20 text-right pr-1 border-r border-slate-500 h-full flex items-center justify-end">Rate</div>
                <div className="w-10 text-right pr-1 border-r border-slate-500 h-full flex items-center justify-end">Dis%</div>
                <div className="w-12 text-right pr-1 border-r border-slate-500 h-full flex items-center justify-end">Disc A</div>
                <div className="w-20 text-right pr-2 border-r border-slate-500 h-full flex items-center justify-end">Net Amt</div>
                <div className="w-8 flex items-center justify-center"></div>
            </div>

            {/* Table Rows */}
            <div className="flex-1 overflow-y-auto bg-white">
                {cart.length === 0 ? (
                    <div className="h-full w-full bg-[#e2e8f0] flex flex-col relative">
                        {/* Empty grid lines simulation */}
                        {Array.from({ length: 15 }).map((_, i) => (
                            <div key={i} className="h-6 border-b border-slate-300 w-full odd:bg-white even:bg-[#f7fafc]"></div>
                        ))}
                    </div>
                ) : (
                    cart.map((item, index) => (
                        <div
                            key={item._id}
                            onClick={() => setSelectedItemId(item._id)}
                            className={`flex items-center text-xs font-mono h-8 border-b border-slate-300 cursor-pointer ${selectedItemId === item._id
                                ? 'bg-blue-600 text-white'
                                : index % 2 === 0 ? 'bg-white text-black' : 'bg-[#f7fafc] text-black'
                                }`}
                        >
                            <div className="w-8 text-center border-r border-slate-300/50 h-full flex items-center justify-center text-[10px] text-slate-400">
                                {index + 1}
                            </div>
                            <div
                                className="flex-1 pl-2 truncate border-r border-slate-300/50 h-full flex items-center hover:bg-yellow-100 cursor-text group relative"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    startEdit(item._id, 'name', item.name);
                                }}
                            >
                                {editingId === item._id && editField === 'name' ? (
                                    <div className="flex items-center w-full h-full pr-1">
                                        <input
                                            autoFocus
                                            value={editValue}
                                            onChange={(e) => setEditValue(e.target.value)}
                                            onKeyDown={(e) => e.key === 'Enter' && saveEdit()}
                                            onClick={(e) => e.stopPropagation()}
                                            className="w-full bg-white text-black px-1 border-none outline-none font-bold"
                                        />
                                        <button onClick={(e) => { e.stopPropagation(); saveEdit(); }} className="text-green-600 ml-1"><Check size={12} /></button>
                                        <button onClick={(e) => { e.stopPropagation(); cancelEdit(); }} className="text-red-600 ml-1"><X size={12} /></button>
                                    </div>
                                ) : (
                                    <>
                                        <span className="truncate">{item.name}</span>
                                        <Edit2 size={8} className="ml-auto mr-1 opacity-0 group-hover:opacity-100 text-slate-400" />
                                    </>
                                )}
                            </div>
                            <div className="w-12 text-center border-r border-slate-300/50 h-full flex items-center justify-center">PCS</div>
                            <div
                                className="w-10 text-center font-bold border-r border-slate-300/50 h-full flex items-center justify-center hover:bg-yellow-100 cursor-text group relative"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    startEdit(item._id, 'quantity', item.quantity.toString());
                                }}
                            >
                                {editingId === item._id && editField === 'quantity' ? (
                                    <div className="flex items-center w-full h-full justify-center">
                                        <input
                                            autoFocus
                                            type="number"
                                            value={editValue}
                                            onChange={(e) => setEditValue(e.target.value)}
                                            onKeyDown={(e) => e.key === 'Enter' && saveEdit()}
                                            onClick={(e) => e.stopPropagation()}
                                            className="w-full bg-white text-black text-center border-none outline-none font-bold"
                                        />
                                    </div>
                                ) : (
                                    <>
                                        {item.quantity}
                                    </>
                                )}
                            </div>
                            <div
                                className="w-20 text-right pr-1 border-r border-slate-300/50 h-full flex items-center justify-end hover:bg-yellow-100 cursor-text group relative"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    startEdit(item._id, 'price', (item.price || 0).toString());
                                }}
                            >
                                {editingId === item._id && editField === 'price' ? (
                                    <div className="flex items-center w-full h-full justify-end pr-1">
                                        <input
                                            autoFocus
                                            type="number"
                                            step="0.01"
                                            value={editValue}
                                            onChange={(e) => setEditValue(e.target.value)}
                                            onKeyDown={(e) => e.key === 'Enter' && saveEdit()}
                                            onClick={(e) => e.stopPropagation()}
                                            className="w-full bg-white text-black text-right border-none outline-none font-bold"
                                        />
                                    </div>
                                ) : (
                                    <>
                                        {(item.price || 0).toFixed(2)}
                                        <Edit2 size={8} className="ml-1 opacity-0 group-hover:opacity-100 text-slate-400" />
                                    </>
                                )}
                            </div>
                            <div className="w-10 text-right pr-1 border-r border-slate-300/50 h-full flex items-center justify-end">0</div>
                            <div className="w-12 text-right pr-1 border-r border-slate-300/50 h-full flex items-center justify-end">0.00</div>
                            <div className="w-20 text-right pr-2 font-bold border-r border-slate-300/50 h-full flex items-center justify-end">{(item.price * item.quantity).toFixed(2)}</div>
                            <div className="w-8 flex items-center justify-center">
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        removeFromCart(item._id);
                                    }}
                                    className="p-1 hover:bg-red-100 hover:text-red-600 rounded transition-colors"
                                    title="Ka saar"
                                >
                                    <Trash2 size={12} />
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};
