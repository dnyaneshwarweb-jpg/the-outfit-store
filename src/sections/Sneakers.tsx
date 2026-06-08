"use client";

import { motion } from "framer-motion";

const sneakers = [
  "/images/sneakers/shoes1.jpg",
  "/images/sneakers/shoes2.jpg",
  "/images/sneakers/shoes3.jpg",
];

export default function Sneakers() {
  return (
    <section
      id="sneakers"
      className="px-4 md:px-10 py-24 bg-black"
    >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-black mb-14 text-center"
        >
          SNEAKER DROPS
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6">

          {sneakers.map((shoe, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="bg-[#111] rounded-3xl overflow-hidden border border-white/10"
            >

              <div className="h-[320px] overflow-hidden">

                <img
                  src={shoe}
                  alt="Sneaker"
                  className="w-full h-full object-cover hover:scale-105 transition duration-500"
                />

              </div>

              <div className="p-6">

                <h3 className="text-2xl font-bold mb-2">
                  Premium Sneaker
                </h3>

                <p className="text-gray-400">
                  Limited edition streetwear sneaker collection.
                </p>

              </div>

            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}