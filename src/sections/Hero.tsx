"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative h-screen overflow-hidden bg-black">

      {/* Background Image */}
      <img
        src="/images/hero/hero.jpg"
        alt="Hero"
        className="absolute inset-0 w-full h-full object-cover opacity-40"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="relative z-10 flex items-center h-full px-6 md:px-16">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >

          <h1 className="text-5xl md:text-8xl font-black leading-none mb-6">
            MEN'S
            <br />
            FASHION
          </h1>

          <p className="text-lg md:text-2xl text-gray-300 leading-relaxed">
            Discover premium streetwear, oversized t-shirts,
            sneakers & modern fashion collections.
          </p>

        </motion.div>

      </div>
    </section>
  );
}