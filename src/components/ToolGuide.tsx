"use client";
import { HelpCircle } from "lucide-react";

const CATEGORY_TIPS: Record<string, { steps: string[]; faqQ: string; faqA: string }> = {
  safety: {
    steps: [
      "Paste the suspicious link, phone number, bank details, or upload the screenshot above.",
      "Tap the green action button to run verification or forensic analysis.",
      "Review the risk report carefully—and always confirm bank transfers inside your banking app.",
    ],
    faqQ: "Does Hustler Tools store my screenshots or checked links?",
    faqA: "No. Fake Receipt analysis, Phone Number checks, and Screenshot OCR run right inside your device browser. Secret Notes are encrypted in your browser and permanently deleted after 1 view.",
  },
  document: {
    steps: [
      "Tap the upload box to select your PDF, Word (.docx), or image file from your phone.",
      "Choose your options (such as page range or ID front/back) and tap Convert.",
      "Download your finished PDF or Word document in 1 click.",
    ],
    faqQ: "Are my private documents uploaded to a server?",
    faqA: "No! Document conversions run locally inside your browser so your IDs, certificates, and contracts stay private and use less mobile data.",
  },
  image: {
    steps: [
      "Upload any JPG, PNG, or WEBP photo from your camera or gallery.",
      "Pick your compression target, dimensions, background tolerance, or new format.",
      "Preview the output and download your optimized photo.",
    ],
    faqQ: "Will compressing or resizing ruin photo clarity?",
    faqA: "Our smart canvas engine preserves sharp text and edges while shrinking large photos down to WhatsApp-friendly and portal-ready sizes.",
  },
  "text-ai": {
    steps: [
      "Paste or type your draft notes, essay, or caption into the text box.",
      "Select your preferred tone (if rewriting) and tap Process.",
      "Copy the polished result or download it as a .txt file.",
    ],
    faqQ: "Does it still work if my internet is slow or off?",
    faqA: "Yes! When online it uses fast AI models, and when offline or on poor network it switches automatically to a built-in grammar, paraphrase, and summary engine.",
  },
  business: {
    steps: [
      "Fill in your business name, customer details, items, or numbers in the form.",
      "Preview your profit, logo, or summary live on screen.",
      "Download as a clean PDF/PNG or save locally on your device.",
    ],
    faqQ: "Will my Daily Sales records disappear when I close the browser?",
    faqA: "No. Your sales entries save locally on your phone—and if you tap Sync in the top bar with Google, they also back up safely to the cloud.",
  },
  money: {
    steps: [
      "Enter your loan amount, group members, or currency amount.",
      "View live breakdowns, repayment totals, or converted amounts instantly.",
      "Save contribution updates locally or refresh live exchange rates anytime.",
    ],
    faqQ: "Can I use the Currency Converter without data?",
    faqA: "Yes. Once loaded online, exchange rates are cached on your phone so you can still calculate conversions even with poor or zero network.",
  },
  whatsapp: {
    steps: [
      "Enter your WhatsApp phone number with country code or upload your exported .txt chat.",
      "Generate your custom wa.me link, QR code, or PDF evidence file.",
      "Copy, test, or share directly into WhatsApp in 1 tap.",
    ],
    faqQ: "Does WhatsApp Chat to PDF accept both Android and iPhone exports?",
    faqA: "Yes! Export any chat using 'Without Media' inside WhatsApp and upload the .txt file to turn it into a clean PDF document.",
  },
  everyday: {
    steps: [
      "Enter your trip distance, appliances, date of birth, or QR text.",
      "Results update live on your screen with zero waiting.",
      "Download your QR code or copy your secure password in 1 tap.",
    ],
    faqQ: "Are generated passwords sent over the internet?",
    faqA: "Never. Passwords are created locally using your device's built-in cryptographic random generator.",
  },
  language: {
    steps: [
      "Choose your target language and type or paste your English text or product advert.",
      "Tap Translate to generate natural business or social media phrasing.",
      "Copy the translation or tap Share on WhatsApp to post right away.",
    ],
    faqQ: "Is this good for product adverts and customer replies?",
    faqA: "Yes! The Pidgin and local language translators are tuned specifically for catchy captions, pricing replies, and polite business chats.",
  },
};

export default function ToolGuide({ title, categoryId }: { title: string; categoryId: string }) {
  const tip = CATEGORY_TIPS[categoryId] || CATEGORY_TIPS.everyday;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 space-y-4">
      <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
        <HelpCircle className="h-4 w-4 text-emerald-600" />
        How to Use {title}
      </div>
      <ol className="list-decimal space-y-1.5 pl-5 text-xs text-slate-600 sm:text-sm">
        {tip.steps.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ol>
      <div className="rounded-xl bg-slate-50 p-3.5 text-xs text-slate-600">
        <p className="font-bold text-slate-800">FAQ: {tip.faqQ}</p>
        <p className="mt-1">{tip.faqA}</p>
      </div>
    </section>
  );
}