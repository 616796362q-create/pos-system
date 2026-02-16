"use client";

import React from 'react';
import Link from 'next/link';

import {
    Bell,
    Lock,
    User,
    Store,
    ChevronRight,
    Globe
} from 'lucide-react';

const SETTINGS_GROUPS = [
    {
        title: 'General',
        items: [
            { icon: User, label: 'Profile Settings', desc: 'Manage your account information', color: 'bg-blue-100 text-blue-600', path: '/dashboard/settings/profile' },
            { icon: Store, label: 'Store Configuration', desc: 'Shop name, address, and VAT details', color: 'bg-purple-100 text-purple-600', path: '/dashboard/settings/store' },
            { icon: Globe, label: 'Language & Region', desc: 'System language and currency settings', color: 'bg-emerald-100 text-emerald-600', path: '/dashboard/settings/region' },
        ]
    },
    {
        title: 'Security & Access',
        items: [
            { icon: Lock, label: 'Passwords & Auth', desc: 'Update passwords and 2FA', color: 'bg-orange-100 text-orange-600', path: '/dashboard/settings/security' },
            { icon: Bell, label: 'Notifications', desc: 'Configure system and stock alerts', color: 'bg-pink-100 text-pink-600', path: '/dashboard/settings/notifications' },
        ]
    }
];

export default function SettingsPage() {
    return (
        <div className="flex flex-col gap-8 max-w-4xl mx-auto">
            <div className="mb-2">
                <h1 className="text-3xl font-bold text-gray-900 tracking-tight">System Settings</h1>
                <p className="text-gray-500 mt-1">Configure your POS environment and organization preferences.</p>
            </div>

            <div className="space-y-10">
                {SETTINGS_GROUPS.map((group) => (
                    <div key={group.title}>
                        <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4 px-1">{group.title}</h2>
                        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden divide-y divide-slate-100">
                            {group.items.map((item) => (
                                <Link
                                    key={item.label}
                                    href={item.path}
                                    className="w-full flex items-center justify-between p-5 hover:bg-slate-50 transition-colors group text-left"
                                >
                                    <div className="flex items-center gap-5">
                                        <div className={`p-3 rounded-lg ${item.color} shadow-sm group-hover:bg-opacity-80 transition-all`}>
                                            <item.icon size={22} strokeWidth={2} />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-gray-900 text-base">{item.label}</h3>
                                            <p className="text-sm text-gray-500">{item.desc}</p>
                                        </div>
                                    </div>
                                    <ChevronRight size={20} className="text-gray-300 group-hover:text-gray-500 transition-colors mr-2" />
                                </Link>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* System Info */}
            <div className="text-center pt-12 mt-4">
                <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">SuperPOS Version 1.0.0-PRO</p>
                <p className="text-xs text-gray-300 mt-2 font-medium">Built with ❤️ for Modern Supermarkets</p>
            </div>
        </div>
    );
}
