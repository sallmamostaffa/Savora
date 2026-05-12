import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function OrderConfirmationPage() {
  const { t } = useTranslation();
  const stages = ["Pending", "Preparing", "Out for Delivery", "Delivered"];
  return (
    <section className="ef-card p-8 max-w-2xl">
      <h2 className="text-3xl font-bold text-[#b71c1c]">{t("orderPlaced")}</h2>
      <p className="mt-2 text-[#666666]">{t("trackOrder")}</p>
      <div className="mt-5 grid sm:grid-cols-4 gap-3">
        {stages.map((stage, idx) => (
          <div key={stage} className={`rounded-xl px-3 py-2 text-center text-sm font-medium ${idx === 0 ? "bg-[#b71c1c] text-white" : "bg-[#fff1ed] text-[#b71c1c]"}`}>
            {stage}
          </div>
        ))}
      </div>
      <Link to="/profile" className="inline-block mt-6 px-4 py-2 ef-btn-primary">
        View Orders
      </Link>
    </section>
  );
}
