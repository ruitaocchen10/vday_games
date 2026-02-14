import { Clue } from "@/types/crossword";

export const GRID_ROWS = 15;
export const GRID_COLS = 12;

// null = black square, letter = solution
export const SOLUTION: (string | null)[][] = [
  [null, "P", "I", "Z", "Z", "A", null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null, null, null, null, null],
  [null, null, null, null, null, "H", null, null, null, null, null, null],
  [null, null, null, null, null, "A", null, null, null, null, null, null],
  [null, null, null, "R", null, "L", null, null, null, null, null, null],
  ["A", null, null, "U", null, "F", null, null, null, null, null, null],
  ["D", "R", "I", "N", "K", "I", "N", "G", null, null, "V", null],
  ["I", null, null, "N", null, "E", null, null, null, null, "A", null],
  ["T", null, null, "I", null, "S", "O", "C", "C", "E", "R", null],
  ["H", null, null, "N", null, null, null, "H", null, null, "S", null],
  ["Y", null, null, "G", null, null, null, "E", "L", "L", "I", "E"],
  ["A", null, null, null, null, null, null, "S", null, null, "T", null],
  [null, null, null, null, null, null, null, "S", null, null, "Y", null],
  ["N", "Y", "T", "I", "M", "E", "S", null, null, null, null, null],
  [null, null, null, null, null, null, null, "B", "O", "Y", "S", null],
];

// Clue number assignments (row,col → number)
export const CELL_NUMBERS: Record<string, number> = {
  "0,1": 1, // PIZZA across
  "2,5": 2, // HALFIES down
  "4,3": 3, // RUNNING down
  "5,0": 4, // ADITHYA down
  "6,0": 5, // DRINKING across
  "6,10": 6, // VARSITY down
  "8,5": 7, // SOCCER across
  "8,7": 8, // CHESS down
  "10,7": 9, // ELLIE across
  "13,0": 10, // NYTIMES across
  "14,7": 11, // BOYS across
};

export const CLUES: Clue[] = [
  // ACROSS
  {
    number: 1,
    direction: "across",
    clue: "Our favorite food to cook together",
    answer: "PIZZA",
    row: 0,
    col: 1,
    length: 5,
  },
  {
    number: 5,
    direction: "across",
    clue: "Hopefully we've outgrown this",
    answer: "DRINKING",
    row: 6,
    col: 0,
    length: 8,
  },
  {
    number: 7,
    direction: "across",
    clue: "We never won one of these games together",
    answer: "SOCCER",
    row: 8,
    col: 5,
    length: 6,
  },
  {
    number: 9,
    direction: "across",
    clue: "Our biggest shipper",
    answer: "ELLIE",
    row: 10,
    col: 7,
    length: 5,
  },
  {
    number: 10,
    direction: "across",
    clue: "We always win these games together",
    answer: "NYTIMES",
    row: 13,
    col: 0,
    length: 7,
  },
  {
    number: 11,
    direction: "across",
    clue: "What I hope our kids would be",
    answer: "BOYS",
    row: 14,
    col: 7,
    length: 4,
  },
  // DOWN
  {
    number: 2,
    direction: "down",
    clue: "What our kids would be",
    answer: "HALFIES",
    row: 2,
    col: 5,
    length: 7,
  },
  {
    number: 3,
    direction: "down",
    clue: "I like it short, you like it long",
    answer: "RUNNING",
    row: 4,
    col: 3,
    length: 7,
  },
  {
    number: 4,
    direction: "down",
    clue: "Our favorite coworker",
    answer: "ADITHYA",
    row: 5,
    col: 0,
    length: 7,
  },
  {
    number: 6,
    direction: "down",
    clue: "You copied my home",
    answer: "VARSITY",
    row: 6,
    col: 10,
    length: 7,
  },
  {
    number: 8,
    direction: "down",
    clue: "My favorite game",
    answer: "CHESS",
    row: 8,
    col: 7,
    length: 5,
  },
];

export const WIN_MESSAGE = "You did it!";
