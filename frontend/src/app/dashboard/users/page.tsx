"use client";

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
    Users,
    UserPlus,
    Shield,
    BadgeCheck,
    Mail,
    Phone,
    MoreVertical,
    CheckCircle2,
    XCircle,
    Loader2,
    Lock
} from 'lucide-react';

export default function UsersPage() {
    const [staff, setStaff] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [isVerified, setIsVerified] = useState(false);
    const [pinInput, setPinInput] = useState('');
    const [pinError, setPinError] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [editingStaff, setEditingStaff] = useState<any>(null);
    const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'Staff' });

    const fetchStaff = async () => {
        try {
            setLoading(true);
            const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000';
            const res = await axios.get(`${API_URL}/api/users`);
            if (res.data && res.data.success) {
                setStaff(res.data.data);
            }
        } catch (error) {
            console.error('Error fetching staff:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStaff();
    }, []);

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000';
        try {
            if (editingStaff) {
                await axios.put(`${API_URL}/api/users/${editingStaff._id}`, formData);
            } else {
                await axios.post(`${API_URL}/api/users`, formData);
            }
            setShowModal(false);
            setEditingStaff(null);
            setFormData({ name: '', email: '', password: '', role: 'Staff' });
            fetchStaff();
        } catch (error) {
            console.error('Error saving staff:', error);
            alert('Failed to save staff. Please check your input.');
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this staff member?')) return;
        const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000';
        try {
            await axios.delete(`${API_URL}/api/users/${id}`);
            fetchStaff();
        } catch (error) {
            console.error('Error deleting staff:', error);
        }
    };

    const openAddModal = () => {
        setEditingStaff(null);
        setFormData({ name: '', email: '', password: '', role: 'Staff' });
        setShowModal(true);
    };

    const openEditModal = (member: any) => {
        setEditingStaff(member);
        setFormData({ name: member.name, email: member.email, password: '', role: member.role || 'Staff' });
        setShowModal(true);
    };

    const verifyPin = (e: React.FormEvent) => {
        e.preventDefault();
        if (pinInput === '1234') {
            setIsVerified(true);
            setPinError(false);
            fetchStaff();
        } else {
            setPinError(true);
            setPinInput('');
            // Shake effect or alert
            setTimeout(() => setPinError(false), 500);
        }
    };

    if (!isVerified) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center p-4">
                <div className={`bg-white p-10 rounded-[2.5rem] border-2 ${pinError ? 'border-red-500 animate-shake' : 'border-slate-200'} shadow-2xl w-full max-w-md text-center transition-all`}>
                    <div className="w-24 h-24 bg-slate-900 rounded-3xl flex items-center justify-center text-white mx-auto mb-8 shadow-xl rotate-3 hover:rotate-0 transition-transform duration-500">
                        <Shield size={48} strokeWidth={2.5} className="text-blue-400" />
                    </div>

                    <h2 className="text-3xl font-black text-slate-900 mb-2 uppercase tracking-tight">Security Check</h2>
                    <p className="text-slate-500 font-bold mb-10 uppercase text-xs tracking-widest">Enter Manager PIN to access staff</p>

                    <form onSubmit={verifyPin} className="space-y-6">
                        <div className="relative group">
                            <input
                                type="password"
                                value={pinInput}
                                onChange={(e) => setPinInput(e.target.value)}
                                className="w-full bg-slate-50 border-2 border-slate-200 p-6 text-center text-4xl font-mono tracking-[1em] rounded-3xl focus:border-blue-600 outline-none transition-all shadow-inner group-hover:border-slate-300"
                                placeholder="••••"
                                maxLength={4}
                                autoFocus
                            />
                            <Lock className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" size={24} />
                        </div>

                        {pinError && <p className="text-red-600 font-black text-[10px] uppercase animate-bounce">Access Denied: Incorrect PIN</p>}

                        <button
                            type="submit"
                            className="w-full bg-slate-900 hover:bg-black text-white py-6 rounded-3xl font-black uppercase tracking-[0.2em] shadow-xl hover:shadow-blue-900/20 active:scale-95 transition-all text-sm mb-4"
                        >
                            Verify Identity
                        </button>
                    </form>

                    <p className="text-slate-400 font-medium text-[10px] uppercase">Authorized Personnel Only</p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-6 max-w-[1600px] mx-auto">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black text-gray-900 tracking-tight">Staff Management</h1>
                    <p className="text-gray-500 font-medium">Manage user accounts, roles, and access levels.</p>
                </div>
                <button onClick={openAddModal} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-2xl transition-all shadow-lg shadow-blue-600/20 font-bold hover:scale-105 active:scale-95">
                    <UserPlus size={18} strokeWidth={3} />
                    <span>Add New Staff</span>
                </button>
            </div>

            {loading ? (
                <div className="p-20 text-center flex flex-col items-center gap-4">
                    <Loader2 size={40} className="animate-spin text-blue-600" />
                    <p className="text-slate-500 font-bold">Loading staff accounts...</p>
                </div>
            ) : (
                <>
                    {/* User Cards Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {staff.map((member) => (
                            <div key={member._id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative hover:shadow-md transition-all group overflow-hidden">
                                <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 -mr-12 -mt-12 rounded-full transition-transform group-hover:scale-110"></div>
                                <div className="absolute top-4 right-4 flex gap-2 z-10">
                                    <button onClick={() => openEditModal(member)} className="text-slate-400 hover:text-blue-600 transition-colors">
                                        <BadgeCheck size={18} />
                                    </button>
                                    <button onClick={() => handleDelete(member._id)} className="text-slate-400 hover:text-red-600 transition-colors">
                                        <XCircle size={18} />
                                    </button>
                                </div>

                                <div className="flex flex-col items-center text-center relative z-10">
                                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white mb-4 shadow-lg">
                                        <Users size={32} strokeWidth={2.5} />
                                    </div>
                                    <h3 className="font-black text-slate-900 text-lg mb-1">{member.name}</h3>
                                    <div className="flex items-center gap-1 text-[10px] font-black text-blue-700 bg-blue-50 px-3 py-1.5 rounded-full mb-4 uppercase tracking-widest">
                                        <Shield size={12} strokeWidth={3} />
                                        {member.role || 'Staff'}
                                    </div>

                                    <div className="w-full space-y-3 pt-4 border-t border-slate-50 text-left">
                                        <div className="flex items-center gap-3 text-sm text-slate-500 font-bold">
                                            <Mail size={16} className="text-slate-400" />
                                            <span className="truncate">{member.email}</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-sm text-slate-500 font-bold">
                                            <BadgeCheck size={16} className="text-slate-400" />
                                            <span className="capitalize">{member.status || 'Active'}</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-sm font-black pt-2">
                                            <CheckCircle2 size={16} className="text-green-500" />
                                            <span className="text-green-700">Online</span>
                                            <span className="text-slate-400 text-[10px] ml-auto">Updated Live</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            )}

            {/* Role Info Bar */}
            <div className="bg-slate-900 rounded-3xl p-8 text-white flex flex-col md:flex-row items-center gap-6 mt-4 relative overflow-hidden group">
                <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-700"></div>
                <div className="p-4 bg-white/10 rounded-2xl relative z-10">
                    <BadgeCheck size={32} className="text-blue-400" />
                </div>
                <div className="relative z-10">
                    <h4 className="font-black text-xl mb-1 tracking-tight">Staff Access Roles</h4>
                    <p className="text-slate-400 font-medium">Assign roles wisely to protect your business data and limit access to sensitive reports.</p>
                </div>
                {/* UI Modals */}
                {showModal && (
                    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
                        <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in duration-300">
                            <div className="bg-slate-900 p-6 text-white flex justify-between items-center">
                                <h2 className="text-xl font-black uppercase tracking-widest">{editingStaff ? 'Edit Staff' : 'Add New Staff'}</h2>
                                <button onClick={() => setShowModal(false)} className="hover:bg-white/20 p-2 rounded-xl transition-colors">
                                    <XCircle size={24} />
                                </button>
                            </div>
                            <form onSubmit={handleSave} className="p-8 space-y-6">
                                <div className="space-y-4">
                                    <div className="space-y-1">
                                        <label className="text-xs font-black uppercase text-slate-500 ml-1">Full Name</label>
                                        <input
                                            required
                                            value={formData.name}
                                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 font-bold focus:border-blue-500 outline-none transition-all"
                                            placeholder="Enter name..."
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-black uppercase text-slate-500 ml-1">Email Address</label>
                                        <input
                                            type="email"
                                            required
                                            value={formData.email}
                                            onChange={e => setFormData({ ...formData, email: e.target.value })}
                                            className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 font-bold focus:border-blue-500 outline-none transition-all"
                                            placeholder="staff@example.com"
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-black uppercase text-slate-500 ml-1">Password {editingStaff && '(Leave blank to keep current)'}</label>
                                        <input
                                            type="password"
                                            required={!editingStaff}
                                            value={formData.password}
                                            onChange={e => setFormData({ ...formData, password: e.target.value })}
                                            className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 font-bold focus:border-blue-500 outline-none transition-all"
                                            placeholder="••••••••"
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-black uppercase text-slate-500 ml-1">Role / Rank</label>
                                        <select
                                            value={formData.role}
                                            onChange={e => setFormData({ ...formData, role: e.target.value })}
                                            className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 font-bold focus:border-blue-500 outline-none transition-all appearance-none"
                                        >
                                            <option value="Staff">Staff / Cashier</option>
                                            <option value="Manager">Manager</option>
                                            <option value="Admin">System Administrator</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="flex gap-4 pt-4">
                                    <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-4 font-black text-slate-500 hover:bg-slate-50 rounded-2xl transition-all">CANCEL</button>
                                    <button type="submit" className="flex-1 py-4 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-2xl shadow-lg shadow-blue-600/20 transition-all active:scale-95">SAVE STAFF</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
