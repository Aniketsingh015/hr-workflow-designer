import React, { useCallback, useRef } from 'react';
import ReactFlow, {
    Background,
    Controls,
    ControlButton,
    MiniMap,
    useReactFlow
} from 'reactflow';
import 'reactflow/dist/style.css';
import { useWorkflow } from '../../hooks/useWorkflow';

import { StartNode } from './nodes/StartNode';
import { TaskNode } from './nodes/TaskNode';
import { ApprovalNode } from './nodes/ApprovalNode';
import { AutomatedNode } from './nodes/AutomatedNode';
import { EndNode } from './nodes/EndNode';

const nodeTypes = {
    start: StartNode,
    task: TaskNode,
    approval: ApprovalNode,
    automated: AutomatedNode,
    end: EndNode,
};

const WorkflowCanvasContent: React.FC = () => {
    const reactFlowWrapper = useRef<HTMLDivElement>(null);
    const {
        nodes,
        edges,
        onNodesChange,
        onEdgesChange,
        onConnect,
        addNode,
        setSelectedNodeId
    } = useWorkflow();

    const { screenToFlowPosition } = useReactFlow();

    const onDragOver = useCallback((event: React.DragEvent) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    const onDrop = useCallback(
        (event: React.DragEvent) => {
            event.preventDefault();

            const type = event.dataTransfer.getData('application/reactflow');
            if (typeof type === 'undefined' || !type) {
                return;
            }

            // unless I included it.
            // `useNodesState` imports from 'reactflow'.
            // To use `useReactFlow`, we must be inside `ReactFlowProvider`.

            // Let's defer exact projection logic or wrap inside.
            // Basic implementation:

            // const reactFlowBounds = reactFlowWrapper.current?.getBoundingClientRect();
            // const x = event.clientX - (reactFlowBounds?.left || 0);
            // const y = event.clientY - (reactFlowBounds?.top || 0);
            const position = screenToFlowPosition({
                x: event.clientX,
                y: event.clientY,
            });

            addNode(type, position);
        },
        [addNode, screenToFlowPosition] // Added screenToFlowPosition to dependencies
    );

    const onNodeClick = (_: React.MouseEvent, node: any) => {
        setSelectedNodeId(node.id);
    };

    const onPaneClick = () => {
        setSelectedNodeId(null);
    };

    return (
        <div className="w-full h-full flex-1" ref={reactFlowWrapper}>
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onInit={(_instance) => {
                    // Optional: Store instance
                }}
                onDrop={onDrop}
                onDragOver={onDragOver}
                onNodeClick={onNodeClick}
                onPaneClick={onPaneClick}
                nodeTypes={nodeTypes}
                fitView
            >
                <Background gap={12} size={1} />
                <ControlsWithAutoLayout />
                <MiniMap />
            </ReactFlow>
        </div>
    );
};

export const ControlsWithAutoLayout = () => {
    const { autoLayout } = useWorkflow();
    return (
        <Controls>
            <ControlButton onClick={autoLayout} title="Magic Auto-Layout">
                <AutoLayoutIcon />
            </ControlButton>
        </Controls>
    );
};

const AutoLayoutIcon = () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="6" height="6"></rect>
        <rect x="13" y="3" width="6" height="6"></rect>
        <rect x="13" y="14" width="6" height="6"></rect>
        <path d="M10 6h3"></path>
        <path d="M16 9v5"></path>
    </svg>
);

export const WorkflowCanvas: React.FC = () => {
    return (
        <WorkflowCanvasContent />
    );
};
