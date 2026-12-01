import type { Value } from "./model/Value";
import "./ValueView.css";

export function ValueView({ value }: { value: Value }) {
  switch (value.type) {
    case "Number":
      return <div className="value">{value.num}</div>;
    case "Boolean":
      return <div className="value">{value.bool ? "true" : "false"}</div>;
  }
}
