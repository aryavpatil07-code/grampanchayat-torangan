import { useState } from "react";
import { Droplets, Zap, Gauge, Sun, MapPin } from "lucide-react";
import { ModuleHeader } from "../components/ScreenHeader";
import { CrudTable, type Col } from "../components/CrudTable";
import { StatCard, Badge, YesNo, toDeva } from "../components/ui";
import { useSlice, updateSlice } from "../lib/store";
import type { WaterRow } from "../lib/seed";
import { NAV } from "../lib/nav";

const num = (s: string) => parseFloat(String(s).replace(/[^\d.]/g, "")) || 0;

export function S06Pani() {
  const pani = useSlice("pani");
  const nav = NAV[5];
  const villages = Object.keys(pani);
  const [v, setV] = useState(villages[0]);
  const rows = pani[v] ?? [];

  const hp = rows.reduce((s, r) => s + num(r.pump), 0);
  const meters = rows.filter((r) => r.meter === "होय").length;
  const solar = rows.reduce((s, r) => s + num(r.solar), 0);

  const columns: Col<WaterRow>[] = [
    { key: "name", header: "नळ धारकाचे नाव", render: (r) => <span className="font-medium text-ink-900">{r.name}</span> },
    { key: "mobile", header: "मोबाईल नं.", mono: true },
    { key: "house", header: "घर क्र.", mono: true },
    { key: "prabhag", header: "प्रभाग / वस्ती" },
    { key: "pump", header: "पंप", align: "center", render: (r) => <Badge color="blue">{r.pump}</Badge> },
    {
      key: "meter",
      header: "मीटर जोडणी?",
      align: "center",
      render: (r, update) => <YesNo value={r.meter} onChange={(x) => update({ meter: x })} />,
    },
    { key: "meterNo", header: "मीटर क्रमांक", mono: true },
    { key: "solar", header: "सोलर युनिट" },
    {
      key: "status",
      header: "स्थिती",
      align: "center",
      render: (r) => <Badge color={r.status === "सक्रिय" ? "brand" : "red"}>{r.status}</Badge>,
    },
  ];

  return (
    <div>
      <ModuleHeader
        icon={nav.icon}
        num="६"
        title="नळ पाणी पुरवठा योजना"
        titleEn="Nal Pani Puravtha Yojana"
        subtitle="ग्रामपंचायत तोरंगण (त्र्यंबक) · पाडानिहाय नळ, पंप व मीटर जोडणी नोंद"
        active={v}
        onTab={setV}
        tabs={villages.map((name) => ({ id: name, mr: name, icon: MapPin }))}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        <StatCard label="एकूण नळ धारक" value={toDeva(rows.length)} sub={`${toDeva(rows.filter((r) => r.status === "सक्रिय").length)} सक्रिय जोडणी`} icon={<Droplets className="h-5 w-5" />} />
        <StatCard label="एकूण एच.पी. पंप" value={`${toDeva(hp.toFixed(1))} HP`} sub="पंप जोडणी" icon={<Zap className="h-5 w-5" />} />
        <StatCard label="मीटर जोडणी संख्या" value={toDeva(meters)} sub="डिजिटल मीटर" icon={<Gauge className="h-5 w-5" />} />
        <StatCard label="एकूण सोलर युनिट्स" value={toDeva(solar)} sub="सोलर पंप" icon={<Sun className="h-5 w-5" />} accent="#b45309" tone="warn" />
      </div>

      <CrudTable<WaterRow>
        title={`नळ धारक यादी — ${v}`}
        tableTag={`pani_puravtha_table`}
        columns={columns}
        rows={rows}
        onChange={(r) => updateSlice("pani", (p) => ({ ...p, [v]: r }))}
        excelBase={`pani_puravtha_${v}`}
        searchKeys={["name", "house", "meterNo"]}
        addLabel="नवीन नळ जोडणी जोडा"
        defaults={{ name: "", mobile: "", house: "", prabhag: "", pump: "3.0 HP", meter: "होय", meterNo: "", solar: "1 Unit / 2 kW", status: "सक्रिय" }}
        formFields={[
          { key: "name", label: "नळ धारकाचे नाव", full: true },
          { key: "mobile", label: "मोबाईल नं.", type: "tel" },
          { key: "house", label: "घर क्र." },
          { key: "prabhag", label: "प्रभाग / वस्ती", full: true },
          { key: "pump", label: "पंप (HP)", placeholder: "5.0 HP" },
          { key: "meter", label: "मीटर जोडणी?", type: "select", options: ["होय", "नाही"] },
          { key: "meterNo", label: "मीटर क्रमांक" },
          { key: "solar", label: "सोलर युनिट", placeholder: "1 Unit / 3 kW" },
          { key: "status", label: "स्थिती", type: "select", options: ["सक्रिय", "बंद"] },
        ]}
      />

      <div className="grid md:grid-cols-3 gap-4 mt-5">
        {villages.map((name) => (
          <button
            key={name}
            onClick={() => setV(name)}
            className={`card p-4 text-left transition ${name === v ? "ring-2 ring-brand-300" : "hover:border-brand-200"}`}
          >
            <div className="flex items-center justify-between">
              <span className="font-semibold text-ink-900">{name}</span>
              <Badge>{toDeva((pani[name] ?? []).length)} नोंदी</Badge>
            </div>
            <div className="font-mono text-[11px] text-ink-400 mt-1">pani_puravtha_{name}_table</div>
          </button>
        ))}
      </div>
    </div>
  );
}
