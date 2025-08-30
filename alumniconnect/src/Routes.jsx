import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import AdministratorDashboard from './pages/administrator-dashboard';
import AlumniProfileManagement from './pages/alumni-profile-management';
import AlumniDashboard from './pages/alumni-dashboard';
import EventManagement from './pages/event-management';
import AlumniManagement from './pages/alumni-management';
import MessagingSystem from './pages/messaging-system';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<AdministratorDashboard />} />
        <Route path="/administrator-dashboard" element={<AdministratorDashboard />} />
        <Route path="/alumni-profile-management" element={<AlumniProfileManagement />} />
        <Route path="/alumni-dashboard" element={<AlumniDashboard />} />
        <Route path="/event-management" element={<EventManagement />} />
        <Route path="/alumni-management" element={<AlumniManagement />} />
        <Route path="/messaging-system" element={<MessagingSystem />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
