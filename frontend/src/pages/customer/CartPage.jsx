import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function CartPage({ items, totals, updateQty, removeItem }) {
  const { t } = useTranslation();
  return (
    <section className="grid lg:grid-cols-[2fr,1fr] gap-6">
      <div className="ef-card p-5 space-y-4">
        {items.length === 0 ? (
          <p>Cart is empty</p>
        ) : (
          items.map((item) => {
            const itemId = item.cartId || item._id;
            return (
              <div key={itemId} className="flex flex-col gap-4 border-b border-[#f1d8d3] pb-4">
                <div className="flex items-center gap-4">
                  <img src={item.image} alt={item.name} className="w-20 h-20 rounded-xl object-cover" />
                  <div className="flex-1">
                    <h4 className="font-semibold">{item.name}</h4>
                    <p className="text-sm text-[#666666]">${item.price.toFixed(2)}</p>
                    {(item.size || item.extras?.length > 0) && (
                      <div className="mt-2 text-sm text-[#666666]">
                        {item.size && <p>Size: {item.size}</p>}
                        {item.extras?.length > 0 && <p>Extras: {item.extras.map((extra) => extra.label).join(", ")}</p>}
                      </div>
                    )}
                  </div>
                  <button onClick={() => removeItem(itemId)} className="cursor-pointer text-[#b71c1c] hover:text-[#d32f2f] transition">
                    X
                  </button>
                </div>
                <div className="flex items-center gap-3">
                  <label className="text-sm text-[#666666]">Qty</label>
                  <input
                    type="number"
                    min={1}
                    value={item.quantity}
                    onChange={(e) => updateQty(itemId, Number(e.target.value))}
                    className="w-20 border border-[#efc5bf] rounded p-2 bg-[#fff8f6]"
                  />
                </div>
              </div>
            );
          })
        )}
      </div>
      <div className="ef-card p-5 h-fit">
        <p>{t("subtotal")}: ${totals.subtotal.toFixed(2)}</p>
        <p className="text-[#666666]">Delivery: ${totals.delivery.toFixed(2)}</p>
        <p className="font-bold text-lg text-[#b71c1c]">{t("total")}: ${totals.total.toFixed(2)}</p>
        <Link to="/checkout" className="block text-center mt-4 py-3 ef-btn-primary">
          {t("checkout")}
        </Link>
      </div>
    </section>
  );
}
