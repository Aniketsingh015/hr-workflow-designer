
import { NodeForm } from './NodeForm';
import { useWorkflow } from '../../hooks/useWorkflow';

export const EndNodeForm = ({ nodeId, data }: { nodeId: string, data: any }) => {
    const { updateNodeData } = useWorkflow();

    return (
        <NodeForm
            title="End Workflow"
            defaultValues={{
                label: data.label || 'End',
                message: data.message || 'Workflow Completed',
                summaryFlag: data.summaryFlag || false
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
                        <label className="block text-sm font-medium text-gray-700">End Message</label>
                        <textarea {...register('message')} className="mt-1 block w-full p-2 border rounded" />
                    </div>
                    <div className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            {...register('summaryFlag')}
                            id="summaryFlag"
                            className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                        />
                        <label htmlFor="summaryFlag" className="text-sm font-medium text-gray-700">Show Summary Screen</label>
                    </div>
                </>
            )}
        </NodeForm>
    );
};
