import React from 'react';
import { X, Folder, Clock, Hash, ArrowRight } from 'lucide-react';

interface SuspendedTransaction {
    id: string;
    date: string;
    cart: any[];
    total: number;
    note?: string; // Optional user note
}

interface SuspendedTransactionsModalProps {
    isOpen: boolean;
    onClose: () => void;
    transactions: SuspendedTransaction[];
    onResume: (transaction: SuspendedTransaction) => void;
    onDelete: (id: string) => void;
}

export const SuspendedTransactionsModal: React.FC<SuspendedTransactionsModalProps> = ({
    isOpen,
    onClose,
    transactions,
    onResume,
    onDelete
}) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white w-full max-w-4xl rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200 flex flex-col max-h-[80vh]">

                {/* Header */}
                <div className="bg-slate-900 text-white p-4 flex justify-between items-center shrink-0">
                    <div className="flex items-center gap-2">
                        <Folder className="text-yellow-400" size={24} />
                        <h2 className="text-xl font-bold uppercase tracking-widest">Suspended Transactions</h2>
                    </div>
                    <button onClick={onClose} className="hover:bg-white/20 p-1 rounded-full text-slate-300 hover:text-white transition-colors">
                        <X size={24} />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 overflow-y-auto bg-slate-50 flex-1">
                    {transactions.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-64 text-slate-400 gap-4">
                            <Folder size={64} strokeWidth={1} />
                            <p className="text-lg font-medium">No suspended transactions found.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {transactions.map((txn) => (
                                <div
                                    key={txn.id}
                                    className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow-md hover:border-blue-300 transition-all group relative overflow-hidden"
                                >
                                    {/* Folder Tab Visual */}
                                    <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                                        <Folder size={80} className="text-slate-900" />
                                    </div>

                                    <div className="relative z-10">
                                        <div className="flex justify-between items-start mb-3">
                                            <div className="bg-blue-50 text-blue-700 px-2 py-1 rounded-md text-xs font-bold font-mono">
                                                #{txn.id.slice(-4)}
                                            </div>
                                            <button
                                                onClick={(e) => { e.stopPropagation(); onDelete(txn.id); }}
                                                className="text-red-400 hover:text-red-600 p-1 hover:bg-red-50 rounded"
                                                title="Delete"
                                            >
                                                <X size={16} />
                                            </button>
                                        </div>

                                        <div className="mb-4 space-y-2">
                                            <div className="flex items-center gap-2 text-slate-500 text-xs">
                                                <Clock size={14} />
                                                <span>{txn.date}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-slate-500 text-xs">
                                                <Hash size={14} />
                                                <span>{txn.cart.length} Items</span>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100">
                                            <span className="font-black text-lg text-slate-800">
                                                ${txn.total.toFixed(2)}
                                            </span>
                                            <button
                                                onClick={() => onResume(txn)}
                                                className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg flex items-center gap-1.5 text-xs font-bold shadow-lg shadow-blue-600/20 active:scale-95 transition-all"
                                            >
                                                <span>Resume</span>
                                                <ArrowRight size={14} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="bg-white border-t border-slate-200 p-3 text-center shrink-0">
                    <p className="text-slate-400 text-xs">Select a folder to resume transaction</p>
                </div>
            </div>
        </div>
    );
};
