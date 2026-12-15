"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import * as Icons from "lucide-react";
import { Search, Wifi } from "lucide-react";
import { CATEGORIES, TOOLS } from "@/data/tools";

function DynamicIcon({ name }: { name: string }) {
  const IconComp = (Icons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[name] || Icons.Wrench;
  return <IconComp className="h-5 w-5 text-emerald-600" />;
}

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOLS.filter((tool) => {
      const matchesCat = selectedCategory === "all" || tool.categoryId === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [query, selectedCategory]);

  return (
    <div className="space-y-8">
      {/* Hero + Search */}
      <section className="rounded-3xl bg-gradient-to-br from-emerald-600 to-emerald-800 px-5 py-9 text-white shadow-md sm:px-10 sm:py-12">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
            <Wifi className="h-3.5 w-3.5" /> 49+ Fast Tools • Works Offline
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Solve everyday hustle in 1 click
          </h1>
          <p className="mt-2 text-sm text-emerald-50 sm:text-base">
            PDFs, fake receipt detection, AI writing, invoices, WhatsApp evidence, loans & more—built for phones & slow networks.
          </p>

          {/* Search Bar */}
          <div className="relative mt-6">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search any tool (e.g. PDF, invoice, fake receipt, Pidgin, solar)..."
              className="w-full rounded-2xl border-0 bg-white py-3.5 pl-12 pr-4 text-sm text-slate-900 shadow-lg outline-none placeholder:text-slate-400 focus:ring-4 focus:ring-emerald-300"
            />
          </div>
        </div>
      </section>

      {/* Category Filter Pills */}
      <section className="flex gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => setSelectedCategory("all")}
          className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition ${
            selectedCategory === "all"
              ? "bg-emerald-600 text-white shadow-sm"
              : "border border-slate-200 bg-white text-slate-700 hover:border-emerald-300"
          }`}
        >
          All Tools ({TOOLS.length})
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition ${
              selectedCategory === cat.id
                ? "bg-emerald-600 text-white shadow-sm"
                : "border border-slate-200 bg-white text-slate-700 hover:border-emerald-300"
            }`}
          >
            {cat.emoji} {cat.title}
          </button>
        ))}
      </section>

      {/* Tools By Category */}
      {filteredTools.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <p className="font-semibold text-slate-700">No tool matched &ldquo;{query}&rdquo;</p>
          <button
            onClick={() => {
              setQuery("");
              setSelectedCategory("all");
            }}
            className="mt-3 text-sm font-bold text-emerald-600 hover:underline"
          >
            Show all 49 tools
          </button>
        </div>
      ) : (
        <div className="space-y-10">
          {CATEGORIES.filter(
            (c) =>
              (selectedCategory === "all" || selectedCategory === c.id) &&
              filteredTools.some((t) => t.categoryId === c.id)
          ).map((cat) => {
            const catTools = filteredTools.filter((t) => t.categoryId === cat.id);
            return (
              <section key={cat.id} className="space-y-4">
                <div className="flex items-baseline justify-between border-b border-slate-200 pb-2">
                  <div>
                    <h2 className="text-lg font-extrabold text-slate-900 sm:text-xl">
                      {cat.emoji} {cat.title}
                    </h2>
                    <p className="text-xs text-slate-500">{cat.description}</p>
                  </div>
                  <span className="text-xs font-semibold text-emerald-700">{catTools.length} tools</span>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {catTools.map((tool) => (
                    <Link
                      key={tool.slug}
                      href={`/tools/${tool.slug}`}
                      className="group flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-md"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 group-hover:bg-emerald-100">
                        <DynamicIcon name={tool.icon} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="truncate text-sm font-bold text-slate-900 group-hover:text-emerald-700">
                            {tool.name}
                          </h3>
                          {tool.offlineReady && (
                            <span className="shrink-0 rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                              Offline
                            </span>
                          )}
                        </div>
                        <p className="mt-1 line-clamp-2 text-xs text-slate-500">{tool.description}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}