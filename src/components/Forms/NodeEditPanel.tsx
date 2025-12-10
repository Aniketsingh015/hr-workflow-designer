import React from 'react';
import { useWorkflow } from '../../hooks/useWorkflow';
import { StartNodeForm } from './StartNodeForm';
import { TaskNodeForm } from './TaskNodeForm';
import { ApprovalNodeForm } from './ApprovalNodeForm';
import { AutomatedNodeForm } from './AutomatedNodeForm';
import { EndNodeForm } from './EndNodeForm';
import { DashboardPanel } from './DashboardPanel';

export const NodeEditPanel: React.FC = () => {
    const { selectedNodeId, nodes, setSelectedNodeId } = useWorkflow();

    const selectedNode = nodes.find(n => n.id === selectedNodeId);

    if (!selectedNodeId || !selectedNode) {
        return <DashboardPanel />;
    }

    const renderForm = () => {
        switch (selectedNode.type) {
            case 'start': return <StartNodeForm nodeId={selectedNode.id} data={selectedNode.data} />;
            case 'task': return <TaskNodeForm nodeId={selectedNode.id} data={selectedNode.data} />;
            case 'approval': return <ApprovalNodeForm nodeId={selectedNode.id} data={selectedNode.data} />;
            case 'automated': return <AutomatedNodeForm nodeId={selectedNode.id} data={selectedNode.data} />;
            case 'end': return <EndNodeForm nodeId={selectedNode.id} data={selectedNode.data} />;
            default: return <div>Unknown node type</div>;
        }
    };

    return (
        <aside className="w-80 border-l border-gray-200 bg-white p-4 overflow-y-auto">
            <div className="flex justify-between items-center mb-4 border-b pb-2">
                <h2 className="text-xl font-bold">Configuration</h2>
                <button onClick={() => setSelectedNodeId(null)} className="text-gray-500 hover:text-gray-700">
                    ✕
                </button>
            </div>

            <div className="mb-4">
                <label className="block text-xs font-medium text-gray-500 uppercase">Type</label>
                <div className="mt-1 font-medium capitalize text-gray-800">
                    {selectedNode.type}
                </div>
            </div>

            {renderForm()}
        </aside>
    );
};
