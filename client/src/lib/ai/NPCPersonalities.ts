export interface PersonalityTrait {
  name: string;
  value: number; // -1 to 1 scale
  description: string;
}

export interface NPCPersonality {
  traits: PersonalityTrait[];
  conversationStyle: string;
  questGenerationTendency: string;
  emotionalStability: number;
  adaptabilityRate: number;
}

export const PERSONALITY_TYPES = {
  AGGRESSIVE: {
    traits: [
      { name: 'aggression', value: 0.8, description: 'Tends to be confrontational' },
      { name: 'confidence', value: 0.7, description: 'High self-assurance' },
      { name: 'patience', value: -0.5, description: 'Quick to anger' },
      { name: 'sociability', value: 0.2, description: 'Somewhat social but focused' }
    ] as PersonalityTrait[],
    conversationStyle: 'direct_and_challenging',
    questGenerationTendency: 'combat_focused',
    emotionalStability: 0.3,
    adaptabilityRate: 0.8
  },
  
  DEFENSIVE: {
    traits: [
      { name: 'caution', value: 0.9, description: 'Extremely careful and wary' },
      { name: 'trust', value: -0.6, description: 'Difficult to trust others' },
      { name: 'loyalty', value: 0.8, description: 'Extremely loyal once trust is earned' },
      { name: 'patience', value: 0.6, description: 'Patient and thoughtful' }
    ] as PersonalityTrait[],
    conversationStyle: 'cautious_and_probing',
    questGenerationTendency: 'protection_focused',
    emotionalStability: 0.7,
    adaptabilityRate: 0.4
  },
  
  STRATEGIC: {
    traits: [
      { name: 'intelligence', value: 0.9, description: 'Highly analytical' },
      { name: 'planning', value: 0.8, description: 'Always thinking ahead' },
      { name: 'manipulation', value: 0.3, description: 'Sometimes uses others for goals' },
      { name: 'patience', value: 0.7, description: 'Very patient and methodical' }
    ] as PersonalityTrait[],
    conversationStyle: 'analytical_and_probing',
    questGenerationTendency: 'complex_multi_stage',
    emotionalStability: 0.8,
    adaptabilityRate: 0.9
  },
  
  OPPORTUNISTIC: {
    traits: [
      { name: 'greed', value: 0.6, description: 'Motivated by personal gain' },
      { name: 'adaptability', value: 0.9, description: 'Quickly adjusts to situations' },
      { name: 'charm', value: 0.7, description: 'Naturally charismatic' },
      { name: 'loyalty', value: -0.3, description: 'Loyalty depends on benefits' }
    ] as PersonalityTrait[],
    conversationStyle: 'charming_and_persuasive',
    questGenerationTendency: 'reward_focused',
    emotionalStability: 0.5,
    adaptabilityRate: 1.0
  },
  
  SCHOLARLY: {
    traits: [
      { name: 'curiosity', value: 0.9, description: 'Driven by knowledge' },
      { name: 'patience', value: 0.8, description: 'Very patient and methodical' },
      { name: 'sociability', value: 0.3, description: 'Prefers books to people' },
      { name: 'wisdom', value: 0.8, description: 'Deep understanding of the world' }
    ] as PersonalityTrait[],
    conversationStyle: 'educational_and_verbose',
    questGenerationTendency: 'knowledge_focused',
    emotionalStability: 0.9,
    adaptabilityRate: 0.6
  },
  
  FRIENDLY: {
    traits: [
      { name: 'kindness', value: 0.9, description: 'Genuinely cares for others' },
      { name: 'optimism', value: 0.8, description: 'Always sees the bright side' },
      { name: 'sociability', value: 0.9, description: 'Loves interacting with people' },
      { name: 'trust', value: 0.6, description: 'Generally trusting of others' }
    ] as PersonalityTrait[],
    conversationStyle: 'warm_and_encouraging',
    questGenerationTendency: 'helping_focused',
    emotionalStability: 0.8,
    adaptabilityRate: 0.7
  }
} as const;

export type PersonalityType = keyof typeof PERSONALITY_TYPES;

export class PersonalitySystem {
  private personality: NPCPersonality;
  private intelligenceLevel: number;
  private currentMood: number = 0; // -1 (very negative) to 1 (very positive)

  constructor(personalityType: PersonalityType, intelligenceLevel: number) {
    this.personality = PERSONALITY_TYPES[personalityType];
    this.intelligenceLevel = intelligenceLevel;
  }

  getPersonality(): NPCPersonality {
    return this.personality;
  }

