"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    ShoppingCart,
    Package,
    Users,
    Settings,
    LogOut,
    Store
} from 'lucide-react';
import clsx from 'clsx';

const MENU_ITEMS = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'POS', icon: Store, path: '/pos' },
    { name: 'Inventory', icon: Package, path: '/dashboard/inventory' },
    { name: 'Sales History', icon: ShoppingCart, path: '/dashboard/sales' },
    { name: 'Staff', icon: Users, path: '/dashboard/users' },
    { name: 'Settings', icon: Settings, path: '/dashboard/settings' },
];

export const Sidebar = () => {
    const pathname = usePathname();

    return (
        <div className="flex flex-col h-screen w-64 bg-slate-900 text-white shadow-xl transition-all duration-300">
            {/* Logo */}
            <div className="flex items-center gap-3 p-6 border-b border-slate-800">
                <div className="bg-blue-600 p-2 rounded-lg">
                    <Store size={24} className="text-white" />
                </div>
                <div>
                    <h1 className="text-xl font-bold tracking-wide">SuperPOS</h1>
                    <p className="text-xs text-slate-400">Admin Panel</p>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 py-6 px-3 space-y-1">
                {MENU_ITEMS.map((item) => {
                    // Check if the current path starts with the item's path
                    // Handle exact match for dashboard root to avoid it being active for sub-routes if desired, 
                    // or keep it simple. Here we use exact match for root '/dashboard' and prefix match for others?
                    // Actually, exact match or sub-path match.
                    const isActive = pathname === item.path || (item.path !== '/dashboard' && pathname.startsWith(item.path));

                    return (
                        <Link
                            key={item.path}
                            href={item.path}
                            className={clsx(
                                "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group relative overflow-hidden",
                                isActive
                                    ? "bg-blue-600 text-white shadow-lg shadow-blue-900/50 translate-x-1"
                                    : "text-slate-400 hover:bg-slate-800 hover:text-white hover:translate-x-1"
                            )}
                        >
                            <item.icon size={20} className={clsx("transition-transform group-hover:scale-110", isActive && "text-white")} />
                            <span className="font-medium relative z-10">{item.name}</span>
                            {isActive && (
                                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-500 z-0"></div>
                            )}
                        </Link>
                    );
                })}
            </nav>

            {/* Footer / Logout */}
            <div className="p-4 border-t border-slate-800">
                <button className="flex items-center gap-3 w-full px-4 py-3 text-red-400 hover:bg-slate-800 rounded-lg transition-colors">
                    <LogOut size={20} />
                    <span className="font-medium">Sign Out</span>
                </button>
            </div>
        </div>
    );
};
