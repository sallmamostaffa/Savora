import { useTranslation } from "react-i18next";
import ProductCard from "../../components/ProductCard";
import HeroSlider from "../../components/HeroSlider";

export default function HomePage({ featured, onOpenProduct }) {
  const { t } = useTranslation();
  return (
    <section className="space-y-10">
      <HeroSlider />
      <div className="rounded-3xl bg-white/90 p-8 shadow-[0_20px_40px_rgba(183,28,28,0.12)]">
        <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a1a]">Fresh meals delivered fast.</h2>
        <p className="mt-4 max-w-2xl text-[#666666] leading-7">
          Savora brings restaurant-quality dishes to your door with premium ingredients, polished presentation, and fast delivery every day.
        </p>
      </div>
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-2xl font-bold">{t("featuredMeals")}</h2>
        <span className="rounded-full border border-[#f0d9d4] bg-[#fff1ed] px-4 py-2 text-sm font-semibold text-[#b71c1c]">
          New arrivals
        </span>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {featured.map((p) => (
          <ProductCard key={p._id} product={p} onOpenDetails={onOpenProduct} />
        ))}
      </div>
    </section>
  );
}
