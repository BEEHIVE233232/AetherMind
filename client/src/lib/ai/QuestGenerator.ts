import { PersonalityType } from "./NPCPersonalities";

export interface GeneratedQuest {
  id: string;
  type: string;
  title: string;
  description: string;
  objectives: QuestObjective[];
  rewards: QuestReward[];
  difficulty: number;
  estimatedTime: number;
  prerequisite?: string;
  isMainStory: boolean;
  generated: boolean;
}

export interface QuestObjective {
  id: string;
  description: string;
  type: 'kill' | 'collect' | 'talk' | 'reach' | 'protect' | 'escort' | 'discover';
  target?: string;
  quantity?: number;
  completed: boolean;
}

export interface QuestReward {
  type: 'experience' | 'gold' | 'item' | 'reputation';
  amount: number;
  description: string;
}

export class QuestGenerator {
  private intelligenceLevel: number;
  private personalityType: PersonalityType;
  private questHistory: GeneratedQuest[] = [];

  constructor(intelligenceLevel: number, personalityType: PersonalityType) {
    this.intelligenceLevel = intelligenceLevel;
    this.personalityType = personalityType;
  }

  canGenerateQuests(): boolean {
    return this.intelligenceLevel >= 3;
  }

  generateQuest(playerLevel: number, playerHistory: any[]): GeneratedQuest | null {
    if (!this.canGenerateQuests()) return null;

    const questType = this.selectQuestType(playerHistory);
    const difficulty = this.calculateDifficulty(playerLevel);
    
    const quest: GeneratedQuest = {
      id: `quest_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      type: questType,
      title: this.generateTitle(questType),
      description: this.generateDescription(questType, difficulty),
      objectives: this.generateObjectives(questType, difficulty),
      rewards: this.generateRewards(difficulty),
      difficulty,
      estimatedTime: this.estimateTime(questType, difficulty),
      isMainStory: false,
      generated: true
    };

    // Level 7+: Create multi-stage quests
    if (this.intelligenceLevel >= 7 && Math.random() < 0.3) {
      quest.objectives = this.createMultiStageObjectives(questType, difficulty);
      quest.estimatedTime *= 1.5;
    }

    // Level 9+: Create personalized quests based on player history
    if (this.intelligenceLevel >= 9) {
      this.personalizeQuest(quest, playerHistory);
    }

    this.questHistory.push(quest);
    return quest;
  }

  private selectQuestType(playerHistory: any[]): string {
    const types = ['fetch', 'kill', 'escort', 'discover', 'protect', 'deliver'];
    
    // Level 5+: Select based on player behavior patterns
    if (this.intelligenceLevel >= 5 && playerHistory.length > 0) {
      const recentCombat = playerHistory.filter(h => h.action?.includes('combat')).length;
      const recentSocial = playerHistory.filter(h => h.action?.includes('talk')).length;
      
      if (recentCombat > recentSocial) {
        return Math.random() < 0.7 ? 'kill' : 'protect';
      } else if (recentSocial > recentCombat) {
        return Math.random() < 0.7 ? 'deliver' : 'escort';
      }
    }

    // Personality-based selection
    switch (this.personalityType) {
      case 'AGGRESSIVE':
        return ['kill', 'protect', 'escort'][Math.floor(Math.random() * 3)];
      case 'SCHOLARLY':
        return ['discover', 'fetch', 'deliver'][Math.floor(Math.random() * 3)];
      case 'FRIENDLY':
        return ['escort', 'deliver', 'protect'][Math.floor(Math.random() * 3)];
      default:
        return types[Math.floor(Math.random() * types.length)];
    }
  }

  private calculateDifficulty(playerLevel: number): number {
    // Level 2+: Adjust difficulty based on player progress
    if (this.intelligenceLevel >= 2) {
      const baseDifficulty = Math.max(1, playerLevel - 2);
      const variation = Math.random() * 4 - 2; // -2 to +2
      return Math.max(1, Math.min(10, baseDifficulty + variation));
    }
    
    return Math.floor(Math.random() * 5) + 1;
  }

  private generateTitle(questType: string): string {
    const titles = {
      fetch: [
        "The Missing Item",
        "A Simple Request", 
        "Gathering Supplies",
        "The Collector's Need"
      ],
      kill: [
        "Pest Control",
        "The Threat Nearby",
        "Clearing the Path",
        "A Dangerous Presence"
      ],
      escort: [
        "Safe Passage",
        "The Journey Ahead",
        "Protective Duty",
        "Guarding the Way"
      ],
      discover: [
        "The Unknown Location",
        "Mapping the Area",
        "Exploration Request",
        "What Lies Beyond"
      ],
      protect: [
        "Defense Duty",
        "Standing Guard",
        "The Last Stand",
        "Holding the Line"
      ],
      deliver: [
        "Urgent Message",
        "Package Delivery",
        "The Courier's Task",
        "Important Delivery"
      ]
    };

    const typeTitle = titles[questType as keyof typeof titles] || titles.fetch;
    return typeTitle[Math.floor(Math.random() * typeTitle.length)];
  }

  private generateDescription(questType: string, difficulty: number): string {
    const descriptions = {
      fetch: `I need someone to retrieve an important item for me. The difficulty of this task is ${difficulty}/10.`,
      kill: `There's a dangerous creature that needs to be dealt with. This won't be easy - difficulty ${difficulty}/10.`,
      escort: `I need protection while traveling to a dangerous location. Risk level: ${difficulty}/10.`,
      discover: `There's an area that needs to be explored and mapped. Exploration difficulty: ${difficulty}/10.`,
      protect: `I need someone to guard this location from threats. Defense difficulty: ${difficulty}/10.`,
      deliver: `This package needs to reach its destination safely. Delivery risk: ${difficulty}/10.`
    };

    return descriptions[questType as keyof typeof descriptions] || descriptions.fetch;
  }

