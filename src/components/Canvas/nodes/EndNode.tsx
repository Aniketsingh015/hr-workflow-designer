import React from 'react';
import type { NodeProps } from 'reactflow';
import { Flag } from 'lucide-react';
import { BaseNode } from './BaseNode';

export const EndNode: React.FC<NodeProps> = ({ data, selected }) => {
    return (
        <BaseNode
            label={data.label || 'End'}
            subLabel="Process Completed"
            icon={Flag}
            colorClass="border-red-500"
            iconBgClass="bg-red-100 text-red-600"
            selected={selected}
            handles="target"
        />
    );
};
