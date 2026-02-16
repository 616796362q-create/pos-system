"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import axios from 'axios';
import {
    DollarSign,
    ShoppingBag,
    Users,
    TrendingUp,
    ArrowUpRight,
    ArrowDownRight,
    Package,
    ShoppingCart,
    ExternalLink,
    Zap,
    Activity,
    Clock,
    CheckCircle2,
    LogOut
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';

const StatCard = ({ title, value, status, icon: Icon, gradient }: any) => (
    <div className="relative group overflow-hidden bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
        <div className={`absolute top-0 right-0 w-32 h-32 -mr-8 -mt-8 opacity-5 group-hover:opacity-10 transition-opacity rounded-full bg-slate-900`}></div>
        <div className="flex flex-col h-full justify-between relative z-10">
            <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-2xl bg-gradient-to-br ${gradient} text-white shadow-lg`}>
                    <Icon size={22} strokeWidth={2.5} />
                </div>
                <span className={`flex items-center gap-1 text-[10px] font-black px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 uppercase tracking-widest border border-blue-100`}>
                    {status}
                </span>
            </div>
            <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">{title}</p>
                <h3 className="text-3xl font-black text-slate-900 tracking-tighter">{value}</h3>
            </div>
        </div>
    </div>
);

export default function Dashboard() {
    const [stats, setStats] = useState({
        revenue: 0,
        salesCount: 0,
        productCount: 0,
        userCount: 0
    });
    const [allSales, setAllSales] = useState<any[]>([]);
    const [recentSales, setRecentSales] = useState<any[]>([]);
    const [chartData, setChartData] = useState<any[]>([]);
    const [activeCashier, setActiveCashier] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    const handleLogout = () => {
        // Clear session data
        localStorage.removeItem('active_cashier');
        // Redirect to POS/Login page using physical file path for Electron static build
        if (window.location.protocol === 'file:') {
            window.location.href = 'pos.html';
        } else {
            router.push('/pos');
        }
    };

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                setLoading(true);
                const savedCashier = localStorage.getItem('active_cashier');
                const user = savedCashier ? JSON.parse(savedCashier) : null;
                setActiveCashier(user);

                const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000';

                let salesUrl = `${API_URL}/api/sales`;
                const isAdmin = user && (user.role?.toLowerCase() === 'admin' || user.role?.toLowerCase() === 'manager');
                if (user && !isAdmin) {
                    salesUrl += `?cashierId=${user._id}`;
                }

                const [salesRes, productsRes, usersRes] = await Promise.all([
                    axios.get(salesUrl),
                    axios.get(`${API_URL}/api/products`),
                    axios.get(`${API_URL}/api/users`)
                ]);

                if (salesRes.data.success) {
                    const sales = salesRes.data.sales;
                    setAllSales(sales);
                    const totalRev = sales.reduce((acc: number, s: any) => acc + s.totalAmount, 0);
                    setStats(prev => ({
                        ...prev,
                        revenue: totalRev,
                        salesCount: sales.length
                    }));
                    setRecentSales(sales.slice(0, 5));

                    // Aggregate sales by day for the chart
                    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
                    const salesByDay: { [key: string]: number } = {
                        'Sun': 0, 'Mon': 0, 'Tue': 0, 'Wed': 0, 'Thu': 0, 'Fri': 0, 'Sat': 0
                    };

                    sales.forEach((sale: any) => {
                        const day = days[new Date(sale.createdAt).getDay()];
                        salesByDay[day] += sale.totalAmount;
                    });

                    // Order the chart data starting from Monday or just fixed order
                    const orderedData = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => ({
                        name: day,
                        sales: salesByDay[day]
                    }));
                    setChartData(orderedData);
                }

                if (productsRes.data.products) {
                    setStats(prev => ({ ...prev, productCount: productsRes.data.products.length || 0 }));
                }
                if (usersRes.data.success) {
                    setStats(prev => ({ ...prev, userCount: usersRes.data.count || 0 }));
                }
            } catch (error) {
                console.error('Error fetching dashboard data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    return (
        <div className="min-h-screen relative p-2 md:p-8 overflow-hidden bg-slate-50">
            <div className="relative z-10 space-y-8 max-w-[1600px] mx-auto">
                <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <span className="bg-blue-600 w-2 h-6 rounded-full"></span>
                            <p className="text-xs font-black text-blue-600 uppercase tracking-widest">Analytics Portal</p>
                        </div>
                        <h1 className="text-5xl font-black text-slate-900 tracking-tight leading-none">System <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Dashboard</span></h1>
                        <p className="text-slate-500 font-bold mt-4 text-lg">Real-time performance metrics for your supermarket.</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="text-right">
                            <p className="text-xs font-black text-slate-400 uppercase">System Status</p>
                            <p className="font-black text-green-600 flex items-center gap-1"><Activity size={14} /> ONLINE</p>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 px-4 py-3 bg-red-50 text-red-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all duration-300 border border-red-100 shadow-sm"
                        >
                            <LogOut size={18} />
                            <span>Sign Out</span>
                        </button>
                    </div>
                </header>

                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20 text-slate-400 gap-2 min-h-[400px]">
                        <Activity className="animate-spin text-blue-500" size={48} />
                        <p className="font-black uppercase tracking-widest text-xs">Syncing Live Data...</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <StatCard
                            title="Total Revenue"
                            value={`$${stats.revenue.toLocaleString(undefined, { minimumFractionDigits: 2 })}`}
                            status="Live Database"
                            icon={DollarSign}
                            gradient="from-emerald-500 to-teal-600"
                        />
                        <StatCard
                            title="Completed Sales"
                            value={stats.salesCount.toString()}
                            status="Total Transactions"
                            icon={ShoppingBag}
                            gradient="from-blue-500 to-indigo-600"
                        />
                        <StatCard
                            title="Total Products"
                            value={stats.productCount.toString()}
                            status="In Inventory"
                            icon={Package}
                            gradient="from-orange-500 to-amber-600"
                        />
                        <StatCard
                            title="Active Staff"
                            value={stats.userCount.toString()}
                            status="System Users"
                            icon={Users}
                            gradient="from-rose-500 to-pink-600"
                        />
                    </div>
                )}
                {!loading && (
                    <div className="space-y-8">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {/* Sales Chart */}
                            <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden group">
                                <div className="flex items-center justify-between mb-8">
                                    <div>
                                        <h3 className="text-xl font-black text-slate-900 tracking-tight">Revenue Overview</h3>
                                        <p className="text-sm font-bold text-slate-400">Weekly Performance Data (Based on DB Sales)</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <button className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-black uppercase tracking-widest">Weekly</button>
                                        <button className="px-4 py-2 bg-slate-100 text-slate-600 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-200 transition-colors">Monthly</button>
                                    </div>
                                </div>
                                <div className="h-[350px] w-full">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <AreaChart data={chartData}>
                                            <defs>
                                                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3} />
                                                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                                                </linearGradient>
                                            </defs>
                                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                            <XAxis
                                                dataKey="name"
                                                axisLine={false}
                                                tickLine={false}
                                                tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 600 }}
                                                dy={10}
                                            />
                                            <YAxis
                                                axisLine={false}
                                                tickLine={false}
                                                tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 600 }}
                                                tickFormatter={(value) => `$${value}`}
                                            />
                                            <Tooltip
                                                contentStyle={{
                                                    backgroundColor: '#1e293b',
                                                    border: 'none',
                                                    borderRadius: '12px',
                                                    color: '#fff',
                                                    fontSize: '12px',
                                                    fontWeight: 'bold',
                                                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                                                }}
                                                itemStyle={{ color: '#60a5fa' }}
                                                cursor={{ stroke: '#2563eb', strokeWidth: 2 }}
                                            />
                                            <Area
                                                type="monotone"
                                                dataKey="sales"
                                                stroke="#2563eb"
                                                strokeWidth={4}
                                                fillOpacity={1}
                                                fill="url(#colorSales)"
                                                animationDuration={1500}
                                            />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>

                            {/* Recent Transactions */}
                            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col">
                                <div className="flex items-center justify-between mb-8">
                                    <h3 className="text-xl font-black text-slate-900 tracking-tight">Recent Sales</h3>
                                    <Link href="/dashboard/sales" className="text-blue-600 font-black text-xs uppercase tracking-widest flex items-center gap-1 hover:underline">
                                        View All <ArrowUpRight size={14} />
                                    </Link>
                                </div>
                                <div className="space-y-6 flex-1">
                                    {recentSales.length > 0 ? recentSales.map((sale) => (
                                        <div key={sale._id} className="flex items-center gap-4 group cursor-pointer">
                                            <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-900 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 shadow-sm font-black overflow-hidden relative">
                                                <ShoppingCart size={20} />
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex justify-between items-start mb-1">
                                                    <p className="font-black text-slate-900 text-sm truncate max-w-[120px]">
                                                        {sale.saleItems.length} Items - {sale.paymentMethod}
                                                    </p>
                                                    <p className="font-black text-slate-900 text-sm">${sale.totalAmount.toFixed(2)}</p>
                                                </div>
                                                <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                                    <Clock size={10} /> {new Date(sale.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                    <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                                                    <span className="text-green-600 flex items-center gap-0.5"><CheckCircle2 size={10} /> Completed</span>
                                                </div>
                                            </div>
                                        </div>
                                    )) : (
                                        <div className="text-center py-20">
                                            <Activity size={40} className="mx-auto text-slate-200 mb-4" />
                                            <p className="text-slate-400 font-bold">No sales recorded yet.</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Staff Performance Section - Only for Admin */}
                        {activeCashier?.role === 'admin' && (
                            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                                <div className="flex items-center justify-between mb-8">
                                    <div>
                                        <h3 className="text-xl font-black text-slate-900 tracking-tight">Staff Performance</h3>
                                        <p className="text-sm font-bold text-slate-400">Total revenue generated by each cashier.</p>
                                    </div>
                                    <Users className="text-blue-600" size={24} />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {Object.entries(
                                        allSales.reduce((acc: any, sale: any) => {
                                            const name = sale.cashier?.name || 'Admin/System';
                                            acc[name] = (acc[name] || 0) + sale.totalAmount;
                                            return acc;
                                        }, {})
                                    ).map(([name, total]: any) => (
                                        <div key={name} className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                                            <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-black">
                                                {name.substring(0, 2).toUpperCase()}
                                            </div>
                                            <div>
                                                <p className="text-xs font-black text-slate-400 uppercase tracking-widest">{name}</p>
                                                <p className="text-xl font-black text-slate-900">${total.toFixed(2)}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
