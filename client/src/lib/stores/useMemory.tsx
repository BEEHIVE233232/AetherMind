import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface MemoryEntry {
  id: string;
  type: 'interaction' | 'emotional' | 'progress' | 'combat';
  timestamp: number;
  data: any;
  emotionalImpact: number;
  importance: number;
}

interface MemoryState {
  memories: Record<string, MemoryEntry[]>; // keyed by NPC ID
  
  // Actions
  addMemory: (npcId: string, memory: Omit<MemoryEntry, 'id'>) => void;
  getMemories: (npcId: string, type?: string) => MemoryEntry[];
  getMemoriesByImportance: (npcId: string, minImportance?: number) => MemoryEntry[];
  clearMemories: (npcId: string) => void;
  updateMemoryImportance: (npcId: string, memoryId: string, importance: number) => void;
}

export const useMemory = create<MemoryState>()(
  persist(
    (set, get) => ({
      memories: {},

      addMemory: (npcId: string, memory: Omit<MemoryEntry, 'id'>) => {
        const id = `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        const fullMemory: MemoryEntry = { ...memory, id };
        
        set((state) => ({
          memories: {
            ...state.memories,
            [npcId]: [...(state.memories[npcId] || []), fullMemory]
          }
        }));
      },

      getMemories: (npcId: string, type?: string) => {
        const npcMemories = get().memories[npcId] || [];
        if (type) {
          return npcMemories.filter(memory => memory.type === type);
        }
        return npcMemories;
      },

      getMemoriesByImportance: (npcId: string, minImportance: number = 0) => {
        const npcMemories = get().memories[npcId] || [];
        return npcMemories
          .filter(memory => memory.importance >= minImportance)
          .sort((a, b) => b.importance - a.importance);
      },

      clearMemories: (npcId: string) => {
        set((state) => ({
          memories: {
            ...state.memories,
            [npcId]: []
          }
        }));
      },

      updateMemoryImportance: (npcId: string, memoryId: string, importance: number) => {
        set((state) => {
          const npcMemories = state.memories[npcId] || [];
          const updatedMemories = npcMemories.map(memory =>
            memory.id === memoryId ? { ...memory, importance } : memory
          );
          
          return {
            memories: {
              ...state.memories,
              [npcId]: updatedMemories
            }
          };
        });
      }
    }),
    {
      name: 'npc-memory-storage'
    }
  )
);
