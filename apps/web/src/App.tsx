import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import IncidentDashboard from './pages/IncidentDashboard';

const Placeholder = ({ name }: { name: string }) => (
  <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl">
    <h2 className="text-xl font-bold text-white mb-2">{name}</h2>
    <p className="text-slate-400">The ransomware response engine is currently synchronizing global containment signals. This module will be available shortly.</p>
  </div>
);

function App() {
  return (
    <Router>
      <DashboardLayout>
        <Routes>
          <Route path="/" element={<IncidentDashboard />} />
          <Route path="/workflow" element={<Placeholder name="Response Workflow Engine" />} />
          <Route path="/isolation" element={<Placeholder name="Asset Isolation Control" />} />
          <Route path="/forensics" element={<Placeholder name="Digital Forensics Hub" />} />
          <Route path="/recovery" element={<Placeholder name="Data Recovery & Restoration" />} />
          <Route path="/risk" element={<Placeholder name="Risk & Business Impact Analysis" />} />
          <Route path="/audit" element={<Placeholder name="Immutable Audit Logs" />} />
          <Route path="/playbooks" element={<Placeholder name="Response Playbook Library" />} />
        </Routes>
      </DashboardLayout>
    </Router>
  );
}

export default App;
