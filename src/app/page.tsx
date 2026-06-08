import Navbar from "@/sections/Navbar";
import Hero from "@/sections/Hero";
import Collections from "@/sections/Collections";
import Sneakers from "@/sections/Sneakers";
import Gallery from "@/sections/Gallery";
import Reviews from "@/sections/Reviews";
import Contact from "@/sections/Contact";
import Footer from "@/sections/Footer";

export default function Home() {
  return (
    <main className="bg-black text-white overflow-hidden">
      <Navbar />
      <Hero />
      <Collections />
      <Sneakers />
      <Gallery />
      <Reviews />
      <Contact />
      <Footer />
    </main>
  );
}