import React, { useState } from "react";
import { Landmark, LogOut, Menu, X, RotateCcw, MapPin } from "lucide-react";
import { NAV } from "../lib/nav";
import { resetAll } from "../lib/store";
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
  const [open, setOpen] = useState(false);
  const { confirm, node } = useConfirm();

  return (
    <div className="min-h-screen bg-canvas">
      {/* Sidebar */}
      <aside
        className={`fixed z-40 inset-y-0 left-0 w-[260px] bg-brand-800 text-white flex flex-col transition-transform lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center gap-2.5 px-4 h-16 border-b border-white/10">
          <div className="h-9 w-9 rounded-lg bg-white/15 grid place-items-center">
            <Landmark className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <div className="font-semibold text-[15px]">ग्रामपंचायत तोरंगण</div>
            <div className="text-[11px] text-brand-100/80">गाव माहिती प्रणाली</div>
          </div>
          <button className="ml-auto lg:hidden text-white/80" onClick={() => setOpen(false)}>
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-3 px-2.5 space-y-0.5">
          {NAV.map((n) => {
            const Icon = n.icon;
            const on = active === n.id;
            return (
              <button
                key={n.id}
                onClick={() => {
                  onNavigate(n.id);
                  setOpen(false);
                }}
                className={`w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13.5px] text-left transition-colors ${
                  on ? "bg-white text-brand-800 font-semibold shadow-sm" : "text-brand-50/90 hover:bg-white/10"
                }`}
              >
                <span
                  className={`h-6 w-6 shrink-0 grid place-items-center rounded-md text-[11px] font-bold ${
                    on ? "bg-brand-600 text-white" : "bg-white/10 text-brand-100"
                  }`}
                >
                  {n.num}
                </span>
                <Icon className="h-4 w-4 shrink-0 opacity-90" />
                <span className="truncate">{n.short}</span>
              </button>
            );
          })}
        </nav>

        <div className="px-3 py-3 border-t border-white/10">
          <button
            onClick={() =>
              confirm("सर्व माहिती मूळ नमुना डेटावर पुन्हा सेट करायची? तुमचे बदल काढले जातील.", resetAll)
            }
            className="w-full flex items-center gap-2 rounded-lg px-3 py-2 text-[12.5px] text-brand-50/80 hover:bg-white/10"
          >
            <RotateCcw className="h-4 w-4" /> डेटा रीसेट करा
          </button>
        </div>
      </aside>

      {open && <div className="fixed inset-0 z-30 bg-black/40 lg:hidden" onClick={() => setOpen(false)} />}

      {/* Main column */}
      <div className="lg:pl-[260px]">
        <header className="sticky top-0 z-20 h-16 bg-white/90 backdrop-blur border-b border-line flex items-center gap-3 px-4 lg:px-6">
          <button className="lg:hidden p-2 -ml-2 text-ink-600" onClick={() => setOpen(true)}>
            <Menu className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-2 text-sm text-ink-500">
            <MapPin className="h-4 w-4 text-brand-600" />
            <span className="font-medium text-ink-700">गाव:</span> {village}
          </div>
          <div className="ml-auto flex items-center gap-3">
            <div className="text-right leading-tight hidden sm:block">
              <div className="text-[13px] font-semibold text-ink-900">{official}</div>
              <div className="text-[11px] text-ink-400">ग्रामपंचायत अधिकारी</div>
            </div>
            <div className="h-9 w-9 rounded-full bg-brand-100 text-brand-700 grid place-items-center font-semibold">
              {official.trim()[0] || "अ"}
            </div>
            <button onClick={onLogout} className="btn-ghost !px-2.5 !py-2" title="बाहेर पडा">
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </header>

        <main className="p-4 lg:p-6 max-w-[1240px] mx-auto">{children}</main>
      </div>
      {node}
    </div>
  );
}
