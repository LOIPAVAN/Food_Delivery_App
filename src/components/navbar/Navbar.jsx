import React, { useState,useContext} from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";
import { assets } from "../../assets/assets";
import { Store_Context } from "../../context/Store_Context";

const Navbar = ({setshowlogin}) => {
  const [menu,setmenu] = useState("menu");
  const {get_Total_Cart_Amount} = useContext(Store_Context);
  return (
    <div className="Navbar">
     <Link to="/"><img src={assets.logo} alt="" className="logo" /></Link>

      <ul className="navbar-menu">
        <Link to= "/" onClick={()=>setmenu("home")} className={menu==="home"?"active":""}>Home</Link>
        <a href= "#explore_menu" onClick={()=>setmenu("menu")} className={menu==="menu"?"active":""}>Menu</a>
        <a href="#app_download" onClick={()=>setmenu("Mobile-App")} className={menu==="Mobile-App"?"active":""}>Mobile-App</a>
        <a href="#footer" onClick={()=>setmenu ("contact_us")} className={menu==="contact_us"?"active":""}>Contact us</a>
      </ul>

      <div className="navbar-right">
        <img src={assets.search_icon} alt="" />
        <div className="navbar-search-icon">
         <Link to="/cart"><img src={assets.basket_icon} alt="" /></Link>
          <div className={get_Total_Cart_Amount()===0 ? "" : "dot"}></div>
        </div>

        <button onClick={() =>setshowlogin(true)}>Sign in</button>
      </div>
    </div>
  );
}

export default Navbar;
