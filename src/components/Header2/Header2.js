import React from 'react'
import './Header2.css'
import { FaBars } from "react-icons/fa6";

const Header2 = () => {
  return (
    <div>
        <div className='panel'>
            <div className='panel-all'>
               <FaBars className='bars'/>
               All
            </div>

            <div className='panel-ops'>
                <p>Amazon Haul</p>
                <p>Early Prime Deals</p>
                <p>Medical Care</p>
                <p>Luxury Stores</p>
                <p>Best Sellers</p>
                <p>New Releases</p>
                <p>Amazon Basics</p>
                <p>Groceries</p>
            </div>

            <div className='panel-deals'>
                Shop deals in Electronics
            </div>
        </div>
    </div>
  )
}

export default Header2