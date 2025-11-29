import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import { CustomerView } from './components/CustomerView';
import { KitchenView } from './components/KitchenView';
import { AdminView } from './components/AdminView';

const App: React.FC = () => {
  // Simple view router for simulation purposes
  const [currentView, setCurrentView] = useState<'customer' | 'kitchen' | 'admin'>('customer');

  return (
    <AppProvider>
      <div className="relative">
        {/* Role Switcher (For Demo Purposes) */}
        <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-50 bg-gray-900/90 backdrop-blur text-white px-2 py-2 rounded-full shadow-2xl flex gap-1">
          <button 
            onClick={() => setCurrentView('customer')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${currentView === 'customer' ? 'bg-white text-gray-900' : 'hover:bg-gray-700'}`}
          >
            Cliente
          </button>
          <button 
            onClick={() => setCurrentView('kitchen')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${currentView === 'kitchen' ? 'bg-orange-500 text-white' : 'hover:bg-gray-700'}`}
          >
            Cozinha
          </button>
          <button 
            onClick={() => setCurrentView('admin')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${currentView === 'admin' ? 'bg-blue-600 text-white' : 'hover:bg-gray-700'}`}
          >
            Admin (Lucros)
          </button>
        </div>

        {/* View Rendering */}
        <main className="min-h-screen">
          {currentView === 'customer' && <CustomerView />}
          {currentView === 'kitchen' && <KitchenView />}
          {currentView === 'admin' && <AdminView />}
        </main>
      </div>
    </AppProvider>
  );
};

export default App;