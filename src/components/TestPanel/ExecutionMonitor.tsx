import React, { useMemo, useState } from 'react';
import { useWorkflow } from '../../hooks/useWorkflow';
import { Check, X, Clock, User, ArrowRight, Activity, Filter } from 'lucide-react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

export const ExecutionMonitor: React.FC = () => {
    const { tasks, updateTaskStatus, isSimulating, closeSimulation } = useWorkflow();
    const [filter, setFilter] = useState<'all' | 'pending' | 'completed' | 'attention'>('all');
    const [assigneeFilter, setAssigneeFilter] = useState<string>('');

    // Derived statistics
    const stats = useMemo(() => {
        const total = tasks.length;
        const completed = tasks.filter(t => t.status === 'completed' || t.status === 'approved').length;
        const pending = tasks.filter(t => t.status === 'pending').length;
        const progress = total === 0 ? 0 : Math.round((completed / total) * 100);
        return { total, completed, pending, progress };
    }, [tasks]);

    // Filtered tasks
    const filteredTasks = tasks.filter(task => {
        // Status Filter
        if (filter === 'pending' && task.status !== 'pending') return false;
        if (filter === 'completed' && !['completed', 'approved', 'rejected'].includes(task.status)) return false;
        if (filter === 'attention' && task.status === 'rejected') return false;

        // Assignee search
        if (assigneeFilter && !task.assignee.toLowerCase().includes(assigneeFilter.toLowerCase())) return false;

        return true;
    });

    if (!isSimulating) return null;

    return (
        <div className="fixed inset-y-0 right-0 w-[600px] bg-white shadow-2xl z-50 transform transition-transform duration-300 flex flex-col border-l border-gray-200">
            {/* Header */}
            <div className="h-16 border-b border-gray-100 flex items-center justify-between px-6 bg-gray-50/50">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-indigo-100 rounded text-indigo-700">
                        <Activity size={18} />
                    </div>
                    <div>
                        <h2 className="font-semibold text-gray-900">Task Monitor</h2>
                        <span className="text-xs text-gray-500 font-medium">Live Execution Tracking</span>
                    </div>
                </div>
                <button
                    onClick={closeSimulation}
                    className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600 transition-colors"
                >
                    <X size={20} />
                </button>
            </div>

            {/* Metrics Bar */}
            <div className="grid grid-cols-3 divide-x divide-gray-100 border-b border-gray-100 bg-white">
                <div className="p-4 text-center">
                    <div className="text-2xl font-bold text-gray-900">{stats.progress}%</div>
                    <div className="text-xs text-gray-500 uppercase tracking-wide font-medium">Progress</div>
                </div>
                <div className="p-4 text-center">
                    <div className="text-2xl font-bold text-emerald-600">{stats.completed}</div>
                    <div className="text-xs text-gray-500 uppercase tracking-wide font-medium">Completed</div>
                </div>
                <div className="p-4 text-center">
                    <div className="text-2xl font-bold text-amber-500">{stats.pending}</div>
                    <div className="text-xs text-gray-500 uppercase tracking-wide font-medium">Pending</div>
                </div>
            </div>

            {/* Toolbar */}
            <div className="p-4 border-b border-gray-100 bg-white flex items-center gap-3">
                <div className="relative flex-1">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                    <input
                        type="text"
                        placeholder="Filter by Assignee..."
                        className="w-full pl-9 pr-3 py-1.5 text-sm border border-gray-200 rounded bg-gray-50 focus:bg-white focus:ring-1 focus:ring-indigo-500 outline-none transition-all"
                        value={assigneeFilter}
                        onChange={(e) => setAssigneeFilter(e.target.value)}
                    />
                </div>
                <div className="flex bg-gray-100 p-0.5 rounded">
                    {['all', 'pending', 'completed'].map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f as any)}
                            className={twMerge(
                                "text-xs font-medium px-3 py-1.5 rounded transition-all capitalize",
                                filter === f ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"
                            )}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            {/* Task Grid */}
            <div className="flex-1 overflow-y-auto bg-gray-50 p-4">
                <div className="space-y-3">
                    {filteredTasks.length === 0 ? (
                        <div className="text-center py-12 text-gray-400">
                            <Filter size={32} className="mx-auto mb-3 opacity-20" />
                            <p className="text-sm">No tasks match your filter.</p>
                        </div>
                    ) : (
                        filteredTasks.map((task) => (
                            <TaskRow key={task.id} task={task} onUpdate={updateTaskStatus} />
                        ))
                    )}
                </div>
            </div>

            {/* Footer Actions */}
            <div className="p-4 bg-white border-t border-gray-100 flex justify-end gap-3">
                <button
                    className="text-sm font-medium text-gray-500 hover:text-gray-700 px-4 py-2"
                    onClick={closeSimulation}
                >
                    Close Monitor
                </button>
                <button
                    className="text-sm font-medium bg-gray-900 text-white px-4 py-2 rounded hover:bg-black transition-colors"
                    onClick={() => window.alert("Example function: Report exported to CSV")}
                >
                    Export Report
                </button>
            </div>
        </div>
    );
};

