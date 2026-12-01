import type { Block } from "./model/Block";
import "./BlockView.css";

export function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "Number":
      return <div className="block">{block.value}</div>;
    case "Operator":
      return (
        <div className="block">
          <BlockView block={block.operand1} />
          <div>{block.operator}</div>
          <BlockView block={block.operand2} />
        </div>
      );
    case "Placeholder":
      return <div className="block placeholder" />;
  }
}
