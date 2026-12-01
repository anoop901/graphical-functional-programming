import type { Block } from "./model/Block";
import "./BlockView.css";

function BlockViewInternal({ block }: { block: Block }) {
  switch (block.type) {
    case "Number":
      return <div>{block.value}</div>;
    case "Operator":
      return (
        <>
          <BlockView block={block.operand1} />
          <div>{block.operator}</div>
          <BlockView block={block.operand2} />
        </>
      );
  }
}

export function BlockView({ block }: { block: Block }) {
  if (block.type === "Placeholder") {
    return <div className="placeholder">&nbsp;&nbsp;&nbsp;</div>;
  }
  return (
    <div className="block">
      <BlockViewInternal block={block} />
    </div>
  );
}
