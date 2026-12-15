"use client";
import { useEffect } from "react";

export default function AdBanner() {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
  const slot = process.env.NEXT_PUBLIC_ADSENSE_SLOT;

  useEffect(() => {
    if (!client) return;
    try {
      // @ts-expect-error adsbygoogle global
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ignore if script not yet loaded
    }
  }, [client]);

  if (!client || !slot) {
    return (
      <div className="flex min-h-[90px] items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-100/70 p-4 text-center text-xs text-slate-400">
        Ad Space (Add NEXT_PUBLIC_ADSENSE_CLIENT &amp; NEXT_PUBLIC_ADSENSE_SLOT when AdSense is approved)
      </div>
    );
  }

  return (
    <ins
      className="adsbygoogle block min-h-[90px] w-full overflow-hidden rounded-xl"
      data-ad-client={client}
      data-ad-slot={slot}
      data-ad-format="auto"
      data-full-width-responsive="true"
    />
  );
}