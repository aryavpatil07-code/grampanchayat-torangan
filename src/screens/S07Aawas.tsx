import { useState } from "react";
import { Home, Users2, CheckCircle2, Layers } from "lucide-react";
import { ModuleHeader } from "../components/ScreenHeader";
import { CrudTable, type Col } from "../components/CrudTable";
import { StatCard, Badge, toDeva } from "../components/ui";
import { useSlice, updateSlice } from "../lib/store";
import type { BeneficiaryRow } from "../lib/seed";
import { NAV } from "../lib/nav";

const STATUS: Record<string, { label: string; color: "brand" | "amber" | "red" }> = {
  Completed: { label: "पूर्ण", color: "brand" },
  "In Progress": { label: "सुरू", color: "amber" },
  Pending: { label: "प्रलंबित", color: "red" },
};

export function S07Aawas() {
  const data = useSlice("aawas");
  const nav = NAV[6];
  const [scheme, setScheme] = useState(data.schemes[0].id);
  const b = data.beneficiaries;

  const columns: Col<BeneficiaryRow>[] = [
    { key: "name", header: "लाभार्थीचे नाव", render: (r) => <span className="font-medium text-ink-900">{r.name}</span> },
    { key: "village", header: "गाव" },
    { key: "sanction", header: "मंजुरी क्र.", mono: true },
    {
      key: "tappa",
      header: "टप्पा",
      render: (r, update) => (
        <select
          className="rounded-lg border border-line bg-white px-2 py-1 text-[13px] focus:outline-none focus:ring-2 focus:ring-brand-200"
          value={r.tappa}
          onChange={(e) => update({ tappa: e.target.value })}
        >
          <option>Tappa 1</option>
          <option>Tappa 2</option>
        </select>
      ),
    },
    {
      key: "status",
      header: "बांधकाम स्थिती",
      render: (r, update) => (
        <select
          className={`rounded-lg border px-2 py-1 text-[13px] font-medium focus:outline-none focus:ring-2 focus:ring-brand-200 ${
            r.status === "Completed"
              ? "bg-brand-50 border-brand-200 text-brand-700"
              : r.status === "In Progress"
              ? "bg-amber-50 border-amber-200 text-amber-700"
              : "bg-red-50 border-red-200 text-red-600"
          }`}
          value={r.status}
          onChange={(e) => update({ status: e.target.value as BeneficiaryRow["status"] })}
        >
          <option value="Completed">Completed</option>
          <option value="In Progress">In Progress</option>
          <option value="Pending">Pending</option>
        </select>
      ),
    },
    { key: "installment", header: "हप्ता वितरण" },
    { key: "note", header: "शेरा" },
  ];

  return (
    <div>
      <ModuleHeader icon={nav.icon} num="७" title="योजना — आवास योजना" titleEn="Aawas Yojana" subtitle="ग्रामपंचायत तोरंगण (त्र्यंबक) · घरकुल योजना लाभार्थी नोंदवही" />

      {/* Scheme chips */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 mb-5">
        {data.schemes.map((s) => (
          <button
            key={s.id}
            onClick={() => setScheme(s.id)}
            className={`card p-3.5 text-left transition ${scheme === s.id ? "ring-2 ring-brand-400 bg-brand-50/50" : "hover:border-brand-200"}`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="font-semibold text-[13px] text-ink-900 leading-snug">{s.name}</div>
              {s.count != null && <Badge>{toDeva(s.count)}</Badge>}
            </div>
            <div className="text-[11px] text-ink-400 mt-1.5">{s.sub}</div>
          </button>
        ))}
      </div>

      <h2 className="text-[17px] font-bold text-ink-900 mb-4">
        {data.schemes.find((s) => s.id === scheme)?.name}
      </h2>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        <StatCard label="एकूण लाभार्थी" value={toDeva(b.length)} sub="निवडलेल्या योजनेतील सर्व नोंदी" icon={<Users2 className="h-5 w-5" />} />
        <StatCard label="टप्पा १ लाभार्थी" value={toDeva(b.filter((x) => x.tappa === "Tappa 1").length)} sub="प्रथम टप्पा मंजूर" icon={<Layers className="h-5 w-5" />} />
        <StatCard label="टप्पा २ लाभार्थी" value={toDeva(b.filter((x) => x.tappa === "Tappa 2").length)} sub="द्वितीय टप्पा मंजूर" icon={<Layers className="h-5 w-5" />} />
        <StatCard label="मंजूर / पूर्ण घरे" value={toDeva(b.filter((x) => x.status === "Completed").length)} sub="बांधकाम पूर्ण" icon={<CheckCircle2 className="h-5 w-5" />} />
      </div>

      <CrudTable<BeneficiaryRow>
        title="लाभार्थी यादी"
        tableTag="aawas_beneficiaries_table"
        columns={columns}
        rows={b}
        onChange={(r) => updateSlice("aawas", (c) => ({ ...c, beneficiaries: r }))}
        excelBase="aawas_beneficiaries"
        searchKeys={["name", "village", "sanction"]}
        addLabel="नवीन लाभार्थी जोडा"
        defaults={{ name: "", village: "Torangan", sanction: "", tappa: "Tappa 1", status: "Pending", installment: "", note: "" }}
        formFields={[
          { key: "name", label: "लाभार्थीचे नाव", full: true },
          { key: "village", label: "गाव", type: "select", options: ["Torangan", "Metkavra", "Hedpada"] },
          { key: "sanction", label: "मंजुरी क्र.", placeholder: "MH-NSK-2026-xxx" },
          { key: "tappa", label: "टप्पा", type: "select", options: ["Tappa 1", "Tappa 2"] },
          { key: "status", label: "बांधकाम स्थिती", type: "select", options: ["Completed", "In Progress", "Pending"] },
          { key: "installment", label: "हप्ता वितरण", full: true },
          { key: "note", label: "शेरा", full: true },
        ]}
      />
    </div>
  );
}
