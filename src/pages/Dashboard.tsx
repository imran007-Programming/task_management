import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../utils/config';
import Sidebar from '../components/Sidebar';
import OverviewView from '../components/OverviewView';
import UsersView from '../components/UsersView';
import AnalyticsView from '../components/AnalyticsView';
import ProductsView from '../components/ProductsView';

const Dashboard = () => {
  const [currentView, setCurrentView] = useState('overview');
  const [userEmail, setUserEmail] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = auth.getToken();
    const email = auth.getEmail();
    if (!token) {
      navigate('/');
    } else {
      setUserEmail(email || 'user@example.com');
    }
  }, [navigate]);

  const handleLogout = () => {
    auth.logout();
    navigate('/');
  };

  const renderView = () => {
    switch(currentView) {
      case 'users': return <UsersView />;
      case 'analytics': return <AnalyticsView />;
      case 'products': return <ProductsView />;
      default: return <OverviewView />;
    }
  };

  const getUserName = () => {
    return userEmail.split('@')[0].charAt(0).toUpperCase() + userEmail.split('@')[0].slice(1);
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <Sidebar onNavigate={setCurrentView} currentView={currentView} />

      <div className="flex-1">
        <header className="bg-white/80 backdrop-blur-sm px-8 py-5 flex justify-between items-center border-b border-slate-200">
          <div>
            <h1 className="text-2xl font-bold text-slate-800 capitalize">{currentView}</h1>
            <p className="text-sm text-slate-500 mt-0.5">Welcome back! Here's your dashboard</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-slate-100 rounded-lg transition">
              <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </button>
            <div className="flex items-center gap-3">
              <img 
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${userEmail}`}
                alt="User Avatar" 
                className="w-10 h-10 rounded-full border-2 border-slate-200"
              />
              <div>
                <p className="text-sm font-semibold text-slate-800">{getUserName()}</p>
                <p className="text-xs text-slate-500">{userEmail}</p>
              </div>
            </div>
            <button onClick={handleLogout} className="px-5 py-2.5 bg-[#185D3D] text-white rounded-lg font-medium hover:bg-[#1a4d32] hover:shadow-lg transition">
              Logout
            </button>
          </div>
        </header>

        <main className="p-8">
          {renderView()}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
