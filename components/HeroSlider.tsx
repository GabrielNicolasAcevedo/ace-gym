"use client"

// import Swiper component
import { Swiper, SwiperSlide } from "swiper/react"
import type { Swiper as SwiperType } from "swiper"

// import swiper styles
import 'swiper/css'
import 'swiper/css/navigation'

// Components
import CustomButton from "./CustomButton"
import SwiperNavButtons from "./SwiperNavButtons"

import { motion } from "motion/react"
import { fadeIn } from "@/lib/variants"
import { useState } from "react"

const HeroSlider = () => {

    const [activeSlide, setActiveSlide] = useState(0);

    const handleSlideChange = (swiper: SwiperType) => {
        setActiveSlide(swiper.activeIndex)
    }

    return (
        <Swiper 
        className="h-full relative"
        onSlideChange={handleSlideChange}>
            <SwiperSlide>
                <div className="h-full flex justify-end items-center">
                    <div className="flex flex-col items-center lg:items-start lg:max-w-[700px]">
                        <motion.h1
                        key={`heading-${activeSlide}`}
                            variants={fadeIn('up', 0.4)}
                            initial="hidden"
                            animate="show"
                            className="h1 text-center lg:text-left mb-2">
                            tu <span className="text-accent-light">mejor version</span> empieza<span className="text-accent-light"> hoy</span>
                        </motion.h1>
                        <motion.p
                            key={`paragraph-${activeSlide}`}
                            variants={fadeIn("up", 0.6)}
                            initial="hidden"
                            animate="show"
                            className="text-white text-lg italic text-center xl:text-left mb-4"
                        >
                            No importa dónde estés hoy. Lo importante es dar el primer paso. Empezá a entrenar, superá tus propios límites y construí hábitos que te hagan sentir mejor.
                         </motion.p>
                        <motion.div
                            key={`button-${activeSlide}`}
                            variants={fadeIn("up", 0.8)}
                            initial="hidden"
                            animate="show"
                        >
                            <CustomButton
                                text="Empezá a entrenar"
                                containerStyles="text-white btn w-[192px] h-[62px]"
                            />
                        </motion.div>
                    </div>
                </div>
            </SwiperSlide>

            <SwiperSlide>
                <div className="h-full flex justify-end items-center">
                    <div className="flex flex-col items-center lg:items-start lg:max-w-[700px]">
                        <motion.h1
                        key={`heading-${activeSlide}`}
                            variants={fadeIn('up', 0.4)}
                            initial="hidden"
                            animate="show"
                            className="h1 text-center lg:text-left mb-2 gap-2">
                            supera tus<span className="text-accent-light"> limites</span>
                        </motion.h1>
                        <motion.p
                            key={`paragraph-${activeSlide}`}
                            variants={fadeIn("up", 0.6)}
                            initial="hidden"
                            animate="show"
                            className="text-white italic text-center xl:text-left mb-4"
                        >
                            Construí fuerza, ganá confianza y convertí cada entrenamiento en un paso hacia tus objetivos. Tu progreso empieza con una decisión.
                         </motion.p>
                        <motion.div
                            key={`button-${activeSlide}`}
                            variants={fadeIn("up", 0.8)}
                            initial="hidden"
                            animate="show"
                        >
                            <CustomButton
                                text="Descubrí nuestras clases"
                                containerStyles="text-white btn w-[192px] h-[62px]"
                            />
                        </motion.div>
                    </div>
                </div>
            </SwiperSlide>


            <SwiperNavButtons
                containerStyles="absolute bottom-0 lg:bottom-0 right-0 h-[130px] w-full lg:w-[700px] z-50 flex justify-center lg:justify-start gap-1"
                iconStyles="text-2xl"
                btnStyles="border border-accent text-white w-[56px] h-[56px] flex justify-center items-center hover:bg-accent transition-all duration-300 rounded-lg "
            />

        </Swiper>
    )
}

export default HeroSlider