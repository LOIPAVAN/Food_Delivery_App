
import "./Login.css"
import { assets } from '../../assets/assets'
import React, { useState } from 'react'

const Login = ({setshowlogin}) => {
  const [currentstate,setcurrentstate] = useState("Login")
  return (
    <div className='Login_Popup'>
        <form className='Login_Form'>
            <div className="Login_Popup_Title">
              <h2>{currentstate}</h2>
              <img onClick={()=>setshowlogin(false)} src={assets.cross_icon} alt="" />
            </div>
            <div className="login_Input">
              {currentstate === "Login"?<></>:<input type="text" placeholder="Your Name" required />}
              <input type="email" placeholder="Your Email" required />
              <input type="password" placeholder="Your Password" required />
            </div>
            <button>{currentstate === "SignUp" ? "Create Account" : "Login"  }</button>
 <div className="login_popup_condition">
  <input type="checkbox" required />
  <p>I agree to the terms & conditions</p>
 </div>
 {currentstate === "Login"
 ? <p>Create a New Account? <span onClick={()=>setcurrentstate("SignUp")}>Click Here</span></p>
 : <p>Already Have An Account? <span onClick={()=>setcurrentstate("Login")}>Login Here</span></p>}
         </form>
    </div>
  )
}

export default Login