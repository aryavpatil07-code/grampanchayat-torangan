import { useState } from "react";
import { Landmark, Users2, CheckCircle2, UserCheck, Plus, Trash2, Pencil } from "lucide-react";
import { ModuleHeader } from "../components/ScreenHeader";
import { CrudTable, type Col } from "../components/CrudTable";
import { StatCard, Badge, toDeva, Modal, FormFields, useConfirm } from "../components/ui";
import { useSlice, updateSlice, uid } from "../lib/store";
import type { MemberRow, Committee } from "../lib/seed";
import { NAV } from "../lib/nav";

export function S08Samitya() {
  const data = useSlice("samitya");
  const nav = NAV[7];
  const [sel, setSel] = useState("ALL");
  const { confirm, node } = useConfirm();
  const [cmModal, setCmModal] = useState(false);
  const [cmDraft, setCmDraft] = useState<Record<string, any>>({});

  const members = sel === "ALL" ? data.members : data.members.filter((m) => m.committee === sel);
  const selectedName = data.committees.find((c) => c.name === sel)?.name;

  const columns: Col<MemberRow>[] = [
    { key: "committee", header: "समितीचे नाव", render: (r) => <span className="text-[12.5px] text-ink-600">{r.committee}</span> },
    { key: "name", header: "नाव", render: (r) => <span className="font-medium text-ink-900">{r.name}</span> },
    {
      key: "post",
      header: "पद",
      render: (r) => (
        <Badge color={r.post === "Chairman" ? "brand" : r.post === "Secretary" ? "blue" : "amber"}>
          {r.post} / {r.postType}
        </Badge>
      ),
    },
    { key: "mobile", header: "मोबाईल नं.", mono: true },
    { key: "ward", header: "प्रभाग / गाव (Ward/Gaon)" },
  ];

  return (
    <div>
      <ModuleHeader icon={nav.icon} num="८" title="ग्रामपंचायत सर्व समित्या व गट" titleEn="All Samitis & Groups" subtitle="ग्रामपंचायत तोरंगण (त्र्यंबक) · समित्या, गट व सदस्य नोंदवही" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        <StatCard label="एकूण समित्या / गट" value={toDeva(data.committees.length)} sub="ग्रामपंचायत व महिला गट" icon={<Landmark className="h-5 w-5" />} />
        <StatCard label="एकूण सदस्य संख्या" value={toDeva(data.members.length)} sub="सर्व समित्यांमधील सदस्य" icon={<Users2 className="h-5 w-5" />} />
        <StatCard label="कार्यरत समित्या" value={toDeva(data.committees.filter((c) => c.count > 0).length)} sub="सदस्य नोंद असलेल्या" icon={<CheckCircle2 className="h-5 w-5" />} />
        <StatCard label="निवडलेल्या समितीतील सदस्य" value={toDeva(members.length)} sub={selectedName ?? "सर्व एकत्रित"} icon={<UserCheck className="h-5 w-5" />} accent="#b45309" tone="warn" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Committee list */}
        <div className="lg:col-span-4 card p-4 h-max">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-ink-900">समित्यांची यादी</h3>
            <Badge>{toDeva(data.committees.length)}</Badge>
          </div>
          <button
            onClick={() => setSel("ALL")}
            className={`w-full text-left rounded-lg px-3 py-2 text-[13px] font-medium mb-2 ${sel === "ALL" ? "bg-brand-700 text-white" : "bg-canvas text-ink-700 hover:bg-brand-50"}`}
          >
            View All Samitis Combined (सर्व एकत्रित पहा) · {toDeva(data.members.length)}
          </button>
          <div className="space-y-1.5 max-h-[520px] overflow-y-auto pr-1">
            {data.committees.map((c) => (
              <div
                key={c.id}
                className={`group rounded-lg border px-3 py-2.5 cursor-pointer ${sel === c.name ? "border-brand-300 bg-brand-50/60" : "border-line hover:bg-canvas"}`}
                onClick={() => setSel(c.name)}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="font-medium text-[13px] text-ink-900 leading-snug">{c.name}</div>
                  <div className="flex items-center gap-1">
                    <Badge>{toDeva(c.count)}</Badge>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        confirm("ही समिती काढायची?", () =>
                          updateSlice("samitya", (d) => ({ ...d, committees: d.committees.filter((x) => x.id !== c.id) }))
                        );
                      }}
                      className="opacity-0 group-hover:opacity-100 p-1 rounded text-ink-400 hover:text-red-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <div className="text-[11px] text-ink-400 mt-0.5">{c.group} · {c.period}</div>
              </div>
            ))}
          </div>
          <button
            className="btn-ghost w-full mt-3"
            onClick={() => {
              setCmDraft({ name: "", group: "Gram Panchayat Committees", period: "2025-2030", count: 0 });
              setCmModal(true);
            }}
          >
            <Plus className="h-4 w-4" /> Create New Samiti / Group
          </button>
        </div>

        {/* Members table */}
        <div className="lg:col-span-8">
          <CrudTable<MemberRow>
            title="सर्व समिती एकत्रित सदस्य तपशील"
            tableTag="samiti_members_table"
            columns={columns}
            rows={members}
            onChange={(updated) => {
              // merge updated subset back into full list
              updateSlice("samitya", (d) => {
                if (sel === "ALL") return { ...d, members: updated };
                const others = d.members.filter((m) => m.committee !== sel);
                return { ...d, members: [...others, ...updated] };
              });
            }}
            excelBase="samiti_members"
            searchKeys={["name", "committee", "mobile"]}
            addLabel="नवीन सदस्य जोडा"
            defaults={{ committee: selectedName ?? data.committees[0]?.name ?? "", name: "", post: "सदस्य", postType: "Member", mobile: "", ward: "" }}
            formFields={[
              { key: "committee", label: "समितीचे नाव", full: true, type: "select", options: data.committees.map((c) => c.name) },
              { key: "name", label: "सदस्याचे नाव", full: true },
              { key: "post", label: "पद (English)", placeholder: "Chairman" },
              { key: "postType", label: "पद (मराठी)", placeholder: "अध्यक्ष" },
              { key: "mobile", label: "मोबाईल नं.", type: "tel" },
              { key: "ward", label: "प्रभाग / गाव" },
            ]}
          />
        </div>
      </div>

      <Modal
        open={cmModal}
        title="नवीन समिती तयार करा"
        onClose={() => setCmModal(false)}
        footer={
          <>
            <button className="btn-ghost" onClick={() => setCmModal(false)}>रद्द करा</button>
            <button
              className="btn-primary"
              onClick={() => {
                updateSlice("samitya", (d) => ({
                  ...d,
                  committees: [...d.committees, { ...(cmDraft as Committee), id: uid("cm"), count: 0 }],
                }));
                setCmModal(false);
              }}
            >
              जतन करा
            </button>
          </>
        }
      >
        <FormFields
          fields={[
            { key: "name", label: "समितीचे नाव", full: true },
            { key: "group", label: "गट प्रकार", full: true },
            { key: "period", label: "कालावधी", placeholder: "2025-2030" },
          ]}
          value={cmDraft}
          onChange={setCmDraft}
        />
      </Modal>
      {node}
    </div>
  );
}
