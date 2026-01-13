import React, { useEffect, useState } from 'react'
import './Hero.css'
import banner3 from './banner3.jpg'
import banner4 from './banner4.jpg'
import banner5 from './banner5.jpg'
import banner6 from './banner6.jpg'
import banner7 from './banner7.png'
import banner8 from './banner8.jpg'
import banner9 from './banner9.jpg'
import banner10 from './banner10.jpg'
import banner11 from './banner11.jpg'

const banners = [banner3, banner4, banner5, banner6, banner7, banner8, banner9, banner10, banner11];


const Hero = (props) => {

    // const heroStyle = {
    //     '--hero-image': `url(${props.heroimg})`
    // };
    let finalBannerUrl;
    const [currentIndex, setCurrentIndex] = useState(0);

    const shouldamimate = props.isSlider;

    useEffect(() => {
      if(!shouldamimate) {
        return;
      }
      const intervalId = setInterval(() => {
        setCurrentIndex(prevIndex => (prevIndex + 1) % banners.length);
      }, 3000);

      return () => 
        clearInterval(intervalId);
    }, [shouldamimate]);

    if(shouldamimate) {
      finalBannerUrl = banners[currentIndex];
    }
    else{
      finalBannerUrl = props.heroimg;
    }



     const heroStyle = {
         backgroundImage: `url(${finalBannerUrl})`
     };

  return (
    <div>
        <div className='hero-section' style={heroStyle}>
           
        </div>
    </div>
  )
}

export default Hero