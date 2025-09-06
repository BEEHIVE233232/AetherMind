import { useRef, useEffect, useState } from "react";
import { NPCConfig, NPCState } from "../types/npc";
import { useNPCSystem } from "../lib/stores/useNPCSystem";
import { BehaviorTree } from "../lib/ai/BehaviorTree";
import { MemorySystem } from "../lib/ai/MemorySystem";
import { getRandomDialogueForNPC, getStoryDialogueForNPC, getRandomStoryElement } from "../data/npcStories";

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
  const [movementTarget, setMovementTarget] = useState({ x: 0, y: 0 });
  const [lastMovementChange, setLastMovementChange] = useState(Date.now());
  const [conversationCooldown, setConversationCooldown] = useState(0);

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
      if (!wasPlayerNearby && nowPlayerNearby && conversationCooldown <= 0) {
        recordNPCInteraction(id, 'approach', distanceToPlayer);
        memory.current.recordInteraction({
          type: 'player_approach',
          timestamp: Date.now(),
          details: { distance: distanceToPlayer },
          emotionalImpact: 0.1
        });

        // Generate dynamic dialogue based on intelligence level
        if (config.intelligenceLevel >= 1) {
          const previousInteractions = memory.current.getInteractionHistory().length;
          let dialogue = "";
          
          // Higher intelligence NPCs have more varied conversations
          if (config.intelligenceLevel >= 3) {
            // Random chance for story-related dialogue
            if (Math.random() < 0.4) {
              const randomStory = getRandomStoryElement();
              const storyDialogue = getStoryDialogueForNPC(config.name, randomStory.id);
              if (storyDialogue) {
                dialogue = storyDialogue;
                setNpcState(prev => ({ ...prev, emotion: 'excited' }));
              }
            }
            
            // If no story dialogue, use personal dialogue
            if (!dialogue) {
              dialogue = getRandomDialogueForNPC(config.name);
            }
          }
          else if (config.intelligenceLevel >= 2 && previousInteractions > 0) {
            dialogue = `Good to see you again! (${previousInteractions} previous encounters)`;
          }
          else {
            dialogue = getRandomDialogueForNPC(config.name);
          }

          // Higher intelligence NPCs remember negative interactions
          if (config.intelligenceLevel >= 4) {
            const emotionalMemories = memory.current.getEmotionalMemories();
            if (emotionalMemories.some(m => m.type === 'attacked' && m.emotionalImpact < 0)) {
              dialogue = "Oh... it's you again. I remember what happened last time.";
              setNpcState(prev => ({ ...prev, emotion: 'wary' }));
            }
          }

          setCurrentDialogue(dialogue);
          setDialogueVisible(true);
          setConversationCooldown(5000); // 5 second cooldown between conversations
          
          setTimeout(() => setDialogueVisible(false), 4000);
        }
      }
      
      // Update conversation cooldown
      if (conversationCooldown > 0) {
        setConversationCooldown(prev => Math.max(0, prev - deltaTime * 1000));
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

      // Enhanced movement behavior
      const now = Date.now();
      
      if (newState.currentAction === 'patrol' || !nowPlayerNearby) {
        // More dynamic movement patterns based on intelligence
        if (now - lastMovementChange > (5000 - config.intelligenceLevel * 300)) { // Smarter NPCs change direction more often
          const movementRadius = 60 + config.intelligenceLevel * 10;
          const newTargetX = (Math.random() - 0.5) * movementRadius;
          const newTargetY = (Math.random() - 0.5) * movementRadius;
          setMovementTarget({ x: newTargetX, y: newTargetY });
          setLastMovementChange(now);
        }
        
        // Smooth movement towards target
        const targetDiff = {
          x: movementTarget.x - patrolOffset.x,
          y: movementTarget.y - patrolOffset.y
        };
        
        const distance = Math.sqrt(targetDiff.x * targetDiff.x + targetDiff.y * targetDiff.y);
        
        if (distance > 5) {
          const speed = 20 + config.intelligenceLevel * 3; // Smarter NPCs move slightly faster
          const normalizedX = targetDiff.x / distance;
          const normalizedY = targetDiff.y / distance;
          
          setPatrolOffset(prev => ({
            x: prev.x + normalizedX * speed * deltaTime,
            y: prev.y + normalizedY * speed * deltaTime
          }));
        }
      }
      
      // Random idle conversations for high intelligence NPCs
      if (config.intelligenceLevel >= 7 && !nowPlayerNearby && Math.random() < 0.0002) {
        const randomThought = getRandomDialogueForNPC(config.name);
        setCurrentDialogue(`*${randomThought}*`);
        setDialogueVisible(true);
        setTimeout(() => setDialogueVisible(false), 3000);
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

  // Get character-specific sprite design based on name
  const getCharacterSprite = (name: string) => {
    const baseName = name.split(' ')[0]; // Get first name only
    
    switch (baseName) {
      case 'Lewis': // Mayor - mustache and formal look
        return (
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            {/* Hat */}
            <div style={{ position: 'absolute', top: '2px', left: '4px', width: '20px', height: '8px', backgroundColor: '#5D4037', borderRadius: '8px 8px 4px 4px' }} />
            {/* Face */}
            <div style={{ position: 'absolute', top: '8px', left: '6px', width: '16px', height: '12px', backgroundColor: '#FFDBCB', borderRadius: '2px' }} />
            {/* Mustache */}
            <div style={{ position: 'absolute', top: '14px', left: '10px', width: '8px', height: '3px', backgroundColor: '#8D6E63', borderRadius: '2px' }} />
            {/* Body */}
            <div style={{ position: 'absolute', top: '18px', left: '8px', width: '12px', height: '10px', backgroundColor: getEmotionColor(npcState.emotion), borderRadius: '2px' }} />
          </div>
        );
        
      case 'Pierre': // Shopkeeper - apron
        return (
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            {/* Hair */}
            <div style={{ position: 'absolute', top: '2px', left: '6px', width: '16px', height: '8px', backgroundColor: '#6D4C41', borderRadius: '8px 8px 0 0' }} />
            {/* Face */}
            <div style={{ position: 'absolute', top: '8px', left: '6px', width: '16px', height: '10px', backgroundColor: '#FFDBCB' }} />
            {/* Apron */}
            <div style={{ position: 'absolute', top: '16px', left: '4px', width: '20px', height: '12px', backgroundColor: getEmotionColor(npcState.emotion), borderRadius: '4px' }} />
            {/* Apron strings */}
            <div style={{ position: 'absolute', top: '18px', left: '2px', width: '2px', height: '8px', backgroundColor: '#FFF' }} />
            <div style={{ position: 'absolute', top: '18px', right: '2px', width: '2px', height: '8px', backgroundColor: '#FFF' }} />
          </div>
        );
        
      case 'Abigail': // Purple hair adventurer
        return (
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            {/* Purple hair */}
            <div style={{ position: 'absolute', top: '1px', left: '4px', width: '20px', height: '12px', backgroundColor: getEmotionColor(npcState.emotion), borderRadius: '10px 10px 4px 4px' }} />
            {/* Face */}
            <div style={{ position: 'absolute', top: '10px', left: '8px', width: '12px', height: '10px', backgroundColor: '#FFDBCB' }} />
            {/* Body */}
            <div style={{ position: 'absolute', top: '18px', left: '8px', width: '12px', height: '10px', backgroundColor: '#1976D2', borderRadius: '2px' }} />
          </div>
        );
        
      case 'Harvey': // Doctor with mustache
        return (
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            {/* Hair */}
            <div style={{ position: 'absolute', top: '2px', left: '6px', width: '16px', height: '8px', backgroundColor: getEmotionColor(npcState.emotion), borderRadius: '8px 8px 0 0' }} />
            {/* Face */}
            <div style={{ position: 'absolute', top: '8px', left: '6px', width: '16px', height: '10px', backgroundColor: '#FFDBCB' }} />
            {/* Glasses */}
            <div style={{ position: 'absolute', top: '10px', left: '8px', width: '4px', height: '4px', border: '1px solid #333', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.3)' }} />
            <div style={{ position: 'absolute', top: '10px', right: '8px', width: '4px', height: '4px', border: '1px solid #333', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.3)' }} />
            {/* Mustache */}
            <div style={{ position: 'absolute', top: '14px', left: '10px', width: '8px', height: '2px', backgroundColor: '#5D4037', borderRadius: '1px' }} />
            {/* Lab coat */}
            <div style={{ position: 'absolute', top: '16px', left: '6px', width: '16px', height: '12px', backgroundColor: '#FFF', borderRadius: '2px' }} />
          </div>
        );
        
      case 'Robin': // Carpenter with orange hair
        return (
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            {/* Orange hair */}
            <div style={{ position: 'absolute', top: '1px', left: '4px', width: '20px', height: '10px', backgroundColor: getEmotionColor(npcState.emotion), borderRadius: '8px 8px 4px 4px' }} />
            {/* Face */}
            <div style={{ position: 'absolute', top: '8px', left: '6px', width: '16px', height: '10px', backgroundColor: '#FFDBCB' }} />
            {/* Work shirt */}
            <div style={{ position: 'absolute', top: '16px', left: '6px', width: '16px', height: '12px', backgroundColor: '#8D6E63', borderRadius: '2px' }} />
            {/* Tool belt */}
            <div style={{ position: 'absolute', top: '24px', left: '4px', width: '20px', height: '3px', backgroundColor: '#5D4037' }} />
          </div>
        );
        
      case 'Wizard': // Purple robes with hat
        return (
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            {/* Wizard hat */}
            <div style={{ position: 'absolute', top: '-2px', left: '8px', width: '12px', height: '16px', backgroundColor: getEmotionColor(npcState.emotion), borderRadius: '50% 50% 0 0' }} />
            {/* Hat tip */}
            <div style={{ position: 'absolute', top: '2px', left: '16px', width: '6px', height: '6px', backgroundColor: getEmotionColor(npcState.emotion), borderRadius: '50%' }} />
            {/* Face */}
            <div style={{ position: 'absolute', top: '10px', left: '8px', width: '12px', height: '8px', backgroundColor: '#FFDBCB' }} />
            {/* Beard */}
            <div style={{ position: 'absolute', top: '16px', left: '8px', width: '12px', height: '6px', backgroundColor: '#FFF', borderRadius: '0 0 6px 6px' }} />
            {/* Robes */}
            <div style={{ position: 'absolute', top: '18px', left: '6px', width: '16px', height: '10px', backgroundColor: getEmotionColor(npcState.emotion), borderRadius: '4px' }} />
          </div>
        );
        
      case 'Krobus': // Shadow person
        return (
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            {/* Shadow form */}
            <div style={{ position: 'absolute', top: '2px', left: '4px', width: '20px', height: '26px', backgroundColor: getEmotionColor(npcState.emotion), borderRadius: '8px 8px 16px 16px' }} />
            {/* Eyes */}
            <div style={{ position: 'absolute', top: '8px', left: '8px', width: '3px', height: '6px', backgroundColor: '#FFD700', borderRadius: '50%' }} />
            <div style={{ position: 'absolute', top: '8px', right: '8px', width: '3px', height: '6px', backgroundColor: '#FFD700', borderRadius: '50%' }} />
            {/* Mouth */}
            <div style={{ position: 'absolute', top: '18px', left: '50%', transform: 'translateX(-50%)', width: '6px', height: '2px', backgroundColor: '#FFD700' }} />
          </div>
        );
        
      default: // Generic villager
        return (
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            {/* Hair */}
            <div style={{ position: 'absolute', top: '2px', left: '6px', width: '16px', height: '8px', backgroundColor: getEmotionColor(npcState.emotion), borderRadius: '8px 8px 0 0' }} />
            {/* Face */}
            <div style={{ position: 'absolute', top: '8px', left: '6px', width: '16px', height: '10px', backgroundColor: '#FFDBCB' }} />
            {/* Eyes */}
            <div style={{ position: 'absolute', top: '10px', left: '9px', width: '2px', height: '2px', backgroundColor: '#333', borderRadius: '50%' }} />
            <div style={{ position: 'absolute', top: '10px', right: '9px', width: '2px', height: '2px', backgroundColor: '#333', borderRadius: '50%' }} />
            {/* Body */}
            <div style={{ position: 'absolute', top: '16px', left: '8px', width: '12px', height: '12px', backgroundColor: getEmotionColor(npcState.emotion), borderRadius: '2px' }} />
          </div>
        );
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
      {/* Stardew Valley-style NPC Sprite */}
      <div style={{
        width: '28px',
        height: '28px',
        imageRendering: 'pixelated',
        boxShadow: '0 2px 6px rgba(0,0,0,0.4)',
        position: 'relative'
      }}>
        {getCharacterSprite(config.name)}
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
