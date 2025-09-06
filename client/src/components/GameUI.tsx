import { useState, useEffect } from "react";
import { useKeyboardControls } from "@react-three/drei";
import { Controls } from "../App";
import { useNPCSystem } from "../lib/stores/useNPCSystem";

export default function GameUI() {
  const [, getKeys] = useKeyboardControls<Controls>();
  const [showInstructions, setShowInstructions] = useState(true);
  const { playerActionHistory, npcInteractions, intelligenceSettings } = useNPCSystem();

  useEffect(() => {
    const checkKeys = () => {
      const keys = getKeys();
      if (keys.openMenu) {
        setShowInstructions(!showInstructions);
      }
    };

    const interval = setInterval(checkKeys, 100);
    return () => clearInterval(interval);
  }, [getKeys, showInstructions]);

  return (
    <>
      {/* Instructions Panel */}
      {showInstructions && (
        <div style={{
          position: 'absolute',
          top: '20px',
          left: '20px',
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          color: 'white',
          padding: '20px',
          borderRadius: '10px',
          maxWidth: '400px',
          zIndex: 100
        }}>
          <h3 style={{ margin: '0 0 15px 0', color: '#4f46e5' }}>Progressive AI NPC System</h3>
          
          <div style={{ marginBottom: '15px' }}>
            <h4 style={{ margin: '0 0 8px 0', color: '#10b981' }}>Controls:</h4>
            <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '14px' }}>
              <li>WASD/Arrow Keys: Move</li>
              <li>E: Interact with NPCs</li>
              <li>Tab: Toggle this panel</li>
            </ul>
          </div>

          <div style={{ marginBottom: '15px' }}>
            <h4 style={{ margin: '0 0 8px 0', color: '#10b981' }}>Intelligence Levels:</h4>
            <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '12px' }}>
              <li><strong>Level 1:</strong> Basic recognition & memory</li>
              <li><strong>Level 2:</strong> + Progress awareness</li>
              <li><strong>Level 3:</strong> + Personality & conversations</li>
              <li><strong>Level 4:</strong> + Emotional memory</li>
              <li><strong>Levels 5-10:</strong> Progressive complexity</li>
            </ul>
          </div>

          <div>
            <h4 style={{ margin: '0 0 8px 0', color: '#10b981' }}>Instructions:</h4>
            <p style={{ margin: 0, fontSize: '12px' }}>
              Approach different NPCs to see how their intelligence levels affect their behavior. 
              Higher-level NPCs will remember your interactions and respond accordingly.
            </p>
          </div>
        </div>
      )}

      {/* Stats Panel */}
      <div style={{
        position: 'absolute',
        bottom: '20px',
        left: '20px',
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        color: 'white',
        padding: '15px',
        borderRadius: '8px',
        fontSize: '12px',
        minWidth: '250px',
        zIndex: 100
      }}>
        <h4 style={{ margin: '0 0 10px 0', color: '#f59e0b' }}>Player Activity</h4>
        <div>Actions recorded: {playerActionHistory.length}</div>
        <div>NPC interactions: {Object.keys(npcInteractions).length}</div>
        
        <h4 style={{ margin: '10px 0 5px 0', color: '#f59e0b' }}>Recent Actions:</h4>
        <div style={{ maxHeight: '80px', overflowY: 'auto' }}>
          {playerActionHistory.slice(-5).map((action, index) => (
            <div key={index} style={{ fontSize: '11px', opacity: 0.8 }}>
              {action.action} ({new Date(action.timestamp).toLocaleTimeString()})
            </div>
          ))}
        </div>
      </div>

      {/* Performance Info */}
      <div style={{
        position: 'absolute',
        bottom: '20px',
        right: '20px',
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        color: 'white',
        padding: '15px',
        borderRadius: '8px',
        fontSize: '12px',
        zIndex: 100
      }}>
        <h4 style={{ margin: '0 0 10px 0', color: '#f59e0b' }}>System Info</h4>
        <div>Intelligence Levels: {Object.keys(intelligenceSettings).length}</div>
        <div>Max Level: 10</div>
        <div>Memory Types: Interaction, Emotional, Progress</div>
      </div>
    </>
  );
}
