import React, { useState } from 'react';
import { X, Truck, Save } from 'lucide-react';

interface DeliveryModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (details: { name: string; phone: string; address: string }) => void;
}

export const DeliveryModal: React.FC<DeliveryModalProps> = ({ isOpen, onClose, onSave }) => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        address: ''
    });

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
        onClose();
        setFormData({ name: '', phone: '', address: '' });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm select-none">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
                <div className="bg-[#000080] p-4 text-white flex justify-between items-center">
                    <h2 className="font-bold uppercase tracking-wider flex items-center gap-2">
                        <Truck size={20} /> Delivery Details
                    </h2>
                    <button onClick={onClose} className="p-1 hover:bg-white/20 rounded">
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Customer Name</label>
                        <input
                            required
                            type="text"
                            className="w-full border-2 border-slate-300 rounded-lg px-3 py-2 font-bold focus:border-blue-500 outline-none"
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Phone Number</label>
                        <input
                            required
                            type="tel"
                            className="w-full border-2 border-slate-300 rounded-lg px-3 py-2 font-bold focus:border-blue-500 outline-none"
                            value={formData.phone}
                            onChange={e => setFormData({ ...formData, phone: e.target.value })}
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Address / Location</label>
                        <textarea
                            required
                            className="w-full border-2 border-slate-300 rounded-lg px-3 py-2 font-bold focus:border-blue-500 outline-none h-24 resize-none"
                            value={formData.address}
                            onChange={e => setFormData({ ...formData, address: e.target.value })}
                        ></textarea>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-3 rounded-xl font-black uppercase tracking-widest hover:bg-blue-700 flex items-center justify-center gap-2 shadow-lg"
                    >
                        <Save size={18} /> Save Details
                    </button>
                </form>
            </div>
        </div>
    );
};
