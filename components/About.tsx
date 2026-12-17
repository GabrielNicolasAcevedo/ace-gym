"use client"

import { aboutCards } from "./AboutInfo";


import { motion } from "motion/react"
import { fadeIn } from "@/lib/variants"
import Achievements from "./Achievements";

const About = () => {
  return (
    <section
      id="about"
      className='pt-8 pb-14 lg:pt-16 lg:pb-28'
    >
      <div className="site-container">
        <div className="flex flex-col items-center gap-2 mb-8">
          <motion.h2
            variants={fadeIn('up', 0.4)}
            initial="hidden"
            whileInView={"show"}
            viewport={{ once: true, amount: 0.2 }}
            className="h2 text-center">
            Sobre Nosotros
          </motion.h2>
          <motion.p
            variants={fadeIn("up", 0.4)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: false, amount: 0.2 }}
            className="max-w-[600px] mx-auto text-center text-xl"
          >
            Somos un espacio pensado para que entrenes cómodo, motivado y con el acompañamiento que necesitás para superar tus propios límites día a día.
          </motion.p>
        </div>
        {/** Featured Items - About Cards */}
        <motion.div
          variants={fadeIn("up", 0.8)}
          initial="hidden"
          whileInView={"show"}
          viewport={{ once: false, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mb-16">
          {aboutCards.map((card, index) => (
            <div
              key={card.title}
              className="flex flex-col justify-center items-center gap-4 border border-gray-200 p-10 rounded-sm text-lg"
            >
              <div className="text-4xl bg-primary-100 text-white w-[80px]
              h-[80px] rounded-full flex items-center justify-center ">{card.icon}</div>
              <div className="flex flex-col justify-center items-center gap-2 text-center">
                <h4 className="h4 text-accent">{card.title}</h4>
                <p className="max-w-[600px] mx-auto text-center ">{card.subtitle}</p>
              </div>
            </div>
          ))}
        </motion.div>
        {/** Achievements */}
        <div>
          <Achievements />
        </div>
      </div>
    </section>
  )
}

export default About