import React from 'react';
import { LogOut, RefreshCw, PauseCircle, UserCog, ShieldAlert } from 'lucide-react';

interface ActionButtonProps {
    label: string;
    color: string;
    icon?: React.ElementType;
    onClick?: () => void;
}

const ActionBtn: React.FC<ActionButtonProps> = ({ label, color, icon: Icon, onClick }) => (
    <button
        onClick={onClick}
        className={`${color} text-white flex flex-col items-center justify-center p-2 rounded-sm shadow-sm hover:brightness-110 active:scale-95 transition-all text-xs font-bold border-b-4 border-black/20`}
    >
        {Icon && <Icon size={18} className="mb-1" />}
        <span className="uppercase tracking-tight text-[10px] md:text-xs">{label}</span>
    </button>
);

export const ActionButtons = () => {
    return (
        <div className="grid grid-cols-5 md:grid-cols-8 gap-2 p-2 bg-slate-200 border-t border-slate-300">
            <ActionBtn label="Logoff" color="bg-red-600" icon={LogOut} />
            <ActionBtn label="Transactions" color="bg-emerald-600" icon={RefreshCw} />
            <ActionBtn label="Suspend" color="bg-orange-500" icon={PauseCircle} />
            <ActionBtn label="Manager" color="bg-blue-600" icon={UserCog} />
            <ActionBtn label="Admin" color="bg-indigo-600" icon={ShieldAlert} />
            {/* Placeholders to fill the bar */}
            <ActionBtn label="Reprint" color="bg-slate-500" />
            <ActionBtn label="Drawer" color="bg-slate-500" />
            <ActionBtn label="More..." color="bg-slate-600" />
        </div>
    );
};
