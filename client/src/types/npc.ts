import * as THREE from "three";

export interface NPCConfig {
  name: string;
  intelligenceLevel: number; // 1-10
  personalityType: 'aggressive' | 'defensive' | 'strategic' | 'opportunistic' | 'scholarly' | 'friendly';
  spawnPosition: [number, number, number];
  color: string;
  behaviorPatterns: string[];
  memoryCapacity: number;
  reactionSpeed: number;
}

export interface NPCState {
  position: THREE.Vector3;
  health: number;
  emotion: 'neutral' | 'happy' | 'angry' | 'afraid' | 'curious' | 'wary' | 'respectful';
  currentAction: 'idle' | 'patrol' | 'conversing' | 'attacking' | 'fleeing' | 'investigating' | 'recognizing' | 'anticipating';
  alertLevel: number; // 0-1
  lastPlayerInteraction: number | null;
  conversationHistory: ConversationEntry[];
  questsGenerated: Quest[];
}

export interface ConversationEntry {
  timestamp: number;
  playerSaid: string;
  npcResponse: string;
  emotionalContext: string;
}

export interface Quest {
  id: string;
  type: 'fetch' | 'kill' | 'escort' | 'protect' | 'discover';
  description: string;
  completed: boolean;
}

export interface NPCData {
  id: string;
  config: NPCConfig;
  position: [number, number, number];
}

export interface NPCInteraction {
  npcId: string;
  action: string;
  timestamp: number;
  details?: any;
}

export interface PlayerAction {
  action: string;
  timestamp: number;
  details?: any;
}

export interface IntelligenceSettings {
  // Level 1
  basicRecognition?: boolean;
  memoryRetention?: boolean;
  repeatEncounterRecognition?: boolean;
  
  // Level 2
  progressAwareness?: boolean;
  playerChangeDetection?: boolean;
  strengthAssessment?: boolean;
  
  // Level 3
  personalitySystem?: boolean;
  conversationGeneration?: boolean;
  simpleQuestGeneration?: boolean;
  smallTalk?: boolean;
  
  // Level 4
  emotionalMemory?: boolean;
  incidentRecollection?: boolean;
  multiplayerSharing?: boolean;
  
  // Level 5
  patternRecognition?: boolean;
  combatAdaptation?: boolean;
  
  // Level 6
  socialDynamics?: boolean;
  informationSharing?: boolean;
  
  // Level 7
  longTermPlanning?: boolean;
  complexObjectives?: boolean;
  
  // Level 8
  predictiveBehavior?: boolean;
  actionAnticipation?: boolean;
  
  // Level 9
  dynamicStorytelling?: boolean;
  personalizedNarratives?: boolean;
  
  // Level 10
  fullAutonomy?: boolean;
  worldStateModification?: boolean;
  independentObjectives?: boolean;
}
