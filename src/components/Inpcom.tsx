import React from "react";
import InpProps from "../types/InpProps";

const Inpcom: React.FC<InpProps> = ({
  className,
  inpType,
  setInp,
  val,
  required,
}) => {
  return (
    <input
      className={className}
      type={inpType}
      value={val}
      required={required}
      onChange={(e) => setInp(e.target.value)}
    />
  );
};

export default Inpcom;
