import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('en');

  const navigationItems = [
    {
      label: 'Dashboard',
      path: '/main-dashboard-overview',
      icon: 'BarChart3',
      tooltip: 'Main operational overview and analytics'
    },
    {
      label: 'Weather Analytics',
      path: '/weather-analytics-hub',
      icon: 'CloudRain',
      tooltip: 'Weather-driven irrigation insights'
    },
    {
      label: 'SMS Campaigns',
      path: '/sms-campaign-tracker',
      icon: 'MessageSquare',
      tooltip: 'Communication effectiveness tracking'
    },
    {
      label: 'Water Conservation',
      path: '/water-conservation-analytics',
      icon: 'Droplets',
      tooltip: 'Water usage and conservation analysis'
    }
  ];

  const languages = [
    { code: 'en', label: 'English', flag: '🇺🇸' },
    { code: 'hi', label: 'हिंदी', flag: '🇮🇳' },
    { code: 'mr', label: 'मराठी', flag: '🇮🇳' }
  ];

  const handleNavigation = (path) => {
    navigate(path);
    setIsMenuOpen(false);
  };

  const handleLanguageChange = (langCode) => {
    setCurrentLanguage(langCode);
    localStorage.setItem('preferred-language', langCode);
  };

  const isActiveRoute = (path) => {
    return location?.pathname === path;
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card border-b border-border shadow-card">
      <div className="flex items-center justify-between h-16 px-6">
        {/* Logo Section */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
            <Icon name="Wheat" size={24} color="white" />
          </div>
          <div className="flex flex-col">
            <h1 className="text-lg font-heading font-semibold text-foreground">
              कृषिFLOW
            </h1>
            <span className="text-xs font-caption text-muted-foreground">
              Dashboard
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-1">
          {navigationItems?.map((item) => (
            <button
              key={item?.path}
              onClick={() => handleNavigation(item?.path)}
              className={`
                flex items-center space-x-2 px-4 py-2 rounded-lg font-body font-medium text-sm
                transition-all duration-150 ease-out hover:scale-102
                ${isActiveRoute(item?.path)
                  ? 'bg-primary text-primary-foreground shadow-elevation-1'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }
              `}
              title={item?.tooltip}
            >
              <Icon name={item?.icon} size={18} />
              <span>{item?.label}</span>
            </button>
          ))}
        </nav>

        {/* Right Section */}
        <div className="flex items-center space-x-4">
          {/* Data Refresh Indicator */}
          <div className="hidden md:flex items-center space-x-2 text-xs font-caption text-muted-foreground">
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse-subtle"></div>
              <span>Live</span>
            </div>
            <span className="text-border">|</span>
            <span>Updated: 10:07 AM</span>
          </div>

          {/* Language Switcher */}
          <div className="relative">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex items-center space-x-1"
            >
              <span className="text-lg">
                {languages?.find(lang => lang?.code === currentLanguage)?.flag}
              </span>
              <Icon name="ChevronDown" size={16} />
            </Button>
            
            {isMenuOpen && (
              <div className="absolute right-0 top-full mt-2 w-32 bg-popover border border-border rounded-lg shadow-elevation-2 py-1 z-50">
                {languages?.map((lang) => (
                  <button
                    key={lang?.code}
                    onClick={() => {
                      handleLanguageChange(lang?.code);
                      setIsMenuOpen(false);
                    }}
                    className={`
                      w-full flex items-center space-x-2 px-3 py-2 text-sm font-body
                      hover:bg-muted transition-colors duration-150
                      ${currentLanguage === lang?.code ? 'bg-muted text-primary' : 'text-popover-foreground'}
                    `}
                  >
                    <span>{lang?.flag}</span>
                    <span>{lang?.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Icon name={isMenuOpen ? "X" : "Menu"} size={20} />
          </Button>
        </div>
      </div>
      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-card border-t border-border shadow-elevation-2">
          <nav className="px-6 py-4 space-y-2">
            {navigationItems?.map((item) => (
              <button
                key={item?.path}
                onClick={() => handleNavigation(item?.path)}
                className={`
                  w-full flex items-center space-x-3 px-4 py-3 rounded-lg font-body font-medium
                  transition-all duration-150 ease-out
                  ${isActiveRoute(item?.path)
                    ? 'bg-primary text-primary-foreground shadow-elevation-1'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }
                `}
              >
                <Icon name={item?.icon} size={20} />
                <span>{item?.label}</span>
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;