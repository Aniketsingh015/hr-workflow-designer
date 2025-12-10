import React, { useEffect } from 'react';
import { Sidebar } from '../Sidebar/Sidebar';
import { NodeEditPanel } from '../Forms/NodeEditPanel';
import { WorkflowCanvas } from '../Canvas/WorkflowCanvas';
import { useWorkflow } from '../../hooks/useWorkflow';

import { HelpGuide } from './HelpGuide';

const Header: React.FC<{ onOpenHelp: () => void }> = ({ onOpenHelp }) => {
    const { runSimulation, exportWorkflow } = useWorkflow();
    return (
        <header className="h-16 border-b border-gray-100 bg-white px-6 flex items-center justify-between z-10 relative">
            <div className="flex items-center gap-6">
                <div className="flex items-center gap-2 text-indigo-600 font-bold text-xl">
                    <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                    </div>
                    HRDesk
                </div>

                {/* Breadcrumbs */}
                <div className="hidden md:flex items-center gap-2 text-sm text-gray-400">
                    <span className="hover:text-gray-600 cursor-pointer">Workflows</span>
                    <span>/</span>
                    <span className="text-gray-800 font-medium">Onboarding Pipeline</span>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <button
                    onClick={onOpenHelp}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                    title="Help"
                >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </button>

                <div className="h-6 w-px bg-gray-200"></div>

                <button
                    onClick={exportWorkflow}
                    className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
                    title="Export Snapshot"
                >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                </button>

                <button onClick={() => window.location.reload()} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-colors" title="Reset">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                </button>

                <button
                    onClick={runSimulation}
                    className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 shadow-sm transition-all hover:shadow-md"
                >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Launch Monitor
                </button>
            </div>
        </header >
    );
};

import { ExecutionMonitor } from '../TestPanel/ExecutionMonitor';

// ... (Header component code remains same)

export const MainLayout: React.FC = () => {
    const [isHelpOpen, setIsHelpOpen] = React.useState(false);

    // Auto-show help functionality
    useEffect(() => {
        const hasSeenHelp = localStorage.getItem('hasSeenHelp');
        if (!hasSeenHelp) {
            setIsHelpOpen(true);
            localStorage.setItem('hasSeenHelp', 'true');
        }
    }, []);

    return (
        <div className="flex flex-col h-screen bg-gray-50 relative overflow-hidden">
            <HelpGuide isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />
            <Header onOpenHelp={() => setIsHelpOpen(true)} />
            <div className="flex flex-1 overflow-hidden relative">
                <Sidebar />
                <main className="flex-1 relative">
                    <WorkflowCanvas />
                    <ExecutionMonitor />
                </main>
                <NodeEditPanel />
            </div>
        </div>
    );
};
