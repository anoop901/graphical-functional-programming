import {
  getBlockAtPathInBlock,
  replaceBlockAtPathInBlock,
  type Block,
} from "./Block";
import type { BlockPath } from "./BlockPath";

interface ProgramRow {
  name?: string;
  block: Block;
}

export interface Program {
  rows: ProgramRow[];
}

export function getBlockAtPathInProgram(
  program: Program,
  blockPath: BlockPath,
): Block {
  if (!blockPath) {
    throw new Error("getBlockAtPathInProgram: block path is empty");
  }
  const [step, ...subPath] = blockPath;
  if (step.type !== "Program") {
    throw new Error(
      "getBlockAtPathInProgram: first step must be of type Program",
    );
  }
  return getBlockAtPathInBlock(program.rows[step.rowIndex].block, subPath);
}

export function replaceBlockAtPathInProgram(
  program: Program,
  blockPath: BlockPath,
  newBlock: Block,
): Program {
  if (!blockPath.length) {
    throw new Error("getBlockAtPathInProgram: block path is empty");
  }
  const [step, ...subPath] = blockPath;
  if (step.type !== "Program") {
    throw new Error(
      "getBlockAtPathInProgram: first step must be of type Program",
    );
  }

  // use replaceBlockAtPathInBlock to replace a part of program.rows[step.rowIndex].block
  const newRows = [...program.rows];
  newRows[step.rowIndex] = {
    ...newRows[step.rowIndex],
    block: replaceBlockAtPathInBlock(
      newRows[step.rowIndex].block,
      subPath,
      newBlock,
    ),
  };
  return { ...program, rows: newRows };
}
