import type { BlockPath } from "./BlockPath";

export interface NumberBlock {
  type: "Number";
  value: number;
}

export const OP_PLUS = "+";
export const OP_MINUS = "\u2013";
export const OP_TIMES = "\xd7";
export const OP_DIV = "\xf7";
export const OP_MOD = "mod";
export const OP_EQ = "=";
export const OP_NEQ = "\u2260";

export type Operator =
  | typeof OP_PLUS
  | typeof OP_MINUS
  | typeof OP_TIMES
  | typeof OP_DIV
  | typeof OP_MOD
  | typeof OP_EQ
  | typeof OP_NEQ;

interface OperatorBlock {
  type: "Operator";
  operand1: Block;
  operator: Operator;
  operand2: Block;
}

interface PlaceholderBlock {
  type: "Placeholder";
}

export type Block = NumberBlock | OperatorBlock | PlaceholderBlock;

export function getBlockAtPathInBlock(
  block: Block,
  blockPath: BlockPath,
): Block {
  if (!blockPath.length) {
    return block;
  }
  const [step, ...subPath] = blockPath;
  switch (block.type) {
    case "Operator":
      if (step.type !== "Operator") {
        throw new Error(
          "getBlockAtPathInBlock: next step must be of type Operator",
        );
      }
      switch (step.step) {
        case "operand1":
          return getBlockAtPathInBlock(block.operand1, subPath);
        case "operand2":
          return getBlockAtPathInBlock(block.operand2, subPath);
      }
    case "Number":
    case "Placeholder":
      throw new Error(
        "getBlockAtPathInBlock: cannot traverse path deeper than leaf node",
      );
  }
}

export function replaceBlockAtPathInBlock(
  block: Block,
  blockPath: BlockPath,
  newBlock: Block,
): Block {
  if (!blockPath.length) {
    return newBlock;
  }
  const [step, ...subPath] = blockPath;
  switch (block.type) {
    case "Operator":
      if (step.type !== "Operator") {
        throw new Error(
          "replaceBlockAtPathInBlock: next step must be of type Operator",
        );
      }
      switch (step.step) {
        case "operand1":
          return {
            ...block,
            operand1: replaceBlockAtPathInBlock(
              block.operand1,
              subPath,
              newBlock,
            ),
          };
        case "operand2":
          return {
            ...block,
            operand2: replaceBlockAtPathInBlock(
              block.operand2,
              subPath,
              newBlock,
            ),
          };
      }
    case "Number":
    case "Placeholder":
      throw new Error(
        "replaceBlockAtPathInBlock: cannot traverse path deeper than leaf node",
      );
  }
}
