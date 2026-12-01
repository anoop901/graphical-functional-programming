interface NumberValue {
  type: "Number";
  num: number;
}

interface BooleanValue {
  type: "Boolean";
  bool: boolean;
}

export type Value = NumberValue | BooleanValue;

export type ValueType = Value["type"];
