"use client"

import { MdClose } from "react-icons/md"
import { FaCheck } from "react-icons/fa"
import CustomButton from "./CustomButton"

// Swiper components & style
import { Swiper, SwiperSlide } from "swiper/react"
import { Pagination } from "swiper/modules"
import "swiper/css"
import "swiper/css/pagination"

const membershipData = [
    {
        title: "Plan Inicial",
        price: "28.000",
        benefits: [
            { icon: FaCheck, text: "Acceso libre a sala de musculación" },
            { icon: FaCheck, text: "Rutina inicial armada por nuestros profes" },
            { icon: FaCheck, text: "Vestuarios y lockers sin cargo" },
            { icon: MdClose, text: "Clases grupales (CrossFit, Boxeo y Funcional)" },
            { icon: MdClose, text: "Evaluación física y seguimiento mensual" },
            { icon: MdClose, text: "Acceso a todas las sedes" },
        ],
    },
    {
        title: "Plan Full",
        price: "38.000",
        featured: true,
        benefits: [
            { icon: FaCheck, text: "Acceso libre a sala de musculación" },
            { icon: FaCheck, text: "Rutina personalizada actualizada cada mes" },
            { icon: FaCheck, text: "Vestuarios y lockers sin cargo" },
            { icon: FaCheck, text: "Clases grupales ilimitadas" },
            { icon: FaCheck, text: "Evaluación física y seguimiento mensual" },
            { icon: MdClose, text: "Acceso a todas las sedes" },
        ],
    },
    {
        title: "Pase Libre Pro",
        price: "49.000",
        benefits: [
            { icon: FaCheck, text: "Acceso libre a sala de musculación" },
            { icon: FaCheck, text: "Planificación 1 a 1 con entrenador" },
            { icon: FaCheck, text: "Vestuarios y lockers sin cargo" },
            { icon: FaCheck, text: "Clases grupales ilimitadas" },
            { icon: FaCheck, text: "Evaluación física y control nutricional" },
            { icon: FaCheck, text: "Acceso libre a todas las sedes" },
        ],
    },
];

const MembershipSlider = () => {
    return (
        <Swiper
            slidesPerView={1}
            modules={[Pagination]}
            pagination={{ clickable: true }}
            breakpoints={{
                768: {
                    slidesPerView: 2,
                    spaceBetween: 30,
                },
                1024: {
                    slidesPerView: 3,
                    spaceBetween: 30,
                },
            }}
            className="min-h-[680px]"
        >
            {membershipData.map((item) => (
                <SwiperSlide key={item.title}>
                    <div
                        className={`border ${item.featured
                            ? "border-accent bg-primary/90"
                            : "border-accent/50 bg-primary/75"
                            } hover:bg-primary/95 transition-all duration-300 w-full max-w-sm xl:max-w-none mx-auto rounded-lg overflow-hidden `}
                    >
                        {/** Card Header */}
                        <div className="py-5 px-[30px] lg:px-[40px] border-b border-accent/40 flex items-center justify-center gap-2">
                            <h4 className="h4 text-white">{item.title}</h4>
                            {item.featured && (
                                <span className="text-xs uppercase tracking-wider bg-accent px-3 py-1 rounded-full font-semibold text-white whitespace-nowrap shrink-0 " >
                                    Más elegido
                                </span>
                            )}
                        </div>

                        {/** Benefits & Prices */}
                        <div className="py-[30px] px-[30px] lg:px-[40px] ">
                            <ul className="flex flex-col gap-5 mb-7">
                                {item.benefits.map((benefit, index) => (
                                    <li key={index}
                                        className="flex items-start gap-3 text-white">
                                        <benefit.icon
                                            className={`text-xl shrink-0 mt-0.5 ${benefit.icon === FaCheck
                                                ? "text-accent-light"
                                                : "text-text-muted"
                                                }`}
                                        />
                                        <span className={benefit.icon === MdClose ? "text-text-muted" : ""} >
                                            {benefit.text}
                                        </span>
                                    </li>
                                ))}
                            </ul>

                            {/** Price */}
                            <p className="text-accent-light mb-8 flex gap-1 items-baseline">
                                <span className="text-2xl font-bold">$</span>
                                <strong className="text-5xl font-oswald text-white">
                                    {item.price}
                                </strong>
                                <span className="text-sm text-text-muted ml-1">/mes</span>
                            </p>

                            {/** CTA */}
                            <CustomButton
                            text="Elegir un plan"
                            containerStyles="w-[196px] h-[62px] text-white font-bold "
                            />
                        </div>
                    </div>

                </SwiperSlide>
            ))}

        </Swiper>
    )
}

export default MembershipSlider