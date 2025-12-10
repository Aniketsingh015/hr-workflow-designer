
import { NodeForm } from './NodeForm';
import { useWorkflow } from '../../hooks/useWorkflow';

export const TaskNodeForm = ({ nodeId, data }: { nodeId: string, data: any }) => {
    const { updateNodeData } = useWorkflow();

    return (
        <NodeForm
            title="Task Node"
            defaultValues={{
                label: data.label || 'Task',
                assignee: data.assignee || '',
                dueDate: data.dueDate || ''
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
                        <label className="block text-sm font-medium text-gray-700">Assignee</label>
                        <input {...register('assignee')} placeholder="email@company.com" className="mt-1 block w-full p-2 border rounded" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Due Date</label>
                        <input type="date" {...register('dueDate')} className="mt-1 block w-full p-2 border rounded" />
                    </div>
                </>
            )}
        </NodeForm>
    );
};
