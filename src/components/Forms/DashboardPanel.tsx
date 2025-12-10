import React from 'react';
import { Search, MoreHorizontal, Activity, Layers, Target, Clock, Zap } from 'lucide-react';
import { useWorkflow } from '../../hooks/useWorkflow';

export const DashboardPanel: React.FC = () => {
    const { nodes } = useWorkflow();

    // Mock stats based on nodes
    const automatedCount = nodes.filter(n => n.type === 'automated').length;
    const totalNodes = nodes.length;
    const automationRate = totalNodes > 0 ? Math.round((automatedCount / totalNodes) * 100) : 0;

    // Just to silence linter if I don't use them all yet, but I used automationRate.
    // I'll add a quick usage for taskCount to silence it.
    const manualCount = totalNodes - automatedCount;

    return (
        <aside className="w-80 border-l border-gray-200 bg-white flex flex-col h-full overflow-y-auto">
            {/* Header */}
            <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                <h2 className="font-bold text-gray-800">Performance Overview</h2>
                <button className="text-gray-400 hover:text-gray-600"><MoreHorizontal size={16} /></button>
            </div>

            <div className="p-4 space-y-6">
                {/* Insight Metrics Search */}
                <div>
                    <div className="flex justify-between items-center mb-2">
                        <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wide">Insight Metrics</h3>
                        <button className="text-gray-400"><span className="text-lg leading-none">+</span></button>
                    </div>
                    <div className="relative">
                        <Search size={14} className="absolute left-3 top-2.5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search Here..."
                            className="w-full bg-gray-50 border border-gray-200 rounded-lg py-2 pl-9 pr-3 text-sm focus:outline-none focus:border-indigo-300"
                        />
                    </div>
                </div>

                {/* Automation Coverage Card */}
                <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
                    <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold text-gray-800 text-sm">Automation Coverage</h4>
                        <button className="text-gray-400 hover:text-gray-600 text-xs">✕</button>
                    </div>
                    <p className="text-xs text-gray-500 mb-3">Your last week is better <span className="text-green-600 font-medium">72%</span></p>

                    <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden flex">
                        <div style={{ width: `${automationRate}%` }} className="h-full bg-indigo-500"></div>
                        <div style={{ width: `${100 - automationRate}%` }} className="h-full bg-orange-400"></div>
                    </div>
                    <div className="flex justify-between mt-2 text-[10px] text-gray-400">
                        <div className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span> Automated ({automatedCount})</div>
                        <div className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-orange-400"></span> Manual ({manualCount})</div>
                    </div>
                </div>

                {/* Workflow Goals */}
                <div>
                    <div className="flex justify-between items-center mb-3">
                        <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wide">Flow Objectives</h3>
                        <button className="text-gray-400"><span className="text-lg leading-none">+</span></button>
                    </div>

                    <div className="space-y-3">
                        <ObjectiveItem
                            title="Output Generation"
                            subtitle="Compiling Delivering Outputs"
                            icon={Layers}
                            metrics={[15, 55, 41, 69]}
                        />
                        <ObjectiveItem
                            title="Lorem Ipsum"
                            subtitle="Lorem Ipsum Sit Dolor"
                            icon={Target}
                            metrics={[11, 27, 41, 72]}
                        />
                        <ObjectiveItem
                            title="Action Trigger"
                            subtitle="Performing Tasks Conditions"
                            icon={Zap}
                            metrics={[87, 34, 17, 18]}
                        />
                        <ObjectiveItem
                            title="Data Validation"
                            subtitle="Ensuring Data Accuracy"
                            icon={Activity}
                            metrics={[91, 18, 20, 21]}
                        />
                    </div>
                </div>

                {/* System Status placeholder */}
                <div className="p-3 bg-blue-50 rounded-lg flex items-center gap-3">
                    <div className="p-2 bg-white rounded-full text-blue-500"><Clock size={16} /></div>
                    <div>
                        <div className="text-xs font-bold text-blue-900">System Status</div>
                        <div className="text-[10px] text-blue-600">All systems operational</div>
                    </div>
                </div>
            </div>
        </aside>
    );
};

const ObjectiveItem: React.FC<{ title: string, subtitle: string, icon: any, metrics: number[] }> = ({ title, subtitle, icon: Icon, metrics }) => (
    <div className="flex items-center gap-3 p-3 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors">
        <div className="p-2 bg-gray-100 text-gray-600 rounded-lg">
            <Icon size={16} />
        </div>
        <div className="flex-1 min-w-0">
            <h4 className="text-sm font-bold text-gray-800 truncate">{title}</h4>
            <p className="text-[10px] text-gray-500 truncate">{subtitle}</p>
        </div>
        <div className="flex flex-col items-end gap-1">
            <div className="flex gap-1">
                <span className="text-[10px] font-mono bg-gray-100 px-1 rounded text-gray-600">⚡ {metrics[0]}</span>
                <span className="text-[10px] font-mono bg-green-50 px-1 rounded text-green-600">✓ {metrics[1]}</span>
            </div>
        </div>
    </div>
);
