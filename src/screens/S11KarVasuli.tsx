import { useState } from "react";
import { ReceiptIndianRupee, Wallet, Percent, TrendingUp, Plus, Pencil, Trash2 } from "lucide-react";
import { ModuleHeader } from "../components/ScreenHeader";
import { StatCard, Badge, Modal, FormFields, useConfirm, SectionTitle, RowActions, toDeva } from "../components/ui";
import { ExcelBar } from "../components/ExcelBar";
import { rupeesDeva } from "../lib/format";
import { useSlice, setSlice, uid } from "../lib/store";
import type { TaxRow } from "../lib/seed";
import { NAV } from "../lib/nav";

export function S11KarVasuli() {
  const rows = useSlice("karVasuli");
  const nav = NAV[10];
  const { confirm, node } = useConfirm();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<TaxRow | null>(null);
  const [draft, setDraft] = useState<Record<string, any>>({});
  const [penalty, setPenalty] = useState(false);

  const demand = (r: TaxRow) => r.demandPrev + r.demandCurr;
  const totalDemand = rows.reduce((s, r) => s + demand(r), 0);
  const totalCollected = rows.reduce((s, r) => s + r.collected, 0);
  const outstanding = totalDemand - totalCollected;
  const dand = penalty ? Math.round(outstanding * 0.05) : 0;

  function setCollected(id: string, v: number) {
    setSlice("karVasuli", rows.map((r) => (r.id === id ? { ...r, collected: v } : r)));
  }
  function save() {
    if (editing) setSlice("karVasuli", rows.map((r) => (r.id === editing.id ? ({ ...r, ...draft } as TaxRow) : r)));
    else setSlice("karVasuli", [...rows, { ...draft, id: uid("tax"), collected: Number(draft.collected) || 0 } as TaxRow]);
    setOpen(false);
    setEditing(null);
    setDraft({});
  }

  const excelCols = [
    { key: "name", header: "कराचे नाव" },
    { key: "demandPrev", header: "मागील मागणी" },
    { key: "demandCurr", header: "चालू मागणी" },
    { key: "collected", header: "वसुली" },
    { key: "method", header: "पद्धती" },
  ];

  return (
    <div>
      <ModuleHeader
        icon={nav.icon}
        num="११"
        title="ग्रामपंचायत कर वसुली"
        titleEn="Kar Vasuli"
        subtitle="ग्रामपंचायत तोरंगण (त्र्यंबक) · घरपट्टी, पाणीपट्टी व इतर कर वसुली"
        actions={
          <button
            onClick={() => setPenalty((p) => !p)}
            className={`btn ${penalty ? "bg-amber-500 text-white" : "btn-ghost"} !px-3 !py-2`}
          >
            <Percent className="h-4 w-4" /> {penalty ? "५% दंड लागू आहे" : "५% दंड थकबाकीवर लागू करा"}
          </button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        <StatCard label="एकूण मागणी (चालू + मागील)" value={rupeesDeva(totalDemand)} sub="सिद्धांक मिळकत" icon={<ReceiptIndianRupee className="h-5 w-5" />} />
        <StatCard label="एकूण वसुली" value={rupeesDeva(totalCollected)} sub={`ऑनलाईन + रोख`} icon={<Wallet className="h-5 w-5" />} />
        <StatCard label="एकूण ५% दंड रक्कम" value={rupeesDeva(dand)} sub="थकबाकीवरील दंड" icon={<Percent className="h-5 w-5" />} tone="warn" accent="#b45309" />
        <StatCard label="वसूल / थकबाकी" value={rupeesDeva(outstanding)} sub="शिल्लक रक्कम" icon={<TrendingUp className="h-5 w-5" />} tone={outstanding > 0 ? "danger" : "default"} />
      </div>

      <div className="card p-4 sm:p-5">
        <SectionTitle index="२.१" tableTag="kar_vasuli_table" right={
          <div className="flex items-center gap-2 flex-wrap">
            <ExcelBar columns={excelCols} rows={rows as any} fileBase="kar_vasuli" sample={rows[0] as any}
              onImport={(imp) => setSlice("karVasuli", [...rows, ...imp.map((r) => ({ name: "", demandPrev: 0, demandCurr: 0, collected: 0, method: "ऑनलाईन", ...r, id: uid("imp") } as TaxRow))])} compact />
            <button className="btn-primary" onClick={() => { setEditing(null); setDraft({ name: "", demandPrev: 0, demandCurr: 0, collected: 0, method: "ऑनलाईन" }); setOpen(true); }}>
              <Plus className="h-4 w-4" /> Add Assessment Record
            </button>
          </div>
        }>
          कर व पाणीपट्टी वसुली — सक्षम पंचायत (स्वनिधी व लोकवर्गणी)
        </SectionTitle>

        <div className="table-wrap rounded-xl border border-line">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="th w-10">अ.क्र.</th>
                <th className="th">कराचे नाव</th>
                <th className="th text-right">मागील मागणी</th>
                <th className="th text-right">चालू मागणी</th>
                <th className="th text-right">एकूण मागणी</th>
                <th className="th text-right">वसुली</th>
                <th className="th text-center">वसुली %</th>
                <th className="th">पद्धती</th>
                <th className="th text-right w-20">कृती</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => {
                const d = demand(r);
                const pct = d > 0 ? Math.round((r.collected / d) * 100) : 0;
                return (
                  <tr key={r.id} className="hover:bg-brand-50/40">
                    <td className="td text-ink-400">{toDeva(i + 1)}</td>
                    <td className="td font-medium text-ink-900">{r.name}</td>
                    <td className="td text-right tnum">{toDeva(r.demandPrev.toLocaleString("en-IN"))}</td>
                    <td className="td text-right tnum">{toDeva(r.demandCurr.toLocaleString("en-IN"))}</td>
                    <td className="td text-right tnum font-semibold">{toDeva(d.toLocaleString("en-IN"))}</td>
                    <td className="td text-right">
                      <input
                        type="number"
                        value={r.collected}
                        onChange={(e) => setCollected(r.id, Number(e.target.value))}
                        className="w-24 text-right rounded-lg border border-line px-2 py-1 text-[13px] tnum focus:outline-none focus:ring-2 focus:ring-brand-200"
                      />
                    </td>
                    <td className="td text-center">
                      <Badge color={pct >= 100 ? "brand" : pct > 0 ? "amber" : "slate"}>{toDeva(pct)}%</Badge>
                    </td>
                    <td className="td">{r.method}</td>
                    <td className="td">
                      <RowActions
                        onEdit={() => { setEditing(r); setDraft({ ...r }); setOpen(true); }}
                        onDelete={() => confirm("ही कर नोंद काढायची?", () => setSlice("karVasuli", rows.filter((x) => x.id !== r.id)))}
                      />
                    </td>
                  </tr>
                );
              })}
              {/* totals */}
              <tr className="bg-brand-50 font-semibold">
                <td className="td" />
                <td className="td text-brand-800">एकूण एकत्रित वसुली</td>
                <td className="td text-right tnum">{toDeva(rows.reduce((s, r) => s + r.demandPrev, 0).toLocaleString("en-IN"))}</td>
                <td className="td text-right tnum">{toDeva(rows.reduce((s, r) => s + r.demandCurr, 0).toLocaleString("en-IN"))}</td>
                <td className="td text-right tnum text-brand-800">{toDeva(totalDemand.toLocaleString("en-IN"))}</td>
                <td className="td text-right tnum text-brand-800">{toDeva(totalCollected.toLocaleString("en-IN"))}</td>
                <td className="td text-center">
                  <Badge>{toDeva(totalDemand > 0 ? Math.round((totalCollected / totalDemand) * 100) : 0)}%</Badge>
                </td>
                <td className="td" colSpan={2} />
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={open}
        title={editing ? "कर नोंद संपादित करा" : "नवीन कर नोंद जोडा"}
        onClose={() => { setOpen(false); setEditing(null); }}
        footer={<><button className="btn-ghost" onClick={() => { setOpen(false); setEditing(null); }}>रद्द करा</button><button className="btn-primary" onClick={save}>जतन करा</button></>}
      >
        <FormFields
          fields={[
            { key: "name", label: "कराचे नाव", full: true },
            { key: "demandPrev", label: "मागील मागणी (₹)", type: "number" },
            { key: "demandCurr", label: "चालू मागणी (₹)", type: "number" },
            { key: "collected", label: "वसुली (₹)", type: "number" },
            { key: "method", label: "वसुली पद्धती", full: true, type: "select", options: ["ऑनलाईन", "रोख", "–"] },
          ]}
          value={draft}
          onChange={setDraft}
        />
      </Modal>
      {node}
    </div>
  );
}
