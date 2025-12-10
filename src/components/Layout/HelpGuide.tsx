import React from 'react';
import { X, MousePointerClick, Move, Edit, PlayCircle } from 'lucide-react';

interface HelpGuideProps {
    isOpen: boolean;
    onClose: () => void;
}

export const HelpGuide: React.FC<HelpGuideProps> = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full flex flex-col max-h-[90vh]">
                <div className="flex justify-between items-center p-6 border-b border-gray-100">
                    <h2 className="text-2xl font-bold text-gray-800">How to Use HR Workflow Designer</h2>
                    <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                        <X size={24} className="text-gray-500" />
                    </button>
                </div>

                <div className="p-6 overflow-y-auto space-y-8">
                    <div className="flex gap-4 items-start">
                        <div className="p-3 bg-blue-100 text-blue-600 rounded-lg flex-shrink-0">
                            <MousePointerClick size={24} />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-gray-800 mb-1">1. Drag & Drop Nodes</h3>
                            <p className="text-gray-600">
                                Drag nodes (Start, Task, Approval, etc.) from the left sidebar onto the canvas to begin building your workflow.
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-4 items-start">
                        <div className="p-3 bg-indigo-100 text-indigo-600 rounded-lg flex-shrink-0">
                            <Move size={24} />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-gray-800 mb-1">2. Connect the Flow</h3>
                            <p className="text-gray-600">
                                Click and drag from the bottom handle of one node to the top handle of another to create a connection path.
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-4 items-start">
                        <div className="p-3 bg-purple-100 text-purple-600 rounded-lg flex-shrink-0">
                            <Edit size={24} />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-gray-800 mb-1">3. Configure Steps</h3>
                            <p className="text-gray-600">
                                Click on any node on the canvas to open the configuration panel on the right. Customize titles, assignees, and actions.
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-4 items-start">
                        <div className="p-3 bg-green-100 text-green-600 rounded-lg flex-shrink-0">
                            <PlayCircle size={24} />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-gray-800 mb-1">4. Test & Validate</h3>
                            <p className="text-gray-600">
                                Click the <strong>Test Workflow</strong> button in the header to run a simulation. Check for validation errors and verify the execution timeline.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="p-6 bg-gray-50 rounded-b-xl flex justify-end">
                    <button
                        onClick={onClose}
                        className="px-6 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
                    >
                        Got it, let's build!
                    </button>
                </div>
            </div>
        </div>
    );
};
