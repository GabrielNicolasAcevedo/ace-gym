"use client"

import { motion } from "motion/react"
import { fadeIn } from "@/lib/variants"
import MembershipSlider from "./MembershipSlider"

export const Membership = () => {
  return (
    <motion.section
      variants={fadeIn("up", 0.2)}
      initial="hidden"
      whileInView={"show"}
      viewport={{ once: false, amount: 0.2 }}
      id="prices"
      className='relative py-8 xl:py-0 lg:min-h-[95vh] flex items-center bg-membership bg-cover bg-center'>
      {/** Overlay */}
      <div className="absolute inset-0 bg-black/60" />


      <div className="site-container relative flex flex-col z-10 text-white py-12">
        <motion.h2
          variants={fadeIn("up", 0.2)}
          initial="hidden"
          whileInView={"show"}
          viewport={{ once: false, amount: 0.2 }}
          className="h2 text-center mb-8">
          Nuestros Planes
        </motion.h2>

        <motion.div
          variants={fadeIn("up", 0.4)}
          initial="hidden"
          whileInView={"show"}
          viewport={{ once: false, amount: 0.2 }}
        >
          <MembershipSlider />
        </motion.div>
      </div>
    </motion.section>
  )
}
