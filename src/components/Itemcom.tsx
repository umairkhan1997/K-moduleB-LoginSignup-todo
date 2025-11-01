import React from "react";
import Btncom from "./Button";
import btnStl from "../assets/css/Button.module.css";
import ItemProps from "../types/ItemsProps";

const Itemcom: React.FC<ItemProps> = ({
  item,
  id,
  index,
  remTodo,
  isCompleted,
  itemSts,
}) => {
  const completedStyle: React.CSSProperties = {
    textDecoration: "line-through",
    display: "flex",
    textAlign: "center",
    justifyContent: "center",
  };

  const styless: React.CSSProperties = {
    display: "flex",
    textAlign: "center",
    justifyContent: "center",
  };
  return (
    <div>
      <p style={itemSts ? completedStyle : styless} key={id}>
        <span>{id + 1}</span> <span>{item}</span>{" "}
        <Btncom
          btnTp="submit"
          stl={btnStl["delete-btn"]}
          btnFunc={() => remTodo(id)}
          btnTxt="Remove Todo"
        />
        <Btncom
          btnTp="submit"
          stl={btnStl["comp-btn"]}
          btnFunc={() => isCompleted(id)}
          btnTxt="Completed todo"
        />
      </p>
    </div>
  );
};

export default Itemcom;
