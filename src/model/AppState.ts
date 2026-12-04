import type { Block } from "./Block";
import type { BlockPath } from "./BlockPath";
import {
  getBlockAtPathInProgram,
  replaceBlockAtPathInProgram,
  type Program,
} from "./Program";

export interface AppState {
  program: Program;
}

interface MoveBlockAction {
  type: "MoveBlock";
  sourcePath: BlockPath;
  destinationPath: BlockPath;
}

interface DeleteBlockAction {
  type: "DeleteBlock";
  path: BlockPath;
}

interface ReplaceBlockAction {
  type: "ReplaceBlock";
  path: BlockPath;
  newBlock: Block;
}

export type Action = MoveBlockAction | DeleteBlockAction | ReplaceBlockAction;

export function reducer(state: AppState, action: Action): AppState {
  let program = state.program;
  switch (action.type) {
    case "MoveBlock":
      const blockToMove = getBlockAtPathInProgram(
        state.program,
        action.sourcePath,
      );
      program = replaceBlockAtPathInProgram(
        program,
        action.destinationPath,
        blockToMove,
      );
      program = replaceBlockAtPathInProgram(program, action.sourcePath, {
        type: "Placeholder",
      });
      return { ...state, program };
    case "DeleteBlock":
      program = replaceBlockAtPathInProgram(program, action.path, {
        type: "Placeholder",
      });
      return { ...state, program };
    case "ReplaceBlock":
      program = replaceBlockAtPathInProgram(
        program,
        action.path,
        action.newBlock,
      );
      return { ...state, program };
  }
}
