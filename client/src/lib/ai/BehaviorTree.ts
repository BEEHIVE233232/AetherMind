import { NPCConfig, NPCState } from "../../types/npc";
import { MemorySystem } from "./MemorySystem";
import { getIntelligenceLevel } from "./IntelligenceLevels";

interface Position {
  x: number;
  y: number;
  z: number;
}

export interface BehaviorContext {
  playerPosition: Position;
  playerNearby: boolean;
  distanceToPlayer: number;
  memory: MemorySystem;
  intelligenceLevel: number;
}

export abstract class BehaviorNode {
  abstract execute(context: BehaviorContext, delta: number): 'success' | 'failure' | 'running';
}

export class SequenceNode extends BehaviorNode {
  private children: BehaviorNode[] = [];
  private currentChild = 0;

  constructor(children: BehaviorNode[]) {
    super();
    this.children = children;
  }

  execute(context: BehaviorContext, delta: number): 'success' | 'failure' | 'running' {
    while (this.currentChild < this.children.length) {
      const result = this.children[this.currentChild].execute(context, delta);
      
      if (result === 'failure') {
        this.currentChild = 0;
        return 'failure';
      }
      
      if (result === 'running') {
        return 'running';
      }
      
      this.currentChild++;
    }
    
    this.currentChild = 0;
    return 'success';
  }
}

export class SelectorNode extends BehaviorNode {
  private children: BehaviorNode[] = [];

  constructor(children: BehaviorNode[]) {
    super();
    this.children = children;
  }

  execute(context: BehaviorContext, delta: number): 'success' | 'failure' | 'running' {
    for (const child of this.children) {
      const result = child.execute(context, delta);
      
      if (result === 'success' || result === 'running') {
        return result;
      }
    }
    
    return 'failure';
  }
}

export class ConditionNode extends BehaviorNode {
  private condition: (context: BehaviorContext) => boolean;

  constructor(condition: (context: BehaviorContext) => boolean) {
    super();
    this.condition = condition;
  }

  execute(context: BehaviorContext, delta: number): 'success' | 'failure' | 'running' {
    return this.condition(context) ? 'success' : 'failure';
  }
}

export class ActionNode extends BehaviorNode {
  private action: (context: BehaviorContext, delta: number) => 'success' | 'failure' | 'running';

  constructor(action: (context: BehaviorContext, delta: number) => 'success' | 'failure' | 'running') {
    super();
    this.action = action;
  }

  execute(context: BehaviorContext, delta: number): 'success' | 'failure' | 'running' {
    return this.action(context, delta);
  }
}

export class BehaviorTree {
  private root: BehaviorNode;
  private npcState: NPCState;
  private config: NPCConfig;

  constructor(config: NPCConfig) {
    this.config = config;
    this.npcState = {
      position: { x: config.spawnPosition[0], y: config.spawnPosition[1], z: config.spawnPosition[2] } as any,
      health: 100,
      emotion: 'neutral',
      currentAction: 'idle',
      alertLevel: 0,
      lastPlayerInteraction: null,
      conversationHistory: [],
      questsGenerated: []
    };
    
    this.root = this.buildBehaviorTree();
  }

  private buildBehaviorTree(): BehaviorNode {
    const intelligenceLevel = getIntelligenceLevel(this.config.intelligenceLevel);
    
    return new SelectorNode([
      // High priority: React to player proximity
      new SequenceNode([
        new ConditionNode((context) => context.playerNearby),
        new ActionNode((context, delta) => this.handlePlayerProximity(context, delta))
      ]),
      
      // Medium priority: Patrol behavior
      new SequenceNode([
        new ConditionNode((context) => !context.playerNearby),
        new ActionNode((context, delta) => this.handlePatrol(context, delta))
      ]),
      
      // Default: Idle
      new ActionNode((context, delta) => this.handleIdle(context, delta))
    ]);
  }

  private handlePlayerProximity(context: BehaviorContext, delta: number): 'success' | 'failure' | 'running' {
    const { intelligenceLevel, memory, playerPosition, distanceToPlayer } = context;
    
    // Level 1+: Basic recognition
    if (intelligenceLevel >= 1) {
      const interactions = memory.getInteractionHistory();
      if (interactions.length > 0) {
        this.npcState.currentAction = 'recognizing';
      }
    }

    // Level 2+: Progress awareness
    if (intelligenceLevel >= 2) {
      // Assess player strength/progress (simplified)
      const playerActions = memory.getInteractionHistory().length;
      if (playerActions > 10) {
        this.npcState.emotion = 'respectful';
      }
    }

    // Level 3+: Conversation and personality
    if (intelligenceLevel >= 3) {
      this.npcState.currentAction = 'conversing';
      
      // Generate simple quests (simplified)
      if (this.npcState.questsGenerated.length === 0 && Math.random() < 0.3) {
        this.npcState.questsGenerated.push({
          id: `quest_${Date.now()}`,
          type: 'fetch',
          description: 'Could you help me find something?',
          completed: false
        });
      }
    }

    // Level 4+: Emotional memory
    if (intelligenceLevel >= 4) {
      const emotionalMemories = memory.getEmotionalMemories();
      const negativeMemories = emotionalMemories.filter(m => m.emotionalImpact < 0);
      
      if (negativeMemories.length > 0) {
        this.npcState.emotion = 'wary';
        this.npcState.alertLevel = Math.min(1, negativeMemories.length * 0.2);
      }
    }

    // Level 5+: Pattern recognition and adaptation
    if (intelligenceLevel >= 5) {
      const recentInteractions = memory.getInteractionHistory().slice(-5);
      const approachPattern = recentInteractions.filter(i => i.type === 'player_approach').length;
      
      if (approachPattern > 3) {
        this.npcState.currentAction = 'anticipating';
        this.npcState.alertLevel = 0.5;
      }
    }

    return 'success';
  }

  private handlePatrol(context: BehaviorContext, delta: number): 'success' | 'failure' | 'running' {
    this.npcState.currentAction = 'patrol';
    this.npcState.emotion = 'neutral';
    this.npcState.alertLevel = Math.max(0, this.npcState.alertLevel - delta * 0.5);
    
    return 'success';
  }

  private handleIdle(context: BehaviorContext, delta: number): 'success' | 'failure' | 'running' {
    this.npcState.currentAction = 'idle';
    this.npcState.emotion = 'neutral';
    this.npcState.alertLevel = Math.max(0, this.npcState.alertLevel - delta * 0.2);
    
    return 'success';
  }

  setNPCState(state: NPCState): void {
    this.npcState = { ...state };
  }

  update(delta: number, context: BehaviorContext): NPCState {
    this.root.execute(context, delta);
    return { ...this.npcState };
  }
}
