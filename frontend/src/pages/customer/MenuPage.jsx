import { useTranslation } from "react-i18next";
import ProductCard from "../../components/ProductCard";

export default function MenuPage({ products, categories, onOpenProduct }) {
  const { t } = useTranslation();
  return (
    <section>
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-bold">{t("menu")}</h2>
          <p className="mt-2 text-sm text-[#666666]">Explore Savora's full menu with fresh categories and chef-inspired picks.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <span key={c._id} className="px-4 py-2 rounded-full border border-[#efc5bf] bg-white text-[#b71c1c] text-sm">
              {c.name}
            </span>
          ))}
        </div>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => (
          <ProductCard key={p._id} product={p} onOpenDetails={onOpenProduct} />
        ))}
      </div>
    </section>
  );
}
