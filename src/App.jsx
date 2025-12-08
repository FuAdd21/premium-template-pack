import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Portfolio Pages
import Home from './pages/Portfolio/Home';
import About from './pages/Portfolio/About';
import Projects from './pages/Portfolio/Projects';
import Services from './pages/Portfolio/Services';
import Contact from './pages/Portfolio/Contact';

// Other Pages
import BusinessLanding from './pages/BusinessLanding';
import SaaSPage from './pages/SaaSPage';

// Dashboard Pages
import DashboardLayout from './components/Dashboard/DashboardLayout';
import Overview from './pages/Dashboard/Overview';
import Analytics from './pages/Dashboard/Analytics';
import Team from './pages/Dashboard/Team';
import Settings from './pages/Dashboard/Settings';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const Layout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-white transition-colors duration-300">
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};

import { ThemeProvider } from './context/ThemeContext';

function App() {
  return (
    <ThemeProvider>
      <ScrollToTop />
      <Routes>
        {/* Portfolio Routes */}
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/about" element={<Layout><About /></Layout>} />
        <Route path="/projects" element={<Layout><Projects /></Layout>} />
        <Route path="/services" element={<Layout><Services /></Layout>} />
        <Route path="/contact" element={<Layout><Contact /></Layout>} />
        
        {/* Business & SaaS Routes */}
        <Route path="/business" element={<Layout><BusinessLanding /></Layout>} />
        <Route path="/saas" element={<Layout><SaaSPage /></Layout>} />
        
        {/* Dashboard Routes */}
        <Route path="/dashboard" element={<DashboardLayout />}>
           <Route index element={<Overview />} />
           <Route path="analytics" element={<Analytics />} />
           <Route path="team" element={<Team />} />
           <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </ThemeProvider>
  );
}

export default App;
