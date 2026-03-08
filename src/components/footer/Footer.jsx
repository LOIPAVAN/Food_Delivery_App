import React from 'react'
import "./Footer.css"
import { assets } from '../../assets/assets'

function Footer() {
  return (
    <div className='footer' id="footer">
        <div className='footer_content'>
            <div className='footer_content_left'>
               <img src={assets.logo} alt="" />
               <p>Foodie is a food delivery app that allows you to order food from your favorite restaurants and have it delivered to your doorstep. With a wide variety of cuisines to choose from, Foodie makes it easy to satisfy your cravings and enjoy delicious meals without leaving your home.</p>
            <div className='footer_social_icons'>
                <img src={assets.facebook_icon} alt="" />
                <img src={assets.twitter_icon} alt="" />
                <img src={assets.linkedin_icon} alt="" />  
            </div>
            </div>
            <div className='footer_content_center'>
                <h2>Company</h2>
                <ul>
                    <li>Home</li>
                    <li>About us</li>
                    <li>delivery</li>
                    <li>Privacy policy</li>
                </ul>

            </div>

            <div className='footer_content_right'>
                <h2>GET IN TOUCH</h2>
                <ul>
                    <li>+1-222-245-566</li>
                    <li>contact@foodie.com</li>
                </ul>

            </div>
    </div>
    <hr/>
    <p className="footer-copyright">CopyRight 2024 @ tomato.com - All Right Reserved</p>
    </div>
  )
}

export default Footer