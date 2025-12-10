# HRDesk - HR Workflow Designer Prototype

A React + React Flow application for visually designing and testing internal HR workflows (Onboarding, Leave Approval, etc.). Built as a rapid prototype to demonstrate frontend architecture capabilities.

## Features

### 1. Visual Workflow Builder
*   **Drag-and-Drop Canvas**: Intuitive node placement using React Flow.
*   **Custom Node Types**:
    *   **Start**: Entry point with metadata configuration.
    *   **Task**: Human tasks with assignees and deadliness.
    *   **Approval**: Manager/Role-based approval steps with thresholds.
    *   **Automated**: System actions (Mock API integrated).
    *   **End**: Completion nodes with summary options.
*   **Magic Auto-Layout**: Instantly organizes chaotic graphs into clean hierarchies using `dagre`.

### 2. Live Simulation & Tracking (Interactive)
*   **Task Execution Monitor**: A real-time dashboard to test your workflow.
*   **Interactive Testing**: Don't just watch—click "Approve", "Reject", or "Complete" on tasks effectively simulating an HR day-in-the-life.
*   **Validation**: Prevents simulation if critical paths (like Start Node) are missing.

### 3. Enterprise Functional UI
*   Designed with a focus on data density and usability.
*   High-contrast, sharp aesthetics suitable for complex admin tools.

## 🛠 Tech Stack & Architecture

*   **Core**: React 18, TypeScript, Vite
*   **Canvas**: React Flow (Nodes/Edges state management)
*   **State Management**: React Context (`WorkflowContext`) for global graph state and simulation mode. To avoid prop drilling and ensure scalability.
*   **Forms**: React Hook Form (Performance and easy validation for node configuration).
*   **Styling**: Tailwind CSS (Utility-first for rapid, consistent styling).
*   **Algorithms**: `dagre` for directed graph auto-layout.

### Architecture Highlights
*   **Separation of Concerns**: Canvas logic (`WorkflowCanvas`), Business Logic (`WorkflowService`, `WorkflowContext`), and UI Components (`Forms`, `Sidebar`) are strictly separated.
*   **Mock API Layer**: `workflowService.ts` mimics a backend, allowing the frontend to be developed independently with realistic data contracts.
*   **Extensibility**: Adding a new node type requires just registering the component in `nodeTypes` and adding a corresponding form. The system is designed to scale to dozens of node types.

## How to Run

1.  **Install Dependencies**:
    ```bash
    npm install
    ```
2.  **Start Development Server**:
    ```bash
    npm run dev
    ```
3.  **Build for Production**:
    ```bash
    npm run build
    ```

## Design Decisions & Assumptions

*   **Context vs Redux**: Used Context API as the state complexity is moderate and contained within the "Workflow Editor" module. For a larger app, I would migrate to Redux/Zustand.
*   **Validation**: Basic validation (Start Node presence) is implemented in the simulation layer. in a real app, real-time canvas validation errors would be added.
*   **Styling**: Chose a "Functional Enterprise" look over "Dribbble Flashy" to better suit the persona of an HR Admin requiring efficiency.

## 🔮 Future Improvements (With More Time)
*   **Persistent Backend**: Integrate a real database (PostgreSQL/Supabase) to save workflows permanently.
*   **User Authentication**: Add role-based access control (RBAC) so only Admins can design workflows.
*   **Undo/Redo History**: Implement `zundo` or similar library for temporal state management.
*   **Version Control**: Allow saving multiple versions (Draft, Published, Archived) of a workflow.
*   **Canvas Validation**: Real-time visual error states on nodes (e.g., highlighting disconnected nodes in red).

## ✅ Completed Requirements
- [x] React + React Flow Canvas
- [x] Custom Nodes (Start, Task, Approval, Automated, End)
- [x] Node Configuration Forms (Dynamic)
- [x] Mock API Integration (`simulate`, `automations`)
- [x] Workflow Test Sandbox (`ExecutionMonitor`)
- [x] Bonus: Auto-Layout & Export
