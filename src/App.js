import { useEffect, useState } from "react";
import "./App.css";

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

function App() {
  const [text, setText] = useState("");

  const addLetter = (letter) => setText((prevText) => prevText + letter);
  const removeLast = () => setText((prevText) => prevText.slice(0, -1));

  // Lets people type on a physical keyboard as well as click the buttons
  useEffect(() => {
    const handleKeyDown = (event) => {
      // Leave browser shortcuts such as Ctrl+R alone
      if (event.ctrlKey || event.metaKey || event.altKey) return;

      if (event.key === "Backspace") {
        removeLast();
      } else if (/^[a-z]$/i.test(event.key)) {
        addLetter(event.key.toUpperCase());
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <main className="card">
      <h1>Alphabet Buttons</h1>
      <p className="subtitle">
        Click letters (or use your keyboard) to build text.
      </p>
      <div className="output" aria-live="polite">
        {text || (
          <span className="placeholder">Your text will appear here...</span>
        )}
      </div>
      <button
        type="button"
        className="backspace"
        onClick={removeLast}
        disabled={!text}
      >
        Backspace
      </button>
      <div className="keys">
        {LETTERS.map((letter) => (
          <button
            key={letter}
            type="button"
            className="key"
            onClick={() => addLetter(letter)}
          >
            {letter}
          </button>
        ))}
      </div>
    </main>
  );
}

export default App;
