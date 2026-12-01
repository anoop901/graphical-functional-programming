import {
  OP_DIV,
  OP_MINUS,
  OP_PLUS,
  OP_TIMES,
  type Block,
} from "../model/Block";
import type { Program } from "../model/Program";
import type { Value } from "../model/Value";

function executeBlock(block: Block): Value {
  switch (block.type) {
    case "Number":
      return { type: "Number", num: block.value };
    case "Operator":
      const operandValue1 = executeBlock(block.operand1);
      if (operandValue1.type !== "Number") {
        throw new Error("expected Number value in operator");
      }
      const operandValue2 = executeBlock(block.operand2);
      if (operandValue2.type !== "Number") {
        throw new Error("expected Number value in operator");
      }
      switch (block.operator) {
        case OP_PLUS:
          return { type: "Number", num: operandValue1.num + operandValue2.num };
        case OP_MINUS:
          return { type: "Number", num: operandValue1.num - operandValue2.num };
        case OP_TIMES:
          return { type: "Number", num: operandValue1.num * operandValue2.num };
        case OP_DIV:
          if (operandValue2.num === 0) {
            throw new Error("attempted division by zero");
          }
          return { type: "Number", num: operandValue1.num / operandValue2.num };
      }
  }
}

export function executeProgram(program: Program): Value[] {
  return program.rows.map((row) => executeBlock(row.block));
}
