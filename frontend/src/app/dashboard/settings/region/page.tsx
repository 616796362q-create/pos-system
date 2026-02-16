"use client";

import React from 'react';

import { Globe, DollarSign, Save, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function RegionSettingsPage() {
    return (
        <div className="max-w-4xl mx-auto flex flex-col gap-6">
            <div className="flex flex-col gap-4">
                <Link
                    href="/dashboard/settings"
                    className="flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600 transition-colors w-fit"
                >
                    <ArrowLeft size={16} />
                    Back to Settings
                </Link>
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Language & Region</h1>
                        <p className="text-gray-500">Manage system language and currency preferences.</p>
                    </div>
                    <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold transition-all shadow-lg shadow-blue-200">
                        <Save size={18} />
                        Save Changes
                    </button>
                </div>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm space-y-8">
                {/* Language Section */}
                <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <Globe className="text-blue-500" size={24} />
                        System Language
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="border-2 border-blue-500 bg-blue-50 p-4 rounded-xl cursor-pointer flex items-center justify-between">
                            <span className="font-bold text-blue-900">English (US)</span>
                            <div className="w-4 h-4 rounded-full bg-blue-500 border-2 border-white ring-2 ring-blue-200"></div>
                        </div>
                        <div className="border-2 border-slate-200 p-4 rounded-xl cursor-pointer flex items-center justify-between hover:border-slate-300 transition-colors">
                            <span className="font-bold text-slate-600">Somali</span>
                            <div className="w-4 h-4 rounded-full border-2 border-slate-300"></div>
                        </div>
                        <div className="border-2 border-slate-200 p-4 rounded-xl cursor-pointer flex items-center justify-between hover:border-slate-300 transition-colors">
                            <span className="font-bold text-slate-600">Arabic</span>
                            <div className="w-4 h-4 rounded-full border-2 border-slate-300"></div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-slate-100"></div>

                {/* Currency Section */}
                <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <DollarSign className="text-green-500" size={24} />
                        Currency Settings
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Primary Currency</label>
                            <select className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium">
                                <option value="USD">USD ($)</option>
                                <option value="SOS">SOS (Shilinka)</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Currency Symbol Position</label>
                            <select className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium">
                                <option value="left">Left ($100)</option>
                                <option value="right">Right (100$)</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
