import Navbar from "./components/navbar/Navbar";
import { Route, Routes } from "react-router-dom";
import React, { useState } from "react";

import Home from "./Home/Home";
import Cart from "./Cart/Cart";
import PlaceOrder from "./PlaceOrder/PlaceOrder";
import Footer from "./components/footer/Footer";
import Login from "./components/LoginPopup/Login";

function App() {
  const [showlogin,setshowlogin] = useState(false)

  return (
    <div className="app_layout">
      {showlogin && <Login setshowlogin={setshowlogin}/>}

      <div className="container">
        <Navbar setshowlogin={setshowlogin} />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/order" element={<PlaceOrder />} />
        </Routes>
      </div>

      <Footer />
    </div>
  );
}

export default App;
