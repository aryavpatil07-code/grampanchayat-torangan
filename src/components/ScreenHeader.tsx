import React from "react";
import { ShieldCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export function ScreenHeader({
  icon: Icon,
  num,
  title,
  tabs,
  actions,
  status = "स्वतंत्र डेटा संचय",
}: {
  icon: LucideIcon;
  num: string;
  title: string;
  tabs?: React.ReactNode;
  actions?: React.ReactNode;
  status?: string;
}) {
  return (
    <div className="mb-5">
      <div className="flex items-center gap-3 flex-wrap">
        <div className="h-10 w-10 rounded-xl bg-brand-600 text-white grid place-items-center shadow-sm">
          <Icon className="h-5 w-5" />
        </div>
        <h1 className="text-[20px] font-bold text-ink-900">
          <span className="text-brand-600">{num}.</span> {title}{" "}
          <span className="text-ink-400 font-semibold">— तोरंगण</span>
        </h1>
        <span className="chip bg-brand-100 text-brand-700 ml-auto">
          <ShieldCheck className="h-3.5 w-3.5" /> {status}
        </span>
      </div>
      {(tabs || actions) && (
        <div className="flex items-center justify-between gap-3 flex-wrap mt-4">
          <div>{tabs}</div>
          <div className="flex items-center gap-2 flex-wrap">{actions}</div>
        </div>
      )}
    </div>
  );
}
