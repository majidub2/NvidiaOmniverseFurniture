import React, { useState, useEffect } from 'react';
import './App.css';
import Dashboard from './components/Dashboard';
import Analytics from './components/Analytics';
import TeamManagement from './components/TeamManagement';
import SceneControl from './components/SceneControl';
import axios from 'axios';

const API_BASE = 'http://localhost:5000/api';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stockData, setStockData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStockData();
  }, []);

  const fetchStockData = async () => {
    try {
      const response = await axios.get(`${API_BASE}/stock/all`);
      setStockData(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching stock data:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading AI Visual Merchandiser...</p>
      </div>
    );
  }

  return (
    <div className="App">
      <header className="app-header">
        <div className="header-content">
          <h1>AI Visual Merchandiser</h1>
          <p className="header-subtitle">Furniture Store Intelligence System</p>
        </div>
        <div className="header-info">
          <span className="status-badge">Live</span>
          <span className="omniverse-badge">NVIDIA Omniverse Connected</span>
        </div>
      </header>

      <nav className="app-nav">
        <button 
          className={`nav-button ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          Dashboard
        </button>
        <button 
          className={`nav-button ${activeTab === 'analytics' ? 'active' : ''}`}
          onClick={() => setActiveTab('analytics')}
        >
          Analytics
        </button>
        <button 
          className={`nav-button ${activeTab === 'team' ? 'active' : ''}`}
          onClick={() => setActiveTab('team')}
        >
          Team
        </button>
        <button 
          className={`nav-button ${activeTab === 'scene' ? 'active' : ''}`}
          onClick={() => setActiveTab('scene')}
        >
          3D Scene
        </button>
      </nav>

      <main className="app-main">
        {activeTab === 'dashboard' && <Dashboard stockData={stockData} />}
        {activeTab === 'analytics' && <Analytics stockData={stockData} />}
        {activeTab === 'team' && <TeamManagement />}
        {activeTab === 'scene' && <SceneControl />}
      </main>

      <footer className="app-footer">
        <p>Powered by NVIDIA Omniverse & Google Gemini AI | Infosys Demo</p>
      </footer>
    </div>
  );
}

export default App;
