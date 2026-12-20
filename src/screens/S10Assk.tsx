import { BadgeCheck, LayoutGrid, CheckCircle2, Users, FileText, MapPin, Phone, Hash } from "lucide-react";
import { ModuleHeader } from "../components/ScreenHeader";
import { CrudTable, type Col } from "../components/CrudTable";
import { StatCard, Badge, YesNo, toDeva } from "../components/ui";
import { PhotoUpload } from "../components/PhotoUpload";
import { useSlice, updateSlice } from "../lib/store";
import type { Operator, ServiceRow } from "../lib/seed";
import { NAV } from "../lib/nav";

export function S10Assk() {
  const data = useSlice("assk");
  const nav = NAV[9];
  const active = data.services.filter((s) => s.available === "होय").length;

  const opCols: Col<Operator>[] = [
    {
      key: "photo",
      header: "फोटो",
      excel: false,
      width: "140px",
      render: (r, update) => <PhotoUpload size={38} value={r.photo} label="अपलोड" onChange={(v) => update({ photo: v })} />,
    },
    { key: "name", header: "पूर्ण नाव", render: (r) => <span className="font-medium text-ink-900">{r.name}</span> },
    { key: "role", header: "पद", render: (r) => <Badge color="brand">{r.role}</Badge> },
    { key: "mobile", header: "मोबाईल नं.", mono: true },
  ];

  const svCols: Col<ServiceRow>[] = [
    { key: "name", header: "सुविधेचे नाव", render: (r) => <span className="font-medium text-ink-900">{r.name}</span> },
    { key: "provider", header: "प्रदाता", render: (r) => <Badge color={r.provider === "ASSK" ? "blue" : "brand"}>{r.provider}</Badge> },
    { key: "type", header: "प्रकार" },
    {
      key: "available",
      header: "उपलब्धता",
      render: (r, update) => <YesNo value={r.available} onChange={(v) => update({ available: v })} />,
    },
    { key: "docs", header: "आवश्यक कागदपत्रे" },
    { key: "fee", header: "शेरा / शुल्क" },
  ];

  return (
    <div>
      <ModuleHeader icon={nav.icon} num="१०" title="आपले सरकार सेवा केंद्र — सर्व सुविधा" titleEn="Aaple Sarkar Seva Kendra" subtitle="ग्रामपंचायत तोरंगण (त्र्यंबक) · CSC / ASSK सेवा व चालक नोंदवही" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        <StatCard label="एकूण सुविधा" value={toDeva(data.services.length)} icon={<LayoutGrid className="h-5 w-5" />} />
        <StatCard label="सक्रिय सुविधा" value={toDeva(active)} sub="१ तात्पुरती बंद" icon={<CheckCircle2 className="h-5 w-5" />} />
        <StatCard label="आपले सरकार चालक" value={toDeva(data.operators.length)} icon={<Users className="h-5 w-5" />} />
        <StatCard label="कायदा नोंदी / सेवा" value={toDeva(active)} sub="+१ प्रलंब नोंदवा" icon={<FileText className="h-5 w-5" />} accent="#b45309" tone="warn" />
      </div>

      {/* Center profile + operators */}
      <div className="grid lg:grid-cols-5 gap-4 mb-5">
        <div className="lg:col-span-2 card p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-ink-900">केंद्र प्रोफाइल</h3>
            <Badge color="brand"><CheckCircle2 className="h-3.5 w-3.5" /> Active (चालू)</Badge>
          </div>
          <div className="space-y-2.5 text-[13px]">
            <div className="font-semibold text-ink-900">ग्रामपंचायत तोरंगण आपले सरकार सेवा केंद्र</div>
            <Row icon={<Hash className="h-4 w-4" />} label="CSC / ASSK कोड" value="MH-NSK-TRB-10482" mono />
            <Row icon={<MapPin className="h-4 w-4" />} label="पत्ता" value="ग्रामपंचायत कार्यालय, तोरंगण, ता. त्र्यंबकेश्वर, जि. नाशिक" />
            <Row icon={<Phone className="h-4 w-4" />} label="मोबाईल" value="02594-244108 / 9823011408" mono />
          </div>
        </div>
        <div className="lg:col-span-3">
          <CrudTable<Operator>
            title="चालक व कर्मचारी यादी"
            tableTag="assk_operators_table"
            columns={opCols}
            rows={data.operators}
            onChange={(r) => updateSlice("assk", (c) => ({ ...c, operators: r }))}
            excelBase="assk_operators"
            addLabel="चालक जोडा"
            defaults={{ name: "", role: "Operator", mobile: "" }}
            formFields={[
              { key: "name", label: "पूर्ण नाव", full: true },
              { key: "role", label: "पद", full: true },
              { key: "mobile", label: "मोबाईल नं.", type: "tel" },
            ]}
          />
        </div>
      </div>

      <CrudTable<ServiceRow>
        title="आपले सरकार व ग्रामपंचायत सर्व सुविधा यादी"
        tableTag="assk_facilities_table"
        columns={svCols}
        rows={data.services}
        onChange={(r) => updateSlice("assk", (c) => ({ ...c, services: r }))}
        excelBase="assk_facilities"
        searchKeys={["name", "type", "provider"]}
        addLabel="सुविधा जोडा"
        defaults={{ name: "", provider: "ASSK", type: "Certificates / दाखले", available: "होय", docs: "", fee: "" }}
        formFields={[
          { key: "name", label: "सुविधेचे नाव", full: true },
          { key: "provider", label: "प्रदाता", type: "select", options: ["ASSK", "Grampanchayat"] },
          { key: "type", label: "प्रकार", full: true },
          { key: "available", label: "उपलब्धता", type: "select", options: ["होय", "नाही"] },
          { key: "docs", label: "आवश्यक कागदपत्रे", full: true },
          { key: "fee", label: "शेरा / शुल्क", full: true },
        ]}
      />
    </div>
  );
}

function Row({ icon, label, value, mono }: { icon: React.ReactNode; label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex items-start gap-2">
      <span className="text-brand-500 mt-0.5">{icon}</span>
      <div>
        <div className="text-[11px] text-ink-400">{label}</div>
        <div className={`text-ink-800 ${mono ? "font-mono text-[12px]" : ""}`}>{value}</div>
      </div>
    </div>
  );
}
