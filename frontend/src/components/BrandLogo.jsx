import { ForkKnife } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function BrandLogo({ className = "" }) {
  const { t } = useTranslation();

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="h-11 w-11 rounded-2xl bg-[#a01b1b] flex items-center justify-center shadow-[0_14px_30px_rgba(160,27,27,0.24)]">
        <ForkKnife size={20} className="text-white" strokeWidth={2.2} />
      </div>
      <div className="leading-none">
        <span className="block text-xl font-black tracking-[0.12em] text-[#7b1212]">Savora</span>
        <span className="block text-[11px] uppercase tracking-[0.26em] text-[#c54b4b]">Fresh meals</span>
      </div>
    </div>
  );
}
