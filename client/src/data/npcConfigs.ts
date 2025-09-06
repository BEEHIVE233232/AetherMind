import { NPCConfig } from "../types/npc";

export const npcConfigs: NPCConfig[] = [
  {
    name: "Lewis (Mayor)",
    intelligenceLevel: 1,
    personalityType: "friendly",
    spawnPosition: [2, 1, 3],
    color: "#8B6914", // Brown like his outfit
    behaviorPatterns: ["basic_recognition", "simple_memory"],
    memoryCapacity: 10,
    reactionSpeed: 1.0
  },
  {
    name: "Pierre (Shopkeeper)", 
    intelligenceLevel: 2,
    personalityType: "opportunistic",
    spawnPosition: [-4, 1, 2],
    color: "#4CAF50", // Green apron
    behaviorPatterns: ["progress_tracking", "strength_assessment"],
    memoryCapacity: 25,
    reactionSpeed: 1.2
  },
  {
    name: "Abigail (Adventurer)",
    intelligenceLevel: 3,
    personalityType: "friendly",
    spawnPosition: [6, 1, -2],
    color: "#9C27B0", // Purple hair
    behaviorPatterns: ["conversation", "quest_generation", "small_talk"],
    memoryCapacity: 50,
    reactionSpeed: 1.4
  },
  {
    name: "Harvey (Doctor)",
    intelligenceLevel: 4,
    personalityType: "scholarly",
    spawnPosition: [-6, 1, -3],
    color: "#795548", // Brown mustache/coat
    behaviorPatterns: ["emotional_memory", "incident_recall"],
    memoryCapacity: 100,
    reactionSpeed: 1.6
  },
  {
    name: "Robin (Carpenter)",
    intelligenceLevel: 5,
    personalityType: "strategic",
    spawnPosition: [1, 1, 6],
    color: "#FF9800", // Orange hair
    behaviorPatterns: ["pattern_recognition", "combat_adaptation"],
    memoryCapacity: 150,
    reactionSpeed: 1.8
  },
  {
    name: "Caroline (Community)",
    intelligenceLevel: 6,
    personalityType: "friendly",
    spawnPosition: [-2, 1, -6],
    color: "#4CAF50", // Green dress
    behaviorPatterns: ["social_dynamics", "information_sharing"],
    memoryCapacity: 200,
    reactionSpeed: 2.0
  },
  {
    name: "Demetrius (Scientist)",
    intelligenceLevel: 7,
    personalityType: "scholarly",
    spawnPosition: [4, 1, -4],
    color: "#2196F3", // Blue shirt
    behaviorPatterns: ["long_term_planning", "complex_objectives"],
    memoryCapacity: 300,
    reactionSpeed: 2.2
  },
  {
    name: "Wizard Magnus",
    intelligenceLevel: 8,
    personalityType: "scholarly",
    spawnPosition: [-5, 1, 4],
    color: "#673AB7", // Purple robes
    behaviorPatterns: ["predictive_behavior", "action_anticipation"],
    memoryCapacity: 400,
    reactionSpeed: 2.4
  },
  {
    name: "Krobus (Shadow)",
    intelligenceLevel: 9,
    personalityType: "defensive",
    spawnPosition: [7, 1, 1],
    color: "#424242", // Dark gray/black
    behaviorPatterns: ["dynamic_storytelling", "personalized_narratives"],
    memoryCapacity: 500,
    reactionSpeed: 2.6
  },
  {
    name: "Yoba (Ancient)",
    intelligenceLevel: 10,
    personalityType: "strategic",
    spawnPosition: [0, 1, -7],
    color: "#FFD700", // Golden divine
    behaviorPatterns: ["full_autonomy", "world_modification", "independent_objectives"],
    memoryCapacity: 1000,
    reactionSpeed: 3.0
  }
];