const TaskRow: React.FC<{ task: any, onUpdate: (id: string, status: any) => void }> = ({ task, onUpdate }) => {
    const isPending = task.status === 'pending';

    return (
        <div className={twMerge(
            "bg-white rounded border border-gray-200 p-4 shadow-sm transition-all animate-in fade-in slide-in-from-right-4 duration-300",
            !isPending && "bg-gray-50 opacity-75 grayscale-[0.3]"
        )}>
            <div className="flex justify-between items-start mb-3">
                <div className="flex items-start gap-3">
                    <div className={twMerge(
                        "w-8 h-8 rounded flex items-center justify-center text-xs font-bold border",
                        task.status === 'completed' || task.status === 'approved' ? "bg-emerald-50 text-emerald-600 border-emerald-100" :
                            task.status === 'rejected' ? "bg-red-50 text-red-600 border-red-100" :
                                "bg-amber-50 text-amber-600 border-amber-100"
                    )}>
                        {task.stepNumber}
                    </div>
                    <div>
                        <h4 className="text-sm font-bold text-gray-900">{task.title}</h4>
                        <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded border border-gray-200 flex items-center gap-1">
                                <User size={10} /> {task.assignee}
                            </span>
                            <span className="text-xs text-gray-400 flex items-center gap-1">
                                <Clock size={10} /> Due: {task.dueDate}
                            </span>
                        </div>
                    </div>
                </div>
                <StatusBadge status={task.status} />
            </div>

            {/* Action Bar */}
            {isPending && (
                <div className="flex items-center justify-end gap-2 pt-3 border-t border-gray-50 mt-1">
                    {task.nodeType === 'approval' ? (
                        <>
                            <button
                                onClick={() => onUpdate(task.id, 'rejected')}
                                className="text-xs font-semibold text-red-600 hover:bg-red-50 px-3 py-1.5 rounded transition-colors"
                            >
                                Reject
                            </button>
                            <button
                                onClick={() => onUpdate(task.id, 'approved')}
                                className="text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700 px-3 py-1.5 rounded transition-colors flex items-center gap-1"
                            >
                                <Check size={12} /> Approve
                            </button>
                        </>
                    ) : (
                        <button
                            onClick={() => onUpdate(task.id, 'completed')}
                            className="text-xs font-semibold bg-gray-900 text-white hover:bg-black px-3 py-1.5 rounded transition-colors flex items-center gap-1"
                        >
                            Mark Complete <ArrowRight size={12} />
                        </button>
                    )}
                </div>
            )}
        </div>
    );
};

const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
    const styles = {
        pending: "bg-amber-100 text-amber-700 border-amber-200",
        completed: "bg-emerald-100 text-emerald-700 border-emerald-200",
        approved: "bg-purple-100 text-purple-700 border-purple-200",
        rejected: "bg-red-100 text-red-700 border-red-200",
    } as any;

    return (
        <span className={clsx(
            "text-[10px] uppercase font-bold px-2 py-0.5 rounded border",
            styles[status] || styles.pending
        )}>
            {status}
        </span>
    );
};
