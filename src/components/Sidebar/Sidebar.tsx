import React from 'react';
import {
    Play, ClipboardList, CheckCircle, Zap, Flag,
    LayoutDashboard, Shield, Calendar, BarChart2,
    Layers, Users, Inbox, Folder
} from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export const Sidebar: React.FC = () => {
    const { showToast } = useToast();

    const onDragStart = (event: React.DragEvent, nodeType: string) => {
        event.dataTransfer.setData('application/reactflow', nodeType);
        event.dataTransfer.effectAllowed = 'move';
    };

    const handleNavClick = (label: string) => {
        if (label === 'Dashboard') return; // Active view
        showToast(`${label} module is coming soon!`, 'info');
    };

    return (
        <aside className="w-64 bg-white border-r border-gray-100 flex flex-col h-full">
            <div className="p-4 space-y-1 overflow-y-auto flex-1">
                <div className="mb-6">
                    <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 px-2">General</h3>
                    <NavItem icon={LayoutDashboard} label="Dashboard" active onClick={() => handleNavClick('Dashboard')} />
                    <NavItem icon={Shield} label="Compliance" onClick={() => handleNavClick('Compliance')} />
                    <NavItem icon={Calendar} label="Scheduler" onClick={() => handleNavClick('Scheduler')} />
                    <NavItem icon={BarChart2} label="Analytics" onClick={() => handleNavClick('Analytics')} />
                </div>

                <div className="mb-6">
                    <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 px-2">Automation</h3>

                    {/* Builder Area */}
                    <div className="bg-gray-50 rounded-xl p-3 border border-gray-100">
                        <div className="flex items-center gap-2 mb-3 text-indigo-600 font-medium">
                            <Layers size={16} />
                            <span className="text-sm">Builder Tools</span>
                        </div>
                        <div className="space-y-2">
                            <DraggableItem type="start" label="Start" icon={Play} onDragStart={onDragStart} color="text-blue-500" />
                            <DraggableItem type="task" label="Task" icon={ClipboardList} onDragStart={onDragStart} color="text-yellow-500" />
                            <DraggableItem type="approval" label="Approval" icon={CheckCircle} onDragStart={onDragStart} color="text-purple-500" />
                            <DraggableItem type="automated" label="Automated" icon={Zap} onDragStart={onDragStart} color="text-green-500" />
                            <DraggableItem type="end" label="End" icon={Flag} onDragStart={onDragStart} color="text-red-500" />
                        </div>
                    </div>
                </div>

                <div>
                    <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 px-2">Resources</h3>
                    <NavItem icon={Users} label="Members" onClick={() => handleNavClick('Members')} />
                    <NavItem icon={Inbox} label="Inbox" badge="12" onClick={() => handleNavClick('Inbox')} />
                    <NavItem icon={Folder} label="Repository" onClick={() => handleNavClick('Repository')} />
                </div>
            </div>
        </aside>
    );
};

const NavItem: React.FC<{ icon: any, label: string, active?: boolean, badge?: string, onClick?: () => void }> = ({ icon: Icon, label, active, badge, onClick }) => (
    <div
        onClick={onClick}
        className={`flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer transition-colors ${active ? 'bg-indigo-50 text-indigo-600' : 'text-gray-600 hover:bg-gray-50'}`}
    >
        <div className="flex items-center gap-3">
            <Icon size={18} />
            <span className="text-sm font-medium">{label}</span>
        </div>
        {badge && <span className="text-xs bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded">{badge}</span>}
    </div>
);

const DraggableItem: React.FC<{ type: string, label: string, icon: any, onDragStart: any, color: string }> = ({ type, label, icon: Icon, onDragStart, color }) => (
    <div
        className="flex items-center gap-3 p-2 bg-white border border-gray-200 rounded-lg cursor-move hover:border-indigo-300 hover:shadow-sm transition-all"
        onDragStart={(event) => onDragStart(event, type)}
        draggable
    >
        <Icon size={16} className={color} />
        <span className="text-sm text-gray-700">{label}</span>
    </div>
);
