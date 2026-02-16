"use client";

import React from 'react';
import { Loader2 } from 'lucide-react';

export default function Loading() {
    return (
        <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-slate-400">
            <Loader2 size={40} className="animate-spin text-blue-600 mb-4" />
            <p className="font-medium animate-pulse">Loading dashboard content...</p>
        </div>
    );
}
