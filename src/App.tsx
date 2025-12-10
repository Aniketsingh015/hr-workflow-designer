import { ReactFlowProvider } from 'reactflow';
import { WorkflowProvider } from './context/WorkflowContext';
import { ToastProvider } from './context/ToastContext';
import { MainLayout } from './components/Layout/MainLayout';
import './index.css';

function App() {
  return (
    <ReactFlowProvider>
      <WorkflowProvider>
        <ToastProvider>
          <MainLayout />
        </ToastProvider>
      </WorkflowProvider>
    </ReactFlowProvider>
  );
}

export default App;
