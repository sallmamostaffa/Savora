import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: { translation: { appName: "Savora", home: "Home", menu: "Menu", cart: "Cart", login: "Login", register: "Register", logout: "Logout", checkout: "Checkout", profile: "Profile", admin: "Admin", featuredMeals: "Featured Meals", categories: "Categories", addToCart: "Add to Cart", quantity: "Quantity", subtotal: "Subtotal", total: "Total", placeOrder: "Place Order", onlinePayment: "Online Payment", cod: "Cash on Delivery", orderPlaced: "Order placed successfully!", trackOrder: "Track your order", pending: "Pending", preparing: "Preparing", out: "Out for Delivery", delivered: "Delivered" } },
  ar: { translation: { appName: "سافورا", home: "الرئيسية", menu: "المنيو", cart: "السلة", login: "تسجيل الدخول", register: "إنشاء حساب", logout: "تسجيل الخروج", checkout: "الدفع", profile: "الملف الشخصي", admin: "لوحة الإدارة", featuredMeals: "وجبات مميزة", categories: "الفئات", addToCart: "أضف للسلة", quantity: "الكمية", subtotal: "المجموع الفرعي", total: "الإجمالي", placeOrder: "تأكيد الطلب", onlinePayment: "الدفع الإلكتروني", cod: "الدفع عند الاستلام", orderPlaced: "تم تأكيد الطلب بنجاح!", trackOrder: "تتبع الطلب", pending: "قيد الانتظار", preparing: "قيد التحضير", out: "خرج للتوصيل", delivered: "تم التسليم" } },
};

i18n.use(initReactI18next).init({
  resources,
  lng: localStorage.getItem("ef_lang") || "en",
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

export default i18n;
