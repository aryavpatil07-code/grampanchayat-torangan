import { Building2, CheckCircle2, XCircle, LayoutGrid } from "lucide-react";
import { ModuleHeader } from "../components/ScreenHeader";
import { CrudTable, type Col } from "../components/CrudTable";
import { StatCard, YesNo, toDeva } from "../components/ui";
import { useSlice, setSlice } from "../lib/store";
import type { VillageFacilityRow } from "../lib/seed";
import { NAV } from "../lib/nav";

export function S05Suvidha() {
  const rows = useSlice("suvidha");
  const nav = NAV[4];
  const yes = rows.filter((r) => r.available === "होय").length;
  const no = rows.length - yes;

  const columns: Col<VillageFacilityRow>[] = [
    {
      key: "name",
      header: "सुविधेचे नाव",
      render: (r) => (
        <span className="font-medium text-ink-900 flex items-center gap-2">
          <span className="text-lg leading-none">{r.icon}</span> {r.name}
        </span>
      ),
    },
    {
      key: "available",
      header: "उपलब्धता",
      render: (r, update) => <YesNo value={r.available} onChange={(v) => update({ available: v })} />,
    },
    { key: "place", header: "प्रभाग / ठिकाण" },
    { key: "pramukh", header: "प्रमुख व्यक्ती" },
    { key: "mobile", header: "मोबाईल नं.", mono: true },
  ];

  return (
    <div>
      <ModuleHeader icon={nav.icon} num="५" title="गावात असलेल्या सुविधा" titleEn="Village Facilities & Amenities" subtitle="ग्रामपंचायत तोरंगण (त्र्यंबक) · गाव सुविधा व सोयी नोंदवही" status="स्वतंत्र डेटा संचय" statusEn="Isolated Storage" />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
        <StatCard label="एकूण सुविधा" labelEn="Total Facilities" value={toDeva(rows.length)} icon={<LayoutGrid className="h-5 w-5" />} />
        <StatCard label="एकूण उपलब्ध - होय" labelEn="Available - Yes" value={toDeva(yes)} icon={<CheckCircle2 className="h-5 w-5" />} />
        <StatCard label="उपलब्ध नाही - नाही" labelEn="Unavailable - No" value={toDeva(no)} tone="danger" icon={<XCircle className="h-5 w-5" />} />
      </div>

      <CrudTable<VillageFacilityRow>
        title="मुख्य व करटन गाव सुविधा यादी"
        tableTag="village_facilities_table"
        columns={columns}
        rows={rows}
        onChange={(r) => setSlice("suvidha", r)}
        excelBase="village_facilities"
        searchKeys={["name", "place", "pramukh"]}
        addLabel="नवीन सुविधा जोडा"
        defaults={{ icon: "🏢", name: "", available: "होय", place: "", pramukh: "", mobile: "" }}
        formFields={[
          { key: "icon", label: "चिन्ह (emoji)", placeholder: "🏢" },
          { key: "name", label: "सुविधेचे नाव" },
          { key: "available", label: "उपलब्धता", type: "select", options: ["होय", "नाही"] },
          { key: "place", label: "प्रभाग / ठिकाण", full: true },
          { key: "pramukh", label: "प्रमुख व्यक्ती" },
          { key: "mobile", label: "मोबाईल नं.", type: "tel" },
        ]}
      />
    </div>
  );
}
