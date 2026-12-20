import React, { useEffect, useRef, useState } from "react";
import { X, Search, Check, Pencil, Trash2 } from "lucide-react";
import { toDeva } from "../lib/format";

/* --------------------------- Bilingual label --------------------------- */
export function Bil({
  mr,
  en,
  className = "",
  enClass = "text-ink-400 font-normal",
}: {
  mr: React.ReactNode;
  en?: string;
  className?: string;
  enClass?: string;
}) {
  return (
    <span className={className}>
      {mr}
      {en && <span className={`ml-1 ${enClass}`}>({en})</span>}
    </span>
  );
}

/* ------------------------------ Stat card ------------------------------ */
export function StatCard({
  label,
  labelEn,
  value,
  sub,
  icon,
  accent = "#1c6f3f",
  tone = "default",
  pct,
}: {
  label: string;
  labelEn?: string;
  value: React.ReactNode;
  sub?: string;
  icon?: React.ReactNode;
  accent?: string;
  tone?: "default" | "warn" | "danger";
  pct?: number;
}) {
  const bg = tone === "danger" ? "#fef2f2" : tone === "warn" ? "#fffbeb" : "#edf6ef";
  const fg = tone === "danger" ? "#b91c1c" : tone === "warn" ? "#b45309" : accent;
  return (
    <div className="card p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="text-[13px] font-semibold text-ink-700 truncate">{label}</div>
          {labelEn && <div className="text-[11px] text-ink-400 truncate">{labelEn}</div>}
        </div>
        {pct != null ? (
          <span className="chip bg-brand-100 text-brand-700 shrink-0">{toDeva(pct.toFixed(1))}%</span>
        ) : icon ? (
          <div className="shrink-0 h-11 w-11 rounded-xl grid place-items-center" style={{ background: bg, color: fg }}>
            {icon}
          </div>
        ) : null}
      </div>
      <div className="mt-2 text-[26px] leading-none font-bold tnum" style={{ color: fg }}>
        {value}
      </div>
      {sub && <div className="mt-2 text-[11.5px] text-ink-400 truncate">{sub}</div>}
      {pct != null && (
        <div className="mt-2.5 h-1.5 rounded-full bg-brand-50 overflow-hidden">
          <div className="h-full rounded-full" style={{ width: `${Math.min(100, pct)}%`, background: accent }} />
        </div>
      )}
    </div>
  );
}

/* ------------------------------- Badge --------------------------------- */
export function Badge({
  children,
  color = "brand",
  style,
}: {
  children: React.ReactNode;
  color?: "brand" | "amber" | "red" | "slate" | "blue";
  style?: React.CSSProperties;
}) {
  const map: Record<string, string> = {
    brand: "bg-brand-100 text-brand-700",
    amber: "bg-amber-100 text-amber-700",
    red: "bg-red-100 text-red-700",
    slate: "bg-slate-100 text-slate-600",
    blue: "bg-sky-100 text-sky-700",
  };
  return (
    <span className={`chip ${map[color]}`} style={style}>
      {children}
    </span>
  );
}

/* ------------------------- Toggle होय / नाही ---------------------------- */
export function YesNo({
  value,
  onChange,
}: {
  value: "होय" | "नाही";
  onChange: (v: "होय" | "नाही") => void;
}) {
  const yes = value === "होय";
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value as "होय" | "नाही")}
      className={`rounded-lg border px-2.5 py-1.5 text-[13px] font-medium focus:outline-none focus:ring-2 focus:ring-brand-200 cursor-pointer ${
        yes
          ? "bg-brand-50 border-brand-200 text-brand-700"
          : "bg-red-50 border-red-200 text-red-600"
      }`}
    >
      <option value="होय">होय</option>
      <option value="नाही">नाही</option>
    </select>
  );
}

