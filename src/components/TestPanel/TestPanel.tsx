import React from 'react';
import { useWorkflow } from '../../hooks/useWorkflow';
import { CheckCircle, AlertTriangle, X } from 'lucide-react';
import clsx from 'clsx';

export const TestPanel: React.FC = () => {
    const { isSimulating, closeSimulation, simulationResults } = useWorkflow();

    if (!isSimulating) return null;

    return (
        <div className="absolute inset-y-0 right-0 w-96 bg-white shadow-2xl transform transition-transform z-50 border-l border-gray-200">
            <div className="h-full flex flex-col">
                <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                    <h2 className="text-lg font-bold text-gray-800">Workflow Simulation</h2>
                    <button onClick={closeSimulation} className="p-1 hover:bg-gray-200 rounded">
                        <X size={20} />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-4">
                    {!simulationResults ? (
                        <div className="flex flex-col items-center justify-center h-40 text-gray-500">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mb-2"></div>
                            <p>Simulating execution...</p>
                        </div>
                    ) : (
                        <div>
                            <div className="mb-6 p-4 bg-indigo-50 rounded-lg border border-indigo-100">
                                <div className="flex items-center gap-2 mb-2">
                                    <div className={clsx("w-3 h-3 rounded-full", simulationResults.success ? "bg-green-500" : "bg-red-500")} />
                                    <span className="font-semibold text-gray-700">Status: {simulationResults.success ? "Valid" : "Invalid"}</span>
                                </div>
                                {simulationResults.estimatedDuration && (
                                    <p className="text-sm text-gray-600 ml-5">Est. Duration: {simulationResults.estimatedDuration}</p>
                                )}
                            </div>

                            {simulationResults.validationErrors && simulationResults.validationErrors.length > 0 && (
                                <div className="mb-6 p-4 bg-red-50 rounded-lg border border-red-100">
                                    <h3 className="font-bold text-red-800 mb-2 flex items-center gap-2">
                                        <AlertTriangle size={16} /> Validation Errors
                                    </h3>
                                    <ul className="list-disc list-inside text-sm text-red-700 space-y-1">
                                        {simulationResults.validationErrors.map((err: string, i: number) => (
                                            <li key={i}>{err}</li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            <div className="space-y-6 relative before:absolute before:left-[19px] before:top-4 before:bottom-0 before:w-0.5 before:bg-gray-200">
                                {simulationResults.steps?.map((step: any, idx: number) => (
                                    <div key={idx} className="relative flex gap-4">
                                        <div className="z-10 flex-shrink-0 w-10 h-10 rounded-full bg-white border-2 border-green-500 flex items-center justify-center text-green-600 shadow-sm">
                                            <CheckCircle size={18} />
                                        </div>
                                        <div className="flex-1 pt-1 pb-4">
                                            <div className="flex justify-between items-start">
                                                <h4 className="font-bold text-gray-800">{step.title}</h4>
                                                <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded">{step.timestamp ? "10:00 AM" : "Pending"}</span>
                                            </div>
                                            <p className="text-xs text-gray-500 uppercase tracking-wide mt-1">{step.nodeType}</p>

                                            {step.assignee && (
                                                <div className="mt-2 text-sm text-gray-600 bg-gray-50 p-2 rounded">
                                                    <span className="font-medium">Assignee:</span> {step.assignee}
                                                </div>
                                            )}

                                            {step.nodeType === 'automated' && (
                                                <div className="mt-2 text-sm text-gray-600 bg-blue-50 p-2 rounded text-blue-800">
                                                    Action: {step.action}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
