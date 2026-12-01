interface NumberValue {
  type: "Number";
  num: number;
}

interface BooleanValue {
  type: "Boolean";
  bool: number;
}

export type Value = NumberValue | BooleanValue;
