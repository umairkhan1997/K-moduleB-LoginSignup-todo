import React, { useState } from "react";
import InpUIComp from "../components/inpUIComp";
import LoginCss from "../assets/css/Login.module.css";
import Btncom from "../components/Button";

const Login = () => {
  let [email, setEmail] = useState("");
  let [pass, setPass] = useState("");
  console.log("email", email);
  console.log("pass", pass);

  const lgnFunc=()=>{

  }

  return (
    <div className={LoginCss["mainDiv"]}>
      <div className={LoginCss["center"]}>
        <h1>Login</h1>
        <form>
          <InpUIComp
            lblTxt="Username"
            inpType="text"
            inpVal={email}
            setInp={setEmail}
          />
          <InpUIComp
            lblTxt="Password"
            inpType="password"
            inpVal={pass}
            setInp={setPass}
          />
          <div className={LoginCss["pass"]}>Forget Password?</div>
          <Btncom btnTp="submit" btnFunc={lgnFunc} btnTxt="Login" stl={LoginCss['lgnBtn']}/>
        </form>
      </div>
    </div>
  );
};

export default Login;
