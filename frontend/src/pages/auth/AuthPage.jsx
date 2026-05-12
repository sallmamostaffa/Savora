import { useState } from "react";
import { useTranslation } from "react-i18next";
import api from "../../api/client";

export default function AuthPage({ mode, onAuthenticated }) {
  const { t } = useTranslation();
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const submit = async (e) => {
    e.preventDefault();
    const endpoint = mode === "login" ? "/auth/login" : "/auth/register";
    const { data } = await api.post(endpoint, form);
    onAuthenticated(data);
  };

  return (
    <form onSubmit={submit} className="max-w-md ef-card mx-auto p-6 space-y-3">
      <div className="mb-2">
        <h2 className="text-2xl font-black text-[#b71c1c]">Savora</h2>
        <p className="text-sm text-[#666666]">
          {mode === "login" ? "Welcome back to your premium dining app." : "Create your Savora account."}
        </p>
      </div>
      {mode === "register" && (
        <input
          placeholder="Name"
          className="w-full border border-[#efc5bf] bg-[#fff8f6] p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d32f2f]/30"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
      )}
      <input
        placeholder="Email"
        className="w-full border border-[#efc5bf] bg-[#fff8f6] p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d32f2f]/30"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <input
        placeholder="Password"
        type="password"
        className="w-full border border-[#efc5bf] bg-[#fff8f6] p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d32f2f]/30"
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />
      <button className="w-full py-2 ef-btn-primary">
        {mode === "login" ? t("login") : t("register")}
      </button>
    </form>
  );
}
