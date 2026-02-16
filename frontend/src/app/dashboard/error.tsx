"use client";

import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <div className="flex flex-col items-center justify-center h-full min-h-[400px] p-6 text-center">
            <div className="bg-red-50 p-4 rounded-full mb-4">
                <AlertTriangle size={32} className="text-red-500" />
            </div>
            <h2 className="text-xl font-black text-slate-900 mb-2">Something went wrong!</h2>
            <p className="text-slate-500 mb-6 max-w-md">
                We encountered an error while loading this page. This might be due to a temporary connection issue.
            </p>
            <div className="bg-slate-100 p-4 rounded-lg mb-6 w-full max-w-md overflow-auto text-left">
                <p className="font-mono text-xs text-red-600">{error.message}</p>
            </div>
            <button
                onClick={reset}
                className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-colors"
            >
                <RefreshCw size={18} />
                Try again
            </button>
        </div>
    );
}
