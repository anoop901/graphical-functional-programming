interface DivideByZeroExecutionError {
  type: "DivideByZero";
}

interface MiscExecutionError {
  type: "Misc";
}

export type ExecutionError = DivideByZeroExecutionError | MiscExecutionError;
