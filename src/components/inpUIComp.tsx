import React from "react";
import inpUiCss from "../assets/css/InpUi.module.css";
import InpUIProps from "../types/InpUiProps";

const InpUIComp: React.FC<InpUIProps> = ({
  lblTxt,
  inpType,
  inpVal,
  setInp,
}) => {
  return (
    <div className={inpUiCss["txt_field"]}>
      <input
        className={inpUiCss["inputStl"]}
        type={inpType}
        value={inpVal}
        required={true}
        onChange={(e) => setInp(e.target.value)}
      />
      <span></span>
      <label>{lblTxt}</label>
    </div>
  );
};

export default InpUIComp;
