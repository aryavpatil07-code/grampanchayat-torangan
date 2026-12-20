import { HeartPulse, Pill, Activity, Download } from "lucide-react";
import { ModuleHeader } from "../components/ScreenHeader";
import { CrudTable, type Col } from "../components/CrudTable";
import { SectionTitle, YesNo, toDeva } from "../components/ui";
import { PhotoUpload } from "../components/PhotoUpload";
import { useSlice, updateSlice } from "../lib/store";
import type { HealthStaff } from "../lib/seed";
import { NAV } from "../lib/nav";

export function S04Aarogya() {
  const data = useSlice("aarogya");
  const nav = NAV[3];
  const available = data.facilities.filter((f) => f.available === "होय").length;

  const staffCols: Col<HealthStaff>[] = [
    {
      key: "photo",
      header: "फोटो",
      excel: false,
      width: "150px",
      render: (r, update) => (
        <PhotoUpload size={40} value={r.photo} label="अपलोड" onChange={(v) => update({ photo: v })} />
      ),
    },
    { key: "name", header: "कर्मचाऱ्याचे नाव", render: (r) => <span className="font-medium text-ink-900">{r.name}</span> },
    {
      key: "post",
      header: "पद",
      render: (r) => (
        <span className="chip" style={{ background: r.postColor + "22", color: "#17512f" }}>
          {r.post}
        </span>
      ),
    },
    { key: "mobile", header: "मोबाईल क्र.", mono: true },
  ];

  return (
    <div>
      <ModuleHeader icon={nav.icon} num="४" title="आरोग्य विभाग: आरोग्य उपकेंद्र" titleEn="Aarogya Upakendra" subtitle="ग्रामपंचायत तोरंगण (त्र्यंबक) · स्वतंत्र आरोग्य उपकेंद्र व्यवस्थापन प्रणाली" status="स्वतंत्र डेटा संचय" statusEn="Isolated Health Schema" />

      <CrudTable<HealthStaff>
        index="१."
        title={<>कर्मचारी माहिती — आरोग्य उपकेंद्र <span className="text-ink-400 font-normal">(Karmachari Information)</span></>}
        tableTag="upakendra_staff_table"
        columns={staffCols}
        rows={data.staff}
        onChange={(r) => updateSlice("aarogya", (c) => ({ ...c, staff: r }))}
        excelBase="upakendra_staff"
        searchKeys={["name", "post", "mobile"]}
        addLabel="नवीन कर्मचारी जोडा"
        editLabel="बदला"
        delLabel="हटवा"
        pageSize={6}
        footerNote={`एकूण ${toDeva(data.staff.length)} कर्मचारी`}
        defaults={{ name: "", post: "", postColor: "#2f9d59", mobile: "" }}
        formFields={[
          { key: "name", label: "कर्मचाऱ्याचे नाव", full: true },
          { key: "post", label: "पद", full: true, placeholder: "ANM (आरोग्य सेविका)" },
          { key: "mobile", label: "मोबाईल क्र.", type: "tel" },
        ]}
      />

      <div className="card p-5 mt-5">
        <SectionTitle index="२." tableTag="upakendra_facilities_table">
          उपकेंद्रात दिल्या जाणाऱ्या सुविधा
          <span className="chip bg-brand-100 text-brand-700 ml-2">{toDeva(available)} / {toDeva(data.facilities.length)} उपलब्ध</span>
        </SectionTitle>
        <div className="grid md:grid-cols-2 gap-2.5">
          {data.facilities.map((f) => (
            <div key={f.id} className="flex items-center justify-between gap-3 rounded-lg border border-line px-4 py-2.5">
              <div className="flex items-center gap-2 text-[13.5px] font-medium text-ink-800">
                <span className={`h-2 w-2 rounded-full ${f.available === "होय" ? "bg-brand-500" : "bg-red-400"}`} />
                {f.name}
              </div>
              <YesNo
                value={f.available}
                onChange={(v) =>
                  updateSlice("aarogya", (c) => ({
                    ...c,
                    facilities: c.facilities.map((x) => (x.id === f.id ? { ...x, available: v } : x)),
                  }))
                }
              />
            </div>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mt-5">
        <InfoCard icon={<Download className="h-5 w-5" />} title="स्वतंत्र डेटा संचय" body="कर्मचारी व सुविधा Excel मध्ये निर्यात करा." />
        <InfoCard icon={<Pill className="h-5 w-5" />} title="औषध पुरवठा" body="औषध साठा व पुरवठ्याची नोंद उपकेंद्रात ठेवली जाते." />
        <InfoCard icon={<Activity className="h-5 w-5" />} title="दैनिक नोंदी" body="रोजच्या आरोग्य उपकेंद्र सेवांची नोंद." />
      </div>
    </div>
  );
}

function InfoCard({ icon, title, body }: { icon: React.ReactNode; title: string; body: string }) {
  return (
    <div className="card p-4 flex items-start gap-3">
      <div className="h-10 w-10 rounded-xl bg-brand-50 text-brand-600 grid place-items-center shrink-0">{icon}</div>
      <div>
        <div className="font-semibold text-ink-900 text-[14px]">{title}</div>
        <div className="text-[12.5px] text-ink-500 mt-0.5">{body}</div>
      </div>
    </div>
  );
}
