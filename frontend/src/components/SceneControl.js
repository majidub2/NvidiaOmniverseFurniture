import React, { useState } from 'react';
import axios from 'axios';
import OmniverseViewer from './OmniverseViewer';

const API_BASE = 'http://localhost:5000/api';

function SceneControl() {
  const [command, setCommand] = useState('');
  const [currentCommand, setCurrentCommand] = useState('');
  const [history, setHistory] = useState([]);
  const [processing, setProcessing] = useState(false);
  const [scenePreview, setScenePreview] = useState(null);

  const quickCommands = [
    { label: 'Move Wool Sofa to front', command: 'Move the wool sofa to the front of the store near the entrance' },
    { label: 'Place Oak Table center', command: 'Place the oak dining table in the center of the main floor' },
    { label: 'Arrange Office Chairs right side', command: 'Arrange office chairs on the right side of the display area' },
    { label: 'Display Leather Recliner left', command: 'Display the leather recliner on the left side near the window' },
    { label: 'Move Bookshelf to back', command: 'Move the bookshelf to the back wall' }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!command.trim()) return;

    setProcessing(true);

    try {
      // Process natural language command
      const nlpResponse = await axios.post(`${API_BASE}/nlp/process`, {
        command: command
      });

      // Send to Omniverse backend
      const sceneResponse = await axios.post(`${API_BASE}/omniverse/scene`, {
        command: command
      });

      // Pass command to OmniverseViewer component
      setCurrentCommand(command);

      // Add to history
      const historyItem = {
        id: Date.now(),
        command: command,
        timestamp: new Date().toISOString(),
        status: 'success',
        parsedAction: nlpResponse.data.parsed_action
      };

      setHistory([historyItem, ...history]);
      setCommand('');

    } catch (error) {
      console.error('Error processing command:', error);
      const historyItem = {
        id: Date.now(),
        command: command,
        timestamp: new Date().toISOString(),
        status: 'error',
        error: error.message
      };
      setHistory([historyItem, ...history]);
    }

    setProcessing(false);
  };

  const handleSceneUpdate = (updateData) => {
    console.log('Scene updated:', updateData);
    setScenePreview({
      message: `Scene updated: ${updateData.command}`,
      timestamp: new Date().toLocaleTimeString(),
      success: updateData.success
    });
  };

  const handleQuickCommand = (cmd) => {
    setCommand(cmd);
  };

  return (
    <div className="scene-control-container">
      <h2 className="section-title">3D Scene Control - NVIDIA Omniverse</h2>

      {/* Scene Status */}
      <div className="scene-status-bar">
        <div className="status-indicator">
          <span className="status-dot active"></span>
          <span>Omniverse Connected</span>
        </div>
        <div className="scene-info">
          <span>Scene: <strong>Furniture Store - Main Floor</strong></span>
          <span>Objects: <strong>47 items</strong></span>
        </div>
      </div>

      {/* Display Builder */}
      <div className="display-builder-section">
        <h3>Build a Display</h3>
        <p className="section-description">
          Select a furniture collection to load a pre-made display scene with matching chair and sofa. 
          Then customize the layout using natural language commands below.
        </p>
        
        <div className="collection-selector">
          <label>Choose Collection:</label>
          <select 
            className="collection-select"
            onChange={(e) => {
              if (e.target.value) {
                const collectionName = e.target.value.charAt(0).toUpperCase() + e.target.value.slice(1);
                alert(`Loading ${collectionName} display scene...\n\nFile: /Projects/FurnitureStore/Displays/${e.target.value}_display.usd\n\nThis scene includes pre-positioned ${collectionName} chair and sofa.\n\nOnce loaded, use natural language commands below to adjust the layout.`);
                setCurrentCommand(`Load ${e.target.value} collection display`);
              }
            }}
            defaultValue=""
          >
            <option value="">-- Select a collection --</option>
            <option value="appleseed">Appleseed (Cream)</option>
            <option value="crestwood">Crestwood (Tan Leather)</option>
            <option value="dutchtown">Dutchtown (Ornate Beige)</option>
            <option value="hazelwood">Hazelwood (Black Chesterfield)</option>
            <option value="maplewood">Maplewood (Grey Modern)</option>
            <option value="whitecliff">Whitecliff (Mustard Ribbed)</option>
          </select>
        </div>

        <div className="display-builder-info">
          <p><strong>How it works:</strong></p>
          <ul>
            <li>Each collection has a pre-made USD file with chair + sofa positioned together</li>
            <li>Files are located in: <code>/Projects/FurnitureStore/Displays/[collection]_display.usd</code></li>
            <li>After loading, use commands below to adjust placement, rotate items, or modify lighting</li>
          </ul>
        </div>
      </div>

      {/* Natural Language Input */}
      <div className="command-input-section">
        <h3>Natural Language Commands</h3>
        <p className="input-description">
          Describe how you want to modify the store layout in plain English. 
          AI will interpret and execute your commands in the 3D scene.
        </p>

        <form onSubmit={handleSubmit} className="command-form">
          <div className="input-with-actions">
            <textarea
              value={command}
              onChange={(e) => setCommand(e.target.value)}
              placeholder="Example: Move the wool sofa to the front entrance and place it facing the main aisle..."
              className="command-input"
              rows="4"
              disabled={processing}
            />
            <button 
              type="submit" 
              className="action-btn primary large"
              disabled={processing || !command.trim()}
            >
              {processing ? 'Processing...' : 'Execute in 3D'}
            </button>
          </div>
        </form>

        {/* Quick Commands */}
        <div className="quick-commands-section">
          <h4>Quick Commands</h4>
          <div className="quick-commands-grid">
            {quickCommands.map((qc, index) => (
              <button
                key={index}
                className="quick-command-btn"
                onClick={() => handleQuickCommand(qc.command)}
              >
                {qc.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Omniverse 3D Viewer */}
      <div className="scene-preview-section">
        <h3>Live 3D Scene View</h3>
        <OmniverseViewer 
          command={currentCommand}
          onSceneUpdate={handleSceneUpdate}
          sceneConfig={{
            scenePath: '/Projects/FurnitureStore/main_floor.usd',
            autoLoad: true
          }}
        />
      </div>

      {/* Command History */}
      <div className="command-history-section">
        <h3>📜 Command History</h3>
        {history.length === 0 ? (
          <div className="empty-history">
            <p>No commands executed yet. Try entering a command above!</p>
          </div>
        ) : (
          <div className="history-list">
            {history.map((item) => (
              <div key={item.id} className={`history-item ${item.status}`}>
                <div className="history-header">
                  <span className={`status-icon ${item.status}`}>
                    {item.status === 'success' ? '✓' : '✗'}
                  </span>
                  <span className="history-timestamp">
                    {new Date(item.timestamp).toLocaleString()}
                  </span>
                </div>
                <div className="history-content">
                  <p className="history-command">{item.command}</p>
                  {item.parsedAction && (
                    <details className="parsed-action">
                      <summary>View Parsed Action</summary>
                      <pre>{item.parsedAction}</pre>
                    </details>
                  )}
                  {item.error && (
                    <p className="history-error">Error: {item.error}</p>
                  )}
                </div>
                <div className="history-actions">
                  <button className="action-btn small secondary">Undo</button>
                  <button className="action-btn small secondary">Replay</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Help Section */}
      <div className="help-section">
        <h3>💡 Tips for Natural Language Commands</h3>
        <div className="tips-grid">
          <div className="tip-card">
            <strong>✓ Be Specific</strong>
            <p>"Move the wool sofa to the front entrance"</p>
          </div>
          <div className="tip-card">
            <strong>✓ Use Directions</strong>
            <p>"Place on the left side", "near the window", "in the center"</p>
          </div>
          <div className="tip-card">
            <strong>✓ Keep It Simple</strong>
            <p>One action per command works best</p>
          </div>
          <div className="tip-card">
            <strong>✓ Reference Items</strong>
            <p>Use item names from your inventory</p>
          </div>
        </div>
      </div>

      {/* Integration Info */}
      <div className="integration-info">
        <h4>🔌 Omniverse Integration</h4>
        <p>
          This interface connects to your NVIDIA Omniverse component. Commands are processed 
          through AI natural language understanding and translated into 3D scene modifications. 
          Ensure your Omniverse instance is running and the scene is loaded.
        </p>
        <div className="integration-status">
          <span>Connection Status: <strong className="success">Active</strong></span>
          <span>Last Sync: <strong>Just now</strong></span>
          <button className="action-btn small secondary">Reconnect</button>
        </div>
      </div>
    </div>
  );
}

export default SceneControl;
