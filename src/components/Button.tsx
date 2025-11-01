import React from "react";
import BtnProps from "../types/BtnProps";

const Btncom: React.FC<BtnProps> = ({ btnTp, btnFunc, btnTxt, stl }) => {
  return (
    <div>
      <button type={btnTp} className={stl} onClick={btnFunc}>
        {btnTxt}
      </button>
    </div>
  );
};

export default Btncom;
