import type { Operator } from "../model/Block";
import type { ValueType } from "../model/Value";

interface DivideByZeroExecutionError {
  type: "DivideByZero";
}

interface UnexpectedOperandTypesError {
  type: "UnexpectedOperandTypes";
  operator: Operator;
  operandType1: ValueType;
  operandType2: ValueType;
}

interface MiscExecutionError {
  type: "Misc";
}

interface IncompleteExecutionError {
  type: "Incomplete";
}

export type ExecutionError =
  | DivideByZeroExecutionError
  | UnexpectedOperandTypesError
  | MiscExecutionError
  | IncompleteExecutionError;