  getTrait(traitName: string): number {
    const trait = this.personality.traits.find(t => t.name === traitName);
    return trait ? trait.value : 0;
  }

  updateMood(emotionalImpact: number): void {
    if (this.intelligenceLevel < 3) return;
    
    const stability = this.personality.emotionalStability;
    const moodChange = emotionalImpact * (1 - stability);
    
    this.currentMood = Math.max(-1, Math.min(1, this.currentMood + moodChange));
    
    // Mood naturally returns to neutral over time
    this.currentMood *= 0.99;
  }

  getCurrentMood(): number {
    return this.currentMood;
  }

  generateDialogue(context: string, playerHistory: any[]): string {
    if (this.intelligenceLevel < 3) return "Hello.";
    
    const style = this.personality.conversationStyle;
    const mood = this.currentMood;
    
    // Base responses based on personality
    let response = "";
    
    switch (style) {
      case 'direct_and_challenging':
        response = mood > 0 ? "What do you want? I'm busy." : "You again? What now?";
        break;
      case 'cautious_and_probing':
        response = mood > 0 ? "Who are you? What brings you here?" : "I don't trust you. Stay back.";
        break;
      case 'analytical_and_probing':
        response = mood > 0 ? "Interesting. Tell me about your recent activities." : "Your pattern of behavior is... concerning.";
        break;
      case 'charming_and_persuasive':
        response = mood > 0 ? "Well hello there! How can I help you today?" : "Oh, it's you. What can you offer me?";
        break;
      case 'educational_and_verbose':
        response = mood > 0 ? "Ah, a visitor! Let me share some knowledge with you." : "You seem to lack understanding. Perhaps you should study more.";
        break;
      case 'warm_and_encouraging':
        response = mood > 0 ? "Hello friend! It's wonderful to see you!" : "Oh dear, you look troubled. How can I help?";
        break;
      default:
        response = "Hello there.";
    }
    
    // Modify based on player history (Level 4+)
    if (this.intelligenceLevel >= 4 && playerHistory.length > 0) {
      const negativeInteractions = playerHistory.filter(h => h.emotionalImpact < 0).length;
      if (negativeInteractions > 0) {
        response += " I remember our last encounter...";
      }
    }
    
    return response;
  }

  shouldGenerateQuest(): boolean {
    if (this.intelligenceLevel < 3) return false;
    
    const tendency = this.personality.questGenerationTendency;
    const mood = this.currentMood;
    const baseChance = 0.3;
    
    // Mood affects quest generation
    const moodModifier = mood * 0.2;
    
    return Math.random() < (baseChance + moodModifier);
  }

  generateQuestType(): string {
    const tendency = this.personality.questGenerationTendency;
    
    switch (tendency) {
      case 'combat_focused':
        return Math.random() < 0.7 ? 'kill_enemies' : 'protect_area';
      case 'protection_focused':
        return Math.random() < 0.6 ? 'escort' : 'defend_location';
      case 'complex_multi_stage':
        return Math.random() < 0.5 ? 'multi_objective' : 'investigation';
      case 'reward_focused':
        return Math.random() < 0.6 ? 'fetch_valuable' : 'trade_route';
      case 'knowledge_focused':
        return Math.random() < 0.7 ? 'research' : 'discover_location';
      case 'helping_focused':
        return Math.random() < 0.6 ? 'help_npc' : 'deliver_message';
      default:
        return 'fetch';
    }
  }

  adaptToPlayerBehavior(playerActions: string[]): void {
    if (this.intelligenceLevel < 5) return;
    
    const adaptabilityRate = this.personality.adaptabilityRate;
    
    // Count different types of player actions
    const combatActions = playerActions.filter(a => a.includes('combat') || a.includes('attack')).length;
    const socialActions = playerActions.filter(a => a.includes('talk') || a.includes('help')).length;
    
    // Adjust traits slightly based on player behavior
    if (combatActions > socialActions && adaptabilityRate > 0.5) {
      // Player is combat-focused, become more defensive/aggressive
      this.adjustTrait('caution', 0.1);
      this.adjustTrait('aggression', 0.05);
    } else if (socialActions > combatActions && adaptabilityRate > 0.5) {
      // Player is social-focused, become more trusting/friendly
      this.adjustTrait('trust', 0.1);
      this.adjustTrait('sociability', 0.05);
    }
  }

  private adjustTrait(traitName: string, adjustment: number): void {
    const trait = this.personality.traits.find(t => t.name === traitName);
    if (trait) {
      trait.value = Math.max(-1, Math.min(1, trait.value + adjustment));
    }
  }
}
