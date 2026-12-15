"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Wifi, WifiOff, Zap, Crown } from "lucide-react";
import {
  CURRENCIES,
  CurrencyCode,
  detectDefaultCurrency,
  getUsageState,
} from "@/lib/appState";

export default function Navbar() {
  const [online, setOnline] = useState(true);
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [usage, setUsage] = useState({ used: 0, limit: 3, isPro: false, remaining: 3 });

  useEffect(() => {
    setOnline(navigator.onLine);
    setCurrency(detectDefaultCurrency());
    setUsage(getUsageState());

    const onOnline = () => setOnline(true);
    const onOffline = () => setOnline(false);
    const onUsage = () => setUsage(getUsageState());

    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);
    window.addEventListener("ht-usage-updated", onUsage);
    return () => {
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
      window.removeEventListener("ht-usage-updated", onUsage);
    };
  }, []);

  const handleCurrencyChange = (next: CurrencyCode) => {
    setCurrency(next);
    localStorage.setItem("ht_currency", next);
    window.dispatchEvent(new Event("ht-currency-updated"));
  };

  return (
    <header className="sticky top-0 z-40 border-b border-emerald-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-lg font-extrabold text-white shadow-sm">
            H
          </span>
          <div>
            <div className="text-base font-bold leading-tight text-slate-900">Hustler Tools</div>
            <div className="text-[11px] font-medium text-emerald-700">Solve everyday hustle in 1 click</div>
          </div>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Online / Offline Badge */}
          <span
            className={`hidden items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium sm:inline-flex ${
              online ? "bg-emerald-50 text-emerald-700" : "bg-amber-100 text-amber-800"
            }`}
          >
            {online ? <Wifi className="h-3.5 w-3.5" /> : <WifiOff className="h-3.5 w-3.5" />}
            {online ? "Online" : "Offline Mode"}
          </span>

          {/* Currency Selector */}
          <select
            aria-label="Currency"
            value={currency}
            onChange={(e) => handleCurrencyChange(e.target.value as CurrencyCode)}
            className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-semibold text-slate-700 outline-none focus:border-emerald-500"
          >
            {Object.keys(CURRENCIES).map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          {/* Daily Limit / Pro Pill */}
          <Link
            href="/pricing"
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-emerald-700"
          >
            {usage.isPro ? (
              <>
                <Crown className="h-3.5 w-3.5" /> Pro Unlimited
              </>
            ) : (
              <>
                <Zap className="h-3.5 w-3.5" /> {usage.remaining}/3 Free • Go Pro ({CURRENCIES[currency].proPriceFormatted})
              </>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}