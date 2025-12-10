
import { NodeForm } from './NodeForm';
import { useWorkflow } from '../../hooks/useWorkflow';

export const AutomatedNodeForm = ({ nodeId, data }: { nodeId: string, data: any }) => {
    const { updateNodeData } = useWorkflow();

    return (
        <NodeForm
            title="Automated Action"
            defaultValues={{
                label: data.label || 'Automated Step',
                action: data.action || 'send_email',
                // Mock params support
                recipient: data.recipient || '',
                template: data.template || ''
            }}
            onSubmit={(d) => updateNodeData(nodeId, d)}
        >
            {({ register, watch }) => {
                const action = watch('action');
                return (
                    <>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Title</label>
                            <input {...register('label')} className="mt-1 block w-full p-2 border rounded" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Action</label>
                            <select {...register('action')} className="mt-1 block w-full p-2 border rounded">
                                <option value="send_email">Send Email</option>
                                <option value="generate_doc">Generate Document</option>
                                <option value="create_account">Create User Account</option>
                            </select>
                        </div>

                        {action === 'send_email' && (
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Recipient</label>
                                <input {...register('recipient')} placeholder="Email" className="mt-1 block w-full p-2 border rounded" />
                            </div>
                        )}
                        {action === 'generate_doc' && (
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Template</label>
                                <select {...register('template')} className="mt-1 block w-full p-2 border rounded">
                                    <option value="Offer Letter">Offer Letter</option>
                                    <option value="Contract">Contract</option>
                                </select>
                            </div>
                        )}
                    </>
                );
            }}
        </NodeForm>
    );
};
