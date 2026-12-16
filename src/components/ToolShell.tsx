"use client";
import Link from "next/link";
import { ArrowLeft, Lock, Share2 } from "lucide-react";
import { useEffect, useState } from "react";
import { getUsageState } from "@/lib/appState";

interface ToolShellProps {
  title: string;
  description: string;
  offlineReady: boolean;
  children: React.ReactNode;
}

export default function ToolShell({ title, description, children }: ToolShellProps) {
  const [isPro, setIsPro] = useState(false);
  const [remaining, setRemaining] = useState(5);
  const [shareUrl, setShareUrl] = useState("");

  useEffect(() => {
    setShareUrl(window.location.href);
    const refresh = () => {
      const s = getUsageState();
      setIsPro(s.isPro);
      setRemaining(s.remaining);
    };
    refresh();
    window.addEventListener("ht-usage-updated", refresh);
    return () => window.removeEventListener("ht-usage-updated", refresh);
  }, []);

  const waShare = `https://wa.me/?text=${encodeURIComponent(
    `Check out this free "${title}" tool on Hustler Tools: ${shareUrl}`
  )}`;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> All Tools
        </Link>
        <div className="flex items-center gap-2">
          {shareUrl && (
            <a
              href={waShare}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold text-white hover:bg-emerald-700"
            >
              <Share2 className="h-3 w-3" /> Share on WhatsApp
            </a>
          )}
          {!isPro && (
            <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-800">
              {remaining}/5 left today
            </span>
          )}
        </div>
      </div>

      <div className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm sm:p-7">
        <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">{title}</h1>
        <p className="mt-1.5 text-sm text-slate-600">{description}</p>

        {!isPro && remaining === 0 ? (
          <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-5 text-center">
            <Lock className="mx-auto h-7 w-7 text-amber-600" />
            <h2 className="mt-2 text-base font-bold text-slate-900">Daily Free Limit Reached (5/5)</h2>
            <p className="mt-1 text-sm text-slate-600">
              Upgrade to Hustler Pro for unlimited conversions, zero ads, and cloud backup.
            </p>
            <Link
              href="/pricing"
              className="mt-4 inline-block rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-700"
            >
              Unlock Unlimited — $3/mo
            </Link>
          </div>
        ) : (
          <div className="mt-6">{children}</div>
        )}
      </div>

      {!isPro && (
        <div
          aria-label="Advertisement"
          className="flex min-h-[90px] items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-100/70 p-4 text-center text-xs text-slate-400"
        >
          Ad Space (Google AdSense) — Removed automatically on Pro Plan
        </div>
      )}
    </div>
  );
}