import React, { useState } from 'react';
import { X, History, ArrowLeft, Printer, Lock } from 'lucide-react';

interface CartItem {
    id: string;
    name: string;
    price: number;
    quantity: number;
}

interface Sale {
    id: string;
    _id?: string;
    date: string;
    items: number;
    total: number;
    method: string;
    cart?: CartItem[]; // Made optional to be safe, but we expect it
}

interface SalesHistoryModalProps {
    isOpen: boolean;
    onClose: () => void;
    sales: Sale[];
}

export const SalesHistoryModal: React.FC<SalesHistoryModalProps> = ({ isOpen, onClose, sales }) => {
    const [selectedSale, setSelectedSale] = useState<Sale | null>(null);
    const [showPinInput, setShowPinInput] = useState(false);
    const [pin, setPin] = useState('');

    if (!isOpen) return null;

    const handleRowClick = (sale: Sale) => {
        setSelectedSale(sale);
        setShowPinInput(false);
        setPin('');
    };

    const handleBack = () => {
        setSelectedSale(null);
        setShowPinInput(false);
    };

    const handleReprint = () => {
        setShowPinInput(true);
    };

    const verifyPin = () => {
        if (pin === '1234') { // Hardcoded Manager PIN
            setShowPinInput(false);
            setPin('');
            // Trigger actual print after a tiny delay for state updates
            setTimeout(() => {
                window.print();
            }, 100);
        } else {
            alert("ACCESS DENIED: Incorrect Manager PIN");
            setPin('');
        }
    };

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white w-full max-w-4xl rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200 flex flex-col max-h-[80vh]">

                {/* Header */}
                <div className="bg-emerald-900 text-white p-4 flex justify-between items-center shrink-0">
                    <div className="flex items-center gap-2">
                        {selectedSale ? (
                            <button onClick={handleBack} className="hover:bg-white/20 p-1 rounded-full mr-2 transition-colors">
                                <ArrowLeft size={24} />
                            </button>
                        ) : (
                            <History className="text-emerald-400" size={24} />
                        )}
                        <h2 className="text-xl font-bold uppercase tracking-widest">
                            {selectedSale ? `Transaction #${(selectedSale.id || selectedSale._id || '000000').slice(-6)}` : 'Sales History'}
                        </h2>
                    </div>
                    <button onClick={onClose} className="hover:bg-white/20 p-1 rounded-full text-emerald-100 hover:text-white transition-colors">
                        <X size={24} />
                    </button>
                </div>

                {/* Content */}
                <div className="p-0 overflow-y-auto bg-slate-50 flex-1 relative">
                    {!selectedSale ? (
                        // === LIST VIEW ===
                        sales.length === 0 ? (
                            <div className="flex flex-col items-center justify-center h-64 text-slate-400 gap-4">
                                <History size={64} strokeWidth={1} />
                                <p className="text-lg font-medium">No completed sales yet.</p>
                            </div>
                        ) : (
                            <table className="w-full text-left border-collapse">
                                <thead className="bg-emerald-50 sticky top-0 border-b border-emerald-100 shadow-sm z-10">
                                    <tr>
                                        <th className="p-4 font-bold text-emerald-900 text-xs uppercase tracking-wider">Transaction ID</th>
                                        <th className="p-4 font-bold text-emerald-900 text-xs uppercase tracking-wider">Date</th>
                                        <th className="p-4 font-bold text-emerald-900 text-xs uppercase tracking-wider">Items</th>
                                        <th className="p-4 font-bold text-emerald-900 text-xs uppercase tracking-wider">Method</th>
                                        <th className="p-4 font-bold text-emerald-900 text-xs uppercase tracking-wider text-right">Total</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200">
                                    {sales.slice().reverse().map((sale) => (
                                        <tr
                                            key={sale.id}
                                            onClick={() => handleRowClick(sale)}
                                            className="bg-white hover:bg-emerald-50/50 transition-colors cursor-pointer active:bg-emerald-100"
                                        >
                                            <td className="p-4 font-mono text-slate-600 font-bold">#{(sale.id || sale._id || '000000').slice(-6)}</td>
                                            <td className="p-4 text-slate-600 text-sm">{sale.date}</td>
                                            <td className="p-4 text-slate-600 text-sm">{sale.items}</td>
                                            <td className="p-4">
                                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-600 border border-slate-200 uppercase">
                                                    {sale.method}
                                                </span>
                                            </td>
                                            <td className="p-4 text-right font-black text-slate-900">${sale.total.toFixed(2)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )
                    ) : (
                        // === DETAIL VIEW ===
                        <div className="p-6">
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <p className="text-sm text-slate-500 mb-1">Date: {selectedSale.date}</p>
                                    <p className="text-sm text-slate-500">Method: <span className="font-bold">{selectedSale.method}</span></p>
                                </div>
                                <div className="text-right">
                                    <p className="text-3xl font-black text-emerald-600">${selectedSale.total.toFixed(2)}</p>
                                </div>
                            </div>

                            <div className="bg-white border rounded-lg shadow-sm overflow-hidden mb-6">
                                <table className="w-full text-left">
                                    <thead className="bg-slate-50 border-b">
                                        <tr>
                                            <th className="p-3 text-xs font-bold text-slate-500 uppercase">Item</th>
                                            <th className="p-3 text-xs font-bold text-slate-500 uppercase text-right">Qty</th>
                                            <th className="p-3 text-xs font-bold text-slate-500 uppercase text-right">Price</th>
                                            <th className="p-3 text-xs font-bold text-slate-500 uppercase text-right">Total</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y">
                                        {selectedSale.cart?.map((item, idx) => (
                                            <tr key={idx}>
                                                <td className="p-3 text-sm font-medium text-slate-700">{item.name}</td>
                                                <td className="p-3 text-sm text-slate-600 text-right">{item.quantity}</td>
                                                <td className="p-3 text-sm text-slate-600 text-right">${item.price.toFixed(2)}</td>
                                                <td className="p-3 text-sm font-bold text-slate-800 text-right">${(item.price * item.quantity).toFixed(2)}</td>
                                            </tr>
                                        )) || (
                                                <tr>
                                                    <td colSpan={4} className="p-4 text-center text-slate-400 italic">No item details available.</td>
                                                </tr>
                                            )}
                                    </tbody>
                                </table>
                            </div>

                            <div className="flex justify-end border-t pt-4">
                                <button
                                    onClick={handleReprint}
                                    className="bg-slate-800 text-white px-6 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-slate-700 transition-colors shadow-lg"
                                >
                                    <Printer size={18} />
                                    Reprint Receipt (Manager)
                                </button>
                            </div>

                            {/* PIN Overlay */}
                            {showPinInput && (
                                <div className="absolute inset-0 bg-white/90 backdrop-blur-sm z-20 flex flex-col items-center justify-center p-8 animate-in fade-in zoom-in duration-200">
                                    <div className="bg-white border-2 border-red-100 p-8 rounded-2xl shadow-2xl max-w-sm w-full text-center">
                                        <div className="mx-auto w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-4">
                                            <Lock size={24} />
                                        </div>
                                        <h3 className="text-xl font-bold text-slate-900 mb-2">Manager Authorization</h3>
                                        <p className="text-slate-500 text-sm mb-6">Enter PIN to reprint receipt</p>

                                        <input
                                            type="password"
                                            value={pin}
                                            onChange={(e) => setPin(e.target.value)}
                                            className="w-full text-center text-3xl font-mono tracking-[0.5em] border-b-2 border-slate-300 focus:border-red-500 outline-none py-2 mb-6"
                                            placeholder="••••"
                                            autoFocus
                                            maxLength={4}
                                        />

                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => setShowPinInput(false)}
                                                className="flex-1 py-2 text-slate-500 font-bold hover:bg-slate-50 rounded-lg"
                                            >
                                                Cancel
                                            </button>
                                            <button
                                                onClick={verifyPin}
                                                className="flex-1 py-2 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 shadow-md"
                                            >
                                                Verify
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Footer (Only show on list view) */}
                {!selectedSale && (
                    <div className="bg-white border-t border-slate-200 p-3 flex justify-between items-center shrink-0">
                        <p className="text-slate-400 text-xs">Showing last {sales.length} transactions</p>
                        <div className="text-right">
                            <span className="text-xs font-bold text-slate-500 uppercase mr-2">Total Revenue:</span>
                            <span className="font-black text-xl text-emerald-600">
                                ${sales.reduce((acc, curr) => acc + curr.total, 0).toFixed(2)}
                            </span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
