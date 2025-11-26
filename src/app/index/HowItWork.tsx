"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

// Imported images
import scan from "../../../public/scan.webp";
import login from "../../../public/login.png";
import questionary from "../../../public/questionary.png";
import success from "../../../public/success.png";

export default function HowItWorks() {
  const steps = [
    {
      id: 1,
      title: "Scan the QR code",
      desc: "Scan the QR Code placed on the table and you will find the form.",
      image: scan,
    },
    {
      id: 2,
      title: "Fill the form",
      desc: "Fill the form that you get after scanning.",
      image: questionary,
    },
    {
      id: 3,
      title: "Send your feedback",
      desc: "Send after you fill the feedback.",
      image: success,
    },
    {
      id: 4,
      title: "Login/Register",
      desc: "Login if you have an account, register if you don't.",
      image: login,
    },
  ];

  const [activeStep, setActiveStep] = useState(1);

  // Auto-rotate steps every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev === steps.length ? 1 : prev + 1));
    }, 5000);

    return () => clearInterval(interval);
  }, [steps.length]);

  // Safe, never undefined
  const currentImage = steps[activeStep - 1].image;

  return (
    <section className="w-full py-24 bg-white">
      <h2 className="text-center text-4xl font-bold mb-16">How it works</h2>

      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center px-6">

        {/* LEFT SIDE — EQUAL-SIZED IMAGE WITH ANIMATION */}
        <div className="flex justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, x: -25 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -25 }}
              transition={{ duration: 0.6 }}
            >
              {/* FIXED-SIZE IMAGE WRAPPER */}
              <div className="relative w-[350px] h-[350px]">
                <Image
                  src={currentImage}
                  alt="Step image"
                  fill
                  className="rounded-xl shadow-md object-cover"
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* RIGHT SIDE — STEPS LIST */}
        <div className="space-y-10">
          {steps.map((step) => (
            <motion.div
              key={step.id}
              className="flex items-start gap-6 cursor-pointer"
              animate={{
                opacity: activeStep === step.id ? 1 : 0.4,
                scale: activeStep === step.id ? 1.03 : 1,
              }}
              transition={{ duration: 0.3 }}
              onClick={() => setActiveStep(step.id)}
            >
              {/* Step Number Bubble */}
              <div
                className={`w-12 h-12 flex items-center justify-center rounded-full text-white font-bold text-xl
                ${activeStep === step.id ? "bg-[#b57519]" : "bg-[#d1b38a]"}`}
              >
                {step.id}
              </div>

              {/* Step Text */}
              <div>
                <h3
                  className={`text-xl font-semibold ${
                    activeStep === step.id ? "text-black" : "text-gray-400"
                  }`}
                >
                  {step.title}
                </h3>
                <p className="text-gray-500">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
