import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import './index.css';
import SplashScreen from './components/SplashScreen';
import PortfolioPage from './pages/PortfolioPage';
import AdminProfile from './pages/admin/AdminProfile';
import AdminProjects from './pages/admin/AdminProjects';
import AdminLogin from './pages/admin/AdminLogin';

function App() {
  const [splashDone, setSplashDone] = useState(false);

  return (
    <Routes>
      <Route
        path="/"
        element={
          <>
            {!splashDone && <SplashScreen onComplete={() => setSplashDone(true)} />}
            {splashDone && <PortfolioPage />}
          </>
        }
      />
      <Route path="/login" element={<AdminLogin />} />
      <Route path="/admin" element={<AdminProfile />} />
      <Route path="/admin/projects" element={<AdminProjects />} />
    </Routes>
  );
}

export default App;
