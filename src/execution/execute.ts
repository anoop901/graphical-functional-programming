import {
  OP_DIV,
  OP_MINUS,
  OP_MOD,
  OP_PLUS,
  OP_TIMES,
  type Block,
} from "../model/Block";
import type { Program } from "../model/Program";
import type { Value } from "../model/Value";
import type { ExecutionError } from "./error";
import { modulo } from "./modulo";

interface OkExecutionResult {
  ok: true;
  value: Value;
}

interface ErrorExecutionResult {
  ok: false;
  error: ExecutionError;
}

type ExecutionResult = OkExecutionResult | ErrorExecutionResult;

function executeBlock(block: Block): ExecutionResult {
  switch (block.type) {
    case "Number":
      return {
        ok: true,
        value: { type: "Number", num: block.value },
      };
    case "Operator":
      const operand1Result = executeBlock(block.operand1);
      if (!operand1Result.ok) {
        return operand1Result;
      }
      const operand2Result = executeBlock(block.operand2);
      if (!operand2Result.ok) {
        return operand2Result;
      }
      const operand1Value = operand1Result.value;
      const operand2Value = operand2Result.value;
      if (operand1Value.type !== "Number" || operand2Value.type !== "Number") {
        return { ok: false, error: { type: "Misc" } };
      }
      switch (block.operator) {
        case OP_PLUS:
          return {
            ok: true,
            value: {
              type: "Number",
              num: operand1Value.num + operand2Value.num,
            },
          };
        case OP_MINUS:
          return {
            ok: true,
            value: {
              type: "Number",
              num: operand1Value.num - operand2Value.num,
            },
          };
        case OP_TIMES:
          return {
            ok: true,
            value: {
              type: "Number",
              num: operand1Value.num * operand2Value.num,
            },
          };
        case OP_DIV:
          if (operand2Value.num === 0) {
            return { ok: false, error: { type: "DivideByZero" } };
          }
          return {
            ok: true,
            value: {
              type: "Number",
              num: operand1Value.num / operand2Value.num,
            },
          };
        case OP_MOD:
          if (operand2Value.num === 0) {
            return { ok: false, error: { type: "DivideByZero" } };
          }
          return {
            ok: true,
            value: {
              type: "Number",
              num: modulo(operand1Value.num, operand2Value.num),
            },
          };
      }
  }
}

export function executeProgram(program: Program): ExecutionResult[] {
  return program.rows.map((row) => executeBlock(row.block));
}
