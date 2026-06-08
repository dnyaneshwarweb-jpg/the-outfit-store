"use client";

import { motion } from "framer-motion";

const collections = [
  {
    title: "Oversized T-Shirts",
    image: "/images/collections/oversized.jpg",
  },
  {
    title: "Premium Shirts",
    image: "/images/collections/premium-shirt.jpg",
  },
  {
    title: "Sneakers",
    image: "/images/collections/sneakers.jpg",
  },
  {
    title: "Cargo Pants",
    image: "/images/collections/cargo.jpg",
  },
];

export default function Collections() {
  return (
    <section
      id="collections"
      className="px-4 md:px-10 py-20 bg-black"
    >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-black mb-14 text-center"
        >
          TRENDING COLLECTIONS
        </motion.h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">

          {collections.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
              className="relative overflow-hidden rounded-3xl h-[320px] md:h-[500px] group border border-white/10"
            >

              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
              />

              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition" />

              <div className="absolute bottom-5 left-5 z-10">
                <h3 className="text-xl md:text-3xl font-bold text-white">
                  {item.title}
                </h3>
              </div>

            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}