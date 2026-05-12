import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const slides = [
  {
    title: "30% OFF Your First Order",
    subtitle: "Use code: SAVORA30",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Free Delivery",
    subtitle: "On orders above $25",
    image:
      "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Combo Deals",
    subtitle: "Burgers + Drinks from $14",
    image:
      "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Weekend Pizza Offer",
    subtitle: "Buy 1 Get 1 Free",
    image:
      "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(interval);
  }, []);

  const activeSlide = slides[current];

  return (
    <section className="relative overflow-hidden rounded-[2rem] shadow-[0_30px_90px_rgba(183,28,28,0.16)] bg-[#240606]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#6b0b0b]/80 via-[#000000]/10 to-[#ffffff]/5" />
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSlide.title}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.7 }}
          className="relative grid gap-6 md:grid-cols-[1.1fr_0.9fr] items-center px-6 py-8 sm:px-10"
        >
          <div className="relative z-10 max-w-xl">
            <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[11px] uppercase tracking-[0.28em] text-[#ffe8e2] shadow-lg backdrop-blur">
              Savora Special
            </span>
            <h2 className="mt-6 text-4xl md:text-5xl font-black text-white leading-tight">
              {activeSlide.title}
            </h2>
            <p className="mt-4 text-lg text-[#ffe8e2]/90">{activeSlide.subtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={() => navigate("/menu")}
                className="ef-btn-primary px-6 py-3"
              >
                Order Now
              </button>
              <button
                onClick={() => navigate("/menu")}
                className="ef-btn-outline px-6 py-3"
              >
                Browse Menu
              </button>
            </div>
          </div>
          <div className="relative h-[330px] md:h-[410px] overflow-hidden rounded-[2rem] border border-white/10 shadow-[0_22px_50px_rgba(0,0,0,0.25)]">
            <img
              src={activeSlide.image}
              alt={activeSlide.title}
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/80 via-transparent to-transparent" />
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="absolute left-4 top-1/2 z-20 flex -translate-y-1/2 items-center gap-2">
        <button
          onClick={() => setCurrent((prev) => (prev - 1 + slides.length) % slides.length)}
          className="slider-control rounded-full border border-white/15 bg-white/10 p-3 text-white shadow-lg backdrop-blur transition hover:bg-white/20"
          aria-label="Previous slide"
        >
          <ArrowLeft size={18} />
        </button>
        <button
          onClick={() => setCurrent((prev) => (prev + 1) % slides.length)}
          className="slider-control rounded-full border border-white/15 bg-white/10 p-3 text-white shadow-lg backdrop-blur transition hover:bg-white/20"
          aria-label="Next slide"
        >
          <ArrowRight size={18} />
        </button>
      </div>

      <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {slides.map((slide, index) => (
          <button
            key={slide.title}
            onClick={() => setCurrent(index)}
            className={`carousel-dot h-3 w-3 rounded-full transition ${index === current ? "bg-white" : "bg-white/40 hover:bg-white/70"}`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
