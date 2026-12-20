import { Mountain, Sprout, Trees, Home as HomeIcon, Wheat, Users, User, UserRound } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { ModuleHeader } from "../components/ScreenHeader";
import { CrudTable, type Col } from "../components/CrudTable";
import { StatCard, SectionTitle, Badge, toDeva } from "../components/ui";

const LAND_EN: Record<string, string> = {
  बागायती: "Bagayti (Irrigated)",
  जिरायती: "Jirayti (Rain-fed)",
  गायरान: "Gairan (Grazing)",
  गावठाण: "Gavthan (Settlement)",
  "वन-जमीन": "Van-Jamin (Forest)",
};
import { useSlice, updateSlice } from "../lib/store";
import type { CropRow, FarmerRow } from "../lib/seed";
import { NAV } from "../lib/nav";

export function S02Bhogolik() {
  const data = useSlice("bhogolik");
  const nav = NAV[1];
  const total = data.landUse.reduce((s, l) => s + l.area, 0);

  const cropCols: Col<CropRow>[] = [
    { key: "name", header: "पिकाचे नाव", render: (r) => <span className="font-medium text-ink-900">{r.name}</span> },
    { key: "area", header: "लागवड क्षेत्र (हे)", align: "right", render: (r) => <span className="tnum">{toDeva(r.area.toFixed(1))}</span> },
    { key: "season", header: "हंगाम", render: (r) => <Badge color="brand">{r.season}</Badge> },
  ];
  const farmerCols: Col<FarmerRow>[] = [
    { key: "name", header: "शेतकऱ्याचे नाव", render: (r) => <span className="font-medium text-ink-900">{r.name}</span> },
    { key: "survey", header: "गट / सर्व्हे नं.", mono: true },
    { key: "landType", header: "जमीन प्रकार", render: (r) => <Badge color={r.landType === "बागायती" ? "brand" : "amber"}>{r.landType}</Badge> },
    { key: "area", header: "क्षेत्र (हे)", align: "right", render: (r) => <span className="tnum">{toDeva(r.area.toFixed(2))}</span> },
    { key: "crops", header: "पिके" },
    { key: "mobile", header: "मोबाईल", mono: true },
  ];
  const landIcons = [Sprout, Wheat, Trees, HomeIcon, Trees];

  return (
    <div>
      <ModuleHeader icon={nav.icon} num="२" title="भौगोलिक क्षेत्र" titleEn="Bhogolik Kshetra" subtitle="स्वतंत्र भौगोलिक क्षेत्रफळ व जमीन वापर नोंदवही" />

      {/* Total + land use cards */}
      <div className="card p-5 mb-4 flex items-center gap-4">
        <div className="h-12 w-12 rounded-xl bg-brand-800 text-white grid place-items-center">
          <Mountain className="h-6 w-6" />
        </div>
        <div>
          <div className="text-[13px] text-ink-500">तोरंगण (त्र्यंबक) — एकूण भौगोलिक क्षेत्रफळ <span className="text-ink-400">(Total Ekun Kshetraphal)</span></div>
          <div className="text-[30px] font-bold text-brand-800 tnum leading-none mt-1">{toDeva(total.toLocaleString("en-IN"))} <span className="text-base font-semibold text-ink-500">हेक्टर (Hectares)</span></div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-5">
        {data.landUse.map((l) => (
          <StatCard
            key={l.name}
            label={`${l.name} क्षेत्रफळ`}
            labelEn={LAND_EN[l.name]}
            value={`${toDeva(l.area)} हे.`}
            pct={(l.area / total) * 100}
            accent={l.color}
          />
        ))}
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-4 mb-5">
        <div className="card p-5">
          <SectionTitle desc="बागायती, जिरायती, गायरान, गावठाण व वन-जमीन वितरण">जमीन वर्गवारी क्षेत्रफळ तुलना (हेक्टर / Hectares)</SectionTitle>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.landUse} margin={{ top: 8, right: 8, bottom: 4, left: -16 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#eef3ef" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#5b6b62" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#7b8a81" }} axisLine={false} tickLine={false} />
                <Tooltip cursor={{ fill: "#f0faf3" }} contentStyle={{ borderRadius: 10, border: "1px solid #e6ece8", fontSize: 13 }} />
                <Bar dataKey="area" radius={[6, 6, 0, 0]} isAnimationActive={false}>
                  {data.landUse.map((l) => (
                    <Cell key={l.name} fill={l.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card p-5">
          <SectionTitle desc="एकूण भौगोलिक क्षेत्रातील प्रत्येक प्रकारचा वाटा">टक्केवारी प्रमाण (Land Mass %)</SectionTitle>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data.landUse} dataKey="area" nameKey="name" innerRadius={62} outerRadius={95} paddingAngle={2} stroke="none" isAnimationActive={false}>
                  {data.landUse.map((l) => (
                    <Cell key={l.name} fill={l.color} />
                  ))}
                </Pie>
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #e6ece8", fontSize: 13 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Crop tables */}
      <div className="grid lg:grid-cols-2 gap-4 mb-5">
        <CrudTable<CropRow>
          title="बागायती पिके (Bagayti Lands)"
          tableTag="bagayati_crops"
          numbered={false}
          columns={cropCols}
          rows={data.bagayatiCrops}
          onChange={(r) => updateSlice("bhogolik", (c) => ({ ...c, bagayatiCrops: r }))}
          excelBase="bagayati_pike"
          addLabel="पीक जोडा"
          defaults={{ name: "", area: 0, season: "बागायती" }}
          formFields={[
            { key: "name", label: "पिकाचे नाव", full: true },
            { key: "area", label: "लागवड क्षेत्र (हे)", type: "number" },
            { key: "season", label: "हंगाम" },
          ]}
        />
        <CrudTable<CropRow>
          title="जिरायती पिके (Jirayti Lands)"
          tableTag="jirayati_crops"
          numbered={false}
          columns={cropCols}
          rows={data.jirayatiCrops}
          onChange={(r) => updateSlice("bhogolik", (c) => ({ ...c, jirayatiCrops: r }))}
          excelBase="jirayati_pike"
          addLabel="पीक जोडा"
          defaults={{ name: "", area: 0, season: "खरीप" }}
          formFields={[
            { key: "name", label: "पिकाचे नाव", full: true },
            { key: "area", label: "लागवड क्षेत्र (हे)", type: "number" },
            { key: "season", label: "हंगाम" },
          ]}
        />
      </div>

      {/* Farmers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
        <StatCard label="एकूण शेतकरी संख्या" labelEn="Total Farmers" value={toDeva(data.farmersMale.length + data.farmersFemale.length)} icon={<Users className="h-5 w-5" />} />
        <StatCard label="पुरुष शेतकरी संख्या" labelEn="Male Farmers" value={toDeva(data.farmersMale.length)} icon={<User className="h-5 w-5" />} />
        <StatCard label="महिला शेतकरी संख्या" labelEn="Female Farmers" value={toDeva(data.farmersFemale.length)} icon={<UserRound className="h-5 w-5" />} accent="#a3458f" />
      </div>

      <div className="space-y-4">
        <CrudTable<FarmerRow>
          title="पुरुष शेतकरी यादी (Male Farmers List)"
          tableTag="farmers_male"
          columns={farmerCols}
          rows={data.farmersMale}
          onChange={(r) => updateSlice("bhogolik", (c) => ({ ...c, farmersMale: r }))}
          excelBase="purush_shetkari"
          searchKeys={["name", "survey", "crops"]}
          addLabel="शेतकरी जोडा"
          defaults={{ name: "", survey: "", landType: "बागायती", area: 0, crops: "", mobile: "" }}
          formFields={farmerForm}
        />
        <CrudTable<FarmerRow>
          title="महिला शेतकरी यादी (Female Farmers List)"
          tableTag="farmers_female"
          columns={farmerCols}
          rows={data.farmersFemale}
          onChange={(r) => updateSlice("bhogolik", (c) => ({ ...c, farmersFemale: r }))}
          excelBase="mahila_shetkari"
          searchKeys={["name", "survey", "crops"]}
          addLabel="शेतकरी जोडा"
          defaults={{ name: "", survey: "", landType: "बागायती", area: 0, crops: "", mobile: "" }}
          formFields={farmerForm}
        />
      </div>
    </div>
  );
}

const farmerForm = [
  { key: "name", label: "शेतकऱ्याचे नाव", full: true },
  { key: "survey", label: "गट / सर्व्हे नं." },
  { key: "landType", label: "जमीन प्रकार", type: "select" as const, options: ["बागायती", "जिरायती"] },
  { key: "area", label: "क्षेत्र (हे)", type: "number" as const },
  { key: "crops", label: "पिके", full: true },
  { key: "mobile", label: "मोबाईल", type: "tel" as const },
];
