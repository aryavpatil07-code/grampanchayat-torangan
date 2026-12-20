import { useState } from "react";
import { GraduationCap, School, Droplet } from "lucide-react";
import { ModuleHeader } from "../components/ScreenHeader";
import { CrudTable, type Col } from "../components/CrudTable";
import { SectionTitle, YesNo, Avatar, Bil, toDeva } from "../components/ui";
import { PhotoUpload } from "../components/PhotoUpload";
import { useSlice, updateSlice } from "../lib/store";
import type { ChildRow, AppData } from "../lib/seed";
import { NAV } from "../lib/nav";

export function S03Shikshan() {
  const data = useSlice("shikshan");
  const nav = NAV[2];
  const [tab, setTab] = useState("anganwadi");

  return (
    <div>
      <ModuleHeader
        icon={nav.icon}
        num="३"
        title="शिक्षण व्यवस्था"
        titleEn="Shikshan Vyavstha"
        subtitle="ग्रामपंचायत तोरंगण (त्र्यंबक) · स्वतंत्र अंगणवाडी व प्राथमिक शाळा नोंदवही"
        active={tab}
        onTab={setTab}
        tabs={[
          { id: "anganwadi", mr: "अंगणवाडी व्यवस्था", en: "Aanganwadi", icon: GraduationCap },
          { id: "prathamik", mr: "प्राथमिक शाळा — इयत्ता १ ते ७", en: "Prathamik Shala", icon: School },
        ]}
      />

      {tab === "anganwadi" ? <Anganwadi data={data} /> : <PrathamikShala data={data} />}
    </div>
  );
}

