"use client"

import CountUp from "react-countup";
import { stats } from "./AboutInfo";
import { useRef } from "react";
import { useInView, motion } from "motion/react";
import { fadeIn, statsItem, statsContainerVariant } from "@/lib/variants";


const Achievements = () => {

    const ref = useRef(null)
    const isInView = useInView(ref, { once: false, amount: 0.2 })

    return (
        <section>
            <div className="site-container">
                <motion.div
                    ref={ref}
                    variants={statsContainerVariant}
                    initial="hidden"
                    whileInView={"show"}
                    viewport={{ once: false, amount: 0.6 }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-16"
                >
                    {stats.map((stat) => (
                        <motion.div
                            variants={statsItem}
                            key={stat.text}
                            className="flex flex-col justify-center items-center"
                        >
                            {/** circle outer */}
                            <div
                                className="border border-accent/90 w-[140px] h-[140px] mx-auto rounded-full p-1 mb-6 "
                            >
                                <div
                                    className="border border-accent/30 w-full h-full flex items-center justify-center text-5xl rounded-full ">

                                    {/** render the Countup animation only when the component is in view
                                     *  (isInView is True)
                                     */}
                                    {isInView && (
                                        <CountUp
                                            start={0}
                                            end={stat.number}
                                            duration={3}
                                        />
                                    )
                                    }
                                </div>
                            </div>

                            {/** text */}
                            <div className="flex flex-col justify-center items-center text-center">
                                <div className="text-3xl mb-2">
                                    {stat.icon}
                                </div>
                                <h4 className="h4">{stat.text}</h4>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}

export default Achievements