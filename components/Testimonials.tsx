"use client"

import Image from "next/image"
import { FaQuoteLeft } from "react-icons/fa6"
import { motion } from "motion/react"
import { fadeIn } from "@/lib/variants"

// Swiper components & style
import { Swiper, SwiperSlide } from "swiper/react"
import { Pagination } from "swiper/modules"
import "swiper/css"
import "swiper/css/pagination"

// Testimonial Data
const testimonialData = [
  {
    img: "/assets/img/testimonial/lucy.jpg",
    message:
      "Empecé sin haber pisado nunca un gimnasio y los profes me acompañaron desde el primer día. Hoy entrenar es mi cable a tierra.",
    name: "Lucía Hernández",
  },
  {
    img: "/assets/img/testimonial/michael.jpg",
    message:
      "Excelente ambiente y máquinas de primera. En tres meses gané fuerza, mejoré mi postura y bajé 8 kilos sin pasar hambre.",
    name: "Martín Pereyra",
  },
  {
    img: "/assets/img/testimonial/maria.jpg",
    message:
      "Las clases de funcional y cardio son súper dinámicas. Siempre hay buena onda y te motivan a dar un poco más en cada rutina.",
    name: "María Belén Sosa",
  },
  {
    img: "/assets/img/testimonial/lucy.jpg",
    message:
      "Lo que más valoro es que los entrenadores están atentos a la técnica para que no te lesiones. Súper recomendable.",
    name: "Camila Ferreyra",
  },
  {
    img: "/assets/img/testimonial/michael.jpg",
    message:
      "Horarios amplios, vestuarios impecables y cuotas accesibles. Puedo venir antes o después del laburo sin problemas.",
    name: "Nicolás Quiroga",
  },
  {
    img: "/assets/img/testimonial/maria.jpg",
    message:
      "Probé varios gimnasios en el barrio y me quedo con este por lejos. Te arman el plan según tus objetivos.",
    name: "Valentina Gómez",
  },
];

const Testimonials = () => {
  return (
    <section
      id="testimonial"
      className='py-12 xl:py-28'
    >
      <div className="site-container">
        <motion.h2
          variants={fadeIn("up", 0.4)}
          initial="hidden"
          whileInView={"show"}
          viewport={{ once: false, amount: 0.2 }}
          className="h2 text-center mb-8">
          Nuestros testimonios
        </motion.h2>
        
        <motion.div
          variants={fadeIn("up", 0.6)}
          initial="hidden"
          whileInView={"show"}
          viewport={{ once: false, amount: 0.2 }}
        >
          <Swiper
            slidesPerView={1}
            spaceBetween={30}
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
            className="min-h-[320px]"
          >
            {testimonialData.map((person, index) => (
              <SwiperSlide
                key={index}
                className="h-full"
              >
                <div className="flex flex-col justify-center items-center gap-6 text-center h-full">
                  <Image
                    src={person.img}
                    width={90}
                    height={90}
                    alt=""
                    className="rounded-full border-2 border-accent"
                  />
                  <div className="flex flex-col justify-center items-center">
                    <FaQuoteLeft className="text-2xl text-gray-300" />
                    <p className="max-w-[380px] mb-4 ">{person.message}</p>
                    <span className="text-2xl text-accent">{person.name}</span>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials