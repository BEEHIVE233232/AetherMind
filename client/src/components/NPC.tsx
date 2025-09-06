import { useRef, useEffect, useState } from "react";
import { NPCConfig, NPCState } from "../types/npc";
import { useNPCSystem } from "../lib/stores/useNPCSystem";
import { BehaviorTree } from "../lib/ai/BehaviorTree";
import { MemorySystem } from "../lib/ai/MemorySystem";

interface NPCProps {
  config: NPCConfig;
  position: [number, number, number];
  id: string;
}

export default function NPC({ config, position, id }: NPCProps) {
  // Convert 3D position to 2D screen coordinates
  const screenX = 400 + position[0] * 50; // Convert world X to screen X
  const screenY = 300 + position[2] * 50; // Convert world Z to screen Y (swap Z for Y in 2D)
  
  const [npcState, setNpcState] = useState<NPCState>({
    position: { x: position[0], y: 1, z: position[2] } as any,
    health: 100,
    emotion: 'neutral',
    currentAction: 'idle',
    alertLevel: 0,
    lastPlayerInteraction: null,
    conversationHistory: [],
    questsGenerated: []
  });

  const [dialogueVisible, setDialogueVisible] = useState(false);
  const [currentDialogue, setCurrentDialogue] = useState("");
  const [isPlayerNearby, setIsPlayerNearby] = useState(false);
  const [patrolOffset, setPatrolOffset] = useState({ x: 0, y: 0 });

  const { 
    getPlayerPosition, 
    recordNPCInteraction, 
    getPlayerActionHistory,
    intelligenceSettings 
  } = useNPCSystem();

  const behaviorTree = useRef(new BehaviorTree(config));
  const memory = useRef(new MemorySystem(config.intelligenceLevel));
  const animationRef = useRef<number>();
  const lastTimeRef = useRef<number>(0);

  useEffect(() => {
    // Initialize NPC in the behavior tree
    behaviorTree.current.setNPCState(npcState);
  }, []);

  useEffect(() => {
    const animate = (currentTime: number) => {
      const deltaTime = (currentTime - lastTimeRef.current) / 1000;
      lastTimeRef.current = currentTime;

      const playerPos = getPlayerPosition();
      
      // Convert player position to screen coordinates for distance calculation
      const playerScreenX = 400 + playerPos.x * 50;
      const playerScreenY = 300 + playerPos.z * 50;
      const npcScreenX = screenX + patrolOffset.x;
      const npcScreenY = screenY + patrolOffset.y;
      
      const distanceToPlayer = Math.sqrt(
        Math.pow(playerScreenX - npcScreenX, 2) + Math.pow(playerScreenY - npcScreenY, 2)
      );
      
      const nearbyThreshold = 80; // pixels

      // Check if player is nearby
      const wasPlayerNearby = isPlayerNearby;
      const nowPlayerNearby = distanceToPlayer < nearbyThreshold;
      setIsPlayerNearby(nowPlayerNearby);

      // Record interaction when player approaches
      if (!wasPlayerNearby && nowPlayerNearby) {
        recordNPCInteraction(id, 'approach', distanceToPlayer);
        memory.current.recordInteraction({
          type: 'player_approach',
          timestamp: Date.now(),
          details: { distance: distanceToPlayer },
          emotionalImpact: 0.1
        });

        // Generate greeting based on intelligence level
        if (config.intelligenceLevel >= 1) {
          const previousInteractions = memory.current.getInteractionHistory().length;
          let greeting = "Hello there!";
          
          if (config.intelligenceLevel >= 2 && previousInteractions > 0) {
            greeting = `Good to see you again! (${previousInteractions} previous encounters)`;
          }
          
          if (config.intelligenceLevel >= 3) {
            const playerActions = getPlayerActionHistory();
            const recentActions = playerActions.slice(-10);
            if (recentActions.length > 5) {
              greeting += " You've been quite active lately.";
            }
          }

          if (config.intelligenceLevel >= 4) {
            const emotionalMemories = memory.current.getEmotionalMemories();
            if (emotionalMemories.some(m => m.type === 'attacked' && m.emotionalImpact < 0)) {
              greeting = "Oh... it's you again. I remember what happened last time.";
              setNpcState(prev => ({ ...prev, emotion: 'wary' }));
            }
          }

          setCurrentDialogue(greeting);
          setDialogueVisible(true);
          
          setTimeout(() => setDialogueVisible(false), 3000);
        }
      }

      // Update behavior based on intelligence level and memory
      const newState = behaviorTree.current.update(deltaTime, {
        playerPosition: playerPos,
        playerNearby: nowPlayerNearby,
        distanceToPlayer: distanceToPlayer / 50, // Convert back to world units
        memory: memory.current,
        intelligenceLevel: config.intelligenceLevel
      });

      setNpcState(newState);

      // Simple patrol behavior for demonstration
      if (newState.currentAction === 'patrol') {
        const time = currentTime * 0.001; // Convert to seconds
        const newOffsetX = Math.sin(time * 0.5) * 30;
        const newOffsetY = Math.cos(time * 0.5) * 30;
        setPatrolOffset({ x: newOffsetX, y: newOffsetY });
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [screenX, screenY, patrolOffset, isPlayerNearby, config.intelligenceLevel, id, recordNPCInteraction, getPlayerPosition, getPlayerActionHistory]);

  // Get emotion-based color
  const getEmotionColor = (emotion: string) => {
    switch (emotion) {
      case 'happy': return '#00FF00';
      case 'angry': return '#FF0000';
      case 'afraid': return '#800080';
      case 'wary': return '#FFA500';
      default: return config.color;
    }
  };

  return (
    <div style={{
      position: 'absolute',
      left: `${screenX + patrolOffset.x}px`,
      top: `${screenY + patrolOffset.y}px`,
      transform: 'translate(-50%, -50%)',
      zIndex: 50
    }}>
      {/* NPC Sprite */}
      <div style={{
        width: '28px',
        height: '28px',
        backgroundColor: getEmotionColor(npcState.emotion),
        imageRendering: 'pixelated',
        borderRadius: '3px',
        boxShadow: '0 2px 6px rgba(0,0,0,0.4)',
        position: 'relative',
        border: '2px solid rgba(255,255,255,0.3)'
      }}>
        {/* Simple face based on emotion */}
        <div style={{
          position: 'absolute',
          top: '6px',
          left: '6px',
          width: '4px',
          height: '4px',
          backgroundColor: npcState.emotion === 'angry' ? 'red' : 'white',
          borderRadius: '50%'
        }} />
        <div style={{
          position: 'absolute',
          top: '6px',
          right: '6px',
          width: '4px',
          height: '4px',
          backgroundColor: npcState.emotion === 'angry' ? 'red' : 'white',
          borderRadius: '50%'
        }} />
        
        {/* Mouth based on emotion */}
        <div style={{
          position: 'absolute',
          bottom: '6px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '8px',
          height: '2px',
          backgroundColor: 'white',
          borderRadius: npcState.emotion === 'happy' ? '0 0 4px 4px' : 
                         npcState.emotion === 'angry' ? '4px 4px 0 0' : '1px'
        }} />
      </div>

      {/* Intelligence Level Indicator */}
      <div style={{
        position: 'absolute',
        top: '-25px',
        left: '50%',
        transform: 'translateX(-50%)',
        fontSize: '10px',
        color: 'white',
        backgroundColor: 'rgba(0,0,0,0.7)',
        padding: '2px 6px',
        borderRadius: '3px',
        whiteSpace: 'nowrap',
        fontFamily: 'monospace',
        textShadow: '0 0 2px black'
      }}>
        {config.name} (Lv.{config.intelligenceLevel})
      </div>

      {/* Dialogue */}
      {dialogueVisible && (
        <div style={{
          position: 'absolute',
          top: '-65px',
          left: '50%',
          transform: 'translateX(-50%)',
          fontSize: '11px',
          color: 'yellow',
          backgroundColor: 'rgba(0,0,0,0.8)',
          padding: '4px 8px',
          borderRadius: '4px',
          whiteSpace: 'nowrap',
          maxWidth: '200px',
          textAlign: 'center',
          fontFamily: 'monospace',
          textShadow: '0 0 2px black',
          border: '1px solid yellow'
        }}>
          {currentDialogue}
        </div>
      )}

      {/* Interaction Prompt */}
      {isPlayerNearby && (
        <div style={{
          position: 'absolute',
          top: '35px',
          left: '50%',
          transform: 'translateX(-50%)',
          fontSize: '10px',
          color: 'cyan',
          backgroundColor: 'rgba(0,0,0,0.7)',
          padding: '2px 6px',
          borderRadius: '3px',
          whiteSpace: 'nowrap',
          fontFamily: 'monospace',
          textShadow: '0 0 2px black',
          border: '1px solid cyan'
        }}>
          Press E to interact
        </div>
      )}
    </div>
  );
}
