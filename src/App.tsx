import { useState } from "react";
import "./App.css";
import type { Program } from "./model/Program";
import type { Block } from "./model/Block";
import { BlockView } from "./BlockView";

function App() {
  const [program, setProgram] = useState<Program>({
    blocks: [
      { type: "Number", value: 3 },
      { type: "Number", value: 4 },
      { type: "Number", value: 5 },
    ],
  });
  return (
    <>
      <div>Graphical Functional Programming</div>
      <div className="block-list">
        {program.blocks.map((block, i) => (
          <BlockView key={i} block={block} />
        ))}
        <button
          onClick={() => {
            const newBlock: Block = {
              type: "Number",
              value: Math.floor(Math.random() * 10),
            };
            setProgram((p) => ({ ...p, blocks: [...p.blocks, newBlock] }));
          }}
        >
          Add block
        </button>
      </div>
    </>
  );
}

export default App;
