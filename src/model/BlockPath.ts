interface ProgramBlockPathStep {
  type: "Program";
  rowIndex: number;
}

interface OperatorBlockPathStep {
  type: "Operator";
  step: "operand1" | "operand2";
}

type BlockPathStep = OperatorBlockPathStep | ProgramBlockPathStep;

export type BlockPath = BlockPathStep[];
