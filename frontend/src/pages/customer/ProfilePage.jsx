import { useTranslation } from "react-i18next";

export default function ProfilePage({ orders }) {
  const { t } = useTranslation();
  const steps = ["Pending", "Preparing", "Out for Delivery", "Delivered"];
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold">{t("profile")}</h2>
      {orders.map((o) => (
        <div key={o._id} className="ef-card p-4">
          <div className="flex justify-between mb-3">
            <span>#{o._id.slice(-6)}</span>
            <span className="font-semibold text-[#b71c1c]">${o.total}</span>
            <span>{o.orderStatus}</span>
          </div>
          <div className="grid sm:grid-cols-4 gap-2">
            {steps.map((step) => (
              <div
                key={step}
                className={`rounded-lg py-1 text-center text-xs ${
                  steps.indexOf(step) <= steps.indexOf(o.orderStatus) ? "bg-[#b71c1c] text-white" : "bg-[#fff1ed] text-[#b71c1c]"
                }`}
              >
                {step}
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
