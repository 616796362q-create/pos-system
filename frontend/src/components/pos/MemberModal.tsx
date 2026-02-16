import React, { useState, useEffect } from 'react';
import { X, User, Plus, Loader2 } from 'lucide-react';
import axios from 'axios';

interface MemberModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSelectMember: (member: { name: string; id?: string }) => void;
}

export const MemberModal: React.FC<MemberModalProps> = ({ isOpen, onClose, onSelectMember }) => {
    const [members, setMembers] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [customName, setCustomName] = useState('');
    const [customPhone, setCustomPhone] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        if (isOpen) {
            fetchMembers();
        }
    }, [isOpen]);

    const fetchMembers = async () => {
        setLoading(true);
        try {
            const res = await axios.get('http://127.0.0.1:5000/api/members');
            if (res.data && res.data.success) {
                setMembers(res.data.data);
            }
        } catch (err) {
            console.error('Error fetching members:', err);
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    const handleSelect = (member: { name: string; id?: string }) => {
        onSelectMember(member);
        onClose();
    };

    const handleNewMemberSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (customName.trim() && customPhone.trim()) {
            setLoading(true);
            try {
                const res = await axios.post('http://127.0.0.1:5000/api/members', {
                    name: customName,
                    phone: customPhone
                });
                if (res.data && res.data.success) {
                    handleSelect({ name: res.data.data.name, id: res.data.data._id });
                    setCustomName('');
                    setCustomPhone('');
                }
            } catch (err: any) {
                setError(err.response?.data?.error || 'Failed to add member');
            } finally {
                setLoading(false);
            }
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm select-none">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
                <div className="bg-[#000080] p-4 text-white flex justify-between items-center">
                    <h2 className="font-bold uppercase tracking-wider flex items-center gap-2">
                        <User size={20} /> Select Member
                    </h2>
                    <button onClick={onClose} className="p-1 hover:bg-white/20 rounded">
                        <X size={20} />
                    </button>
                </div>

                <div className="p-6">
                    <div className="max-h-[300px] overflow-y-auto mb-6 pr-2">
                        {loading && members.length === 0 ? (
                            <div className="flex justify-center p-8">
                                <Loader2 className="animate-spin text-blue-600" size={32} />
                            </div>
                        ) : members.length === 0 ? (
                            <p className="text-center text-slate-400 py-8 font-bold italic">No members found.</p>
                        ) : (
                            <div className="grid grid-cols-2 gap-3">
                                {members.map(member => (
                                    <button
                                        key={member._id}
                                        onClick={() => handleSelect({ name: member.name, id: member._id })}
                                        className="p-3 bg-slate-50 border-2 border-slate-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all font-bold text-slate-700 flex flex-col items-center gap-1 text-xs"
                                    >
                                        <User size={20} className="text-blue-500" />
                                        <span className="truncate w-full">{member.name}</span>
                                        <span className="text-[10px] text-slate-400 font-normal">{member.phone}</span>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="border-t border-slate-200 pt-4">
                        <p className="text-xs font-bold text-slate-500 uppercase mb-3">Add New Member</p>
                        {error && <p className="text-[10px] text-red-600 font-bold mb-2 uppercase">{error}</p>}
                        <form onSubmit={handleNewMemberSubmit} className="space-y-3">
                            <input
                                type="text"
                                value={customName}
                                onChange={(e) => setCustomName(e.target.value)}
                                className="w-full border-2 border-slate-300 rounded-lg px-3 py-2 font-bold focus:border-blue-500 outline-none"
                                placeholder="Full Name..."
                                required
                            />
                            <div className="flex gap-2">
                                <input
                                    type="tel"
                                    value={customPhone}
                                    onChange={(e) => setCustomPhone(e.target.value)}
                                    className="flex-1 border-2 border-slate-300 rounded-lg px-3 py-2 font-bold focus:border-blue-500 outline-none"
                                    placeholder="Phone Number..."
                                    required
                                />
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="bg-green-600 text-white px-4 rounded-lg font-bold hover:bg-green-700 disabled:opacity-50"
                                >
                                    {loading ? <Loader2 className="animate-spin" size={20} /> : <Plus size={20} />}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};
