import React from 'react';
import { X, CheckCircle, CreditCard, Banknote } from 'lucide-react';

interface PaymentModalProps {
    isOpen: boolean;
    onClose: () => void;
    total: number;
    onSuccess: (method: string) => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose, total, onSuccess }) => {
    const [isProcessing, setIsProcessing] = React.useState(false);
    const [selectedMethod, setSelectedMethod] = React.useState<string | null>(null);

    if (!isOpen) return null;

    const bankMethods = ['PREMIER BANK', 'IBS BANK', 'AMAL BANK', 'CARD', 'PREMIER WALLET'];

    // Calculate subtotal from the passed total (which includes 5% VAT)
    const subtotal = total / 1.05;

    const getTax = (method: string | null) => {
        if (!method) return total - subtotal; // Default to showing VAT
        return bankMethods.includes(method.toUpperCase()) ? 0 : subtotal * 0.05;
    };

    const getTotal = (method: string | null) => {
        if (!method) return total; // Default to full total
        return subtotal + getTax(method);
    };

    const handlePayment = (method: string) => {
        if (isProcessing) return;
        setSelectedMethod(method);
        setIsProcessing(true);

        // Simulate processing for visual feedback
        setTimeout(() => {
            onSuccess(method);
            onClose();
            // Reset for next use
            setIsProcessing(false);
        }, 300);
    };

    const displayTax = getTax(selectedMethod);
    const displayTotal = getTotal(selectedMethod);

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white w-[500px] rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
                <div className="bg-slate-900 text-white p-4 flex justify-between items-center">
                    <h2 className="text-xl font-bold uppercase tracking-widest">Payment</h2>
                    <button onClick={onClose} className="hover:bg-white/20 p-1 rounded-full"><X size={20} /></button>
                </div>

                <div className="p-6">
                    <div className="text-center mb-8 bg-slate-50 p-6 rounded-xl border border-dashed border-slate-300">
                        <p className="text-slate-500 font-bold uppercase mb-4 tracking-widest text-xs">Payment Summary</p>

                        <div className="flex justify-between items-center mb-2 px-8">
                            <span className="text-slate-500 font-medium">Subtotal</span>
                            <span className="text-slate-900 font-bold">${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between items-center mb-4 px-8 border-b border-slate-200 pb-2">
                            <span className="text-slate-500 font-medium">VAT ({displayTax === 0 && selectedMethod ? '0%' : '5%'})</span>
                            <span className={`${displayTax === 0 ? 'text-slate-400' : 'text-orange-600'} font-bold`}>${displayTax.toFixed(2)}</span>
                        </div>

                        <p className="text-slate-500 font-bold uppercase mb-1 text-[10px]">Total Amount Due</p>
                        <p className="text-6xl font-black text-slate-900 font-mono tracking-tighter">
                            ${(isNaN(displayTotal) ? 0 : displayTotal).toFixed(2)}
                        </p>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                        <button
                            onClick={() => handlePayment('CASH')}
                            disabled={isProcessing}
                            className={`bg-emerald-600 hover:bg-emerald-700 text-white h-24 rounded-xl flex flex-col items-center justify-center gap-1 transition-all shadow-lg active:scale-95 ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            <Banknote size={32} />
                            <span className="font-black text-xs uppercase tracking-tighter text-white">Cash</span>
                        </button>
                        <button
                            onClick={() => handlePayment('CARD')}
                            disabled={isProcessing}
                            className={`bg-blue-600 hover:bg-blue-700 text-white h-24 rounded-xl flex flex-col items-center justify-center gap-1 transition-all shadow-lg active:scale-95 ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            <CreditCard size={32} />
                            <span className="font-black text-xs uppercase tracking-tighter text-white">Card</span>
                        </button>
                        <button
                            onClick={() => handlePayment('EVC PLUS')}
                            disabled={isProcessing}
                            className={`bg-orange-500 hover:bg-orange-600 text-white h-24 rounded-xl flex flex-col items-center justify-center gap-1 transition-all shadow-lg active:scale-95 ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-orange-600 font-black text-xs">EVC</div>
                            <span className="font-black text-xs uppercase tracking-tighter text-white">EVC Plus</span>
                        </button>
                        <button
                            onClick={() => handlePayment('PREMIER WALLET')}
                            disabled={isProcessing}
                            className={`bg-[#8b1c1c] hover:bg-[#a02020] text-white h-24 rounded-xl flex flex-col items-center justify-center gap-1 transition-all shadow-lg active:scale-95 ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white font-black text-xs">PW</div>
                            <span className="font-black text-[9px] uppercase tracking-tighter text-white">Prem Wallet</span>
                        </button>
                        <button
                            onClick={() => handlePayment('PREMIER BANK')}
                            disabled={isProcessing}
                            className={`bg-[#d4af37] hover:bg-[#e5be4e] text-slate-900 h-24 rounded-xl flex flex-col items-center justify-center gap-1 transition-all shadow-lg active:scale-95 ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            <div className="w-10 h-10 bg-slate-900/10 rounded-full flex items-center justify-center text-slate-900 font-black text-xs">PB</div>
                            <span className="font-black text-[9px] uppercase tracking-tighter text-slate-900">Prem Bank</span>
                        </button>
                        <button
                            onClick={() => handlePayment('IBS BANK')}
                            disabled={isProcessing}
                            className={`bg-[#005aab] hover:bg-[#006ccb] text-white h-24 rounded-xl flex flex-col items-center justify-center gap-1 transition-all shadow-lg active:scale-95 ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white font-black text-xs">IBS</div>
                            <span className="font-black text-[9px] uppercase tracking-tighter text-white">IBS Bank</span>
                        </button>
                        <button
                            onClick={() => handlePayment('AMAL BANK')}
                            disabled={isProcessing}
                            className={`bg-[#1e4d2b] hover:bg-[#2a6b3d] text-white h-24 rounded-xl flex flex-col items-center justify-center gap-1 transition-all shadow-lg active:scale-95 ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white font-black text-xs">AB</div>
                            <span className="font-black text-[9px] uppercase tracking-tighter text-white">Amal Bank</span>
                        </button>
                    </div>
                </div>

                <div className="bg-slate-100 p-4 text-center border-t border-slate-200">
                    <p className="text-slate-500 text-xs">Processing secure payment...</p>
                </div>
            </div>
        </div>
    );
};
