import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import { NPCConfig, NPCData, NPCInteraction, PlayerAction, IntelligenceSettings } from "../../types/npc";

interface Position {
  x: number;
  y: number;
  z: number;
}

interface NPCSystemState {
  npcs: NPCData[];
  playerPosition: Position;
  playerActionHistory: PlayerAction[];
  npcInteractions: Record<string, NPCInteraction[]>;
  intelligenceSettings: Record<number, IntelligenceSettings>;
  
  // Actions
  initializeNPCs: (configs: NPCConfig[]) => void;
  setPlayerPosition: (position: Position) => void;
  getPlayerPosition: () => Position;
  recordPlayerAction: (action: string, details?: any) => void;
  getPlayerActionHistory: () => PlayerAction[];
  recordNPCInteraction: (npcId: string, action: string, details?: any) => void;
  updateIntelligenceSettings: (level: number, feature: string, enabled: boolean) => void;
}

const defaultIntelligenceSettings: Record<number, IntelligenceSettings> = {
  1: {
    basicRecognition: true,
    memoryRetention: true,
    repeatEncounterRecognition: true
  },
  2: {
    basicRecognition: true,
    memoryRetention: true,
    repeatEncounterRecognition: true,
    progressAwareness: true,
    playerChangeDetection: true,
    strengthAssessment: true
  },
  3: {
    basicRecognition: true,
    memoryRetention: true,
    repeatEncounterRecognition: true,
    progressAwareness: true,
    playerChangeDetection: true,
    strengthAssessment: true,
    personalitySystem: true,
    conversationGeneration: true,
    simpleQuestGeneration: true,
    smallTalk: true
  },
  4: {
    basicRecognition: true,
    memoryRetention: true,
    repeatEncounterRecognition: true,
    progressAwareness: true,
    playerChangeDetection: true,
    strengthAssessment: true,
    personalitySystem: true,
    conversationGeneration: true,
    simpleQuestGeneration: true,
    smallTalk: true,
    emotionalMemory: true,
    incidentRecollection: true,
    multiplayerSharing: true
  },
  5: {
    basicRecognition: true,
    memoryRetention: true,
    repeatEncounterRecognition: true,
    progressAwareness: true,
    playerChangeDetection: true,
    strengthAssessment: true,
    personalitySystem: true,
    conversationGeneration: true,
    simpleQuestGeneration: true,
    smallTalk: true,
    emotionalMemory: true,
    incidentRecollection: true,
    multiplayerSharing: true,
    patternRecognition: true,
    combatAdaptation: true
  },
  6: {
    basicRecognition: true,
    memoryRetention: true,
    repeatEncounterRecognition: true,
    progressAwareness: true,
    playerChangeDetection: true,
    strengthAssessment: true,
    personalitySystem: true,
    conversationGeneration: true,
    simpleQuestGeneration: true,
    smallTalk: true,
    emotionalMemory: true,
    incidentRecollection: true,
    multiplayerSharing: true,
    patternRecognition: true,
    combatAdaptation: true,
    socialDynamics: true,
    informationSharing: true
  },
  7: {
    basicRecognition: true,
    memoryRetention: true,
    repeatEncounterRecognition: true,
    progressAwareness: true,
    playerChangeDetection: true,
    strengthAssessment: true,
    personalitySystem: true,
    conversationGeneration: true,
    simpleQuestGeneration: true,
    smallTalk: true,
    emotionalMemory: true,
    incidentRecollection: true,
    multiplayerSharing: true,
    patternRecognition: true,
    combatAdaptation: true,
    socialDynamics: true,
    informationSharing: true,
    longTermPlanning: true,
    complexObjectives: true
  },
  8: {
    basicRecognition: true,
    memoryRetention: true,
    repeatEncounterRecognition: true,
    progressAwareness: true,
    playerChangeDetection: true,
    strengthAssessment: true,
    personalitySystem: true,
    conversationGeneration: true,
    simpleQuestGeneration: true,
    smallTalk: true,
    emotionalMemory: true,
    incidentRecollection: true,
    multiplayerSharing: true,
    patternRecognition: true,
    combatAdaptation: true,
    socialDynamics: true,
    informationSharing: true,
    longTermPlanning: true,
    complexObjectives: true,
    predictiveBehavior: true,
    actionAnticipation: true
  },
  9: {
    basicRecognition: true,
    memoryRetention: true,
    repeatEncounterRecognition: true,
    progressAwareness: true,
    playerChangeDetection: true,
    strengthAssessment: true,
    personalitySystem: true,
    conversationGeneration: true,
    simpleQuestGeneration: true,
    smallTalk: true,
    emotionalMemory: true,
    incidentRecollection: true,
    multiplayerSharing: true,
    patternRecognition: true,
    combatAdaptation: true,
    socialDynamics: true,
    informationSharing: true,
    longTermPlanning: true,
    complexObjectives: true,
    predictiveBehavior: true,
    actionAnticipation: true,
    dynamicStorytelling: true,
    personalizedNarratives: true
  },
  10: {
    basicRecognition: true,
    memoryRetention: true,
    repeatEncounterRecognition: true,
    progressAwareness: true,
    playerChangeDetection: true,
    strengthAssessment: true,
    personalitySystem: true,
    conversationGeneration: true,
    simpleQuestGeneration: true,
    smallTalk: true,
    emotionalMemory: true,
    incidentRecollection: true,
    multiplayerSharing: true,
    patternRecognition: true,
    combatAdaptation: true,
    socialDynamics: true,
    informationSharing: true,
    longTermPlanning: true,
    complexObjectives: true,
    predictiveBehavior: true,
    actionAnticipation: true,
    dynamicStorytelling: true,
    personalizedNarratives: true,
    fullAutonomy: true,
    worldStateModification: true,
    independentObjectives: true
  }
};

export const useNPCSystem = create<NPCSystemState>()(
  subscribeWithSelector((set, get) => ({
    npcs: [],
    playerPosition: { x: 0, y: 1, z: 0 },
    playerActionHistory: [],
    npcInteractions: {},
    intelligenceSettings: defaultIntelligenceSettings,

    initializeNPCs: (configs: NPCConfig[]) => {
      const npcs: NPCData[] = configs.map((config, index) => ({
        id: `npc_${index}`,
        config,
        position: config.spawnPosition
      }));
      
      set({ npcs });
    },

    setPlayerPosition: (position: Position) => {
      set({ playerPosition: position });
    },

    getPlayerPosition: () => {
      return get().playerPosition;
    },

    recordPlayerAction: (action: string, details?: any) => {
      const newAction: PlayerAction = {
        action,
        timestamp: Date.now(),
        details
      };
      
      set((state) => ({
        playerActionHistory: [...state.playerActionHistory, newAction]
      }));
    },

    getPlayerActionHistory: () => {
      return get().playerActionHistory;
    },

    recordNPCInteraction: (npcId: string, action: string, details?: any) => {
      const interaction: NPCInteraction = {
        npcId,
        action,
        timestamp: Date.now(),
        details
      };

      set((state) => ({
        npcInteractions: {
          ...state.npcInteractions,
          [npcId]: [...(state.npcInteractions[npcId] || []), interaction]
        }
      }));
    },

    updateIntelligenceSettings: (level: number, feature: string, enabled: boolean) => {
      set((state) => ({
        intelligenceSettings: {
          ...state.intelligenceSettings,
          [level]: {
            ...state.intelligenceSettings[level],
            [feature]: enabled
          }
        }
      }));
    }
  }))
);
