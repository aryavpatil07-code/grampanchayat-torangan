import React from "react";
import { ShieldCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface SubTab {
  id: string;
  mr: string;
  en?: string;
  icon?: LucideIcon;
}

export function ModuleHeader({
  icon: Icon,
  num,
  title,
  titleEn,
  subtitle,
  tabs,
  active,
  onTab,
  actions,
  status = "स्वतंत्र डेटा संचय",
  statusEn = "Isolated Schema",
}: {
  icon: LucideIcon;
  num?: string;
  title: string;
  titleEn?: string;
  subtitle?: string;
  tabs?: SubTab[];
  active?: string;
  onTab?: (id: string) => void;
  actions?: React.ReactNode;
  status?: string;
  statusEn?: string;
}) {
  return (
    <div className="card p-4 sm:p-5 mb-5">
      <div className="flex items-start gap-3 flex-wrap">
        <div className="h-11 w-11 rounded-xl bg-brand-800 text-white grid place-items-center shadow-sm shrink-0">
          <Icon className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <h1 className="text-[19px] font-bold text-ink-900 leading-tight">
            {num && <span className="text-brand-700">{num}. </span>}
            {title}
            {titleEn && <span className="text-ink-400 font-semibold text-[16px]"> ({titleEn})</span>}
            <span className="text-ink-400 font-semibold"> — तोरंगण</span>
          </h1>
          {subtitle && <p className="text-[12.5px] text-ink-400 mt-0.5">{subtitle}</p>}
        </div>

        <div className="ml-auto flex items-center gap-2 flex-wrap">
          {tabs && onTab && (
            <div className="inline-flex items-center gap-1 bg-canvas border border-line rounded-xl p-1">
              {tabs.map((t) => {
                const TIcon = t.icon;
                const on = active === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => onTab(t.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12.5px] font-medium transition-colors ${
                      on ? "bg-brand-100 text-brand-800 shadow-sm" : "text-ink-500 hover:text-ink-700"
                    }`}
                  >
                    {TIcon && <TIcon className="h-3.5 w-3.5" />}
                    {t.mr}
                    {t.en && <span className="text-ink-400 font-normal">({t.en})</span>}
                  </button>
                );
              })}
            </div>
          )}
          <span className="chip bg-brand-100 text-brand-700">
            <ShieldCheck className="h-3.5 w-3.5" /> {status} <span className="text-brand-600/70">({statusEn})</span>
          </span>
          {actions}
        </div>
      </div>
    </div>
  );
}
