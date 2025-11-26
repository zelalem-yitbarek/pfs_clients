"use client"
import React from 'react'
import { motion } from "framer-motion"
import Image from "next/image"
import Mayors from '../../../public/Mayors.png'
import BOA from '../../../public/BOA.png'
import CBE from '../../../public/CBE.jpg'
import Dashen from '../../../public/DashenBank.png'
import Awash from '../../../public/Awash-Bank.png'
import Zemen from '../../../public/Zemen.png'


const logos = [
  { src: Mayors, alt: "Ethio Telecom" },
  { src: BOA, alt: "Safaricom" },
  { src: CBE, alt: "Arts" },
  { src: Dashen, alt: "EBC" },
  { src: Awash, alt: "EBS" },
  { src: Zemen, alt: "BGI" },
  
]

const doubledLogos = [...logos, ...logos]

const Trustedby = () => {
  return (
    <div className="w-full py-12 text-center">
      <h1 className="text-2xl md:text-4xl font-bold text-gray-800 mb-10">Trusted By</h1>

      <div className="overflow-hidden w-full py-8 bg-gray-50">
        <motion.div
          className="flex gap-24 w-max items-center"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 25,
              ease: "linear"
            }
          }}
        >
          {doubledLogos.map((logo, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-28 h-28 relative flex items-center justify-center"
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                fill
                className="object-contain p-2"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

export default Trustedby
