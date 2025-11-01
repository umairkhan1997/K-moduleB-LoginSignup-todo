interface BtnProps {
  btnFunc: () => void;
  btnTxt: string;
  stl?: string;
  btnTp: "submit" | "reset" | "button";
}

export default BtnProps;
