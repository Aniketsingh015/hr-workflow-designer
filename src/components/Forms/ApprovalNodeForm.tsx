
import { NodeForm } from './NodeForm';
import { useWorkflow } from '../../hooks/useWorkflow';

export const ApprovalNodeForm = ({ nodeId, data }: { nodeId: string, data: any }) => {
    const { updateNodeData } = useWorkflow();

    return (
        <NodeForm
            title="Approval Configuration"
            defaultValues={{
                label: data.label || 'Approval',
                approverRole: data.approverRole || 'Manager',
                threshold: data.threshold || 3
            }}
            onSubmit={(d) => updateNodeData(nodeId, d)}
        >
            {({ register }) => (
                <>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Title</label>
                        <input {...register('label')} className="mt-1 block w-full p-2 border rounded" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Approver Role</label>
                        <select {...register('approverRole')} className="mt-1 block w-full p-2 border rounded">
                            <option value="Manager">Manager</option>
                            <option value="HRBP">HRBP</option>
                            <option value="Director">Director</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Auto-Approve Threshold (Days)</label>
                        <input type="number" {...register('threshold')} className="mt-1 block w-full p-2 border rounded" />
                    </div>
                </>
            )}
        </NodeForm>
    );
};
