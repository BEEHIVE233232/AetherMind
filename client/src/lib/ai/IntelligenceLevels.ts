export interface IntelligenceLevel {
  level: number;
  name: string;
  description: string;
  features: string[];
  memoryCapacity: number;
  reactionSpeed: number;
  adaptabilityFactor: number;
}

export const INTELLIGENCE_LEVELS: Record<number, IntelligenceLevel> = {
  1: {
    level: 1,
    name: "Basic Recognition",
    description: "NPCs remember player interactions and repeated encounters, like Skyrim NPCs",
    features: [
      "Basic player recognition",
      "Simple interaction memory",
      "Repeated encounter awareness"
    ],
    memoryCapacity: 10,
    reactionSpeed: 1.0,
    adaptabilityFactor: 0.1
  },
  2: {
    level: 2,
    name: "Progress Awareness", 
    description: "Notices player changes, strength improvements, story progression",
    features: [
      "All Level 1 features",
      "Player progress tracking",
      "Strength assessment",
      "Equipment recognition"
    ],
    memoryCapacity: 25,
    reactionSpeed: 1.2,
    adaptabilityFactor: 0.2
  },
  3: {
    level: 3,
    name: "Personality & Small Talk",
    description: "Generates simple chain quests, stops to chat if configured, has storyline-based conversations",
    features: [
      "All Level 1-2 features",
      "Personality system",
      "Conversation generation",
      "Simple quest creation",
      "Small talk capability"
    ],
    memoryCapacity: 50,
    reactionSpeed: 1.4,
    adaptabilityFactor: 0.3
  },
  4: {
    level: 4,
    name: "Emotional Memory",
    description: "Remembers being attacked/hurt, mentions incidents to other players in multiplayer",
    features: [
      "All Level 1-3 features",
      "Emotional state tracking",
      "Incident memory",
      "Cross-player communication",
      "Grudge/friendship system"
    ],
    memoryCapacity: 100,
    reactionSpeed: 1.6,
    adaptabilityFactor: 0.4
  },
  5: {
    level: 5,
    name: "Pattern Recognition",
    description: "Advanced pattern recognition - Learns from player combat patterns and adapts strategies",
    features: [
      "All Level 1-4 features",
      "Combat pattern analysis",
      "Strategy adaptation",
      "Behavioral prediction"
    ],
    memoryCapacity: 150,
    reactionSpeed: 1.8,
    adaptabilityFactor: 0.5
  },
  6: {
    level: 6,
    name: "Social Dynamics",
    description: "NPCs share information with each other and form relationships",
    features: [
      "All Level 1-5 features",
      "Inter-NPC communication",
      "Relationship formation",
      "Information sharing networks"
    ],
    memoryCapacity: 200,
    reactionSpeed: 2.0,
    adaptabilityFactor: 0.6
  },
  7: {
    level: 7,
    name: "Long-term Planning", 
    description: "Creates complex multi-stage objectives and remembers long-term goals",
    features: [
      "All Level 1-6 features",
      "Multi-stage objective planning",
      "Long-term goal retention",
      "Complex behavior chains"
    ],
    memoryCapacity: 300,
    reactionSpeed: 2.2,
    adaptabilityFactor: 0.7
  },
  8: {
    level: 8,
    name: "Predictive Behavior",
    description: "Anticipates player actions based on historical patterns",
    features: [
      "All Level 1-7 features",
      "Action anticipation",
      "Predictive positioning",
      "Preemptive responses"
    ],
    memoryCapacity: 400,
    reactionSpeed: 2.4,
    adaptabilityFactor: 0.8
  },
  9: {
    level: 9,
    name: "Dynamic Storytelling",
    description: "Generates personalized storylines based on player's unique journey",
    features: [
      "All Level 1-8 features",
      "Personalized narrative generation",
      "Story adaptation",
      "Dynamic quest creation"
    ],
    memoryCapacity: 500,
    reactionSpeed: 2.6,
    adaptabilityFactor: 0.9
  },
  10: {
    level: 10,
    name: "Full Autonomy",
    description: "Creates own objectives, modifies world state, and influences other NPCs independently",
    features: [
      "All Level 1-9 features",
      "Independent objective creation",
      "World state modification",
      "Autonomous NPC influence",
      "Self-directed evolution"
    ],
    memoryCapacity: 1000,
    reactionSpeed: 3.0,
    adaptabilityFactor: 1.0
  }
};

export function getIntelligenceLevel(level: number): IntelligenceLevel | null {
  return INTELLIGENCE_LEVELS[level] || null;
}

export function hasFeature(level: number, feature: string): boolean {
  const intelligence = getIntelligenceLevel(level);
  if (!intelligence) return false;
  
  return intelligence.features.some(f => 
    f.toLowerCase().includes(feature.toLowerCase())
  );
}
