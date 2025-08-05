import { useEffect, useRef, useState } from "react";
import "./styles.css";

export default function App() {
  const [text, setText] = useState("");
  const max = 10; //keystrokes
  const track = useRef([]);
  const redoStack = useRef([]);
  // track the last keystroke
  const maxHistory = useRef(""); // last
  // console.log(track, "track");
  // console.log(redoStack, "redo");
  // console.log(maxHistory, "history");

  const handleUserInput = (e) => {
    const text = e.target.value;
    console.log(text, "usertext");
    if (text !== maxHistory.current) {
      // pushing the current val int undo
      console.log(maxHistory.current, "maxHistory.current");
      track.current.push(maxHistory.current);
      console.log(track.current);
      // limiting to 10
      if (track.current.length > max) {
        track.current.shift(); // remove oldest
      }

      // clear stack
      redoStack.current = [];
      console.log(text, "text");
      // updating state
      setText(text);
      maxHistory.current = text;
    }
  };

  const handleUndo = () => {
    console.log(track.current, "undo called");
    if (track.current.length === 0) return;

    const previous = track.current.pop();
    console.log(previous, "prev");
    redoStack.current.push(text);
    setText(previous);
    maxHistory.current = previous;
  };

  const handleRedo = () => {
    if (redoStack.current.length === 0) return;

    const next = redoStack.current.pop();
    // console.log(maxHistory, text, "handleRedo");
    track.current.push(text);
    setText(next);
    maxHistory.current = next;
  };

  // keyword listeners
  useEffect(() => {
    const handleUserEvent = (e) => {
      console.log(e.key, e.ctrlKey);

      if (e.ctrlKey && e.key === "y") {
        e.preventDefault();
        handleRedo();
      }

      if (e.ctrlKey && e.key === "z") {
        e.preventDefault();
        handleUndo();
      }
    };

    window.addEventListener("keydown", handleUserEvent);
    return () => window.removeEventListener("keydown", handleUserEvent);
  }, [text]);

  return (
    <div className="App">
      <input
        value={text}
        type="text"
        placeholder="Type here"
        onChange={handleUserInput}
        style={{
          width: "300px",
          marginTop: "50px",
        }}
      />
    </div>
  );
}
