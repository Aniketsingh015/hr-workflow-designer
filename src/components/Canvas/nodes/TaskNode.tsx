import React from 'react';
import type { NodeProps } from 'reactflow';
import { ClipboardList } from 'lucide-react';
import { BaseNode } from './BaseNode';

export const TaskNode: React.FC<NodeProps> = ({ data, selected }) => {
    return (
        <BaseNode
            label={data.label || 'Task'}
            subLabel={data.assignee || "Unassigned Task"}
            icon={ClipboardList}
            colorClass="border-yellow-500"
            iconBgClass="bg-yellow-100 text-yellow-600"
            selected={selected}
            handles="both"
        />
    );
};
