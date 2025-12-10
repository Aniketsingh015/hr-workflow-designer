import React from 'react';
import type { NodeProps } from 'reactflow';
import { Play } from 'lucide-react';
import { BaseNode } from './BaseNode';

export const StartNode: React.FC<NodeProps> = ({ data, selected }) => {
    return (
        <BaseNode
            label={data.label || 'Start'}
            subLabel="Workflow Entry Point"
            icon={Play}
            colorClass="border-blue-500"
            iconBgClass="bg-blue-100 text-blue-600"
            selected={selected}
            handles="source"
        />
    );
};
