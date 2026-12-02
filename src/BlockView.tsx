import type { Block } from "./model/Block";
import "./BlockView.css";

function BlockViewInternal({ block, path }: { block: Block; path: string[] }) {
  switch (block.type) {
    case "Number":
      return <div>{block.value}</div>;
    case "Operator":
      return (
        <>
          <BlockView block={block.operand1} path={[...path, "operand1"]} />
          <div>{block.operator}</div>
          <BlockView block={block.operand2} path={[...path, "operand2"]} />
        </>
      );
  }
}

export function BlockView({ block, path }: { block: Block; path: string[] }) {
  if (block.type === "Placeholder") {
    return (
      <div
        className="placeholder"
        onDragOver={(e) => {
          e.preventDefault();
        }}
        onDrop={(e) => {
          console.log(
            `source:${e.dataTransfer.getData("application/json")} destination:${JSON.stringify(path)}`,
          );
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
      <BlockViewInternal block={block} path={path} />
    </div>
  );
}