function Anganwadi({ data }: { data: AppData["shikshan"] }) {
  const childCols: Col<ChildRow>[] = [
    { key: "name", header: <Bil mr="बालकाचे नाव" en="Child's Name" />, excelHeader: "बालकाचे नाव", render: (r) => <span className="font-semibold text-ink-900">{r.name}</span> },
    { key: "age", header: <Bil mr="वय" en="Age - वर्षे" />, excelHeader: "वय" },
    { key: "weight", header: <Bil mr="वजन" en="Weight - kg" />, excelHeader: "वजन" },
    { key: "height", header: <Bil mr="उंची" en="Height - cm" />, excelHeader: "उंची", render: (r) => <span className="text-brand-700">{r.height}</span> },
  ];
  return (
    <div className="space-y-5">
      <div className="card p-5">
        <SectionTitle index="१." tableTag="photo_store (< 500 KB)" desc="सेविका व मदतनीस यांची माहिती व फोटो (< 500 KB मर्यादा, ऑटो-कॉम्प्रेसनसह) अद्ययावत ठेवा.">
          अंगणवाडी कर्मचारी माहिती <span className="text-ink-400 font-normal">(Staff Profiles)</span>
        </SectionTitle>
        <div className="grid md:grid-cols-2 gap-4">
          {data.staff.map((s) => (
            <div key={s.id} className="rounded-xl border border-line bg-brand-50/40 p-4">
              <div className="flex items-center gap-3">
                <Avatar name={s.name} />
                <div>
                  <span className="chip bg-brand-100 text-brand-700">{s.role}</span>
                  <div className="font-semibold text-ink-900 mt-1">{s.name}</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 mt-4">
                <div>
                  <div className="label">मोबाईल क्र. <span className="text-ink-400 font-normal">(Mobile Number)</span></div>
                  <input className="input" value={s.mobile} onChange={(e) => updateSlice("shikshan", (c) => ({ ...c, staff: c.staff.map((x) => (x.id === s.id ? { ...x, mobile: e.target.value } : x)) }))} />
                </div>
                <div>
                  <div className="label">फोटो <span className="text-ink-400 font-normal">(&lt; 500 KB)</span></div>
                  <PhotoUpload value={s.photo} onChange={(v) => updateSlice("shikshan", (c) => ({ ...c, staff: c.staff.map((x) => (x.id === s.id ? { ...x, photo: v } : x)) }))} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <CrudTable<ChildRow>
        index="२."
        title={<>बालक नोंदणी — मुला-मुली <span className="text-ink-400 font-normal">(Mula-Muli Registry)</span></>}
        tableTag="anganwadi_children_table"
        columns={childCols}
        rows={data.children}
        onChange={(r) => updateSlice("shikshan", (c) => ({ ...c, children: r }))}
        excelBase="anganwadi_balak"
        searchKeys={["name"]}
        addLabel="नवीन बालक जोडा"
        editLabel="संपादित"
        pageSize={5}
        defaults={{ name: "", age: "", weight: "", height: "" }}
        formFields={[
          { key: "name", label: "बालकाचे नाव", full: true },
          { key: "age", label: "वय", placeholder: "4 वर्षे" },
          { key: "weight", label: "वजन", placeholder: "14.8 kg" },
          { key: "height", label: "उंची", placeholder: "98 cm" },
        ]}
      />

      <FacilityChecklist
        index="३."
        title="अंगणवाडी सुविधा उपलब्धता"
        titleEn="Suvidha / Facilities Checklist"
        facilities={data.facilities}
        onChange={(fac) => updateSlice("shikshan", (c) => ({ ...c, facilities: fac }))}
      />
    </div>
  );
}

function PrathamikShala({ data }: { data: AppData["shikshan"] }) {
  const totalBoys = data.matrix.reduce((s, r) => s + Number(r.boys || 0), 0);
  const totalGirls = data.matrix.reduce((s, r) => s + Number(r.girls || 0), 0);
  return (
    <div className="space-y-5">
      {/* Class teachers */}
      <div className="card p-5">
        <SectionTitle index="१." desc="प्रत्येक इयत्तेसाठी वर्गशिक्षकाचे नाव, मोबाईल व फोटो नोंदवा.">
          वर्गशिक्षक माहिती <span className="text-ink-400 font-normal">(Class Teachers)</span>
        </SectionTitle>
        <div className="space-y-2">
          {data.teachers.map((t) => (
            <div key={t.id} className="grid grid-cols-12 gap-3 items-center rounded-lg border border-line px-3 py-2">
              <div className="col-span-6 sm:col-span-2 text-[13px] font-medium text-ink-800">{t.cls} <span className="text-ink-400 font-normal">({t.clsEn})</span></div>
              <div className="col-span-12 sm:col-span-5"><input className="input !py-1.5" value={t.name} onChange={(e) => updateSlice("shikshan", (c) => ({ ...c, teachers: c.teachers.map((x) => (x.id === t.id ? { ...x, name: e.target.value } : x)) }))} /></div>
              <div className="col-span-7 sm:col-span-3"><input className="input !py-1.5" value={t.mobile} onChange={(e) => updateSlice("shikshan", (c) => ({ ...c, teachers: c.teachers.map((x) => (x.id === t.id ? { ...x, mobile: e.target.value } : x)) }))} /></div>
              <div className="col-span-5 sm:col-span-2"><PhotoUpload size={34} label="अपलोड" value={t.photo} onChange={(v) => updateSlice("shikshan", (c) => ({ ...c, teachers: c.teachers.map((x) => (x.id === t.id ? { ...x, photo: v } : x)) }))} /></div>
            </div>
          ))}
        </div>
      </div>

      {/* Student matrix */}
      <div className="card p-5">
        <SectionTitle index="२." tableTag="school_student_matrix" desc="प्रत्येक इयत्तेतील मुले व मुलींची संख्या थेट संपादित करा; एकूण संख्या आपोआप मोजली जाईल.">
          इयत्तानिहाय मुला-मुली संख्या <span className="text-ink-400 font-normal">(Class-wise & Gender-wise Student Matrix)</span>
        </SectionTitle>
        <div className="table-wrap rounded-xl border border-line">
          <table className="w-full border-collapse">
            <thead><tr>
              <th className="th">इयत्ता (Class)</th>
              <th className="th text-center" style={{ color: "#185fa5" }}>मुले संख्या (Boys Count)</th>
              <th className="th text-center" style={{ color: "#a3458f" }}>मुली संख्या (Girls Count)</th>
              <th className="th text-right">एकूण विद्यार्थी (Total Count)</th>
            </tr></thead>
            <tbody>
              {data.matrix.map((r) => (
                <tr key={r.id} className="hover:bg-brand-50/40">
                  <td className="td font-medium text-ink-800">{r.cls} <span className="text-ink-400">({r.clsEn})</span></td>
                  <td className="td text-center"><input type="number" className="w-20 text-center rounded-lg border border-line px-2 py-1 text-[13px] tnum focus:outline-none focus:ring-2 focus:ring-brand-200" value={r.boys} onChange={(e) => updateSlice("shikshan", (c) => ({ ...c, matrix: c.matrix.map((x) => (x.id === r.id ? { ...x, boys: Number(e.target.value) } : x)) }))} /></td>
                  <td className="td text-center"><input type="number" className="w-20 text-center rounded-lg border border-line px-2 py-1 text-[13px] tnum focus:outline-none focus:ring-2 focus:ring-brand-200" value={r.girls} onChange={(e) => updateSlice("shikshan", (c) => ({ ...c, matrix: c.matrix.map((x) => (x.id === r.id ? { ...x, girls: Number(e.target.value) } : x)) }))} /></td>
                  <td className="td text-right tnum font-semibold">{toDeva(Number(r.boys || 0) + Number(r.girls || 0))}</td>
                </tr>
              ))}
              <tr className="bg-brand-50 font-semibold">
                <td className="td text-brand-800">एकूण सर्व इयत्ता (Grand Total)</td>
                <td className="td text-center tnum" style={{ color: "#185fa5" }}>{toDeva(totalBoys)}</td>
                <td className="td text-center tnum" style={{ color: "#a3458f" }}>{toDeva(totalGirls)}</td>
                <td className="td text-right tnum text-brand-800">{toDeva(totalBoys + totalGirls)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <FacilityChecklist
        index="३."
        title="शालेय सुविधा उपलब्धता"
        titleEn="School Facilities Checklist"
        facilities={data.schoolFacilities}
        onChange={(fac) => updateSlice("shikshan", (c) => ({ ...c, schoolFacilities: fac }))}
      />
    </div>
  );
}

/* Reusable होय/नाही facilities checklist with custom add */
export function FacilityChecklist({
  index,
  title,
  titleEn,
  facilities,
  onChange,
}: {
  index?: string;
  title: string;
  titleEn?: string;
  facilities: { id: string; name: string; available: "होय" | "नाही" }[];
  onChange: (f: { id: string; name: string; available: "होय" | "नाही" }[]) => void;
}) {
  const [name, setName] = useState("");
  const [status, setStatus] = useState<"होय" | "नाही">("होय");
  return (
    <div className="card p-5">
      <SectionTitle index={index} desc="प्रत्येक सुविधेसाठी होय (Yes) किंवा नाही (No) निवडा किंवा नवीन सुविधा जोडा.">
        {title} {titleEn && <span className="text-ink-400 font-normal">({titleEn})</span>}
      </SectionTitle>
      <div className="grid md:grid-cols-2 gap-2.5">
        {facilities.map((f) => (
          <div key={f.id} className="flex items-center justify-between gap-3 rounded-lg border border-line px-4 py-2.5">
            <div className="flex items-center gap-2 text-[13.5px] font-medium text-ink-800">
              <Droplet className={`h-4 w-4 ${f.available === "होय" ? "text-brand-500" : "text-red-400"}`} /> {f.name}
            </div>
            <YesNo value={f.available} onChange={(v) => onChange(facilities.map((x) => (x.id === f.id ? { ...x, available: v } : x)))} />
          </div>
        ))}
      </div>
      <div className="grid md:grid-cols-[1fr_auto_auto] gap-3 items-end mt-4 pt-4 border-t border-line">
        <div><label className="label">नवीन सुविधेचे नाव <span className="text-ink-400 font-normal">(Custom Facility Name)</span></label><input className="input" placeholder="उदा. खेळणी व शैक्षणिक साहित्य" value={name} onChange={(e) => setName(e.target.value)} /></div>
        <div><label className="label">स्थिती (Status)</label><YesNo value={status} onChange={setStatus} /></div>
        <button className="btn-primary" onClick={() => { if (name.trim()) { onChange([...facilities, { id: "f" + Math.random().toString(36).slice(2, 7), name, available: status }]); setName(""); } }}>+ नवीन सुविधा जोडा</button>
      </div>
    </div>
  );
}
