"use client";

import React, { useState } from 'react';

import { Lock, Save, ArrowLeft, ShieldCheck, AlertTriangle } from 'lucide-react';
import Link from 'next/link';

export default function SecuritySettingsPage() {
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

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
                        <h1 className="text-2xl font-bold text-gray-900">Security & Access</h1>
                        <p className="text-gray-500">Manage passwords and account security.</p>
                    </div>
                </div>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm space-y-8">

                {/* Password Change */}
                <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <Lock className="text-orange-500" size={24} />
                        Change Password
                    </h3>

                    <div className="bg-orange-50 border border-orange-100 p-4 rounded-xl mb-6 flex items-start gap-3">
                        <AlertTriangle className="text-orange-500 shrink-0 mt-0.5" size={20} />
                        <div className="text-sm text-orange-800">
                            <p className="font-bold mb-1">Security Recommendation:</p>
                            <ul className="list-disc pl-4 space-y-1">
                                <li>Use at least 8 characters.</li>
                                <li>Include numbers and symbols.</li>
                                <li>Do not use common names or simple sequences.</li>
                            </ul>
                        </div>
                    </div>

                    <div className="space-y-4 max-w-md">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Current Password</label>
                            <input
                                type="password"
                                value={currentPassword}
                                onChange={(e) => setCurrentPassword(e.target.value)}
                                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-mono"
                                placeholder="••••••••"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">New Password</label>
                            <input
                                type="password"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-mono"
                                placeholder="••••••••"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Confirm New Password</label>
                            <input
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-mono"
                                placeholder="••••••••"
                            />
                        </div>

                        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-blue-200 mt-4">
                            <Save size={18} />
                            Update Password
                        </button>
                    </div>
                </div>

                <div className="border-t border-slate-100"></div>

                {/* 2FA Section (Placeholder) */}
                <div className="opacity-50 pointer-events-none">
                    <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <ShieldCheck className="text-emerald-500" size={24} />
                        Two-Factor Authentication (2FA)
                    </h3>
                    <p className="text-sm text-gray-500 mb-4">Add an extra layer of security to your account.</p>
                    <button className="flex items-center gap-2 bg-gray-100 text-gray-400 px-5 py-2.5 rounded-xl font-bold border border-gray-200">
                        Enable 2FA (Coming Soon)
                    </button>
                </div>
            </div>
        </div>
    );
}
