import type { LetterState } from "@/types/wordle";

interface WordleKeyboardProps {
  letterStates: LetterState;
  onKey: (key: string) => void;
}

const KEYBOARD_ROWS = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
  ["ENTER", "Z", "X", "C", "V", "B", "N", "M", "BACKSPACE"],
];

export function WordleKeyboard({ letterStates, onKey }: WordleKeyboardProps) {
  const getKeyClassName = (key: string) => {
    const classes = ["key"];

    if (key === "ENTER" || key === "BACKSPACE") {
      classes.push("key--wide");
    }

    const state = letterStates[key];
    if (state) {
      classes.push(`key--${state}`);
    }

    return classes.join(" ");
  };

  const getKeyLabel = (key: string) => {
    if (key === "BACKSPACE") return "DEL";
    if (key === "ENTER") return "ENTER";
    return key;
  };

  return (
    <div className="wordle-keyboard">
      {KEYBOARD_ROWS.map((row, rowIndex) => (
        <div key={rowIndex} className="keyboard-row">
          {row.map((key) => (
            <button
              key={key}
              className={getKeyClassName(key)}
              onClick={() => onKey(key)}
            >
              {getKeyLabel(key)}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}
