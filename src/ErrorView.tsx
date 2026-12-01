import type { ExecutionError } from "./execution/error";
import "./ErrorView.css";

function errorText(error: ExecutionError): string {
  switch (error.type) {
    case "DivideByZero":
      return "Attempted division by zero";
    case "UnexpectedOperandTypes":
      return `Can't use operator ${error.operator} with a ${error.operandType1} and a ${error.operandType2}`;
    case "Misc":
      return "Something went wrong";
  }
}

export function ErrorView({ error }: { error: ExecutionError }) {
  return (
    <div className="error">
      <span className="error-header">ERROR</span>
      <span className="error-message">{errorText(error)}</span>
    </div>
  );
}
