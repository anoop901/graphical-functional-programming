import type { Block } from "./model/Block";

export function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "Number":
      return <div className="block">{block.value}</div>;
  }
}
