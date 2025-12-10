import React, { type ReactNode } from 'react';
import { Handle, Position } from 'reactflow';
import clsx from 'clsx';
import type { LucideIcon } from 'lucide-react';

interface BaseNodeProps {
    label: string;
    subLabel?: string;
    icon: LucideIcon;
    colorClass: string; // e.g., 'border-blue-500'
    iconBgClass: string; // e.g., 'bg-blue-100 text-blue-600'
    children?: ReactNode;
    selected?: boolean;
    handles: 'source' | 'target' | 'both';
}

export const BaseNode: React.FC<BaseNodeProps> = ({
    label,
    subLabel,
    icon: Icon,
    colorClass,
    iconBgClass,
    selected,
    handles
}) => {
    // Extract border color from colorClass for header border
    const borderColor = colorClass.replace('border-', 'border-');

    return (
        <div
            className={clsx(
                "w-[280px] bg-white border shadow-sm transition-all relative group font-sans rounded",
                selected ? "border-indigo-500 ring-1 ring-indigo-500 shadow-md" : "border-gray-300 hover:border-gray-400"
            )}
        >
            {(handles === 'target' || handles === 'both') && (
                <Handle type="target" position={Position.Top} className="w-3 h-3 bg-gray-400 !border-2 !border-white -mt-1.5" />
            )}

            {/* Header */}
            <div className={clsx("px-4 py-3 border-b flex items-center justify-between bg-gray-50/50 rounded-t", borderColor)}>
                <div className="flex items-center gap-3">
                    <div className={clsx("p-1.5 rounded flex items-center justify-center text-white shadow-sm", iconBgClass)}>
                        <Icon size={14} strokeWidth={2.5} />
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-900 text-sm leading-tight">{label}</h3>
                        <p className="text-[10px] font-medium text-gray-500 uppercase tracking-wide">{subLabel || "Workflow Step"}</p>
                    </div>
                </div>
                <div className="text-gray-300">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="5" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="12" cy="19" r="2" /></svg>
                </div>
            </div>

            {/* Body */}
            <div className="p-4 bg-white">
                {/* Functional Metrics Grid */}
                <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
                    <div className="bg-gray-50 border border-gray-100 p-1.5 rounded flex flex-col">
                        <span className="text-[9px] text-gray-400 uppercase">Task ID</span>
                        <span className="font-mono text-[10px] font-medium text-gray-700">TSK-{Math.floor(Math.random() * 9999)}</span>
                    </div>
                    <div className="bg-gray-50 border border-gray-100 p-1.5 rounded flex flex-col">
                        <span className="text-[9px] text-gray-400 uppercase">SLA</span>
                        <span className="font-medium">24h</span>
                    </div>
                </div>
            </div>

            {/* Placeholder for small graph or status line if needed */}
            <div className="px-4 py-2">
                <div className={clsx("h-1 w-full rounded-full opacity-20", colorClass.replace('border-', 'bg-'))}>
                    <div className={clsx("h-1 rounded-full w-2/3", colorClass.replace('border-', 'bg-'))}></div>
                </div>
            </div>

            {/* Footer Metrics */}
            <div className="px-4 py-3 border-t border-gray-50 flex items-center gap-2 mt-auto">
                <div className="flex items-center gap-1.5 px-2 py-1 bg-gray-50 rounded text-[10px] font-medium text-gray-600 border border-gray-100">
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span> 11
                </div>
                <div className="flex items-center gap-1.5 px-2 py-1 bg-gray-50 rounded text-[10px] font-medium text-gray-600 border border-gray-100">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span> 27
                </div>
                <div className="flex items-center gap-1.5 px-2 py-1 bg-gray-50 rounded text-[10px] font-medium text-gray-600 border border-gray-100">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span> 41
                </div>
                <div className="flex items-center gap-1.5 px-2 py-1 bg-indigo-50 rounded text-[10px] font-medium text-indigo-600 border border-indigo-100">
                    → 72
                </div>
            </div>

            {(handles === 'source' || handles === 'both') && (
                <Handle type="source" position={Position.Bottom} className="w-3 h-3 bg-gray-400 !border-2 !border-white -mb-1.5" />
            )}
        </div>
    );
}
