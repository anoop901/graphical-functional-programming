import { useMemo, useState } from "react";
import "./App.css";
import { BlockView } from "./BlockView";
import { OP_DIV, OP_PLUS, OP_TIMES } from "./model/Block";
import { executeProgram } from "./execution/execute";
import { ValueView } from "./ValueView";
import { ErrorView } from "./ErrorView";
import type { Program } from "./model/Program";
import { BlockMenu } from "./BlockMenu";

function App() {
  const [program, setProgram] = useState<Program>({
    rows: [
      {
        block: {
          type: "Operator",
          operand1: { type: "Number", value: 6 },
          operator: OP_PLUS,
          operand2: {
            type: "Operator",
            operand1: { type: "Number", value: 7 },
            operator: OP_PLUS,
            operand2: { type: "Number", value: 8 },
          },
        },
      },
      {
        block: {
          type: "Operator",
          operand1: { type: "Number", value: 6 },
          operator: OP_DIV,
          operand2: { type: "Number", value: 0 },
        },
      },
      {
        block: {
          type: "Operator",
          operand1: { type: "Number", value: 6 },
          operator: OP_TIMES,
          operand2: { type: "Placeholder" },
        },
      },
    ],
  });

  const executionResults = useMemo(() => executeProgram(program), [program]);

  return (
    <>
      <h1>Block Menu</h1>
      <BlockMenu />
      <h1>Program</h1>
      <div className="block-list">
        {program.rows.map((row, i) => {
          const result = executionResults[i];
          return (
            <div key={i} className="program-row">
              <div className="named-block">
                {row.name && <div className="name">{row.name}</div>}
                <BlockView
                  block={row.block}
                  program={program}
                  setProgram={setProgram}
                  path={[{ type: "Program", rowIndex: i }]}
                />
              </div>
              {result.ok ? (
                <ValueView value={result.value} />
              ) : (
                <ErrorView error={result.error} />
              )}
            </div>
          );
        })}
        <div>
          <button
            onClick={() => {
              setProgram((p) => ({
                ...p,
                rows: [...p.rows, { block: { type: "Placeholder" } }],
              }));
            }}
          >
            Add block
          </button>
        </div>
      </div>
    </>
  );
}

export default App;
