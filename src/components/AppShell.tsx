import { useRef } from "react";
import { Landmark, LogOut, MapPin, RotateCcw, Cloud, CloudOff, Loader2, Check } from "lucide-react";
import { NAV } from "../lib/nav";
import { resetAll, useSaveStatus } from "../lib/store";
import { isCloud } from "../lib/supabase";
import { useConfirm } from "./ui";

export function AppShell({
  active,
  onNavigate,
  official,
  village,
  onLogout,
  children,
}: {
  active: string;
  onNavigate: (id: string) => void;
  official: string;
  village: string;
  onLogout: () => void;
  children: React.ReactNode;
}) {
  const { confirm, node } = useConfirm();
  const navRef = useRef<HTMLDivElement>(null);

  return (
    <div className="min-h-screen bg-canvas">
      {/* Top brand bar */}
      <header className="sticky top-0 z-30 bg-white border-b border-line">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-6">
          <div className="h-15 flex items-center gap-3 py-2.5">
            <div className="h-10 w-10 rounded-xl bg-brand-800 text-white grid place-items-center shrink-0">
              <Landmark className="h-5 w-5" />
            </div>
            <div className="leading-tight min-w-0">
              <div className="font-bold text-[15px] text-ink-900 truncate">
                ग्रामपंचायत तोरंगण <span className="text-ink-400 font-semibold">(त्र्यंबक)</span>
              </div>
              <div className="text-[11px] text-ink-400 truncate">तालुका त्र्यंबकेश्वर · जिल्हा नाशिक · गाव माहिती प्रणाली</div>
            </div>
            <div className="ml-auto flex items-center gap-2 sm:gap-3">
              <div className="hidden sm:flex items-center gap-1.5 text-[13px] text-ink-500 bg-canvas border border-line rounded-lg px-2.5 py-1.5">
                <MapPin className="h-3.5 w-3.5 text-brand-600" /> {village}
              </div>
              <div className="text-right leading-tight hidden md:block">
                <div className="text-[13px] font-semibold text-ink-900">{official}</div>
                <div className="text-[11px] text-ink-400">ग्रामपंचायत अधिकारी</div>
              </div>
              <div className="h-9 w-9 rounded-full bg-brand-100 text-brand-700 grid place-items-center font-semibold shrink-0">
                {official.trim()[0] || "अ"}
              </div>
              {isCloud && <SaveIndicator />}
              {!isCloud && <button
                onClick={() =>
                  confirm("सर्व माहिती मूळ नमुना डेटावर पुन्हा सेट करायची? तुमचे बदल काढले जातील.", resetAll)
                }
                className="btn-ghost !px-2 !py-2"
                title="डेटा रीसेट करा"
              >
                <RotateCcw className="h-4 w-4" />
              </button>}
              <button onClick={onLogout} className="btn-ghost !px-2.5 !py-2" title="बाहेर पडा">
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Section nav pills */}
          <div ref={navRef} className="flex items-center gap-1.5 overflow-x-auto pb-2 -mx-1 px-1 no-scrollbar">
            {NAV.map((n) => {
              const Icon = n.icon;
              const on = active === n.id;
              return (
                <button
                  key={n.id}
                  onClick={() => {
                    onNavigate(n.id);
                    navRef.current?.scrollTo({ left: 0 });
                  }}
                  className={`shrink-0 inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12.5px] font-medium transition-colors ${
                    on ? "bg-brand-800 text-white shadow-sm" : "bg-canvas text-ink-600 border border-line hover:bg-brand-50 hover:text-brand-700"
                  }`}
                >
                  <span className={`h-5 w-5 grid place-items-center rounded-md text-[10px] font-bold ${on ? "bg-white/20" : "bg-brand-100 text-brand-700"}`}>
                    {n.num}
                  </span>
                  <Icon className="h-3.5 w-3.5" />
                  <span className="whitespace-nowrap">{n.short}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main className="p-4 lg:p-6 max-w-[1280px] mx-auto">{children}</main>
      {node}
    </div>
  );
}

/** Small "saved to database" status pill (cloud mode only). */
function SaveIndicator() {
  const { status, error } = useSaveStatus();
  const base = "hidden sm:inline-flex items-center gap-1.5 text-[12px] rounded-lg px-2.5 py-1.5 border";
  if (status === "error")
    return (
      <span className={`${base} border-red-200 bg-red-50 text-red-700`} title={error}>
        <CloudOff className="h-3.5 w-3.5" /> जतन झाले नाही
      </span>
    );
  if (status === "saving" || status === "loading")
    return (
      <span className={`${base} border-line bg-canvas text-ink-500`}>
        <Loader2 className="h-3.5 w-3.5 animate-spin" /> जतन करत आहे…
      </span>
    );
  if (status === "saved")
    return (
      <span className={`${base} border-brand-100 bg-brand-50 text-brand-700`}>
        <Check className="h-3.5 w-3.5" /> डेटाबेसमध्ये जतन
      </span>
    );
  return (
    <span className={`${base} border-line bg-canvas text-ink-500`}>
      <Cloud className="h-3.5 w-3.5" /> ऑनलाइन
    </span>
  );
}
