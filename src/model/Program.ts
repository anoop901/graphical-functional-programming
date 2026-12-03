import { getBlockAtPathInBlock, type Block } from "./Block";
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
  const step = blockPath[0];
  if (step.type !== "Program") {
    throw new Error(
      "getBlockAtPathInProgram: first step must be of type Program",
    );
  }
  return getBlockAtPathInBlock(
    program.rows[step.rowIndex].block,
    blockPath.slice(1),
  );
}
