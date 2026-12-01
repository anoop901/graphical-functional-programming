import {
  OP_DIV,
  OP_EQ,
  OP_MINUS,
  OP_MOD,
  OP_NEQ,
  OP_PLUS,
  OP_TIMES,
  type Block,
  type Operator,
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

function evaluateArithmeticOperation(
  operand1: number,
  operand2: number,
  operator: Operator,
): ExecutionResult {
  switch (operator) {
    case OP_PLUS:
      return {
        ok: true,
        value: {
          type: "Number",
          num: operand1 + operand2,
        },
      };
    case OP_MINUS:
      return {
        ok: true,
        value: {
          type: "Number",
          num: operand1 - operand2,
        },
      };
    case OP_TIMES:
      return {
        ok: true,
        value: {
          type: "Number",
          num: operand1 * operand2,
        },
      };
    case OP_DIV:
      if (operand2 === 0) {
        return { ok: false, error: { type: "DivideByZero" } };
      }
      return {
        ok: true,
        value: {
          type: "Number",
          num: operand1 / operand2,
        },
      };
    case OP_MOD:
      if (operand2 === 0) {
        return { ok: false, error: { type: "DivideByZero" } };
      }
      return {
        ok: true,
        value: {
          type: "Number",
          num: modulo(operand1, operand2),
        },
      };
    default:
      throw new Error("not an arithmetic operation");
  }
}

function evaluateEquality(operand1: Value, operand2: Value): boolean {
  if (operand1.type === "Number" && operand2.type === "Number") {
    return operand1.num === operand2.num;
  } else if (operand1.type === "Boolean" && operand2.type === "Boolean") {
    return operand1.bool === operand2.bool;
  } else {
    return false;
  }
}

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
      switch (block.operator) {
        case OP_PLUS:
        case OP_MINUS:
        case OP_TIMES:
        case OP_DIV:
        case OP_MOD:
          if (
            operand1Value.type !== "Number" ||
            operand2Value.type !== "Number"
          ) {
            return {
              ok: false,
              error: {
                type: "UnexpectedOperandTypes",
                operator: block.operator,
                operandType1: operand1Value.type,
                operandType2: operand2Value.type,
              },
            };
          }
          return evaluateArithmeticOperation(
            operand1Value.num,
            operand2Value.num,
            block.operator,
          );
        case OP_EQ:
        case OP_NEQ:
          let bool = evaluateEquality(operand1Value, operand2Value);
          if (block.operator === OP_NEQ) {
            bool = !bool;
          }
          return {
            ok: true,
            value: {
              type: "Boolean",
              bool,
            },
          };
      }
    case "Placeholder":
      return { ok: false, error: { type: "Incomplete" } };
  }
}

export function executeProgram(program: Program): ExecutionResult[] {
  return program.rows.map((row) => executeBlock(row.block));
}
