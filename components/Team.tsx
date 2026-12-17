"use client"

import Image from "next/image"
import Link from "next/link"
import CustomButton from "./CustomButton"


import { motion } from "motion/react"
import { fadeIn } from "@/lib/variants"
import { trainerData } from "./ClassInfo"



const Team = () => {
  return (
    <section
      id="team"
      className='py-12 xl:min-h-[110vh] ' >
      <div className="site-container h-full flex flex-col items-center justify-center">
        <motion.h2
          variants={fadeIn("down", 0.2)}
          initial="hidden"
          whileInView={"show"}
          viewport={{ once: false, amount: 0.2 }}
          className="h2 text-center mb-6">
          Nuestros Entrenadores
        </motion.h2>

        {/** Trainers grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-12 mb-12">
          {trainerData.map((trainer) => (
            <motion.div
              variants={fadeIn("down", 0.4)}
              initial="hidden"
              whileInView={"show"}
              viewport={{ once: false, amount: 0.2 }}
              key={trainer.name}
              className="flex flex-col items-center text-center">
              {/** Image */}
              <div
                className="relative w-[320px] h-[360px] mx-auto mb-4 hover:-translate-y-2 transition-transform duration-300">
                <Image
                  src={trainer.image}
                  fill
                  alt=""
                  className="relative object-cover rounded-xl  "
                />
              </div>

              {/** Name */}
              <motion.h4
                variants={fadeIn("down", 0.4)}
                initial="hidden"
                whileInView={"show"}
                viewport={{ once: false, amount: 0.2 }}
                className="h4 mb-2">{trainer.name}</motion.h4>

              {/** Role */}
              <motion.p
                variants={fadeIn("down", 0.6)}
                initial="hidden"
                whileInView={"show"}
                viewport={{ once: false, amount: 0.2 }}
                className="uppercase text-xs tracking-[3px] mb-2">{trainer.role}</motion.p>

              {/** Description */}
              <motion.p
                variants={fadeIn("down", 0.8)}
                initial="hidden"
                whileInView={"show"}
                viewport={{ once: false, amount: 0.2 }}
                className="mb-6 max-w-[320px] mx-auto ">{trainer.description}</motion.p>

              {/** Socials */}
              <motion.div
                variants={fadeIn("down", 0.8)}
                initial="hidden"
                whileInView={"show"}
                viewport={{ once: false, amount: 0.2}}
                className="flex gap-12 justify-center">
                {trainer.social.map((social, index) => (
                  <div key={index}>
                    <Link
                      href={social.href}
                      className="hover:text-accent transition-all duration-300"
                    >
                      <social.icon className="text-2xl" />
                    </Link>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/** Btn */}
        <motion.div
          variants={fadeIn("down", 0.8)}
          initial="hidden"
          whileInView={"show"}
          viewport={{ once: false, amount: 0.2 }}>
          <CustomButton
            text="Todos los profes"
            containerStyles="w-[196px] h-[62px] font-bold "
          />
        </motion.div>
      </div>
    </section>
  )
}

export default Team