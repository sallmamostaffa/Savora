import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { X, Minus, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useTranslation } from "react-i18next";

const addonOptions = [
  { id: "extraCheese", label: "Extra Cheese", price: 1.5 },
  { id: "extraSauce", label: "Extra Sauce", price: 0.75 },
  { id: "fries", label: "Fries", price: 3 },
  { id: "drink", label: "Drink", price: 2.5 },
];

const sizePrices = { Small: 0, Medium: 2, Large: 4 };

export default function ProductModal({ product, onClose }) {
  const { addItem } = useCart();
  const navigate = useNavigate();
  const { i18n } = useTranslation();
  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState("Medium");
  const [extras, setExtras] = useState({
    extraCheese: false,
    extraSauce: false,
    fries: false,
    drink: false,
  });

  const extrasTotal = useMemo(
    () => addonOptions.reduce((sum, option) => (extras[option.id] ? sum + option.price : sum), 0),
    [extras]
  );

  const pricePerItem = useMemo(
    () => product.price + sizePrices[size] + extrasTotal,
    [product.price, size, extrasTotal]
  );

  const total = useMemo(() => pricePerItem * quantity, [pricePerItem, quantity]);

  const selectedExtras = addonOptions.filter((option) => extras[option.id]);

  const variantKey = `${product._id}-${size}-${selectedExtras.map((item) => item.id).sort().join("-")}`;

  const handleAddToCart = () => {
    addItem({
      ...product,
      price: pricePerItem,
      size,
      extras: selectedExtras,
      cartId: variantKey,
    });
    onClose();
  };

  const handleBuyNow = () => {
    handleAddToCart();
    onClose();
    navigate("/checkout");
  };

  const toggleExtra = (id) => {
    setExtras((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="ef-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="relative w-full max-w-5xl overflow-hidden rounded-[2rem] bg-white shadow-[0_35px_80px_rgba(0,0,0,0.25)]"
      >
        <button
          onClick={onClose}
          className="modal-close absolute right-5 top-5 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#f0d9d4] bg-white text-[#b71c1c] shadow-sm transition hover:bg-[#fff1ed]"
          aria-label="Close product details"
        >
          <X size={18} />
        </button>

        <div className="grid gap-6 lg:grid-cols-[1.25fr,0.9fr] p-6 md:p-8">
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-3">
              {[product.image, product.image, product.image].map((src, index) => (
                <img key={index} src={src} alt={`${product.name} ${index + 1}`} className="h-32 w-full rounded-3xl object-cover" />
              ))}
            </div>
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-2xl font-black text-[#1a1a1a]">{i18n.language === "ar" ? product.nameAr : product.name}</h3>
                <p className="mt-2 text-sm text-[#666666]">{i18n.language === "ar" ? product.descriptionAr : product.description}</p>
              </div>
              <span className="text-3xl font-black text-[#b71c1c]">${pricePerItem.toFixed(2)}</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2 rounded-3xl border border-[#f3ddda] bg-[#fff8f6] p-4">
                <p className="text-sm uppercase tracking-[0.2em] text-[#b71c1c]">Quantity</p>
                <div className="flex items-center gap-3 rounded-full border border-[#f0d9d4] bg-white p-2">
                  <button
                    onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f7e7e4] text-[#b71c1c] transition hover:bg-[#ffe8e0]"
                    aria-label="Decrease quantity"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="min-w-[40px] text-center text-lg font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity((prev) => prev + 1)}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#b71c1c] text-white transition hover:bg-[#9c1515]"
                    aria-label="Increase quantity"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              <div className="space-y-2 rounded-3xl border border-[#f3ddda] bg-[#fff8f6] p-4">
                <p className="text-sm uppercase tracking-[0.2em] text-[#b71c1c]">Size</p>
                <div className="flex flex-wrap gap-2">
                  {Object.keys(sizePrices).map((option) => (
                    <button
                      key={option}
                      onClick={() => setSize(option)}
                      className={`ef-btn-outline ${size === option ? "border-[#b71c1c] bg-[#ffeaea] text-[#b71c1c]" : "bg-white text-[#1a1a1a]"} min-w-[95px] px-4 py-2`}
                      type="button"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-3 rounded-3xl border border-[#f3ddda] bg-[#fff8f6] p-4">
              <p className="text-sm uppercase tracking-[0.2em] text-[#b71c1c]">Add-ons</p>
              <div className="grid gap-2 sm:grid-cols-2">
                {addonOptions.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => toggleExtra(option.id)}
                    className={`ef-btn-outline flex items-center justify-between gap-3 rounded-3xl px-4 py-4 text-left ${extras[option.id] ? "border-[#b71c1c] bg-[#fff1ed]" : "bg-white"}`}
                    type="button"
                  >
                    <span>{option.label}</span>
                    <span className="text-sm text-[#b71c1c]">+${option.price.toFixed(2)}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-6 rounded-[2rem] border border-[#f3ddda] bg-[#fff8f6] p-6 shadow-[0_12px_40px_rgba(183,28,28,0.08)]">
            <div className="rounded-3xl bg-white p-5">
              <p className="text-sm uppercase tracking-[0.2em] text-[#b71c1c]">Order summary</p>
              <div className="mt-4 space-y-3">
                <div className="flex items-center justify-between text-sm text-[#666666]">
                  <span>Base price</span>
                  <span>${product.price.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between text-sm text-[#666666]">
                  <span>Size fee</span>
                  <span>${sizePrices[size].toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between text-sm text-[#666666]">
                  <span>Add-ons</span>
                  <span>${extrasTotal.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-[#f0d9d4] text-lg font-bold text-[#b71c1c]">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="grid gap-3">
              <button onClick={handleAddToCart} className="ef-btn-primary px-4 py-4 text-base font-semibold">
                Add to Cart
              </button>
              <button onClick={handleBuyNow} className="ef-btn-outline px-4 py-4 text-base font-semibold">
                Buy Now
              </button>
            </div>
          </aside>
        </div>
      </motion.div>
    </div>
  );
}
