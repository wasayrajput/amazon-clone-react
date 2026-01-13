import React, {useState} from 'react'
import './Header.css'
import logo from './logo.png'
import { FaLocationDot } from "react-icons/fa6";
import { FaSearch } from "react-icons/fa";
import { IoCartSharp } from "react-icons/io5";
import { Link } from 'react-router-dom';



const Header = () => {
  
  return (
    <div>
      <header>
        <div className='navbar'>
         <div className='nav-logo'>
          <div className='logo border'>
            <img src={logo} alt='logo'></img>
            
          </div>
         </div>
         
         <div className='nav-address border'>
          <p className='add-first'>Deliver to</p>
          <div className='add-icon'>
            <FaLocationDot />
            <p className='add-second'>Pakistan</p>
          </div>
        </div>

        <div class="nav-search">
              <select class="search-select">
                <option>All</option>
              </select>
          <input placeholder='Search Amazon' className='search-input'></input>
             <div className='search-icon'>
                  <FaSearch />
             </div>

        </div>

        <Link to='/login' className='link'><div className='nav-signin border'>
          <p><span>Hello, sign in</span></p>
          <p className='nav-second'>Account & Lists</p>
        </div></Link>

        <div className='nav-return border'>
          <p><span>Returns</span></p>
          <p class="nav-second">& Orders</p>
        </div>

        <div className='nav-cart border'>
          <div className='cart-sharp'>
                <IoCartSharp />
          </div>
                Cart
        </div>

        </div>
      </header>
    </div>
  )
}

export default Header