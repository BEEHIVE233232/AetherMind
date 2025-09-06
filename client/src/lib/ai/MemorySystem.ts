export interface InteractionMemory {
  type: string;
  timestamp: number;
  details: any;
  emotionalImpact: number;
}

export interface EmotionalMemory {
  type: string;
  timestamp: number;
  emotionalImpact: number;
  details: any;
  importance: number;
}

export interface ProgressMemory {
  playerLevel: number;
  playerStrength: number;
  questsCompleted: number;
  timestamp: number;
}

export class MemorySystem {
  private intelligenceLevel: number;
  private interactionHistory: InteractionMemory[] = [];
  private emotionalMemories: EmotionalMemory[] = [];
  private progressMemories: ProgressMemory[] = [];
  private maxMemoryCapacity: number;

  constructor(intelligenceLevel: number) {
    this.intelligenceLevel = intelligenceLevel;
    this.maxMemoryCapacity = this.calculateMemoryCapacity(intelligenceLevel);
  }

  private calculateMemoryCapacity(level: number): number {
    return Math.min(1000, 10 * Math.pow(2, level - 1));
  }

  recordInteraction(memory: InteractionMemory): void {
    this.interactionHistory.push(memory);
    
    // Trim memory if at capacity
    if (this.interactionHistory.length > this.maxMemoryCapacity) {
      this.interactionHistory = this.interactionHistory.slice(-this.maxMemoryCapacity);
    }

    // Level 4+: Record emotional impact
    if (this.intelligenceLevel >= 4 && Math.abs(memory.emotionalImpact) > 0.1) {
      this.recordEmotionalMemory({
        type: memory.type,
        timestamp: memory.timestamp,
        emotionalImpact: memory.emotionalImpact,
        details: memory.details,
        importance: Math.abs(memory.emotionalImpact)
      });
    }
  }

  recordEmotionalMemory(memory: EmotionalMemory): void {
    if (this.intelligenceLevel < 4) return;
    
    this.emotionalMemories.push(memory);
    
    // Sort by importance and trim
    this.emotionalMemories.sort((a, b) => b.importance - a.importance);
    if (this.emotionalMemories.length > Math.floor(this.maxMemoryCapacity * 0.3)) {
      this.emotionalMemories = this.emotionalMemories.slice(0, Math.floor(this.maxMemoryCapacity * 0.3));
    }
  }

  recordProgress(progress: ProgressMemory): void {
    if (this.intelligenceLevel < 2) return;
    
    this.progressMemories.push(progress);
    
    // Keep only recent progress memories
    if (this.progressMemories.length > 10) {
      this.progressMemories = this.progressMemories.slice(-10);
    }
  }

  getInteractionHistory(): InteractionMemory[] {
    return [...this.interactionHistory];
  }

  getEmotionalMemories(): EmotionalMemory[] {
    return [...this.emotionalMemories];
  }

  getProgressMemories(): ProgressMemory[] {
    return [...this.progressMemories];
  }

  getRecentInteractions(count: number = 5): InteractionMemory[] {
    return this.interactionHistory.slice(-count);
  }

  getMemoryByType(type: string): InteractionMemory[] {
    return this.interactionHistory.filter(memory => memory.type === type);
  }

  getEmotionalImpactTotal(): number {
    return this.emotionalMemories.reduce((total, memory) => total + memory.emotionalImpact, 0);
  }

  hasMemoryOfType(type: string): boolean {
    return this.interactionHistory.some(memory => memory.type === type);
  }

  getMemoryCapacity(): number {
    return this.maxMemoryCapacity;
  }

  getMemoryUsage(): number {
    return this.interactionHistory.length;
  }

  // Level 6+: Share memories with other NPCs
  shareMemoryWith(otherMemorySystem: MemorySystem, memoryType: string): void {
    if (this.intelligenceLevel < 6) return;
    
    const sharableMemories = this.interactionHistory.filter(
      memory => memory.type === memoryType && memory.emotionalImpact !== 0
    );

    sharableMemories.forEach(memory => {
      otherMemorySystem.recordInteraction({
        ...memory,
        type: `shared_${memory.type}`,
        emotionalImpact: memory.emotionalImpact * 0.5, // Shared memories have less impact
        details: { ...memory.details, sharedFrom: 'another_npc' }
      });
    });
  }

  // Level 8+: Predict player behavior based on patterns
  predictPlayerBehavior(): string[] {
    if (this.intelligenceLevel < 8) return [];
    
    const recentActions = this.getRecentInteractions(10);
    const patterns: Record<string, number> = {};
    
    recentActions.forEach(action => {
      patterns[action.type] = (patterns[action.type] || 0) + 1;
    });
    
    return Object.entries(patterns)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 3)
      .map(([type]) => type);
  }

  // Level 7+: Set long-term goals
  setLongTermGoal(goal: string, priority: number): void {
    if (this.intelligenceLevel < 7) return;
    
    this.recordInteraction({
      type: 'long_term_goal',
      timestamp: Date.now(),
      details: { goal, priority },
      emotionalImpact: 0
    });
  }
}
