export interface NumberBlock {
  type: "Number";
  value: number;
}

export const OP_PLUS = "+";
export const OP_MINUS = "\u2013";
export const OP_TIMES = "\xd7";
export const OP_DIV = "\xf7";

type Operator =
  | typeof OP_PLUS
  | typeof OP_MINUS
  | typeof OP_TIMES
  | typeof OP_DIV;

export interface OperatorBlock {
  type: "Operator";
  operand1: Block;
  operator: Operator;
  operand2: Block;
}

export type Block = NumberBlock | OperatorBlock;
