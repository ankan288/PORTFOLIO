import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Portfolio from './pages/Portfolio';
const DesignTab = React.lazy(() => import('./pages/DesignTab'));

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Portfolio />} />
      <Route path="/design" element={<React.Suspense fallback={<p role="status">Loading designs…</p>}><DesignTab /></React.Suspense>} />
    </Routes>
  );
}
