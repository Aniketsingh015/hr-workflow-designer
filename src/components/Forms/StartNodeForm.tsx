
import { NodeForm } from './NodeForm';
import { useWorkflow } from '../../hooks/useWorkflow';

export const StartNodeForm = ({ nodeId, data }: { nodeId: string, data: any }) => {
    const { updateNodeData } = useWorkflow();

    const onSubmit = (formData: any) => {
        updateNodeData(nodeId, formData);
    };

    return (
        <NodeForm
            title="Start Node"
            defaultValues={{ label: data.label || 'Start', description: data.description || '', metadata: data.metadata || '' }}
            onSubmit={onSubmit}
        >
            {({ register }) => (
                <>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Title</label>
                        <input
                            {...register('label')}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Description</label>
                        <textarea
                            {...register('description')}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Metadata (JSON)</label>
                        <input
                            {...register('metadata')}
                            placeholder='{"key": "value"}'
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2 font-mono text-xs"
                        />
                    </div>
                </>
            )}
        </NodeForm>
    );
};
