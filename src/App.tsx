import { useState } from "react";
import "./App.css";

function App() {
  const [blocks, setBlocks] = useState<number[]>([3, 4, 5]);
  return (
    <>
      <div>Graphical Functional Programming</div>
      {blocks.map((block) => (
        <div>{block}</div>
      ))}
      <button
        onClick={() => {
          const newBlock = Math.floor(Math.random() * 10);
          setBlocks([...blocks, newBlock]);
        }}
      >
        Add block
      </button>
    </>
  );
}

export default App;