/* ------------------------------ Search box ----------------------------- */
export function SearchBox({
  value,
  onChange,
  placeholder = "शोधा...",
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div className="relative flex-1 min-w-[180px]">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
      <input
        className="input pl-9"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}

/* --------------------------- Section heading --------------------------- */
export function SectionTitle({
  index,
  children,
  tableTag,
  right,
  desc,
}: {
  index?: string;
  children: React.ReactNode;
  tableTag?: string;
  right?: React.ReactNode;
  desc?: React.ReactNode;
}) {
  return (
    <div className="mb-3">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <h2 className="text-[15px] font-semibold text-ink-900 flex items-center gap-2 flex-wrap">
          {index && <span className="text-brand-700">{index}</span>}
          {children}
          {tableTag && (
            <span className="font-mono text-[11px] font-normal text-ink-400 bg-canvas border border-line rounded px-1.5 py-0.5">
              {tableTag}
            </span>
          )}
        </h2>
        {right}
      </div>
      {desc && <p className="text-[12px] text-ink-400 mt-1">{desc}</p>}
    </div>
  );
}

/* ------------------------------- Avatar -------------------------------- */
export function Avatar({ name, color }: { name: string; color?: string }) {
  const letter = name.replace(/^(डॉ\.|श्री\.|श्रीमती|कु\.)\s*/, "").trim()[0] || "?";
  return (
    <div
      className="h-9 w-9 shrink-0 rounded-full grid place-items-center text-sm font-semibold text-white"
      style={{ background: color || "#1f7d44" }}
    >
      {letter}
    </div>
  );
}

/* -------------------------------- Modal -------------------------------- */
export function Modal({
  open,
  title,
  onClose,
  children,
  footer,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 overflow-y-auto">
      <div className="fixed inset-0 bg-ink-900/40 backdrop-blur-[1px]" onClick={onClose} />
      <div className="relative card shadow-pop w-full max-w-lg mt-12 mb-8 animate-[pop_.12s_ease]">
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-line">
          <h3 className="font-semibold text-ink-900">{title}</h3>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-canvas text-ink-500">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="px-5 py-4">{children}</div>
        {footer && (
          <div className="flex items-center justify-end gap-2 px-5 py-3.5 border-t border-line bg-canvas/60 rounded-b-xl2">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------------- Form field (modal inputs) ---------------------- */
export type FieldDef = {
  key: string;
  label: string;
  type?: "text" | "number" | "select" | "tel";
  options?: string[];
  placeholder?: string;
  full?: boolean;
};

export function FormFields({
  fields,
  value,
  onChange,
}: {
  fields: FieldDef[];
  value: Record<string, any>;
  onChange: (v: Record<string, any>) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-3.5">
      {fields.map((f) => (
        <div key={f.key} className={f.full ? "col-span-2" : "col-span-2 sm:col-span-1"}>
          <label className="label">{f.label}</label>
          {f.type === "select" ? (
            <select
              className="input cursor-pointer"
              value={value[f.key] ?? ""}
              onChange={(e) => onChange({ ...value, [f.key]: e.target.value })}
            >
              <option value="">-- निवडा --</option>
              {f.options?.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          ) : (
            <input
              className="input"
              type={f.type === "number" ? "number" : "text"}
              inputMode={f.type === "number" ? "decimal" : undefined}
              value={value[f.key] ?? ""}
              placeholder={f.placeholder}
              onChange={(e) =>
                onChange({
                  ...value,
                  [f.key]: f.type === "number" ? Number(e.target.value) : e.target.value,
                })
              }
            />
          )}
        </div>
      ))}
    </div>
  );
}

/* ------------------------- Row action buttons -------------------------- */
export function RowActions({
  onEdit,
  onDelete,
  editLabel = "संपादित",
  delLabel = "काढा",
  icons,
}: {
  onEdit?: () => void;
  onDelete?: () => void;
  editLabel?: string;
  delLabel?: string;
  icons?: boolean;
}) {
  if (icons) {
    return (
      <div className="flex items-center gap-1 justify-end">
        {onEdit && (
          <button onClick={onEdit} title="संपादित करा" className="p-1.5 rounded-lg text-ink-500 hover:bg-brand-50 hover:text-brand-700">
            <Pencil className="h-4 w-4" />
          </button>
        )}
        {onDelete && (
          <button onClick={onDelete} title="काढा" className="p-1.5 rounded-lg text-ink-500 hover:bg-red-50 hover:text-red-600">
            <Trash2 className="h-4 w-4" />
          </button>
        )}
      </div>
    );
  }
  return (
    <div className="flex items-center gap-1.5 justify-end">
      {onEdit && (
        <button onClick={onEdit} className="btn-edit">
          <Pencil className="h-3.5 w-3.5" /> {editLabel}
        </button>
      )}
      {onDelete && (
        <button onClick={onDelete} className="btn-del">
          <Trash2 className="h-3.5 w-3.5" /> {delLabel}
        </button>
      )}
    </div>
  );
}

/* ------------------------------- Pager --------------------------------- */
export function Pager({
  page,
  pages,
  onPage,
  total,
  tag,
}: {
  page: number;
  pages: number;
  onPage: (p: number) => void;
  total?: number;
  tag?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3 mt-3 text-[12.5px] text-ink-500">
      <span>
        {total != null ? `एकूण ${toDeva(total)} नोंदी` : ""} {tag && <span className="font-mono text-ink-400">({tag})</span>}
      </span>
      <div className="flex items-center gap-1.5">
        <button className="btn-edit" disabled={page <= 1} onClick={() => onPage(page - 1)}>
          मागील
        </button>
        <span className="px-2">पान {toDeva(page)} / {toDeva(pages)}</span>
        <button className="btn-edit" disabled={page >= pages} onClick={() => onPage(page + 1)}>
          पुढील
        </button>
      </div>
    </div>
  );
}

/* --------------------------- Segmented tabs ---------------------------- */
export function Segmented({
  tabs,
  active,
  onChange,
}: {
  tabs: { id: string; label: React.ReactNode; icon?: React.ReactNode }[];
  active: string;
  onChange: (id: string) => void;
}) {
  return (
    <div className="inline-flex items-center gap-1 bg-canvas border border-line rounded-xl p-1">
      {tabs.map((t) => (
        <button
          key={t.id}
          onClick={() => onChange(t.id)}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[13px] font-medium transition-colors ${
            active === t.id
              ? "bg-white text-brand-700 shadow-sm border border-line"
              : "text-ink-500 hover:text-ink-700"
          }`}
        >
          {t.icon}
          {t.label}
        </button>
      ))}
    </div>
  );
}

/* ---------------- Confirm-on-click delete (no window dialogs) ---------- */
export function useConfirm() {
  const [pending, setPending] = useState<null | { msg: string; cb: () => void }>(null);
  const node = pending ? (
    <Modal
      open
      title="पुष्टी करा"
      onClose={() => setPending(null)}
      footer={
        <>
          <button className="btn-ghost" onClick={() => setPending(null)}>
            रद्द करा
          </button>
          <button
            className="btn bg-red-600 text-white hover:bg-red-700 px-3.5 py-2"
            onClick={() => {
              pending.cb();
              setPending(null);
            }}
          >
            <Check className="h-4 w-4" /> होय, काढा
          </button>
        </>
      }
    >
      <p className="text-sm text-ink-700">{pending.msg}</p>
    </Modal>
  ) : null;
  return { confirm: (msg: string, cb: () => void) => setPending({ msg, cb }), node };
}

export { toDeva };

/* tiny keyframe for modal */
const style = document.createElement("style");
style.textContent =
  "@keyframes pop{from{opacity:.4;transform:translateY(6px) scale(.98)}to{opacity:1;transform:none}}";
if (typeof document !== "undefined" && !document.getElementById("gp-kf")) {
  style.id = "gp-kf";
  document.head.appendChild(style);
}
