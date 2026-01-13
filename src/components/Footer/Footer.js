import React from 'react'
import './Footer.css'
import logo from './logo.png'
import { Link } from 'react-router-dom';

const Footer = () => {

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

  return (
    <div>
        <footer>
            <div className='foot-panel1'>
                <Link to="#" className='wscroll' onClick={scrollToTop}>Back to top</Link>
            </div>

            <div className='foot-panel2'>
                <ul>
                    <p>Get to Know Us</p>
                    <a>Careers</a>
                    <a>Amazon Newsletter</a>
                    <a>About Amazon</a>
                    <a>Accessibility</a>
                    <a>Sustainability</a>
                    <a>Press Center</a>
                    <a>Investor Relations</a>
                    <a>Amazon Devices</a>
                    <a>Amazon Science</a>
                </ul>
                <ul>
                    <p>Make Money with Us</p>                        
                    <a>Sell on Amazon</a>
                    <a>Sell apps on Amazon</a>
                    <a>Supply to Amazon</a>
                    <a>Protect & Build Your Brand</a>
                    <a>Become an Affiliate</a>
                    <a>Become a Delivery Driver</a>
                    <a>Start a Package Delivery Business</a>
                    <a>Advertise Your Products</a>
                    <a>Self-Publish with Us</a>
                    <a>Become an Amazon Hub Partner</a>
                    <a>See More ways Make Money</a>
                </ul>
                <ul>
                    <p>Amazon Payment Products</p>
                    <a>Amazon Vise</a>
                    <a>Amazon Store Card</a>
                    <a>Amazon Secured Card</a>
                    <a>Amazon Business Card</a>
                    <a>Shop with Points</a>
                    <a>Credit Card Marketplace</a>
                    <a>Reload Your Balance</a>
                    <a>Gift Card</a>
                    <a>Amazon Currency Converter</a>
                </ul>
                <ul>
                    <p>Let Us Help You</p>
                    <a>Your Account</a>
                    <a>Your Orders</a>
                    <a>Shipping Rates & Policies</a>
                    <a>Amazon Prime</a>
                    <a>Returns & Replacements</a>
                    <a>Manage Your Content and Devices</a>
                    <a>Recalls and Product Safety Alerts</a>
                    <a>Registry & Gift List</a>
                    <a>Help</a>
                </ul>
            </div>

        <div className='foot-panel3'>
            <div className='logo'>
                <img src={logo} alt='logo'></img>
            </div>
        </div>

        <div className='foot-panel4'>
            <div className='pages'>
                 <a>Conditions of Use </a>
                 <a>Privacy Notice </a>
                 <a>Your Ads Privacy Choices</a>
            </div>

            <div className='copyright'>
                © 1996-2025, Amazon.com, Inc. or its affiliates
            </div>

        </div>
        </footer>
    </div>
  )
}

export default Footer