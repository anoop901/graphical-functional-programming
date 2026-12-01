import type { Block } from "./Block";

interface ProgramRow {
  name?: string;
  block: Block;
}

export interface Program {
  rows: ProgramRow[];
}
