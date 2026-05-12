import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ShoppingBag } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import BrandLogo from "./BrandLogo";

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const { user, logout } = useAuth();
  const { items } = useCart();
  const switchLanguage = () => {
    const next = i18n.language === "en" ? "ar" : "en";
    i18n.changeLanguage(next);
    localStorage.setItem("ef_lang", next);
    document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
  };
  return (
    <header className="sticky top-0 z-20 bg-[#fff8f6]/95 backdrop-blur border-b border-[#f0d9d4]">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4 px-4 py-3">
        <Link to="/" className="cursor-pointer">
          <BrandLogo />
        </Link>
        <nav className="flex flex-wrap items-center gap-4 text-sm text-[#1a1a1a]">
          <Link className="cursor-pointer hover:text-[#b71c1c] transition" to="/">{t("home")}</Link>
          <Link className="cursor-pointer hover:text-[#b71c1c] transition" to="/menu">{t("menu")}</Link>
          <Link
            to="/cart"
            className="cursor-pointer relative p-2 rounded-full border border-[#efc5bf] bg-white text-[#b71c1c] hover:bg-[#fff1ed] hover:scale-105 transition"
            aria-label="Open cart"
          >
            <ShoppingBag size={20} strokeWidth={2.1} />
            {items.reduce((a, b) => a + b.quantity, 0) > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 rounded-full bg-[#b71c1c] text-white text-[11px] font-bold flex items-center justify-center">
                {items.reduce((a, b) => a + b.quantity, 0)}
              </span>
            )}
          </Link>
          {user?.isAdmin && <Link className="cursor-pointer hover:text-[#b71c1c] transition" to="/admin">{t("admin")}</Link>}
          {user ? (
            <>
              <Link className="cursor-pointer hover:text-[#b71c1c] transition" to="/profile">{t("profile")}</Link>
              <button onClick={logout} className="cursor-pointer text-[#b71c1c] hover:text-[#d32f2f] transition">{t("logout")}</button>
            </>
          ) : (
            <>
              <Link className="cursor-pointer hover:text-[#b71c1c] transition" to="/login">{t("login")}</Link>
              <Link className="cursor-pointer hover:text-[#b71c1c] transition" to="/register">{t("register")}</Link>
            </>
          )}
          <button onClick={switchLanguage} className="cursor-pointer px-3 py-1.5 rounded-full border border-[#efc5bf] text-[#b71c1c] bg-white hover:bg-[#fff1ed] transition">{i18n.language === "en" ? "AR" : "EN"}</button>
        </nav>
      </div>
    </header>
  );
}
