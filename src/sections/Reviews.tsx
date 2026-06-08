export default function Reviews() {

  const reviews = [
    {
      name: "Aman",
      text: "Best fashion store in Baramati. Premium quality oversized t-shirts and amazing sneakers.",
    },

    {
      name: "Rohit",
      text: "The collection is very stylish and modern. Perfect place for boys fashion shopping.",
    },

    {
      name: "Sahil",
      text: "Loved the premium vibe of the store. Great clothes and excellent sneaker collection.",
    },
  ];

  return (
    <section className="py-32 bg-[#0D0D0D]">

      <div className="container-custom">

        {/* HEADING */}
        <div className="mb-20">

          <p className="text-[#B6FF3B] uppercase tracking-[4px] text-sm mb-4">

            Customer Reviews

          </p>

          <h2 className="text-6xl md:text-8xl font-bold leading-none">

            PEOPLE
            <br />
            LOVE US

          </h2>

        </div>

        {/* REVIEWS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {reviews.map((review, index) => (

            <div
              key={index}
              className="bg-[#111111] border border-white/10 rounded-[32px] p-8 hover:border-[#B6FF3B] transition duration-300"
            >

              <div className="flex gap-1 text-[#B6FF3B] text-2xl mb-6">

                ★★★★★

              </div>

              <p className="text-zinc-300 leading-relaxed">

                {review.text}

              </p>

              <h3 className="text-2xl font-semibold mt-8">

                {review.name}

              </h3>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}