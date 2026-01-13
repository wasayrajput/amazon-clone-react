import React from 'react'
import './Shop2.css'
import { Link } from "react-router-dom";

// import box1 from './images/1box1.jpg'
// import box2 from './images/2box1.jpg'
// import box3 from './images/3box1.jpg'
// import box4 from './images/4box1.jpg'
// import box5 from './images/5box1.jpg'
// import box6 from './images/6box1.jpg'
// import box7 from './images/7box1.jpg'
// import box8 from './images/8box1.jpg'
// import box9 from './images/9box1.jpg'
// import box10 from './images/10box1.jpg'
// import box11 from './images/11box1.jpg'
// import box12 from './images/12box1.jpg'
// import box13 from './images/13box1.jpg'
// import box14 from './images/14box1.jpg'
// import box15 from './images/15box1.jpg'
// import box16 from './images/16box1.jpg'

const Shop2 = (props) => {
  return (
    <div>
        <div className='shop-section'>
            <div className='box1 box'>
                <div className='box-content'>
                    <h2>{props.h2Box31}</h2>
                    <div className='box-img'>
                    <img src={props.image31} alt=''></img>
                    </div>
                    <Link to='/GamingAccessories/GamingMouse'>See Details</Link>
                </div>
            </div>

            <div className='box2 box'>
                <div className='box-content'>
                    <h2>{props.h2box32}</h2>
                    <div className='box-img'>
                    <img src={props.image32} alt=''></img>
                    </div>
                    <Link to='/GamingAccessories/GamingKeyboard'>See Details</Link>
                </div>
            </div>

            <div className='box3 box'>
                <div className='box-content'>
                    <h2>{props.h2box33}</h2>
                    <div className='box-img'>
                    <img src={props.image33} alt=''></img>
                    </div>
                    <Link to='/GamingAccessories/GamingHeadset'>See Deails</Link>
                </div>
            </div>

            <div className='box4 box'>
                <div className='box-content'>
                    <h2>{props.h2box34}</h2>
                    <div className='box-img'>
                    <img src={props.image34} alt=''></img>
                    </div>
                    <Link to='/GamingAccessories/Controller'>See Deails</Link>
                </div>
            </div>

            <div className='box5 box'>
                <div className='box-content'>
                    <h2>{props.h2box35}</h2>
                    <div className='box-img'>
                    <img src={props.image35} alt=''></img>
                    </div>
                    <Link to='/GamingAccessories/Gaming Chair'>See Deails</Link>
                </div>
            </div>
            <div className='box6 box'>
                <div className='box-content'>
                    <h2>{props.h2box36}</h2>
                    <div className='box-img'>
                    <img src={props.image36} alt=''></img>
                    </div>
                    <Link to='/GamingAccessories/Monitor'>See Deails</Link>
                </div>
            </div>
            <div className='box7 box'>
                <div className='box-content'>
                    <h2>{props.h2box37}</h2>
                    <div className='box-img'>
                    <img src={props.image37} alt=''></img>
                    </div>
                    <Link to='/GamingAccessories/'>See Deails</Link>
                </div>
            </div>
            <div className='box8 box'>
                <div className='box-content'>
                    <h2>{props.h2box38}</h2>
                    <div className='box-img'>
                    <img src={props.image38} alt=''></img>
                    </div>
                    <Link to='/'>See Deails</Link>
                </div>
            </div>
            <div className='box9 box'>
                <div className='box-content'>
                    <h2>{props.h2box39}</h2>
                    <div className='box-img'>
                    <img src={props.image39} alt=''></img>
                    </div>
                    <Link to='/'>See Deails</Link>
                </div>
            </div>
            <div className='box10 box'>
                <div className='box-content'>
                    <h2>{props.h2box310}</h2>
                    <div className='box-img'>
                    <img src={props.image310} alt=''></img>
                    </div>
                    <Link to='/'>See Deails</Link>
                </div>
            </div>
            <div className='box11 box'>
                <div className='box-content'>
                    <h2>{props.h2box311}</h2>
                    <div className='box-img'>
                    <img src={props.image311} alt=''></img>
                    </div>
                    <Link to='/'>See Deails</Link>
                </div>
            </div>
            <div className='box12 box'>
                <div className='box-content'>
                    <h2>{props.h2box312}</h2>
                    <div className='box-img'>
                    <img src={props.image312} alt=''></img>
                    </div>
                    <Link to='/'>See Deails</Link>
                </div>
            </div>
            <div className='box13 box'>
                <div className='box-content'>
                    <h2>{props.h2box313}</h2>
                    <div className='box-img'>
                    <img src={props.image313} alt=''></img>
                    </div>
                    <Link to='/'>See Deails</Link>
                </div>
            </div>
            <div className='box14 box'>
                <div className='box-content'>
                    <h2>{props.h2box314}</h2>
                    <div className='box-img'>
                    <img src={props.image314} alt=''></img>
                    </div>
                    <Link to='/'>See Deails</Link>
                </div>
            </div>
            <div className='box15 box'>
                <div className='box-content'>
                    <h2>{props.h2box315}</h2>
                    <div className='box-img'>
                    <img src={props.image315} alt=''></img>
                    </div>
                    <Link to='/'>See Deails</Link>
                </div>
            </div>
            <div className='box16 box'>
                <div className='box-content'>
                    <h2>{props.h2box316}</h2>
                    <div className='box-img'>
                    <img src={props.image316} alt=''></img>
                    </div>
                    <Link to='/'>See Deails</Link>
                </div>
            </div>
        </div>    
    </div>
  )
}

export default Shop2