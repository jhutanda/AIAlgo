import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Home } from './pages/Home';
import { AlgorithmView } from './pages/AlgorithmView';
import { AppLayout } from './components/layout/AppLayout';

function App() {
  return (
    <Router>
      <AppLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          {/* Placeholders for future routes */}
          <Route path="/classical" element={<Navigate to="/classical/bubble-sort" replace />} />
          <Route path="/classical/:id" element={<AlgorithmView />} />
          <Route path="/ml" element={<div className="pt-24 text-center text-text-muted">Coming Soon: Machine Learning</div>} />
          <Route path="/ai" element={<div className="pt-24 text-center text-text-muted">Coming Soon: AI & Deep Learning</div>} />
        </Routes>
      </AppLayout>
    </Router>
  );
}

export default App;
