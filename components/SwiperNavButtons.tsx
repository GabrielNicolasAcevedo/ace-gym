"use client"

import { useSwiper } from "swiper/react"
import { PiCaretLeftBold, PiCaretRightBold } from "react-icons/pi"


type SwiperNavButtonsProps = {
    containerStyles: string,
    btnStyles: string,
    iconStyles: string
}

const SwiperNavButtons = ({ containerStyles, btnStyles, iconStyles}: SwiperNavButtonsProps) => {

    const swiper = useSwiper()

  return (
    <div className={`${containerStyles}`}>
        <button 
        onClick={() => swiper.slidePrev()}
        className={`${btnStyles}`}>
            <PiCaretLeftBold className={`${iconStyles}`} />
        </button>
        <button 
        onClick={() => swiper.slideNext()}
        className={`${btnStyles}`}>
            <PiCaretRightBold className={`${iconStyles}`} />
        </button>
    </div>
  )
}

export default SwiperNavButtons