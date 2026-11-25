const photos = [
  {
    src: "https://customer-assets-0z36b82j.emergentagent.net/job_model-un-3--8bjbx6f6/artifacts/b0714313b76335cb__MG_6774.webp",
    alt: "Delegate raising a placard during committee",
  },
  {
    src: "https://customer-assets-0z36b82j.emergentagent.net/job_model-un-3--8bjbx6f6/artifacts/ff7cae26f6b335c5__MG_6887.webp",
    alt: "Delegate delivering a speech",
  },
  {
    src: "https://customer-assets-0z36b82j.emergentagent.net/job_model-un-3--8bjbx6f6/artifacts/968ef30f52b3b44b__MG_7087.webp",
    alt: "Delegates with their portfolio placards",
  },
  {
    src: "https://customer-assets-0z36b82j.emergentagent.net/job_model-un-3--8bjbx6f6/artifacts/c32d5ffa45dcae0e__MG_7389.webp",
    alt: "International Press photographer at work",
  },
  {
    src: "https://customer-assets-0z36b82j.emergentagent.net/job_model-un-3--8bjbx6f6/artifacts/6bad7211aab65eda__MG_7610.webp",
    alt: "Delegates raising placards in unison",
  },
];

export const Gallery = () => (
  <section id="gallery" data-testid="gallery-section" className="py-20 md:py-32 bg-[#F4F9F9]">
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <p className="text-sm tracking-[0.3em] uppercase text-[#5E9E22] font-semibold mb-4">Gallery</p>
      <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B3D66] tracking-tight max-w-2xl">
        Glimpses from our floor
      </h2>
      <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        {photos.map((p, i) => (
          <div
            key={i}
            data-testid={`gallery-photo-${i}`}
            className={`group overflow-hidden rounded-lg shadow-[0_4px_20px_rgba(29,155,216,0.08)] ${
              i === 0 ? "col-span-2 row-span-2" : ""
            }`}
          >
            <img
              src={p.src}
              alt={p.alt}
              loading="lazy"
              className="h-full w-full object-cover aspect-[4/3] transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        ))}
      </div>
    </div>
  </section>
);
