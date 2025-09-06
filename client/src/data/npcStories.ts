// Random story elements and dialogue for NPCs
export interface StoryElement {
  id: string;
  title: string;
  description: string;
  dialogues: string[];
  involvedNPCs: string[];
  priority: number;
}

export interface NPCDialogue {
  npcName: string;
  context: string;
  responses: string[];
  mood: 'happy' | 'neutral' | 'concerned' | 'excited' | 'mysterious';
}

export const storyElements: StoryElement[] = [
  {
    id: "harvest_festival",
    title: "The Great Harvest Festival",
    description: "The town is preparing for the annual harvest festival with competitions and celebrations.",
    dialogues: [
      "Have you heard about the harvest festival coming up?",
      "I'm so excited for the pumpkin competition this year!",
      "The mayor has been working day and night organizing everything.",
      "I wonder who will win the best crop contest this time."
    ],
    involvedNPCs: ["Lewis", "Pierre", "Caroline", "Abigail"],
    priority: 3
  },
  {
    id: "mysterious_lights",
    title: "Strange Lights in the Forest",
    description: "Mysterious lights have been spotted in the forest, causing concern among villagers.",
    dialogues: [
      "Did you see those strange lights in the forest last night?",
      "The Wizard says it's nothing to worry about, but I'm not so sure...",
      "Some say it's magic, others think it's just fireflies.",
      "I wouldn't go into the forest alone after dark if I were you."
    ],
    involvedNPCs: ["Wizard", "Krobus", "Harvey", "Robin"],
    priority: 4
  },
  {
    id: "new_shop_rumors",
    title: "Pierre's Expansion Plans",
    description: "Pierre is planning to expand his shop, which has everyone talking.",
    dialogues: [
      "Pierre told me he's thinking of expanding the shop!",
      "More variety would be great for the community.",
      "I hope he keeps the same friendly service.",
      "Competition is good for business, they say."
    ],
    involvedNPCs: ["Pierre", "Caroline", "Abigail", "Lewis"],
    priority: 2
  },
  {
    id: "ancient_artifact",
    title: "The Ancient Artifact Discovery",
    description: "An ancient artifact was discovered during construction, sparking archaeological interest.",
    dialogues: [
      "Robin found the most interesting artifact while building!",
      "The Wizard examined it and says it's very old indeed.",
      "I wonder what civilization left it behind.",
      "Maybe it has magical properties!"
    ],
    involvedNPCs: ["Robin", "Wizard", "Demetrius", "Krobus"],
    priority: 5
  },
  {
    id: "community_center_renovation",
    title: "Community Center Project",
    description: "The townspeople are discussing renovating the old community center.",
    dialogues: [
      "The community center has so much potential!",
      "We could host events and bring everyone together.",
      "It would take a lot of work, but it's worth it.",
      "I have so many ideas for what we could do with the space!"
    ],
    involvedNPCs: ["Lewis", "Caroline", "Robin", "Harvey"],
    priority: 3
  }
];

export const npcPersonalStories: Record<string, NPCDialogue[]> = {
  "Lewis": [
    {
      npcName: "Lewis",
      context: "greeting",
      responses: [
        "Welcome to our little town! I'm Mayor Lewis.",
        "Good to see you! How are you settling in?",
        "Beautiful day for a walk around town, isn't it?"
      ],
      mood: "happy"
    },
    {
      npcName: "Lewis",
      context: "town_matters",
      responses: [
        "Being mayor keeps me busy, but I love this community.",
        "We're always working on improvements for the town.",
        "If you have any concerns, my door is always open."
      ],
      mood: "neutral"
    }
  ],
  "Pierre": [
    {
      npcName: "Pierre",
      context: "business",
      responses: [
        "Business has been good lately, thanks for asking!",
        "I pride myself on carrying the finest goods.",
        "Support local business - it keeps the community strong!"
      ],
      mood: "excited"
    },
    {
      npcName: "Pierre",
      context: "family",
      responses: [
        "Caroline and Abigail are the lights of my life.",
        "My daughter Abigail is quite the adventurer.",
        "Family comes first, always."
      ],
      mood: "happy"
    }
  ],
  "Abigail": [
    {
      npcName: "Abigail",
      context: "adventure",
      responses: [
        "There's so much to explore around here!",
        "I found the coolest cave system yesterday!",
        "Adventure is out there, you just have to look for it!"
      ],
      mood: "excited"
    },
    {
      npcName: "Abigail",
      context: "mysterious",
      responses: [
        "Have you noticed anything... unusual around town lately?",
        "Sometimes I feel like there are secrets hidden everywhere.",
        "The old stories about this place might be true."
      ],
      mood: "mysterious"
    }
  ],
  "Harvey": [
    {
      npcName: "Harvey",
      context: "health",
      responses: [
        "Remember to take care of your health!",
        "A healthy body leads to a healthy mind.",
        "Don't hesitate to visit if you're feeling unwell."
      ],
      mood: "concerned"
    }
  ],
  "Wizard": [
    {
      npcName: "Wizard",
      context: "magic",
      responses: [
        "Magic flows through all things, young one.",
        "The ancient energies are stirring again...",
        "Knowledge is the greatest power of all."
      ],
      mood: "mysterious"
    }
  ],
  "Krobus": [
    {
      npcName: "Krobus",
      context: "shadow_realm",
      responses: [
        "The shadows hold many secrets...",
        "Not all darkness is evil, you know.",
        "I've seen things that would surprise you."
      ],
      mood: "mysterious"
    }
  ]
};

export function getRandomStoryElement(): StoryElement {
  return storyElements[Math.floor(Math.random() * storyElements.length)];
}

export function getRandomDialogueForNPC(npcName: string): string {
  const baseName = npcName.split(' ')[0];
  const dialogues = npcPersonalStories[baseName];
  
  if (!dialogues || dialogues.length === 0) {
    return "Hello there! Nice weather we're having.";
  }
  
  const randomDialogueSet = dialogues[Math.floor(Math.random() * dialogues.length)];
  const randomResponse = randomDialogueSet.responses[Math.floor(Math.random() * randomDialogueSet.responses.length)];
  
  return randomResponse;
}

export function getStoryDialogueForNPC(npcName: string, storyId: string): string | null {
  const story = storyElements.find(s => s.id === storyId);
  const baseName = npcName.split(' ')[0];
  
  if (!story || !story.involvedNPCs.includes(baseName)) {
    return null;
  }
  
  return story.dialogues[Math.floor(Math.random() * story.dialogues.length)];
}