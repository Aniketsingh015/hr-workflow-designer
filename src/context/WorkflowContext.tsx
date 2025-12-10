import React, { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { type Node, type Edge, useNodesState, useEdgesState, type OnNodesChange, type OnEdgesChange, type OnConnect, addEdge, type Connection } from 'reactflow';
import { getLayoutedElements } from '../utils/autoLayout';
import { simulateWorkflow } from '../api/workflowService';

/**
 * Global state management for the workflow designer.
 * Handles nodes, edges, selection, and simulation execution.
 */
interface WorkflowContextType {
    nodes: Node[];
    edges: Edge[];
    onNodesChange: OnNodesChange;
    onEdgesChange: OnEdgesChange;
    onConnect: OnConnect;
    addNode: (type: string, position: { x: number, y: number }) => void;
    selectedNodeId: string | null;
    setSelectedNodeId: (id: string | null) => void;
    updateNodeData: (id: string, data: any) => void;
    isSimulating: boolean;
    simulationResults: any;
    setSimulationResults: (results: any) => void;
    runSimulation: () => void;
    closeSimulation: () => void;
    autoLayout: () => void;
    exportWorkflow: () => void;
    tasks: any[];
    updateTaskStatus: (taskId: string, newStatus: 'completed' | 'approved' | 'rejected') => void;
}

const WorkflowContext = createContext<WorkflowContextType | undefined>(undefined);

export const useWorkflow = () => {
    const context = useContext(WorkflowContext);
    if (!context) {
        throw new Error('useWorkflow must be used within a WorkflowProvider');
    }
    return context;
};

export const WorkflowProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [nodes, setNodes, onNodesChange] = useNodesState([]);
    const [edges, setEdges, onEdgesChange] = useEdgesState([]);
    const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
    const [isSimulating, setIsSimulating] = useState(false);
    const [simulationResults, setSimulationResults] = useState<any>(null);
    const [tasks, setTasks] = useState<any[]>([]); // New state for interactive tasks

    const onConnect: OnConnect = useCallback(
        (params: Connection) => setEdges((eds) => addEdge(params, eds)),
        [setEdges]
    );

    const addNode = useCallback((type: string, position: { x: number, y: number }) => {
        const id = `${type}-${nodes.length + 1}`;
        const newNode: Node = {
            id,
            type,
            position,
            data: { label: `${type.charAt(0).toUpperCase() + type.slice(1)}` },
        };
        setNodes((nds) => nds.concat(newNode));
    }, [nodes, setNodes]);

    const updateNodeData = useCallback((id: string, data: any) => {
        setNodes((nds) =>
            nds.map((node) => {
                if (node.id === id) {
                    return { ...node, data: { ...node.data, ...data } };
                }
                return node;
            })
        );
    }, [setNodes]);

    const updateTaskStatus = useCallback((taskId: string, newStatus: 'completed' | 'approved' | 'rejected') => {
        setTasks(prevTasks =>
            prevTasks.map(task =>
                task.id === taskId ? { ...task, status: newStatus } : task
            )
        );
    }, []);

    const runSimulation = useCallback(async () => {
        setIsSimulating(true);
        setSimulationResults(null);
        setTasks([]); // Clear previous tasks

        try {
            const results = await simulateWorkflow({ nodes, edges });
            setSimulationResults(results);
            if (results.success && results.tasks) {
                setTasks(results.tasks);
            }
        } catch (error) {
            console.error("Simulation failed:", error);
            setSimulationResults({ success: false, validationErrors: ["Simulation failed to run"] });
        }
    }, [nodes, edges]);

    const closeSimulation = useCallback(() => {
        setIsSimulating(false);
        setSimulationResults(null);
        setTasks([]);
    }, []);

    const autoLayout = useCallback(() => {
        const { nodes: layoutedNodes, edges: layoutedEdges } = getLayoutedElements(
            nodes,
            edges
        );
        setNodes([...layoutedNodes]);
        setEdges([...layoutedEdges]);
    }, [nodes, edges, setNodes, setEdges]);

    const exportWorkflow = useCallback(() => {
        const flowData = {
            nodes,
            edges,
            metadata: {
                version: '1.0',
                exportedAt: new Date().toISOString(),
                app: 'CodeAuto HR Designer'
            }
        };
        const jsonString = JSON.stringify(flowData, null, 2);
        const blob = new Blob([jsonString], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `workflow-snapshot-${new Date().getTime()}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }, [nodes, edges]);

    return (
        <WorkflowContext.Provider
            value={{
                nodes,
                edges,
                onNodesChange,
                onEdgesChange,
                onConnect,
                addNode,
                selectedNodeId,
                setSelectedNodeId,
                updateNodeData,
                isSimulating,
                simulationResults,
                setSimulationResults,
                runSimulation,
                closeSimulation,
                autoLayout,
                exportWorkflow,
                tasks,
                updateTaskStatus,
            }}
        >
            {children}
        </WorkflowContext.Provider>
    );
};