  private generateObjectives(questType: string, difficulty: number): QuestObjective[] {
    const objectives: QuestObjective[] = [];
    
    switch (questType) {
      case 'fetch':
        objectives.push({
          id: 'obj_1',
          description: `Collect ${difficulty} items`,
          type: 'collect',
          target: 'required_item',
          quantity: difficulty,
          completed: false
        });
        break;
        
      case 'kill':
        objectives.push({
          id: 'obj_1',
          description: `Eliminate ${Math.ceil(difficulty / 2)} enemies`,
          type: 'kill',
          target: 'hostile_creature',
          quantity: Math.ceil(difficulty / 2),
          completed: false
        });
        break;
        
      case 'escort':
        objectives.push({
          id: 'obj_1',
          description: 'Escort target to destination',
          type: 'escort',
          target: 'protected_npc',
          completed: false
        });
        break;
        
      case 'discover':
        objectives.push({
          id: 'obj_1',
          description: 'Discover the hidden location',
          type: 'discover',
          target: 'unknown_area',
          completed: false
        });
        break;
        
      case 'protect':
        objectives.push({
          id: 'obj_1',
          description: `Defend location for ${difficulty * 30} seconds`,
          type: 'protect',
          target: 'protected_area',
          quantity: difficulty * 30,
          completed: false
        });
        break;
        
      case 'deliver':
        objectives.push({
          id: 'obj_1',
          description: 'Deliver package to recipient',
          type: 'talk',
          target: 'delivery_target',
          completed: false
        });
        break;
    }
    
    return objectives;
  }

  private createMultiStageObjectives(questType: string, difficulty: number): QuestObjective[] {
    const objectives = this.generateObjectives(questType, difficulty);
    
    // Add preparatory objectives
    objectives.unshift({
      id: 'obj_prep',
      description: 'Gather information about the task',
      type: 'talk',
      target: 'information_source',
      completed: false
    });
    
    // Add follow-up objective
    objectives.push({
      id: 'obj_followup',
      description: 'Report back on completion',
      type: 'talk',
      target: 'quest_giver',
      completed: false
    });
    
    return objectives;
  }

  private generateRewards(difficulty: number): QuestReward[] {
    const rewards: QuestReward[] = [];
    
    // Experience reward
    rewards.push({
      type: 'experience',
      amount: difficulty * 100,
      description: `${difficulty * 100} experience points`
    });
    
    // Gold reward
    rewards.push({
      type: 'gold',
      amount: difficulty * 50,
      description: `${difficulty * 50} gold coins`
    });
    
    // Level 6+: Add reputation rewards
    if (this.intelligenceLevel >= 6) {
      rewards.push({
        type: 'reputation',
        amount: difficulty * 10,
        description: `+${difficulty * 10} reputation with local faction`
      });
    }
    
    return rewards;
  }

  private estimateTime(questType: string, difficulty: number): number {
    const baseTime = {
      fetch: 10,
      kill: 15,
      escort: 20,
      discover: 25,
      protect: 30,
      deliver: 12
    };
    
    const base = baseTime[questType as keyof typeof baseTime] || 15;
    return base + (difficulty * 5);
  }

  private personalizeQuest(quest: GeneratedQuest, playerHistory: any[]): void {
    // Analyze player preferences
    const combatActions = playerHistory.filter(h => h.action?.includes('combat')).length;
    const socialActions = playerHistory.filter(h => h.action?.includes('talk')).length;
    const explorationActions = playerHistory.filter(h => h.action?.includes('move')).length;
    
    // Modify quest based on player behavior
    if (combatActions > socialActions + explorationActions) {
      quest.title = `[Combat Focused] ${quest.title}`;
      quest.description += " This task suits your combat expertise.";
    } else if (socialActions > combatActions + explorationActions) {
      quest.title = `[Diplomatic] ${quest.title}`;
      quest.description += " Your social skills will be valuable here.";
    } else if (explorationActions > combatActions + socialActions) {
      quest.title = `[Explorer's] ${quest.title}`;
      quest.description += " Perfect for someone who loves to explore.";
    }
  }

  getQuestHistory(): GeneratedQuest[] {
    return [...this.questHistory];
  }

  getActiveQuests(): GeneratedQuest[] {
    return this.questHistory.filter(quest => 
      quest.objectives.some(obj => !obj.completed)
    );
  }
}
