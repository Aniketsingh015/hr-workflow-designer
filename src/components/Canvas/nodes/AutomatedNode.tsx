import React from 'react';
import type { NodeProps } from 'reactflow';
import { Zap } from 'lucide-react';
import { BaseNode } from './BaseNode';

export const AutomatedNode: React.FC<NodeProps> = ({ data, selected }) => {
    return (
        <BaseNode
            label={data.label || 'Automated'}
            subLabel={data.action || "System Action"}
            icon={Zap}
            colorClass="border-green-500"
            iconBgClass="bg-green-100 text-green-600"
            selected={selected}
            handles="both"
        />
    );
};
