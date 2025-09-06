import { useRef, useEffect, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Text } from "@react-three/drei";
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
  const meshRef = useRef<THREE.Mesh>(null);
  const [npcState, setNpcState] = useState<NPCState>({
    position: new THREE.Vector3(...position),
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

  const { 
    getPlayerPosition, 
    recordNPCInteraction, 
    getPlayerActionHistory,
    intelligenceSettings 
  } = useNPCSystem();

  const behaviorTree = useRef(new BehaviorTree(config));
  const memory = useRef(new MemorySystem(config.intelligenceLevel));

  useEffect(() => {
    // Initialize NPC in the behavior tree
    behaviorTree.current.setNPCState(npcState);
  }, []);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    const playerPos = getPlayerPosition();
    const distanceToPlayer = npcState.position.distanceTo(playerPos);
    const nearbyThreshold = 3;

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
    const newState = behaviorTree.current.update(delta, {
      playerPosition: playerPos,
      playerNearby: nowPlayerNearby,
      distanceToPlayer,
      memory: memory.current,
      intelligenceLevel: config.intelligenceLevel
    });

    setNpcState(newState);

    // Apply visual feedback based on emotion
    if (meshRef.current.material instanceof THREE.MeshLambertMaterial) {
      switch (newState.emotion) {
        case 'happy':
          meshRef.current.material.color.setHex(0x00FF00);
          break;
        case 'angry':
          meshRef.current.material.color.setHex(0xFF0000);
          break;
        case 'afraid':
          meshRef.current.material.color.setHex(0x800080);
          break;
        case 'wary':
          meshRef.current.material.color.setHex(0xFFA500);
          break;
        default:
          meshRef.current.material.color.setHex(0xFFFFFF);
      }
    }

    // Simple patrol behavior for demonstration
    if (newState.currentAction === 'patrol') {
      const time = state.clock.elapsedTime;
      const newX = position[0] + Math.sin(time * 0.5) * 2;
      const newZ = position[2] + Math.cos(time * 0.5) * 2;
      meshRef.current.position.set(newX, position[1], newZ);
      setNpcState(prev => ({ 
        ...prev, 
        position: new THREE.Vector3(newX, position[1], newZ) 
      }));
    }
  });

  return (
    <group>
      {/* NPC Mesh */}
      <mesh ref={meshRef} position={position} castShadow>
        <boxGeometry args={[1, 2, 1]} />
        <meshLambertMaterial color={config.color} />
      </mesh>

      {/* Intelligence Level Indicator */}
      <Text
        position={[position[0], position[1] + 2.5, position[2]]}
        fontSize={0.3}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {config.name} (Lv.{config.intelligenceLevel})
      </Text>

      {/* Dialogue */}
      {dialogueVisible && (
        <Text
          position={[position[0], position[1] + 3.2, position[2]]}
          fontSize={0.2}
          color="yellow"
          anchorX="center"
          anchorY="middle"
          maxWidth={10}
        >
          {currentDialogue}
        </Text>
      )}

      {/* Interaction Prompt */}
      {isPlayerNearby && (
        <Text
          position={[position[0], position[1] + 1.5, position[2]]}
          fontSize={0.25}
          color="cyan"
          anchorX="center"
          anchorY="middle"
        >
          Press E to interact
        </Text>
      )}
    </group>
  );
}
