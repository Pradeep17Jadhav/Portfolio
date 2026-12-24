import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { UIReloadConfigProvider } from 'uireload';
import { uireloadDefaults } from './config/uireload';
import Homepage from './pages/Homepage';

function App() {
  return (
    <UIReloadConfigProvider defaults={uireloadDefaults}>
      <div className="app">
        <Router>
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </div>
    </UIReloadConfigProvider>
  );
}

export default App;
