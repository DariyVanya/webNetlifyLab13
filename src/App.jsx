// src/App.jsx

import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './components/Header';
import { TrafficLightsProvider } from './context/TrafficLightsContext';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <TrafficLightsProvider>
        <div className="min-h-screen bg-gradient-to-br from-base-200 via-base-300 to-base-200 text-base-content">
          <Header />
          <div className="container mx-auto px-4 pb-10">
            <main className="card bg-base-100 shadow-xl">
              <div className="card-body">
                <Outlet />
              </div>
            </main>
          </div>
        </div>
      </TrafficLightsProvider>
    </AuthProvider>
  );
}

export default App;