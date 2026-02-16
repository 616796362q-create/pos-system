"use client";

import React, { useState, useEffect, useRef } from 'react';
import { TransactionTable } from '@/components/pos/TransactionTable';
import { TerminalNumpad } from '@/components/pos/TerminalNumpad';
import { PaymentModal } from '@/components/pos/PaymentModal';
import { SuspendedTransactionsModal } from '@/components/pos/SuspendedTransactionsModal';
import { SalesHistoryModal } from '@/components/pos/SalesHistoryModal';
import { MemberModal } from '@/components/pos/MemberModal';
import { DeliveryModal } from '@/components/pos/DeliveryModal';
import axios from 'axios';
import { useCart } from '@/context/CartContext';
import { ReceiptTemplate } from '@/components/pos/ReceiptTemplate';
import { Lock, User as UserIcon, Mail, Users, Printer, MoreVertical, Truck } from 'lucide-react';

export default function POSPage() {
    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
    const { cart, total, subtotal, tax, clearCart, addToCart, dbStatus, setDbStatus } = useCart();
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    // Logic State
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [showSuspendedModal, setShowSuspendedModal] = useState(false);
    const [showHistoryModal, setShowHistoryModal] = useState(false);
    const [showMemberModal, setShowMemberModal] = useState(false);
    const [showDeliveryModal, setShowDeliveryModal] = useState(false);

    const [suspendedTransactions, setSuspendedTransactions] = useState<any[]>([]);
    const [salesHistory, setSalesHistory] = useState<any[]>([]);
    const [lastSale, setLastSale] = useState<any>(null);
    const [isPrinting, setIsPrinting] = useState(false);
    const [showReceiptModal, setShowReceiptModal] = useState(false);

    const [barcodeInput, setBarcodeInput] = useState('');
    const [activeCashier, setActiveCashier] = useState<any>(null);

    // New Features State
    const [activeMember, setActiveMember] = useState<{ name: string; id?: string } | null>(null);
    const [deliveryDetails, setDeliveryDetails] = useState<{ name: string; phone: string; address: string } | null>(null);

    // Login Flow State - Unified Form
    const [staffList, setStaffList] = useState<any[]>([]);
    const [loginName, setLoginName] = useState('');
    const [loginPassword, setLoginPassword] = useState('');
    const [loginError, setLoginError] = useState('');
    const [isLoggingIn, setIsLoggingIn] = useState(false);

    // Fetch users for login selection
    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await axios.get(`${API_URL}/api/users`);
                if (res.data && res.data.success) {
                    setStaffList(res.data.data);
                }
            } catch (err) {
                console.error('Error fetching users for login:', err);
            }
        };
        fetchUsers();
    }, []);

    const inputRef = useRef<HTMLInputElement>(null);

    // Fetch products from API
    const fetchProducts = async () => {
        setLoading(true);
        try {
            const res = await axios.get(`${API_URL}/api/products`);
            if (res.data && res.data.products) {
                const mappedProducts = res.data.products.map((p: any) => ({
                    ...p,
                    price: p.sellingPrice || 0,
                    stock: p.stockQuantity || 0
                }));
                setProducts(mappedProducts);
                setDbStatus(res.data.dbStatus || 'online');
            }
        } catch (error) {
            console.error('Error fetching products:', error);
            setDbStatus('error');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, [setDbStatus]);

    // Load active cashier on mount - DISABLED auto-login as per user request
    useEffect(() => {
        // Commented out to ensure login is requested every time
        /*
        const stored = localStorage.getItem('active_cashier');
        if (stored) {
            setActiveCashier(JSON.parse(stored));
        }
        */
    }, []);

    // Load suspended
    useEffect(() => {
        const stored = localStorage.getItem('suspended_transactions');
        if (stored) {
            setSuspendedTransactions(JSON.parse(stored));
        }
    }, [showSuspendedModal]);

    // Load Sales History
    const fetchSalesFromBackend = async () => {
        try {
            let url = `${API_URL}/api/sales`;
            const isAdmin = activeCashier && (activeCashier.role?.toLowerCase() === 'admin' || activeCashier.role?.toLowerCase() === 'manager');

            if (activeCashier && !isAdmin) {
                url += `?cashierId=${activeCashier._id}`;
            }
            const res = await axios.get(url);
            if (res.data && res.data.sales) {
                // Normalize data for the modal (saleItems -> cart)
                const normalizedSales = res.data.sales.map((s: any) => ({
                    ...s,
                    id: s._id,
                    date: new Date(s.createdAt).toLocaleString(),
                    items: s.saleItems.reduce((acc: number, curr: any) => acc + curr.quantity, 0),
                    total: s.totalAmount,
                    method: s.paymentMethod,
                    cart: s.saleItems.map((si: any) => ({
                        id: si.product,
                        name: si.productName,
                        price: si.priceAtSale,
                        quantity: si.quantity
                    }))
                }));
                setSalesHistory(normalizedSales);
                localStorage.setItem('pos_sales_history', JSON.stringify(normalizedSales));
            }
        } catch (err) {
            console.error('Error fetching sales from backend:', err);
            const stored = localStorage.getItem('pos_sales_history');
            if (stored) setSalesHistory(JSON.parse(stored));
        }
    };

    useEffect(() => {
        fetchSalesFromBackend();
    }, [showHistoryModal]);

    // Handle Scan (Global Listener)
    useEffect(() => {
        let buffer = '';
        let lastKeyTime = Date.now();
        const handleKeyDown = (e: KeyboardEvent) => {
            if (!activeCashier) return;
            if (showPaymentModal || showSuspendedModal || showHistoryModal || showMemberModal || showDeliveryModal) return;

            const currentTime = Date.now();
            if (currentTime - lastKeyTime > 100) buffer = '';
            lastKeyTime = currentTime;
            if (e.key === 'Enter') {
                if (buffer.length > 2) {
                    const matchedProduct = products.find(p => p.barcode === buffer);
                    if (matchedProduct) addToCart(matchedProduct);
                    buffer = '';
                }
            } else if (e.key.length === 1) buffer += e.key;
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [products, addToCart, showPaymentModal, showSuspendedModal, showHistoryModal, showMemberModal, showDeliveryModal, activeCashier]);

    // Handle Barcode Input from UI
    const handleInputApply = () => {
        if (!barcodeInput) return;
        const matchedProduct = products.find(p => p.barcode === barcodeInput || p.name.toLowerCase().includes(barcodeInput.toLowerCase()));
        if (matchedProduct) {
            addToCart(matchedProduct);
            setBarcodeInput('');
        } else {
            alert(`Sallaada: Barcode-kan (${barcodeInput}) masoo bixin. Fadlan hubi inuu jiro Inventory-ga.`);
            setBarcodeInput('');
        }
    };

    const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleInputApply();
        }
    };

    // Keep focus on input for scanners
    useEffect(() => {
        const focusInterval = setInterval(() => {
            if (activeCashier && !showPaymentModal && !showSuspendedModal && !showHistoryModal && !showMemberModal && !showDeliveryModal && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
                inputRef.current?.focus();
            }
        }, 3000);
        return () => clearInterval(focusInterval);
    }, [showPaymentModal, showSuspendedModal, showHistoryModal, showMemberModal, showDeliveryModal, activeCashier]);

    // --- ACTION HANDLERS ---

    const handleSuspend = () => {
        if (cart.length > 0) {
            const suspendedId = Date.now().toString();
            const suspendedData = {
                id: suspendedId,
                date: new Date().toLocaleString(),
                cart: cart,
                total: total
            };
            const existing = JSON.parse(localStorage.getItem('suspended_transactions') || '[]');
            const updated = [...existing, suspendedData];
            localStorage.setItem('suspended_transactions', JSON.stringify(updated));
            setSuspendedTransactions(updated);
            clearCart();
        } else {
            alert("Cart is empty. Nothing to suspend.");
        }
    };

    const handleTransaction = () => {
        fetchSalesFromBackend();
        setShowHistoryModal(true);
    };

    const handleRecallHold = () => {
        const stored = JSON.parse(localStorage.getItem('suspended_transactions') || '[]');
        setSuspendedTransactions(stored);
        setShowSuspendedModal(true);
    };

    const handleResumeTransaction = (txn: any) => {
        if (cart.length > 0) {
            if (!confirm("Current cart will be cleared. Continue?")) return;
        }
        clearCart();
        setTimeout(() => {
            txn.cart.forEach((item: any) => addToCart(item));
            const remaining = suspendedTransactions.filter(t => t.id !== txn.id);
            localStorage.setItem('suspended_transactions', JSON.stringify(remaining));
            setSuspendedTransactions(remaining);
            setShowSuspendedModal(false);
        }, 100);
    };

    const handleDeleteSuspended = (id: string) => {
        if (!confirm("Delete this suspended transaction?")) return;
        const remaining = suspendedTransactions.filter(t => t.id !== id);
        localStorage.setItem('suspended_transactions', JSON.stringify(remaining));
        setSuspendedTransactions(remaining);
    };

    const handlePrint = () => {
        window.print();
    };

    const handlePaymentSuccess = async (method: string) => {
        // CLOSE MODAL IMMEDIATELY to prevent double submissions
        const cartSnapshot = [...cart];
        setShowPaymentModal(false);
        clearCart();

        // Map snapshot items to the schema expected by the backend
        const mappedItems = cartSnapshot.map(item => ({
            product: item._id,
            productName: item.name,
            quantity: item.quantity || 1,
            priceAtSale: item.price,
            subtotal: (item.price || 0) * (item.quantity || 1)
        }));

        // Bank methods are VAT-exempt (0%) as requested
        const bankMethods = ['PREMIER BANK', 'IBS BANK', 'AMAL BANK', 'CARD', 'PREMIER WALLET'];
        const isBankMethod = bankMethods.includes(method.toUpperCase());

        const currentSubtotal = cartSnapshot.reduce((acc, item) => acc + item.price * item.quantity, 0);
        const currentTax = isBankMethod ? 0 : currentSubtotal * 0.05;
        const currentTotal = currentSubtotal + currentTax;

        const saleData = {
            saleItems: mappedItems,
            subtotal: currentSubtotal,
            taxAmount: currentTax,
            totalAmount: currentTotal,
            paymentMethod: method,
            amountPaid: currentTotal,
            changeGiven: 0,
            cashier: activeCashier?._id || null,
            customer: activeMember ? activeMember.name : undefined,
            delivery: deliveryDetails,
            status: 'completed'
        };

        try {
            const res = await axios.post(`${API_URL}/api/sales`, saleData);
            if (res.data && res.data.success) {
                const finishedSale = res.data.sale;

                // NORMALIZE sale for UI consistency
                const normalizedSale = {
                    ...finishedSale,
                    id: finishedSale._id,
                    date: new Date(finishedSale.createdAt).toLocaleString(),
                    items: cartSnapshot.reduce((acc: number, curr: any) => acc + curr.quantity, 0),
                    total: finishedSale.totalAmount,
                    method: finishedSale.paymentMethod,
                    cart: cartSnapshot.map((item: any) => ({
                        id: item._id,
                        name: item.name,
                        price: item.price,
                        quantity: item.quantity
                    }))
                };

                setLastSale({
                    ...finishedSale,
                    saleItems: cartSnapshot,
                    taxAmount: currentTax,
                    totalAmount: currentTotal,
                    cashier: activeCashier,
                    customer: activeMember ? activeMember.name : undefined
                });

                const updatedHistory = [normalizedSale, ...salesHistory].slice(0, 50);
                setSalesHistory(updatedHistory);
                localStorage.setItem('pos_sales_history', JSON.stringify(updatedHistory));

                // Refresh products to update stock
                fetchProducts();

                // Clear Cart
                clearCart();

                // Auto-print receipt
                setTimeout(() => {
                    window.print();
                    // Reset Member/Delivery details AFTER print logic triggers
                    // But standard react state might update before print unless we delay clearCart?
                    // actually lastSale is separate state, so it's safe.
                    setActiveMember(null);
                    setDeliveryDetails(null);
                }, 100);

                //setShowReceiptModal(true);
            }
        } catch (error) {
            console.error('Error saving sale:', error);

            const localSale = { ...saleData, _id: 'LOCAL-' + Date.now(), createdAt: new Date().toISOString() };

            // NORMALIZE localSale for UI consistency
            const normalizedLocal = {
                ...localSale,
                id: localSale._id,
                date: new Date(localSale.createdAt).toLocaleString(),
                items: cartSnapshot.reduce((acc: number, curr: any) => acc + curr.quantity, 0),
                total: localSale.totalAmount,
                method: localSale.paymentMethod,
                cart: cartSnapshot.map((item: any) => ({
                    id: item._id,
                    name: item.name,
                    price: item.price,
                    quantity: item.quantity
                }))
            };

            setLastSale({
                ...localSale,
                saleItems: cartSnapshot,
                taxAmount: currentTax,
                totalAmount: currentTotal,
                cashier: activeCashier,
                customer: activeMember ? activeMember.name : undefined
            });

            const updatedHistory = [normalizedLocal, ...salesHistory].slice(0, 50);
            setSalesHistory(updatedHistory);
            localStorage.setItem('pos_sales_history', JSON.stringify(updatedHistory));

            // Clear Cart
            clearCart();

            // Auto-print receipt
            setTimeout(() => {
                window.print();
                setActiveMember(null);
                setDeliveryDetails(null);
            }, 100);

            //setShowReceiptModal(true);
        }
    };

    const handleStartPayment = () => {
        if (barcodeInput.trim() !== '') {
            const matchedProduct = products.find(p => p.barcode === barcodeInput || p.name.toLowerCase().includes(barcodeInput.toLowerCase()));
            if (matchedProduct) {
                addToCart(matchedProduct);
                setBarcodeInput('');
                setShowPaymentModal(true);
                return;
            } else {
                alert("Item not found!");
                return;
            }
        }
        if (cart.length === 0) {
            alert("Cannot start transaction. Cart is empty.");
            return;
        }
        setShowPaymentModal(true);
    };

    const handleLogoff = () => {
        if (cart.length > 0) {
            if (!confirm("Cart is not empty. Logoff anyway?")) return;
        }
        setActiveCashier(null);
        localStorage.removeItem('active_cashier');
        setLoginName('');
        setLoginPassword('');
        setLoginError('');
        clearCart();
        setActiveMember(null);
        setDeliveryDetails(null);
    };

    const handleDeliveryToggle = () => {
        setShowDeliveryModal(true);
    };

    const addDeliveryCharge = () => {
        const deliveryItem = {
            _id: 'delivery-charge',
            name: 'DELEVARY SERVICE',
            price: 1.00,
            barcode: 'DEL',
            stock: 9999,
            quantity: 1
        };
        const exists = cart.find(c => c._id === 'delivery-charge');
        if (!exists) {
            addToCart(deliveryItem);
        }
    };

    const handleLoginSubmit = async (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        if (!loginName || !loginPassword) return;

        setIsLoggingIn(true);
        setLoginError('');

        try {
            const res = await axios.post('http://127.0.0.1:5000/api/users/login', {
                name: loginName,
                password: loginPassword
            });

            if (res.data && res.data.success) {
                const user = res.data.data;
                setActiveCashier(user);
                localStorage.setItem('active_cashier', JSON.stringify(user));
                setLoginName('');
                setLoginPassword('');
            }
        } catch (error: any) {
            console.error('Login failed:', error);
            setLoginError(error.response?.data?.error || 'Login failed. Check info.');
        } finally {
            setIsLoggingIn(false);
        }
    };

    return (
        <div className="flex h-screen bg-[#c0c0c0] font-sans text-xs select-none p-1">

            {/* LEFT COLUMN (Grid & Actions) */}
            <div className="flex-1 flex flex-col pr-1 gap-1">
                {/* Search / Input Bar */}
                <div className="flex items-center gap-2 bg-[#e0e0e0] p-1 border border-slate-400">
                    <span className="font-bold text-black min-w-[70px]">Item no.:</span>
                    <input
                        ref={inputRef}
                        value={barcodeInput}
                        onChange={(e) => setBarcodeInput(e.target.value)}
                        onKeyDown={handleInputKeyDown}
                        className="flex-1 h-8 border border-slate-500 shadow-inner px-2 font-mono text-sm focus:bg-yellow-50 focus:border-blue-500 outline-none"
                        autoFocus
                        placeholder="Scan or type barcode..."
                    />
                </div>

                {/* Main Grid */}
                <div className="flex-1 bg-white border border-slate-500 shadow-inner overflow-hidden text-[13px] relative flex flex-col">
                    <div className="flex-1 overflow-hidden flex flex-col">
                        <TransactionTable />
                    </div>

                    {/* Member & Delivery Indicators */}
                    {(activeMember || deliveryDetails) && (
                        <div className="bg-yellow-50 border-t border-slate-300 p-1 flex gap-4 text-[11px] font-bold text-slate-700">
                            {activeMember && (
                                <div className="flex items-center gap-1">
                                    <UserIcon size={12} className="text-blue-600" />
                                    <span>Member: {activeMember.name}</span>
                                    <button onClick={() => setActiveMember(null)} className="text-red-500 hover:bg-red-100 rounded px-1">x</button>
                                </div>
                            )}
                            {deliveryDetails && (
                                <div className="flex items-center gap-1">
                                    <Truck size={12} className="text-orange-600" />
                                    <span>Delivery: {deliveryDetails.name}</span>
                                    <button onClick={() => setDeliveryDetails(null)} className="text-red-500 hover:bg-red-100 rounded px-1">x</button>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Bottom Total & Actions Bar */}
                <div className="h-16 flex gap-1">
                    <div className="w-1/4 bg-[#38a169] border-2 border-[#2f855a] flex flex-col justify-center items-end px-2 shadow-inner">
                        <span className="text-emerald-100 font-bold uppercase text-[10px]">Net Amount</span>
                        <span className="text-white font-black text-3xl font-mono tracking-tight">
                            {total.toFixed(2)}
                        </span>
                    </div>

                    <div className="flex-1 flex gap-1">
                        <button
                            onClick={handleLogoff}
                            className="bg-[#e53e3e] px-2 text-white font-bold border-b-4 border-[#c53030] active:border-b-0 active:mt-1 rounded-sm shadow-sm flex items-center justify-center transition-all hover:bg-red-500"
                        >
                            <span className="uppercase text-[1.1em]">Logoff</span>
                        </button>
                        <button
                            onClick={handleTransaction}
                            className="flex-1 bg-[#38a169] text-white font-bold border-b-4 border-[#2f855a] active:border-b-0 active:mt-1 rounded-sm shadow-sm flex items-center justify-center transition-all hover:bg-green-600"
                        >
                            <span className="uppercase text-[1.1em]">Trans.</span>
                        </button>
                        <button
                            onClick={handleSuspend}
                            className="flex-1 bg-[#dd6b20] text-white font-bold border-b-4 border-[#c05621] active:border-b-0 active:mt-1 rounded-sm shadow-sm flex items-center justify-center transition-all hover:bg-orange-500"
                        >
                            <span className="uppercase text-[1.1em]">Suspend</span>
                        </button>
                        <button
                            onClick={handleDeliveryToggle}
                            className={`flex-1 ${deliveryDetails ? 'bg-orange-600 border-[#c05621]' : 'bg-slate-600 border-slate-800'} text-white font-bold border-b-4 active:border-b-0 active:mt-1 rounded-sm shadow-sm flex items-center justify-center transition-all hover:opacity-90`}
                        >
                            <span className="uppercase text-[1.1em]">Delivery</span>
                        </button>
                        <button
                            onClick={() => setShowMemberModal(true)}
                            className="flex-1 bg-purple-600 text-white font-bold border-b-4 border-purple-800 active:border-b-0 active:mt-1 rounded-sm shadow-sm flex items-center justify-center transition-all hover:bg-purple-500"
                        >
                            <span className="uppercase text-[1.1em]">Member</span>
                        </button>
                        <button
                            onClick={handleRecallHold}
                            className="flex-1 bg-[#3182ce] text-white font-bold border-b-4 border-[#2c5282] active:border-b-0 active:mt-1 rounded-sm shadow-sm flex items-center justify-center transition-all hover:bg-blue-600"
                        >
                            <span className="uppercase text-[1.1em]">Recall</span>
                        </button>
                    </div>
                </div>

                <div className="bg-black text-green-400 font-mono p-1 overflow-hidden whitespace-nowrap flex justify-between items-center pr-4">
                    <div>
                        SALES MODE - TERMINAL 01 - USER: <span className="text-yellow-400 uppercase font-black">{activeCashier?.name || 'LOGGED OUT'}</span> - ONLINE
                    </div>
                    <button
                        onClick={() => window.location.reload()}
                        className="text-[10px] bg-green-900 border border-green-400 px-2 py-0.5 hover:bg-green-700 transition-colors"
                    >
                        REFRESH PRODUCTS
                    </button>
                </div>
            </div>

            {/* RIGHT COLUMN (Numpad & Info) */}
            <div className="w-[340px] flex flex-col gap-1 pl-1">
                <div className="bg-[#e2e8f0] border border-slate-400 p-2 h-32 mb-1">
                    <div className="bg-white border inset-1 shadow-inner h-full p-2">
                        <span className="block font-bold mb-1 border-b border-slate-200 uppercase text-[10px] text-slate-500">Transaction Summary</span>
                        <div className="flex justify-between text-sm font-bold">
                            <span className="text-slate-500 uppercase text-[10px]">Subtotal:</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-sm font-bold mt-1">
                            <span className="text-slate-500 uppercase text-[10px]">Tax (5%):</span>
                            <span className="text-orange-600">${tax.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-lg font-black mt-2 pt-1 border-t-2 border-slate-400">
                            <span className="text-slate-900 uppercase">Total:</span>
                            <span className="text-green-700">${total.toFixed(2)}</span>
                        </div>
                    </div>
                </div>

                <div className="flex-1">
                    <TerminalNumpad />
                </div>

                <button
                    onClick={handleStartPayment}
                    className="h-20 bg-green-600 text-white font-black text-4xl uppercase border-b-8 border-green-800 active:border-b-0 active:translate-y-2 shadow-[0_10px_20px_rgba(0,128,0,0.3)] transition-all hover:bg-green-500 hover:scale-[1.02] flex items-center justify-center gap-2"
                >
                    <span>PAY</span>
                </button>
            </div>

            {/* MODALS */}
            <PaymentModal
                isOpen={showPaymentModal}
                onClose={() => setShowPaymentModal(false)}
                total={total}
                onSuccess={handlePaymentSuccess}
            />

            <SuspendedTransactionsModal
                isOpen={showSuspendedModal}
                onClose={() => setShowSuspendedModal(false)}
                transactions={suspendedTransactions}
                onResume={handleResumeTransaction}
                onDelete={handleDeleteSuspended}
            />

            <SalesHistoryModal
                isOpen={showHistoryModal}
                onClose={() => setShowHistoryModal(false)}
                sales={salesHistory}
            />

            <MemberModal
                isOpen={showMemberModal}
                onClose={() => setShowMemberModal(false)}
                onSelectMember={(member) => setActiveMember(member)}
            />

            <DeliveryModal
                isOpen={showDeliveryModal}
                onClose={() => setShowDeliveryModal(false)}
                onSave={(details) => {
                    setDeliveryDetails(details);
                    // Add $1 Delivery Charge
                    const deliveryItem = {
                        _id: 'delivery-charge',
                        name: 'Delivery Service',
                        price: 1.00,
                        barcode: 'DEL',
                        stock: 9999,
                        quantity: 1
                    };
                    // Check if already in cart
                    const exists = cart.find(c => c._id === 'delivery-charge');
                    if (!exists) {
                        addToCart(deliveryItem);
                    }
                }}
            />

            {/* HIDDEN RECEIPT FOR PRINTING ONLY */}
            <div className="hidden print:block">
                {lastSale && (
                    <ReceiptTemplate
                        items={lastSale.saleItems}
                        subtotal={lastSale.subtotal || (lastSale.totalAmount / 1.05)}
                        tax={lastSale.taxAmount || (lastSale.totalAmount - (lastSale.totalAmount / 1.05))}
                        total={lastSale.totalAmount}
                        cashierName={activeCashier?.name || 'Cashier'}
                        transactionId={lastSale._id}
                        customerName={lastSale.customer || (lastSale.delivery ? lastSale.delivery.name : undefined)}
                    />
                )}
            </div>


            {/* UNIFIED LOGIN OVERLAY */}
            {!activeCashier && (
                <div className="fixed inset-0 bg-[#c0c0c0] z-[100] flex items-center justify-center p-8 select-none font-sans">
                    <div className="bg-[#e0e0e0] border-2 border-slate-400 shadow-[10px_10px_0px_rgba(0,0,0,0.3)] w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-300">
                        {/* Title Bar */}
                        <div className="bg-[#000080] text-white p-1.5 font-bold flex justify-between items-center">
                            <div className="flex items-center gap-2">
                                <Lock size={14} className="text-yellow-400" />
                                <span className="uppercase tracking-widest text-xs">Security System - Authenticate</span>
                            </div>
                            <div className="flex gap-1">
                                <button className="w-4 h-4 bg-[#c0c0c0] border-t-white border-l-white border-b-slate-600 border-r-slate-600 border flex items-center justify-center text-black text-[10px] font-bold">_</button>
                                <button className="w-4 h-4 bg-[#c0c0c0] border-t-white border-l-white border-b-slate-600 border-r-slate-600 border flex items-center justify-center text-black text-[10px] font-bold">X</button>
                            </div>
                        </div>

                        <div className="p-10">
                            <div className="flex justify-center mb-8">
                                <div className="bg-white border-2 border-slate-400 p-6 shadow-inner rounded-sm">
                                    <UserIcon size={64} className="text-[#000080]" />
                                </div>
                            </div>

                            <h2 className="text-2xl font-black text-[#000080] mb-8 text-center uppercase tracking-tighter">Identity Required</h2>

                            <form onSubmit={handleLoginSubmit} className="space-y-6">
                                <div>
                                    <label className="text-xs font-black text-slate-500 uppercase tracking-widest mb-2 block">Choose Your Name</label>
                                    <div className="relative">
                                        <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 z-10" size={18} />
                                        <select
                                            value={loginName}
                                            onChange={(e) => setLoginName(e.target.value)}
                                            className="w-full bg-[#f0f0f0] border-2 border-slate-300 p-4 pl-12 focus:border-[#000080] outline-none font-bold transition-all text-slate-900 appearance-none relative"
                                            required
                                        >
                                            <option value="">-- SELECT IDENTITY --</option>
                                            {staffList.map(user => (
                                                <option key={user._id} value={user.name}>{user.name} ({user.role})</option>
                                            ))}
                                        </select>
                                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                                            <MoreVertical size={14} className="text-slate-400 rotate-90" />
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <div className="flex justify-between items-end mb-1">
                                        <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest flex items-center gap-1">
                                            <Lock size={10} /> Password
                                        </label>
                                        {loginError && <span className="text-[9px] font-bold text-red-600 uppercase animate-bounce">{loginError}</span>}
                                    </div>
                                    <input
                                        type="password"
                                        value={loginPassword}
                                        onChange={(e) => setLoginPassword(e.target.value)}
                                        className={`w-full bg-white border-2 ${loginError ? 'border-red-500 animate-shake' : 'border-slate-400'} p-3 text-center text-2xl font-mono tracking-[0.5em] shadow-inner focus:outline-none focus:border-[#000080]`}
                                        placeholder="••••••"
                                        required
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={isLoggingIn}
                                    className="w-full bg-[#000080] text-white py-4 font-black uppercase tracking-[0.3em] hover:bg-blue-800 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed text-lg shadow-[4px_4px_0px_rgba(0,0,0,0.2)]"
                                >
                                    {isLoggingIn ? 'Verifying...' : 'LOG IN'}
                                </button>
                            </form>

                            <div className="mt-10 border-t border-slate-400 pt-4 flex justify-between items-center text-[10px] font-black text-slate-500 uppercase">
                                <div className="tracking-widest italic">Terminal 01 SEC-SRV</div>
                                <button
                                    onClick={() => window.location.href = '/dashboard'}
                                    className="hover:text-black cursor-pointer underline"
                                >
                                    Exit to Dashboard
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <style jsx global>{`
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    25% { transform: translateX(-4px); }
                    75% { transform: translateX(4px); }
                }
                .animate-shake {
                    animation: shake 0.2s cubic-bezier(.36,.07,.19,.97) both;
                    animation-iteration-count: 2;
                }
            `}</style>
        </div>
    );
}
