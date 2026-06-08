import Link from "next/link";

export default function Footer() {
  return (
    <footer className="py-20 border-t border-white/10 bg-[#0D0D0D]">

      <div className="container-custom">

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10">

          {/* LEFT */}
          <div>

            <h2 className="text-5xl font-bold leading-none">

              THE OUTFIT
              <br />
              WAREHOUSE

            </h2>

            <p className="text-zinc-500 mt-6 max-w-md leading-relaxed">

              Premium men's fashion store featuring
              modern streetwear, oversized t-shirts,
              sneakers & stylish casual collections.

            </p>

          </div>

          {/* RIGHT */}
          <div className="space-y-4">

            <Link
              href="https://www.instagram.com/the_outfit_warehouse"
              target="_blank"
              className="block text-zinc-300 hover:text-[#B6FF3B] transition duration-300"
            >
              Instagram
            </Link>

            <Link
              href="https://wa.me/919552578757"
              target="_blank"
              className="block text-zinc-300 hover:text-[#B6FF3B] transition duration-300"
            >
              WhatsApp
            </Link>

            <Link
              href="https://maps.app.goo.gl/5k2uRsshGoXsC6XM8"
              target="_blank"
              className="block text-zinc-300 hover:text-[#B6FF3B] transition duration-300"
            >
              Google Maps
            </Link>

          </div>

        </div>

        {/* BOTTOM */}
        <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-zinc-500 text-sm">

            © 2026 The Outfit Warehouse. All rights reserved.

          </p>

          <p className="text-zinc-500 mt-3">
              Designed & Developed by
          <span className="text-[#B6FF3B] font-semibold">
        {" "}DnyanuX
           </span>
           </p>

          <p className="text-zinc-500 text-sm">

            Premium Men's Fashion & Sneakers

          </p>

        </div>

      </div>

    </footer>
  );
}