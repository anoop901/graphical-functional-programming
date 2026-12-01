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
