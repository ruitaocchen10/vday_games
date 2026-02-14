import type { Group } from "@/types/connections";

// Valentine's Day themed groups (4 groups of 4 words each)
export const GROUPS: Group[] = [
  {
    category: "Places we've had great memories",
    words: ["FERRY", "HELEN", "DISTRICT", "PARK"],
    difficulty: "easy",
  },
  {
    category: "Parts of managers we've had",
    words: ["JI", "ANGEL", "JAE", "ALYSS"],
    difficulty: "medium",
  },
  {
    category: "Related to 'firsts'",
    words: ["GOLF", "SHIFT", "GEORGIA", "POKER"],
    difficulty: "hard",
  },
  {
    category: "At least one of us hates these things",
    words: ["FOOTBALL", "MEAT", "FLYING", "MOSQUITOES"],
    difficulty: "tricky",
  },
];

export const MAX_MISTAKES = 4;
