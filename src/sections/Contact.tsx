import Link from "next/link";

export default function Contact() {
  return (
    <section className="py-32 bg-black">

      <div className="container-custom">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* LEFT */}
          <div>

            <p className="text-[#B6FF3B] uppercase tracking-[4px] text-sm mb-4">

              Contact Us

            </p>

            <h2 className="text-6xl md:text-8xl font-bold leading-none">

              VISIT
              <br />
              THE STORE

            </h2>

            <p className="text-zinc-400 text-lg mt-8 leading-relaxed max-w-xl">

              Discover premium men's fashion,
              sneakers, oversized tees &
              modern streetwear collections.

            </p>

            {/* INFO */}
            <div className="mt-12 space-y-8">

              <div>
                <p className="text-zinc-500 text-sm uppercase">

                  Phone

                </p>

                <h3 className="text-3xl mt-2 font-semibold">

                  +91 95525 78757

                </h3>
              </div>

              <div>
                <p className="text-zinc-500 text-sm uppercase">

                  Location

                </p>

                <h3 className="text-3xl mt-2 leading-snug font-semibold">

                  Baramati,
                  <br />
                  Maharashtra

                </h3>
              </div>

            </div>

            {/* BUTTONS */}
            <div className="flex flex-wrap gap-5 mt-12">

              <Link
                href="https://wa.me/919552578757"
                target="_blank"
                className="bg-[#B6FF3B] text-black px-8 py-4 rounded-2xl font-semibold"
              >
                WhatsApp
              </Link>

              <Link
                href="https://maps.app.goo.gl/5k2uRsshGoXsC6XM8"
                target="_blank"
                className="border border-white/20 px-8 py-4 rounded-2xl"
              >
                Google Maps
              </Link>

            </div>

          </div>

          {/* RIGHT CARD */}
          <div className="rounded-[32px] border border-white/10 bg-[#111111] p-12 min-h-[500px] flex flex-col justify-between">

            <div>

              <p className="text-zinc-500 uppercase tracking-[4px] text-sm">

                Store Details

              </p>

              <h3 className="text-5xl font-bold mt-6 leading-none">

                THE OUTFIT
                <br />
                WAREHOUSE

              </h3>

            </div>

            <div className="space-y-6 mt-10">

              <div className="flex items-center justify-between border-b border-white/10 pb-4">

                <span className="text-zinc-500">
                  Fashion
                </span>

                <span>
                  Premium Menswear
                </span>

              </div>

              <div className="flex items-center justify-between border-b border-white/10 pb-4">

                <span className="text-zinc-500">
                  Sneakers
                </span>

                <span>
                  Modern Collection
                </span>

              </div>

              <div className="flex items-center justify-between border-b border-white/10 pb-4">

                <span className="text-zinc-500">
                  Timings
                </span>

                <span>
                  10AM - 10PM
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}