import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import NavBar from './components/NavBar';
import { AppProvider } from './context/AppContext';
import DashboardPage from './pages/DashboardPage';
import GapsPage from './pages/GapsPage';
import InterviewPage from './pages/InterviewPage';
import LoginPage from './pages/LoginPage';
import ReportPage from './pages/ReportPage';
import RoadmapPage from './pages/RoadmapPage';
import StartPage from './pages/StartPage';

function AppLayout() {
  const { pathname } = useLocation();
  const hideNav = pathname === '/login';

  return (
    <>
      {!hideNav ? <NavBar /> : null}
      <Routes>
        <Route path="/" element={<StartPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/gaps" element={<GapsPage />} />
        <Route path="/roadmap" element={<RoadmapPage />} />
        <Route path="/interview" element={<InterviewPage />} />
        <Route path="/report" element={<ReportPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppLayout />
      </AppProvider>
    </BrowserRouter>
  );
}
