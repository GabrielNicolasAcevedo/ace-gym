"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from 'motion/react'
import { brandContainerVariant, brandItem } from "@/lib/variants"

const brandImages = [
  {
    src: "/assets/img/brands/brand-1.png",
    href: "#contact",
  },
  {
    src: "/assets/img/brands/brand-2.png",
    href: "#contact",
  },
  {
    src: "/assets/img/brands/brand-3.png",
    href: "#contact",
  },
  {
    src: "/assets/img/brands/brand-4.png",
    href: "#contact",
  },
  {
    src: "/assets/img/brands/brand-5.png",
    href: "#contact",
  },
];

const Brands = () => {
  return (
    <section id="contact" className='py-8'>
      <div className="site-container">
        <motion.div
          variants={brandContainerVariant}
          initial="hidden"
          whileInView={"show"}
          viewport={{ once: false, amount: 0.3 }}
          className="grid grid-cols-2 lg:grid-cols-5 gap-8 items-center py-8">
          {brandImages.map((img, index) => (
            <motion.div
              variants={brandItem}
              key={index}
              className="last:col-span-2 lg:last:col-span-1"
              >
              <Link href={img.href} className="group-block">
                <Image
                  src={img.src}
                  width={204}
                  height={106}
                  alt={`Marca asociada ${index + 1}`}
                  className="opacity-50 group-hover:opacity-100 transition-all mx-auto"
                />
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Brands