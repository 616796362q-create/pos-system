import React from 'react';

interface ReceiptItem {
    name: string;
    quantity: number;
    price: number;
}

interface ReceiptProps {
    items: ReceiptItem[];
    subtotal: number;
    tax: number;
    total: number;
    cashierName: string;
    transactionId: string;
    customerName?: string;
}

export const ReceiptTemplate: React.FC<ReceiptProps> = ({
    items,
    subtotal,
    tax,
    total,
    cashierName,
    transactionId,
    customerName
}) => {
    return (
        <div id="receipt-print" className="bg-white p-6 w-[80mm] mx-auto text-black font-mono text-sm leading-tight shadow-lg border border-slate-200 print:shadow-none print:border-none print:m-0 print:w-full">
            <div className="text-center mb-4">
                <h1 className="text-xl font-bold uppercase">Supermarket POS</h1>
                <p>123 Business Street, Somalia</p>
                <p>Tel: +252 61xxxxxxx</p>
                <div className="border-b border-black pb-2 mb-2">
                    <div className="flex justify-between">
                        <span>Date: {new Date().toLocaleDateString()}</span>
                        <span>Time: {new Date().toLocaleTimeString()}</span>
                    </div>
                    <div>Cashier: {cashierName}</div>
                    <div>Txn ID: {transactionId.slice(-6)}</div>
                    {customerName && <div>Customer: {customerName}</div>}
                </div>
            </div>

            <div className="border-b border-black border-dashed mb-2"></div>

            <div className="mb-2 font-bold flex justify-between uppercase text-[10px]">
                <span className="w-1/2">Item</span>
                <span className="w-1/4 text-center">Qty</span>
                <span className="w-1/4 text-right">Price</span>
            </div>

            {items.map((item, idx) => (
                <div key={idx} className="flex justify-between mb-1">
                    <span className="w-1/2 overflow-hidden whitespace-nowrap overflow-ellipsis">{item.name}</span>
                    <span className="w-1/4 text-center">x{item.quantity}</span>
                    <span className="w-1/4 text-right">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
            ))}

            <div className="border-b border-black border-dashed my-2"></div>

            <div className="flex justify-between mb-1 font-bold">
                <span>SUBTOTAL:</span>
                <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between mb-1">
                <span>VAT (5%):</span>
                <span>${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-lg font-black mt-2 pt-1 border-t border-black">
                <span>TOTAL:</span>
                <span>${total.toFixed(2)}</span>
            </div>

            <div className="border-b border-black border-dashed my-4"></div>

            <div className="text-center">
                <p className="uppercase mb-1">Served by: {cashierName}</p>
                <p className="font-bold">THANK YOU FOR SHOPPING!</p>
                <p className="text-[9px] mt-2 italic">Please keep this receipt for returns</p>
            </div>
        </div>
    );
};
