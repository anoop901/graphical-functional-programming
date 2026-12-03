import type { Block } from "./model/Block";
import "./BlockView.css";
import type { BlockPath } from "./model/BlockPath";
import { getBlockAtPathInProgram, type Program } from "./model/Program";

function BlockViewInternal({
  block,
  path,
  program,
}: {
  block: Block;
  path: BlockPath;
  program: Program;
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
          />
          <div>{block.operator}</div>
          <BlockView
            block={block.operand2}
            program={program}
            path={[...path, { type: "Operator", step: "operand2" }]}
          />
        </>
      );
  }
}

export function BlockView({
  block,
  path,
  program,
}: {
  block: Block;
  path: BlockPath;
  program: Program;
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
          console.log("source", sourcePath);
          console.log(getBlockAtPathInProgram(program, sourcePath));
          console.log("destination", destinationPath);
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
      <BlockViewInternal block={block} path={path} program={program} />
    </div>
  );
}
