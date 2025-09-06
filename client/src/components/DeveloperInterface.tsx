import { useState } from "react";
import { useNPCSystem } from "../lib/stores/useNPCSystem";

interface DeveloperInterfaceProps {
  onClose: () => void;
}

export default function DeveloperInterface({ onClose }: DeveloperInterfaceProps) {
  const { 
    npcs, 
    intelligenceSettings,
    updateIntelligenceSettings,
    npcInteractions,
    playerActionHistory 
  } = useNPCSystem();

  const [selectedNPC, setSelectedNPC] = useState<string>("");
  const [selectedLevel, setSelectedLevel] = useState<number>(1);

  const handleIntelligenceUpdate = (level: number, feature: string, enabled: boolean) => {
    updateIntelligenceSettings(level, feature, enabled);
  };

  return (
    <div style={{
      position: 'fixed',
      top: '0',
      left: '0',
      width: '100vw',
      height: '100vh',
      backgroundColor: 'rgba(0, 0, 0, 0.9)',
      zIndex: 2000,
      overflow: 'auto',
      padding: '20px'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        backgroundColor: '#1f2937',
        borderRadius: '10px',
        padding: '30px',
        color: 'white'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <h2 style={{ margin: 0, color: '#3b82f6' }}>NPC Intelligence System - Developer Panel</h2>
          <button
            onClick={onClose}
            style={{
              padding: '10px 20px',
              backgroundColor: '#ef4444',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            Close
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
          {/* Intelligence Level Configuration */}
          <div>
            <h3 style={{ color: '#10b981', marginBottom: '20px' }}>Intelligence Level Configuration</h3>
            
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '10px' }}>Select Level:</label>
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(Number(e.target.value))}
                style={{
                  padding: '8px',
                  backgroundColor: '#374151',
                  color: 'white',
                  border: '1px solid #6b7280',
                  borderRadius: '4px',
                  width: '100%'
                }}
              >
                {[1,2,3,4,5,6,7,8,9,10].map(level => (
                  <option key={level} value={level}>Level {level}</option>
                ))}
              </select>
            </div>

            <div style={{ backgroundColor: '#374151', padding: '20px', borderRadius: '8px' }}>
              <h4 style={{ marginTop: 0, color: '#f59e0b' }}>Level {selectedLevel} Features</h4>
              
              {intelligenceSettings[selectedLevel] && Object.entries(intelligenceSettings[selectedLevel]).map(([feature, enabled]) => (
                <div key={feature} style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
                  <input
                    type="checkbox"
                    checked={enabled}
                    onChange={(e) => handleIntelligenceUpdate(selectedLevel, feature, e.target.checked)}
                    style={{ marginRight: '10px' }}
                  />
                  <label style={{ fontSize: '14px' }}>
                    {feature.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                  </label>
                </div>
              ))}
              
              <div style={{ marginTop: '15px', fontSize: '12px', opacity: 0.8 }}>
                <strong>Level {selectedLevel} Description:</strong>
                <p style={{ margin: '5px 0' }}>
                  {getLevelDescription(selectedLevel)}
                </p>
              </div>
            </div>
          </div>

          {/* NPC Status and Memory */}
          <div>
            <h3 style={{ color: '#10b981', marginBottom: '20px' }}>NPC Status & Memory</h3>
            
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '10px' }}>Select NPC:</label>
              <select
                value={selectedNPC}
                onChange={(e) => setSelectedNPC(e.target.value)}
                style={{
                  padding: '8px',
                  backgroundColor: '#374151',
                  color: 'white',
                  border: '1px solid #6b7280',
                  borderRadius: '4px',
                  width: '100%'
                }}
              >
                <option value="">Select an NPC...</option>
                {npcs.map(npc => (
                  <option key={npc.id} value={npc.id}>
                    {npc.config.name} (Level {npc.config.intelligenceLevel})
                  </option>
                ))}
              </select>
            </div>

            {selectedNPC && npcInteractions[selectedNPC] && (
              <div style={{ backgroundColor: '#374151', padding: '20px', borderRadius: '8px' }}>
                <h4 style={{ marginTop: 0, color: '#f59e0b' }}>
                  {npcs.find(n => n.id === selectedNPC)?.config.name} Memory
                </h4>
                
                <div style={{ maxHeight: '200px', overflowY: 'auto', fontSize: '12px' }}>
                  {npcInteractions[selectedNPC].map((interaction, index) => (
                    <div key={index} style={{ 
                      marginBottom: '8px', 
                      padding: '8px', 
                      backgroundColor: '#4b5563', 
                      borderRadius: '4px' 
                    }}>
                      <div><strong>Action:</strong> {interaction.action}</div>
                      <div><strong>Time:</strong> {new Date(interaction.timestamp).toLocaleString()}</div>
                      {interaction.details && (
                        <div><strong>Details:</strong> {JSON.stringify(interaction.details)}</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Player Activity Log */}
        <div style={{ marginTop: '30px' }}>
          <h3 style={{ color: '#10b981', marginBottom: '20px' }}>Player Activity Log</h3>
          <div style={{ 
            backgroundColor: '#374151', 
            padding: '20px', 
            borderRadius: '8px',
            maxHeight: '200px',
            overflowY: 'auto'
          }}>
            {playerActionHistory.slice(-20).reverse().map((action, index) => (
              <div key={index} style={{ 
                fontSize: '12px', 
                marginBottom: '5px',
                opacity: 0.9
              }}>
                <span style={{ color: '#60a5fa' }}>{new Date(action.timestamp).toLocaleTimeString()}</span>
                {' - '}
                <span style={{ color: '#34d399' }}>{action.action}</span>
                {action.details && (
                  <span style={{ color: '#fbbf24' }}> - {JSON.stringify(action.details)}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function getLevelDescription(level: number): string {
  const descriptions = {
    1: "Basic recognition - NPCs remember player interactions and repeated encounters, similar to Skyrim NPCs.",
    2: "Progress awareness - Notices player changes, strength improvements, and story progression.",
    3: "Personality & conversations - Generates simple chain quests, small talk, and storyline-based conversations.",
    4: "Emotional memory - Remembers being attacked/hurt, mentions incidents to other players in multiplayer.",
    5: "Advanced pattern recognition - Learns from player combat patterns and adapts strategies.",
    6: "Social dynamics - NPCs share information with each other and form relationships.",
    7: "Long-term planning - Creates complex multi-stage objectives and remembers long-term goals.",
    8: "Predictive behavior - Anticipates player actions based on historical patterns.",
    9: "Dynamic storytelling - Generates personalized storylines based on player's unique journey.",
    10: "Full autonomy - Creates own objectives, modifies world state, and influences other NPCs independently."
  };
  
  return descriptions[level as keyof typeof descriptions] || "Advanced AI capabilities";
}
