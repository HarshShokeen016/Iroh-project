import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import DailyCheckIn from './pages/DailyCheckIn';
import MentorMode from './pages/MentorMode';
import LifeDirection from './pages/LifeDirection';
import IdentityEngine from './pages/IdentityEngine';
import DisciplineForge from './pages/DisciplineForge';
import CrisisMode from './pages/CrisisMode';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="checkin" element={<DailyCheckIn />} />
          <Route path="lifedirection" element={<LifeDirection />} />
          <Route path="identity" element={<IdentityEngine />} />
          <Route path="forge" element={<DisciplineForge />} />
          <Route path="mentor" element={<MentorMode />} />
          <Route path="crisis" element={<CrisisMode />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
