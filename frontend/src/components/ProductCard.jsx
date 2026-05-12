import { motion } from "framer-motion";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product, onOpenDetails }) {
  const { addItem } = useCart();
  const { t, i18n } = useTranslation();
  const [imageError, setImageError] = useState(false);
  const fallbackImage =
    "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1200";

  const imageSrc = imageError ? fallbackImage : product.image;

  return (
    <motion.article
      whileHover={{ y: -6 }}
      className="ef-card overflow-hidden transition-all duration-300 flex flex-col cursor-pointer"
      onClick={() => onOpenDetails?.(product)}
    >
      <div className="h-[220px] overflow-hidden rounded-t-2xl bg-[#fff1ed]">
        <img
          src={imageSrc}
          alt={product.name}
          onError={() => setImageError(true)}
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>
      <div className="p-5 flex flex-col gap-3">
        <h3 className="font-bold text-lg leading-tight min-h-[56px]">
          {i18n.language === "ar" ? product.nameAr : product.name}
        </h3>
        <p className="text-[#666666] text-sm leading-6 min-h-[72px]">
          {i18n.language === "ar" ? product.descriptionAr : product.description}
        </p>
        <div className="mt-auto flex items-center justify-between gap-3">
          <span className="font-extrabold text-[#b71c1c]">${product.price}</span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              addItem(product);
            }}
            className="px-3 py-2 ef-btn-primary"
          >
            {t("addToCart")}
          </button>
        </div>
      </div>
    </motion.article>
  );
}
