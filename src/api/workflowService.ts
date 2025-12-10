export const simulateWorkflow = async (workflow: { nodes: any[], edges: any[] }) => {
    // Mock delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Determine start node
    const startNode = workflow.nodes.find((n: any) => n.type === 'start');
    if (!startNode) {
        return {
            success: false,
            validationErrors: ['Missing Start Node'],
            steps: []
        };
    }

    // Create mock interactive tasks based on nodes
    const steps = workflow.nodes.map((node: any, index: number) => ({
        id: `task-${node.id}-${Date.now()}`, // Unique Task ID
        stepNumber: index + 1,
        nodeId: node.id,
        nodeType: node.type,
        title: node.data.label || node.type,
        status: 'pending', // Default status for interactive flow
        assignee: node.data.assignee || 'Unassigned',
        dueDate: node.data.dueDate || new Date().toISOString().split('T')[0],
        timestamp: new Date().toISOString(),
        // Add specific fields based on type
        ...(node.type === 'approval' ? { approverRole: node.data.approverRole || 'Manager' } : {}),
        ...(node.type === 'automated' ? { action: node.data.action || 'unknown' } : {}),
    }));

    return {
        success: true,
        tasks: steps, // Renamed from 'steps' to 'tasks' to emphasize functional tracking
        validationErrors: [],
        estimatedDuration: `${steps.length + 2} days`
    };
};

export const getAutomations = async () => {
    return [
        {
            id: "send_email",
            label: "Send Email",
            description: "Send an email to a recipient",
            params: [
                { name: "to", type: "text", label: "Recipient Email" },
                { name: "subject", type: "text", label: "Subject" },
                { name: "body", type: "textarea", label: "Body" }
            ]
        },
        {
            id: "generate_doc",
            label: "Generate Document",
            description: "Generate and store a document",
            params: [
                { name: "template", type: "select", label: "Template", options: ["Offer Letter", "Employment Contract"] },
                { name: "recipient", type: "text", label: "Recipient Name" }
            ]
        },
        {
            id: "create_account",
            label: "Create User Account",
            description: "Provision a new employee account",
            params: [
                { name: "email", type: "text", label: "Email" },
                { name: "department", type: "text", label: "Department" }
            ]
        }
    ];
};
