import { useMemo, useState } from "react";
import "./App.css";
import type { Program } from "./model/Program";
import { BlockView } from "./BlockView";
import {
  OP_PLUS,
  OP_TIMES,
  OP_MINUS,
  type Block,
  OP_DIV,
  OP_MOD,
  OP_EQ,
  OP_NEQ,
} from "./model/Block";
import { executeProgram } from "./execution/execute";
import { ValueView } from "./ValueView";
import { ErrorView } from "./ErrorView";

function App() {
  const [program, setProgram] = useState<Program>({
    rows: [
      { block: { type: "Number", value: 3 } },
      {
        block: {
          type: "Operator",
          operand1: { type: "Number", value: 6 },
          operator: OP_PLUS,
          operand2: { type: "Number", value: 7 },
        },
      },
      { name: "foo", block: { type: "Number", value: 4 } },
      {
        name: "bar",
        block: {
          type: "Operator",
          operand1: {
            type: "Operator",
            operand1: { type: "Number", value: 10 },
            operator: OP_MINUS,
            operand2: { type: "Number", value: 1 },
          },
          operator: OP_TIMES,
          operand2: { type: "Number", value: 2 },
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
      { block: { type: "Number", value: 5 } },
      {
        block: {
          type: "Operator",
          operand1: { type: "Number", value: -63 },
          operator: OP_MOD,
          operand2: { type: "Number", value: 10 },
        },
      },
      {
        block: {
          type: "Operator",
          operand1: { type: "Number", value: 10 },
          operator: OP_EQ,
          operand2: { type: "Number", value: 10 },
        },
      },
      {
        block: {
          type: "Operator",
          operand1: { type: "Number", value: 10 },
          operator: OP_NEQ,
          operand2: { type: "Number", value: 10 },
        },
      },
      {
        block: {
          type: "Operator",
          operand1: { type: "Number", value: 10 },
          operator: OP_EQ,
          operand2: { type: "Number", value: 15 },
        },
      },
      {
        block: {
          type: "Operator",
          operand1: { type: "Number", value: 10 },
          operator: OP_NEQ,
          operand2: { type: "Number", value: 15 },
        },
      },
      {
        block: {
          type: "Operator",
          operand1: {
            type: "Operator",
            operand1: { type: "Number", value: 10 },
            operator: OP_NEQ,
            operand2: { type: "Number", value: 10 },
          },
          operator: OP_EQ,
          operand2: {
            type: "Operator",
            operand1: { type: "Number", value: 10 },
            operator: OP_EQ,
            operand2: { type: "Number", value: 15 },
          },
        },
      },
      {
        block: {
          type: "Operator",
          operand1: { type: "Number", value: 10 },
          operator: OP_PLUS,
          operand2: {
            type: "Operator",
            operand1: { type: "Number", value: 10 },
            operator: OP_NEQ,
            operand2: { type: "Number", value: 15 },
          },
        },
      },
    ],
  });

  const executionResults = useMemo(() => executeProgram(program), [program]);

  return (
    <>
      <div>Graphical Functional Programming</div>
      <div className="block-list">
        {program.rows.map((row, i) => {
          const result = executionResults[i];
          return (
            <div key={i} className="program-row">
              <div className="named-block">
                {row.name && <div className="name">{row.name}</div>}
                <BlockView block={row.block} />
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
              const newBlock: Block = {
                type: "Number",
                value: Math.floor(Math.random() * 10),
              };
              setProgram((p) => ({
                ...p,
                rows: [...p.rows, { block: newBlock }],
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
