import React from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/ui/Header";
import GlobalFilterBar from "../components/ui/GlobalFilterBar";
import Icon from "../components/AppIcon";
import Button from "../components/ui/Button";
const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Top Header */}
      <Header />

      <main className="pt-16">
        {/* Global Filters */}
        <GlobalFilterBar onFiltersChange={() => {}} />

        {/* 404 Page Content */}
        <div className="flex flex-col items-center justify-center p-8 space-y-6">
          <Icon name="AlertTriangle" size={64} className="text-error mb-4" />

          <h1 className="text-4xl font-heading font-bold text-foreground">
            404 – Page Not Found
          </h1>
          <p className="text-muted-foreground text-center max-w-md">
            Oops! The page you’re looking for doesn’t exist or has been moved.
            Let’s get you back to the dashboard.
          </p>

          <Button
            variant="primary"
            size="lg"
            iconName="ArrowLeft"
            onClick={() => navigate("/main-dashboard-overview")}
          >
            Go Back to Dashboard
          </Button>
        </div>
      </main>
    </div>
  );
};

export default NotFound;
