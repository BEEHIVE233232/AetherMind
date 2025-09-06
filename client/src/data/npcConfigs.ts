import { NPCConfig } from "../types/npc";

export const npcConfigs: NPCConfig[] = [
  {
    name: "Basic Guard",
    intelligenceLevel: 1,
    personalityType: "defensive",
    spawnPosition: [5, 1, 5],
    color: "#8B4513",
    behaviorPatterns: ["basic_recognition", "simple_memory"],
    memoryCapacity: 10,
    reactionSpeed: 1.0
  },
  {
    name: "Aware Merchant", 
    intelligenceLevel: 2,
    personalityType: "opportunistic",
    spawnPosition: [-5, 1, 3],
    color: "#FFD700",
    behaviorPatterns: ["progress_tracking", "strength_assessment"],
    memoryCapacity: 25,
    reactionSpeed: 1.2
  },
  {
    name: "Chatty Villager",
    intelligenceLevel: 3,
    personalityType: "friendly",
    spawnPosition: [8, 1, -2],
    color: "#32CD32",
    behaviorPatterns: ["conversation", "quest_generation", "small_talk"],
    memoryCapacity: 50,
    reactionSpeed: 1.4
  },
  {
    name: "Emotional Scholar",
    intelligenceLevel: 4,
    personalityType: "scholarly",
    spawnPosition: [-8, 1, -5],
    color: "#4169E1",
    behaviorPatterns: ["emotional_memory", "incident_recall"],
    memoryCapacity: 100,
    reactionSpeed: 1.6
  },
  {
    name: "Adaptive Warrior",
    intelligenceLevel: 5,
    personalityType: "strategic",
    spawnPosition: [0, 1, 8],
    color: "#DC143C",
    behaviorPatterns: ["pattern_recognition", "combat_adaptation"],
    memoryCapacity: 150,
    reactionSpeed: 1.8
  },
  {
    name: "Social Leader",
    intelligenceLevel: 6,
    personalityType: "strategic",
    spawnPosition: [-3, 1, -8],
    color: "#9932CC",
    behaviorPatterns: ["social_dynamics", "information_sharing"],
    memoryCapacity: 200,
    reactionSpeed: 2.0
  },
  {
    name: "Planner Chief",
    intelligenceLevel: 7,
    personalityType: "strategic",
    spawnPosition: [6, 1, -6],
    color: "#FF4500",
    behaviorPatterns: ["long_term_planning", "complex_objectives"],
    memoryCapacity: 300,
    reactionSpeed: 2.2
  },
  {
    name: "Predictive Oracle",
    intelligenceLevel: 8,
    personalityType: "scholarly",
    spawnPosition: [-6, 1, 6],
    color: "#20B2AA",
    behaviorPatterns: ["predictive_behavior", "action_anticipation"],
    memoryCapacity: 400,
    reactionSpeed: 2.4
  },
  {
    name: "Story Weaver",
    intelligenceLevel: 9,
    personalityType: "friendly",
    spawnPosition: [10, 1, 0],
    color: "#FF69B4",
    behaviorPatterns: ["dynamic_storytelling", "personalized_narratives"],
    memoryCapacity: 500,
    reactionSpeed: 2.6
  },
  {
    name: "Autonomous Sage",
    intelligenceLevel: 10,
    personalityType: "strategic",
    spawnPosition: [0, 1, -10],
    color: "#FFD700",
    behaviorPatterns: ["full_autonomy", "world_modification", "independent_objectives"],
    memoryCapacity: 1000,
    reactionSpeed: 3.0
  }
];
