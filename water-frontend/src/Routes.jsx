import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import SMSCampaignTracker from './pages/sms-campaign-tracker';
import MainDashboardOverview from './pages/main-dashboard-overview';
import WaterConservationAnalytics from './pages/water-conservation-analytics';
import WeatherAnalyticsHub from './pages/weather-analytics-hub';
import FarmerRegistration from './pages/farmer-registration';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<MainDashboardOverview />} />
        <Route path="/sms-campaign-tracker" element={<SMSCampaignTracker />} />
        <Route path="/main-dashboard-overview" element={<MainDashboardOverview />} />
        <Route path="/water-conservation-analytics" element={<WaterConservationAnalytics />} />
        <Route path="/weather-analytics-hub" element={<WeatherAnalyticsHub />} />
        <Route path="/farmer-registration" element={<FarmerRegistration />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
