import type { Block } from "./model/Block";
import "./BlockView.css";
import type { BlockPath } from "./model/BlockPath";
import { type Program } from "./model/Program";
import type { Action } from "./model/AppState";

function BlockViewInternal({
  block,
  path,
  program,
  dispatch,
}: {
  block: Block;
  path: BlockPath;
  program: Program;
  dispatch: React.ActionDispatch<[action: Action]>;
}) {
  switch (block.type) {
    case "Number":
      return <div>{block.value}</div>;
    case "Operator":
      return (
        <>
          <BlockView
            block={block.operand1}
            path={[...path, { type: "Operator", step: "operand1" }]}
            program={program}
            dispatch={dispatch}
          />
          <div>{block.operator}</div>
          <BlockView
            block={block.operand2}
            path={[...path, { type: "Operator", step: "operand2" }]}
            program={program}
            dispatch={dispatch}
          />
        </>
      );
  }
}

export function BlockView({
  block,
  path,
  program,
  dispatch,
}: {
  block: Block;
  path: BlockPath;
  program: Program;
  dispatch: React.ActionDispatch<[action: Action]>;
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
          dispatch({ type: "MoveBlock", sourcePath, destinationPath });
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
        dispatch={dispatch}
      />
    </div>
  );
}
