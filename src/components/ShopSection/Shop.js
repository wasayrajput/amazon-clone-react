import React from 'react'
import './Shop.css'
import { Link } from 'react-router-dom'



const Shop = (props) => {

    const bannerStyle = {
    '--banner-image': `url(${props.bannerImage})`
}

  return (
    <div>
        <div className='shop-section'>
            <div className='box1 box'>
                <div className='box-content'>
                    <h2>{props.h2Box1}</h2>
                    <div className='box-img'>
                    <img src={props.image1} alt=''></img>
                    </div>
                    <Link className='link' to={props.link1}>See more</Link>
                </div>
            </div>

            <div className='box2 box'>
                <div className='box-content'>
                    <h2>{props.h2Box2}</h2>
                    <div className='box-img'>
                    <img src={props.image2} alt=''></img>
                    </div>
                    <Link className='link' to={props.link2}>See more</Link>
                </div>
            </div>

            <div className='box3 box'>
                <div className='box-content'>
                    <h2>{props.h2Box3}</h2>
                    <div className='box-img'>
                    <img src={props.image3} alt=''></img>
                    </div>
                    <Link className='link' to={props.link3}>See more</Link>
                </div>
            </div>

            <div className='box4 box'>
                <div className='box-content'>
                    <h2>{props.h2Box4}</h2>
                    <div className='box-img'>
                    <img src={props.image4} alt=''></img>
                    </div>
                    <Link className='link' to={props.link4}>See more</Link>
                </div>
            </div>

        <section id='banner' className='section-m1' style={bannerStyle}>
    </section>
        </div>
    </div>
  )
}

export default Shop