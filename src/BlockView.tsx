import type { Block } from "./model/Block";
import "./BlockView.css";
import type { BlockPath } from "./model/BlockPath";
import {
  getBlockAtPathInProgram,
  replaceBlockAtPathInProgram,
  type Program,
} from "./model/Program";

function BlockViewInternal({
  block,
  path,
  program,
  setProgram,
}: {
  block: Block;
  path: BlockPath;
  program: Program;
  setProgram: React.Dispatch<React.SetStateAction<Program>>;
}) {
  switch (block.type) {
    case "Number":
      return <div>{block.value}</div>;
    case "Operator":
      return (
        <>
          <BlockView
            block={block.operand1}
            program={program}
            path={[...path, { type: "Operator", step: "operand1" }]}
            setProgram={setProgram}
          />
          <div>{block.operator}</div>
          <BlockView
            block={block.operand2}
            program={program}
            path={[...path, { type: "Operator", step: "operand2" }]}
            setProgram={setProgram}
          />
        </>
      );
  }
}

export function BlockView({
  block,
  path,
  program,
  setProgram,
}: {
  block: Block;
  path: BlockPath;
  program: Program;
  setProgram: React.Dispatch<React.SetStateAction<Program>>;
}) {
  if (block.type === "Placeholder") {
    return (
      <div
        className="placeholder"
        onDragOver={(e) => {
          e.preventDefault();
        }}
        onDrop={(e) => {
          const sourcePath = JSON.parse(
            e.dataTransfer.getData("application/json"),
          ) as BlockPath;
          const destinationPath = path;
          const droppedBlock = getBlockAtPathInProgram(program, sourcePath);
          setProgram((p: Program) => {
            p = replaceBlockAtPathInProgram(p, destinationPath, droppedBlock);
            p = replaceBlockAtPathInProgram(p, sourcePath, {
              type: "Placeholder",
            });
            return p;
          });
        }}
      >
        &nbsp;&nbsp;&nbsp;
      </div>
    );
  }
  return (
    <div
      className="block"
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData("application/json", JSON.stringify(path));
        e.stopPropagation();
      }}
    >
      <BlockViewInternal
        block={block}
        path={path}
        program={program}
        setProgram={setProgram}
      />
    </div>
  );
}
