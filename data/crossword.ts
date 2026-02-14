import type { Clue } from "@/types/crossword";

// 13x13 Custom Valentine's themed crossword
// Grid layout (■ = black square):
//     0 1 2 3 4 5 6 7 8 9 0 1 2
//  0  ■ ■ P I Z Z A ■ ■ ■ ■ ■ ■
//  1  ■ ■ ■ ■ ■ ■ D ■ ■ ■ ■ ■ ■
//  2  R U N N I N G ■ ■ ■ ■ ■ ■
//  3  ■ ■ ■ ■ ■ ■ T ■ N ■ ■ ■ ■
//  4  C H E S S ■ H ■ Y ■ ■ ■ ■
//  5  ■ ■ L ■ ■ ■ Y ■ T ■ ■ ■ ■
//  6  V A R S I T Y ■ I ■ ■ ■ ■
//  7  ■ ■ ■ ■ O ■ ■ ■ M ■ ■ ■ ■
//  8  D R I N K I N G E ■ ■ ■ ■
//  9  ■ ■ ■ ■ C ■ ■ ■ S ■ ■ ■ ■
// 10  H A L F I E S ■ ■ ■ ■ ■ ■
// 11  ■ ■ ■ ■ E ■ ■ ■ ■ ■ ■ ■ ■
// 12  ■ ■ ■ B O Y S ■ ■ ■ ■ ■ ■

export const GRID_SIZE = 13;

// Black squares (row, col)
export const BLACK_SQUARES: [number, number][] = [
  [0, 0], [0, 1], [0, 7], [0, 8], [0, 9], [0, 10], [0, 11], [0, 12],
  [1, 0], [1, 1], [1, 2], [1, 3], [1, 4], [1, 5], [1, 7], [1, 8], [1, 9], [1, 10], [1, 11], [1, 12],
  [2, 7], [2, 8], [2, 9], [2, 10], [2, 11], [2, 12],
  [3, 0], [3, 1], [3, 2], [3, 3], [3, 4], [3, 5], [3, 7], [3, 9], [3, 10], [3, 11], [3, 12],
  [4, 5], [4, 7], [4, 9], [4, 10], [4, 11], [4, 12],
  [5, 0], [5, 1], [5, 3], [5, 4], [5, 5], [5, 7], [5, 9], [5, 10], [5, 11], [5, 12],
  [6, 7], [6, 9], [6, 10], [6, 11], [6, 12],
  [7, 0], [7, 1], [7, 2], [7, 3], [7, 5], [7, 6], [7, 7], [7, 9], [7, 10], [7, 11], [7, 12],
  [8, 9], [8, 10], [8, 11], [8, 12],
  [9, 0], [9, 1], [9, 2], [9, 3], [9, 5], [9, 6], [9, 7], [9, 9], [9, 10], [9, 11], [9, 12],
  [10, 7], [10, 8], [10, 9], [10, 10], [10, 11], [10, 12],
  [11, 0], [11, 1], [11, 2], [11, 3], [11, 5], [11, 6], [11, 7], [11, 8], [11, 9], [11, 10], [11, 11], [11, 12],
  [12, 0], [12, 1], [12, 2], [12, 7], [12, 8], [12, 9], [12, 10], [12, 11], [12, 12],
];

export const ACROSS_CLUES: Clue[] = [
  {
    number: 1,
    direction: "across",
    clue: "Our favorite food to cook together",
    answer: "PIZZA",
    row: 0,
    col: 2,
  },
  {
    number: 3,
    direction: "across",
    clue: "I like it short, you like it long",
    answer: "RUNNING",
    row: 2,
    col: 0,
  },
  {
    number: 5,
    direction: "across",
    clue: "My favorite game",
    answer: "CHESS",
    row: 4,
    col: 0,
  },
  {
    number: 8,
    direction: "across",
    clue: "You copied my home",
    answer: "VARSITY",
    row: 6,
    col: 0,
  },
  {
    number: 10,
    direction: "across",
    clue: "Hopefully we've outgrown this",
    answer: "DRINKING",
    row: 8,
    col: 0,
  },
  {
    number: 12,
    direction: "across",
    clue: "What our kids would be",
    answer: "HALFIES",
    row: 10,
    col: 0,
  },
  {
    number: 14,
    direction: "across",
    clue: "What I hope our kids would be",
    answer: "BOYS",
    row: 12,
    col: 3,
  },
];

export const DOWN_CLUES: Clue[] = [
  {
    number: 2,
    direction: "down",
    clue: "Our favorite coworker",
    answer: "ADITHYA",
    row: 0,
    col: 6,
  },
  {
    number: 4,
    direction: "down",
    clue: "Our biggest shipper",
    answer: "ELLIE",
    row: 4,
    col: 2,
  },
  {
    number: 6,
    direction: "down",
    clue: "We always win these games together",
    answer: "NYTIMES",
    row: 3,
    col: 8,
  },
  {
    number: 7,
    direction: "down",
    clue: "We never won one of these games together",
    answer: "SOCCER",
    row: 7,
    col: 4,
  },
];

// All clues combined
export const ALL_CLUES = [...ACROSS_CLUES, ...DOWN_CLUES];
