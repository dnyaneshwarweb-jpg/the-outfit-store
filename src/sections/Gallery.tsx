"use client";

import { motion } from "framer-motion";

const galleryImages = [
  "/images/gallery/gallery1.jpg",
  "/images/gallery/gallery2.jpg",
  "/images/gallery/gallery3.jpg",
  "/images/gallery/gallery4.jpg",
  "/images/gallery/gallery5.jpg",
  "/images/gallery/gallery6.jpg",
];

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="px-4 md:px-10 py-24 bg-[#050505]"
    >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-black mb-14 text-center"
        >
          PREMIUM GALLERY
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-5">

          {galleryImages.map((img, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 0.97 }}
              className="overflow-hidden rounded-3xl h-[260px] md:h-[500px]"
            >

              <img
                src={img}
                alt="Gallery"
                className="w-full h-full object-cover hover:scale-110 transition duration-500"
              />

            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}