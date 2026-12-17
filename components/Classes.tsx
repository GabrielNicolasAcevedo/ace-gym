"use client"

import Image from "next/image";
import { motion } from "motion/react"
import { fadeIn } from "@/lib/variants";
import CustomButton from "./CustomButton";
import { classes } from "./ClassInfo";

const Classes = () => {
  return (
    <section id="class">
      <motion.div
        variants={fadeIn("down", 0.6)}
        initial="hidden"
        whileInView={"show"}
        viewport={{ once: false, amount: 0.6 }}
        className="grid grid-cols-1 lg:grid-cols-2">
        {classes.map((item) => (
          <div
            key={item.name}
            className="relative w-full h-[300px] lg:h-[485px] flex flex-col
            justify-center items-center "
          >
            {/** Overlay */}
            <div className="bg-black/50 absolute w-full h-full top-0 z-10" />

            <Image
              src={item.img}
              fill
              className="cover"
              alt=""
            />

            {/** Text & Btn */}
            <div className="z-30 max-w-[380px] text-center flex flex-col items-center justify-center gap-4 ">
              <motion.h3
                variants={fadeIn("down", 0.4)}
                initial="hidden"
                whileInView={"show"}
                viewport={{ once: false, amount: 0.2 }}
                className="h3 text-accent">
                {item.name}
              </motion.h3>
              <motion.p
                variants={fadeIn("down", 0.6)}
                initial="hidden"
                whileInView={"show"}
                viewport={{ once: false, amount: 0.2 }}
                className="text-white ">
                {item.description}
              </motion.p>
              <motion.div
                variants={fadeIn("down", 0.8)}
                initial="hidden"
                whileInView={"show"}
                viewport={{ once: false, amount: 0.2 }}
              >
                <CustomButton
                  text="read more"
                  containerStyles="w-[164px] h-[46px] "
                />
              </motion.div>
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  )
}

export default Classes