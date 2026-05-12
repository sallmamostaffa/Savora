import { useTranslation } from "react-i18next";
import api from "../../api/client";

export default function CheckoutPage({ items, clearCart, onOrderPlaced }) {
  const { t } = useTranslation();

  const submitOrder = async (paymentMethod) => {
    const { data } = await api.post("/orders", {
      items: items.map((i) => ({ productId: i._id, quantity: i.quantity })),
      paymentMethod,
    });
    clearCart();
    onOrderPlaced(data._id);
  };

  return (
    <section className="max-w-xl ef-card p-6">
      <h2 className="text-2xl font-bold mb-5">{t("checkout")}</h2>
      <button onClick={() => submitOrder("online")} className="w-full py-3 ef-btn-primary">
        {t("onlinePayment")}
      </button>
      <button onClick={() => submitOrder("cod")} className="w-full mt-3 py-3 ef-btn-outline">
        {t("cod")}
      </button>
    </section>
  );
}
