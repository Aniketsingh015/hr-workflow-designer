import React from 'react';
import type { NodeProps } from 'reactflow';
import { CheckCircle } from 'lucide-react';
import { BaseNode } from './BaseNode';

export const ApprovalNode: React.FC<NodeProps> = ({ data, selected }) => {
    return (
        <BaseNode
            label={data.label || 'Approval'}
            subLabel={`Role: ${data.approverRole || 'Manager'}`}
            icon={CheckCircle}
            colorClass="border-purple-500"
            iconBgClass="bg-purple-100 text-purple-600"
            selected={selected}
            handles="both"
        />
    );
};
