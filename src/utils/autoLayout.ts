import dagre from 'dagre';
import { type Node, type Edge, Position } from 'reactflow';

/**
 * Automatically arranges nodes and edges using the Dagre layout algorithm.
 * Returns a new array of nodes and edges with updated positions.
 */
export const getLayoutedElements = (nodes: Node[], edges: Edge[], direction = 'LR') => {
    const dagreGraph = new dagre.graphlib.Graph();
    dagreGraph.setDefaultEdgeLabel(() => ({}));

    const isHorizontal = direction === 'LR';
    dagreGraph.setGraph({ rankdir: direction });

    nodes.forEach((node) => {
        // Width and height of our custom rich nodes
        // Adjust these values if nodes change significantly in size
        dagreGraph.setNode(node.id, { width: 250, height: 150 });
    });

    edges.forEach((edge) => {
        dagreGraph.setEdge(edge.source, edge.target);
    });

    dagre.layout(dagreGraph);

    const layoutedNodes = nodes.map((node) => {
        const nodeWithPosition = dagreGraph.node(node.id);
        const newNode = {
            ...node,
            targetPosition: isHorizontal ? Position.Left : Position.Top,
            sourcePosition: isHorizontal ? Position.Right : Position.Bottom,
            // We are shifting the dagre node position (anchor=center center) to the top left
            // so it matches React Flow's anchor point (top left).
            position: {
                x: nodeWithPosition.x - 250 / 2,
                y: nodeWithPosition.y - 150 / 2,
            },
        };

        return newNode;
    });

    return { nodes: layoutedNodes, edges };
};
