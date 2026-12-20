import { useState } from "react";
import { GraduationCap, School, BookOpen, Droplet, CheckCircle2 } from "lucide-react";
import { ScreenHeader } from "../components/ScreenHeader";
import { CrudTable, type Col } from "../components/CrudTable";
import { SectionTitle, Segmented, YesNo, Avatar, toDeva } from "../components/ui";
import { PhotoUpload } from "../components/PhotoUpload";
import { useSlice, updateSlice } from "../lib/store";
import type { ChildRow } from "../lib/seed";
import { NAV } from "../lib/nav";

export function S03Shikshan() {
  const data = useSlice("shikshan");
  const nav = NAV[2];
  const [tab, setTab] = useState("anganwadi");

  const childCols: Col<ChildRow>[] = [
    { key: "name", header: "बालकाचे नाव", render: (r) => <span className="font-medium text-ink-900">{r.name}</span> },
    { key: "age", header: "वय" },
    { key: "weight", header: "वजन" },
    { key: "height", header: "उंची" },
  ];

  return (
    <div>
      <ScreenHeader
        icon={nav.icon}
        num={nav.num}
        title="शिक्षण व्यवस्था"
        tabs={
          <Segmented
            active={tab}
            onChange={setTab}
            tabs={[
              { id: "anganwadi", label: "अंगणवाडी व्यवस्था", icon: <GraduationCap className="h-4 w-4" /> },
              { id: "prathamik", label: "प्राथमिक शाळा — इयत्ता १ ते ७", icon: <School className="h-4 w-4" /> },
              { id: "madhyamik", label: "माध्यमिक शाळा — इयत्ता ५ ते १०", icon: <BookOpen className="h-4 w-4" /> },
            ]}
          />
        }
      />

      {tab === "anganwadi" ? (
        <div className="space-y-5">
          {/* Staff cards */}
          <div className="card p-5">
            <SectionTitle index="१." tableTag="anganwadi_staff">अंगणवाडी कर्मचारी माहिती</SectionTitle>
            <div className="grid md:grid-cols-2 gap-4">
              {data.staff.map((s) => (
                <div key={s.id} className="rounded-xl border border-line bg-brand-50/40 p-4">
                  <div className="flex items-center gap-3">
                    <Avatar name={s.name} />
                    <div>
                      <div className="font-semibold text-ink-900">{s.name}</div>
                      <span className="chip bg-brand-100 text-brand-700 mt-1">{s.role}</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 mt-4">
                    <div>
                      <div className="label">मोबाईल क्र.</div>
                      <input
                        className="input"
                        value={s.mobile}
                        onChange={(e) =>
                          updateSlice("shikshan", (c) => ({
                            ...c,
                            staff: c.staff.map((x) => (x.id === s.id ? { ...x, mobile: e.target.value } : x)),
                          }))
                        }
                      />
                    </div>
                    <div>
                      <div className="label">फोटो (&lt; 500 KB)</div>
                      <PhotoUpload
                        value={s.photo}
                        onChange={(v) =>
                          updateSlice("shikshan", (c) => ({
                            ...c,
                            staff: c.staff.map((x) => (x.id === s.id ? { ...x, photo: v } : x)),
                          }))
                        }
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Children */}
          <CrudTable<ChildRow>
            index="२."
            title="बालक नोंदणी — मुला-मुली"
            tableTag="anganwadi_children_table"
            columns={childCols}
            rows={data.children}
            onChange={(r) => updateSlice("shikshan", (c) => ({ ...c, children: r }))}
            excelBase="anganwadi_balak"
            searchKeys={["name"]}
            addLabel="नवीन बालक जोडा"
            defaults={{ name: "", age: "", weight: "", height: "" }}
            footerNote={`एकूण ${toDeva(data.children.length)} बालके`}
            formFields={[
              { key: "name", label: "बालकाचे नाव", full: true },
              { key: "age", label: "वय", placeholder: "4 वर्षे" },
              { key: "weight", label: "वजन", placeholder: "14.8 kg" },
              { key: "height", label: "उंची", placeholder: "98 cm" },
            ]}
          />

          {/* Facilities */}
          <div className="card p-5">
            <SectionTitle index="३.">अंगणवाडी सुविधा उपलब्धता</SectionTitle>
            <div className="space-y-2">
              {data.facilities.map((f) => (
                <div key={f.id} className="flex items-center justify-between gap-3 rounded-lg border border-line px-4 py-3">
                  <div className="flex items-center gap-2 font-medium text-ink-800">
                    <Droplet className="h-4 w-4 text-brand-500" /> {f.name}
                  </div>
                  <YesNo
                    value={f.available}
                    onChange={(v) =>
                      updateSlice("shikshan", (c) => ({
                        ...c,
                        facilities: c.facilities.map((x) => (x.id === f.id ? { ...x, available: v } : x)),
                      }))
                    }
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="card p-10 text-center">
          <div className="h-12 w-12 rounded-xl bg-brand-50 text-brand-600 grid place-items-center mx-auto">
            {tab === "prathamik" ? <School className="h-6 w-6" /> : <BookOpen className="h-6 w-6" />}
          </div>
          <h3 className="mt-3 font-semibold text-ink-900">
            {tab === "prathamik" ? "प्राथमिक शाळा — इयत्ता १ ते ७" : "माध्यमिक शाळा — इयत्ता ५ ते १०"}
          </h3>
          <p className="mt-1 text-sm text-ink-500 max-w-md mx-auto">
            या विभागाची विद्यार्थी व कर्मचारी माहिती अंगणवाडीप्रमाणेच भरता येते — मॅन्युअल नोंद किंवा Excel आयात करून.
          </p>
          <div className="mt-3 inline-flex items-center gap-1.5 text-[12.5px] text-brand-600">
            <CheckCircle2 className="h-4 w-4" /> स्वतंत्र डेटा संचय उपलब्ध
          </div>
        </div>
      )}
    </div>
  );
}
