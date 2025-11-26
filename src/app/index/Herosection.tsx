"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import hero_image from '../../../public/hero_image.png'

export default function FeedbackHero() {
  return (
    <section className="w-full bg-gradient-to-t from-[#f3d7b5] to-white py-20 px-10">
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

        {/* LEFT TEXT */}
        <motion.div
          initial={{ x: -80, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-left md:text-left"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold text-black leading-tight">
            Your feedback is <br /> important to Us
          </h1>

          <p className="mt-6 text-lg md:text-xl text-gray-700 leading-relaxed">
            We value your input and use it to enhance our systems, services,
            and overall customer experience. Thank you for helping us grow.
          </p>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ x: 80, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex justify-center md:justify-end"
        >
          <Image
            src={hero_image} 
            alt="Feedback Illustration"
            width={500}
            height={500}
            className="object-contain"
          />
        </motion.div>

      </div>
    </section>
  );
}
