export const metadata = {
  title: "Privacy Policy — Hustler Tools",
  description: "How Hustler Tools protects your files, notes, and privacy.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-4 rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-700">
      <h1 className="text-2xl font-extrabold text-slate-900">Privacy Policy</h1>
      <p><strong>Local Processing:</strong> Most document, PDF, image, and calculator tools on Hustler Tools run directly inside your device browser. Your files are not permanently stored on our servers.</p>
      <p><strong>Secret Notes:</strong> Notes are encrypted in your browser before storage and permanently deleted immediately after 1 view or upon expiry.</p>
      <p><strong>Advertising &amp; Cookies:</strong> Free users may see advertisements served by Google AdSense, which uses cookies to display relevant ads. Pro subscribers see zero ads.</p>
      <p><strong>Offline Storage:</strong> Your saved daily sales, savings lists, and preferences are stored locally in your browser storage.</p>
    </div>
  );
}