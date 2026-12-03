import {
  OP_DIV,
  OP_EQ,
  OP_MINUS,
  OP_MOD,
  OP_NEQ,
  OP_PLUS,
  OP_TIMES,
} from "./model/Block";
import "./BlockMenu.css";

export function BlockMenu() {
  return (
    <div className="block-menu">
      <div draggable className="block-menu-item">
        123
      </div>
      <div draggable className="block-menu-item">
        {OP_PLUS}
      </div>
      <div draggable className="block-menu-item">
        {OP_MINUS}
      </div>
      <div draggable className="block-menu-item">
        {OP_TIMES}
      </div>
      <div draggable className="block-menu-item">
        {OP_DIV}
      </div>
      <div draggable className="block-menu-item">
        {OP_MOD}
      </div>
      <div draggable className="block-menu-item">
        {OP_EQ}
      </div>
      <div draggable className="block-menu-item">
        {OP_NEQ}
      </div>
    </div>
  );
}
