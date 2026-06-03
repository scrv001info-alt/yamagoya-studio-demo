import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Studio from './pages/Studio';
import Equipment from './pages/Equipment';
import Pricing from './pages/Pricing';
import LightPlan from './pages/LightPlan';
import Terms from './pages/Terms';
import Tokushoho from './pages/Tokushoho';
import Privacy from './pages/Privacy';
import Faq from './pages/Faq';
import Access from './pages/Access';
import Flow from './pages/Flow';
import Booking from './pages/Booking';
import Engineer from './pages/Engineer';
import EngineersList from './pages/EngineersList';
import ScrollToTop from './components/ScrollToTop';
import SplashScreen from './components/SplashScreen';
import AdminLayout from './pages/admin/AdminLayout';
import AdminHome from './pages/admin/AdminHome';
import RequestAdmin from './pages/admin/RequestAdmin';
import StudioCalendarAdmin from './pages/admin/StudioCalendarAdmin';
import EquipmentAdmin from './pages/admin/EquipmentAdmin';
import PricingAdmin from './pages/admin/PricingAdmin';
import PortfolioAdmin from './pages/admin/PortfolioAdmin';
import EngineerAdmin from './pages/admin/EngineerAdmin';
import RoutingSimulationAdmin from './pages/admin/RoutingSimulationAdmin';
import PartnerLogin from './pages/partner/PartnerLogin';
import PartnerDashboard from './pages/partner/PartnerDashboard';
import EngineerProfile from './pages/EngineerProfile';
import AdminDashboard from './pages/admin/AdminDashboard';

const PublicLayout = () => (
  <div className="app-container">
    <Navbar />
    <main>
      <Outlet />
    </main>
    <Footer />
  </div>
);

function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    // テスト用に、毎回表示されるように一時的に変更しています（本番では元に戻します）
    // const hasVisited = sessionStorage.getItem('hasVisited_YamagoyaStudio');
    // if (!hasVisited) {
    //   setShowSplash(true);
    //   sessionStorage.setItem('hasVisited_YamagoyaStudio', 'true');
    // }
  }, []);

  return (
    <Router>
      <ScrollToTop />
      {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}
      <Routes>
        {/* Public Routes with Navbar & Footer */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/studio" element={<Studio />} />
          <Route path="/equipment" element={<Equipment />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/light-plan" element={<LightPlan />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/tokushoho" element={<Tokushoho />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/flow" element={<Flow />} />
          <Route path="/access" element={<Access />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/engineers" element={<EngineersList />} />
          <Route path="/engineer-rates" element={<Engineer />} />
          <Route path="/engineer/:id" element={<EngineerProfile />} />
          
          {/* Dashboards sharing the same public layout (Navbar/Footer) */}
          <Route path="/partner/login" element={<PartnerLogin />} />
          <Route path="/partner/dashboard" element={<PartnerDashboard />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
        </Route>
        
        {/* Admin Routes (Standalone Layout) */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminHome />} />
          <Route path="requests" element={<RequestAdmin />} />
          <Route path="calendar" element={<StudioCalendarAdmin />} />
          <Route path="equipment" element={<EquipmentAdmin />} />
          <Route path="portfolio" element={<PortfolioAdmin />} />
          <Route path="routing-simulator" element={<RoutingSimulationAdmin />} />
          <Route path="engineers" element={<EngineerAdmin />} />
          <Route path="pricing" element={<PricingAdmin />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
