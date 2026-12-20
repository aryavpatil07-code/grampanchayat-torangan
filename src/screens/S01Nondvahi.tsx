import { useState } from "react";
import { Users, HousePlus, User, UserRound, BookMarked, UsersRound, Plus, X, ArrowRight, Search } from "lucide-react";
import { ModuleHeader } from "../components/ScreenHeader";
import { CrudTable, type Col } from "../components/CrudTable";
import { StatCard, Badge, Modal, FormFields, useConfirm, toDeva } from "../components/ui";
import { useSlice, setSlice, uid } from "../lib/store";
import type { FamilyRow, Member, SchemeBenefit } from "../lib/seed";
import { SCHEMES, RELATIONS } from "../lib/seed";
import { NAV } from "../lib/nav";

export function S01Nondvahi() {
  const families = useSlice("nondvahi");
  const nav = NAV[0];
  const [tab, setTab] = useState("list");
  const [selId, setSelId] = useState(families[0]?.id ?? "");

  const allMembers = families.flatMap((f) => f.members);
  const pop = allMembers.length;
  const male = allMembers.filter((m) => m.gender === "पुरुष").length;
  const female = allMembers.filter((m) => m.gender === "स्त्री").length;

  function updateFamilies(fn: (f: FamilyRow[]) => FamilyRow[]) {
    setSlice("nondvahi", fn(families));
  }

  return (
    <div>
      <ModuleHeader
        icon={nav.icon}
        num=""
        title="ग्रामपंचायत तोरंगण"
        subtitle="तालुका त्र्यंबकेश्वर · जिल्हा नाशिक · जनगणना व योजना नोंदवही"
        status="नोंदवही अद्ययावत"
        statusEn="Updated"
        active={tab}
        onTab={setTab}
        tabs={[
          { id: "list", mr: "कुटुंब नोंद वही", icon: BookMarked },
          { id: "detail", mr: "कुटुंब व कुटुंब प्रमुख", icon: UsersRound },
        ]}
      />

      {tab === "list" ? (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
            <StatCard label="एकूण लोकसंख्या" labelEn="Total Population" value={toDeva(pop)} sub="नोंदीतील सर्व सदस्य" icon={<Users className="h-5 w-5" />} />
            <StatCard label="एकूण कुटुंब संख्या" labelEn="Total Families" value={toDeva(families.length)} sub="नोंदणीकृत कुटुंब प्रमुख" icon={<HousePlus className="h-5 w-5" />} />
            <StatCard label="पुरुष" labelEn="Male" value={toDeva(male)} sub="पुरुष सदस्य" icon={<User className="h-5 w-5" />} />
            <StatCard label="स्त्री (महिला)" labelEn="Female" value={toDeva(female)} sub="स्त्री सदस्य" icon={<UserRound className="h-5 w-5" />} accent="#a3458f" />
          </div>

          <CrudTable<FamilyRow>
            title="तोरंगण (त्र्यंबक) — नोंदणीकृत कुटुंब नोंद वही"
            tableTag="kutumb_nondvahi_table"
            columns={[
              { key: "kutumbNo", header: "कुटुंब क्र.", excelHeader: "कुटुंब क्र.", mono: true, render: (r) => <span className="font-mono text-brand-700 text-[12.5px]">{r.kutumbNo}</span> },
              { key: "milkatNo", header: "मिळकत क्र.", mono: true, render: (r) => <span className="font-mono text-brand-700 text-[12.5px]">{r.milkatNo}</span> },
              { key: "pramukh", header: "कुटुंब प्रमुख", render: (r) => <span className="font-semibold text-ink-900">{r.pramukh}</span> },
              { key: "prabhag", header: "प्रभाग व प्रवर्ग", render: (r) => <span className="text-brand-700">{r.prabhag}</span> },
              { key: "members", header: "एकूण सदस्य", excel: false, render: (r) => <span>{toDeva(r.members.length)} सदस्य</span> },
              { key: "mobile", header: "मोबाईल क्र.", mono: true },
              {
                key: "open", header: "तपशील", excel: false, align: "right",
                render: (r) => (
                  <button className="btn-edit" onClick={() => { setSelId(r.id); setTab("detail"); }}>
                    कुटुंब उघडा <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                ),
              },
            ]}
            rows={families}
            onChange={(r) => setSlice("nondvahi", r)}
            searchKeys={["pramukh", "kutumbNo", "milkatNo", "mobile"]}
            addLabel="नवीन कुटुंब / प्रमुख जोडा"
            editLabel="संपादित"
            defaults={{ kutumbNo: "", milkatNo: "", pramukh: "", prabhag: "", mobile: "", members: [] }}
            formFields={[
              { key: "kutumbNo", label: "कुटुंब क्र.", placeholder: "KUT-105" },
              { key: "milkatNo", label: "मिळकत क्र.", placeholder: "MIL-xxx" },
              { key: "pramukh", label: "कुटुंब प्रमुखाचे नाव", full: true },
              { key: "prabhag", label: "प्रभाग व प्रवर्ग", full: true },
              { key: "mobile", label: "मोबाईल क्र.", type: "tel" },
            ]}
            footerNote="सदस्यांची संपूर्ण माहिती व योजना पाहण्यासाठी कोणत्याही कुटुंबाचे 'कुटुंब उघडा' वर क्लिक करा."
          />
        </>
      ) : (
        <FamilyDetail families={families} selId={selId} setSelId={setSelId} update={updateFamilies} />
      )}
    </div>
  );
}

/* ----------------------- Master-detail family view --------------------- */
function FamilyDetail({
  families,
  selId,
  setSelId,
  update,
}: {
  families: FamilyRow[];
  selId: string;
  setSelId: (id: string) => void;
  update: (fn: (f: FamilyRow[]) => FamilyRow[]) => void;
}) {
  const [q, setQ] = useState("");
  const sel = families.find((f) => f.id === selId) ?? families[0];
  const { confirm, node } = useConfirm();
  const [schemeFor, setSchemeFor] = useState<Member | null>(null);
  const [schemeDraft, setSchemeDraft] = useState<Record<string, any>>({});
  const [memberDraft, setMemberDraft] = useState<Record<string, any>>({ gender: "स्त्री", relation: "पत्नी" });

  const list = families.filter((f) => f.pramukh.toLowerCase().includes(q.toLowerCase()) || f.kutumbNo.toLowerCase().includes(q.toLowerCase()));

  function patchMember(mid: string, patch: Partial<Member>) {
    update((fs) => fs.map((f) => (f.id === sel.id ? { ...f, members: f.members.map((m) => (m.id === mid ? { ...m, ...patch } : m)) } : f)));
  }
  function removeMember(mid: string) {
    update((fs) => fs.map((f) => (f.id === sel.id ? { ...f, members: f.members.filter((m) => m.id !== mid) } : f)));
  }
  function addScheme() {
    if (!schemeFor || !schemeDraft.name) return;
    const sb: SchemeBenefit = { id: uid("s"), name: schemeDraft.name, year: String(schemeDraft.year ?? ""), detail: schemeDraft.detail ?? "" };
    patchMember(schemeFor.id, { schemes: [...schemeFor.schemes, sb] });
    setSchemeFor(null);
    setSchemeDraft({});
  }
  function removeScheme(mid: string, sid: string) {
    const m = sel.members.find((x) => x.id === mid);
    if (m) patchMember(mid, { schemes: m.schemes.filter((s) => s.id !== sid) });
  }
  function addMember() {
    if (!memberDraft.name) return;
    const m: Member = {
      id: uid("m"), name: memberDraft.name, relation: memberDraft.relation ?? "इतर",
      gender: (memberDraft.gender as Member["gender"]) ?? "स्त्री", age: Number(memberDraft.age) || 0,
      mobile: memberDraft.mobile ?? "",
      schemes: memberDraft.scheme ? [{ id: uid("s"), name: memberDraft.scheme, year: String(memberDraft.year ?? ""), detail: memberDraft.detail ?? "" }] : [],
    };
    update((fs) => fs.map((f) => (f.id === sel.id ? { ...f, members: [...f.members, m] } : f)));
    setMemberDraft({ gender: "स्त्री", relation: "पत्नी" });
  }

  if (!sel) return <div className="card p-8 text-center text-ink-400">कोणतेही कुटुंब नाही.</div>;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
      {/* Left: family list */}
      <div className="lg:col-span-4 card p-4 h-max">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-ink-900">कुटुंब प्रमुख यादी</h3>
          <Badge>{toDeva(families.length)} कुटुंबे</Badge>
        </div>
        <div className="relative mb-3">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
          <input className="input pl-9" placeholder="नाव, कुटुंब क्र., मिळकत क्र. किंवा प्रभाग शोधा..." value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <div className="space-y-2 max-h-[560px] overflow-y-auto pr-1">
          {list.map((f) => (
            <button
              key={f.id}
              onClick={() => setSelId(f.id)}
              className={`w-full text-left rounded-xl border px-3.5 py-3 transition ${f.id === sel.id ? "border-brand-300 bg-brand-50/70" : "border-line hover:bg-canvas"}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-ink-900 text-[14px]">{f.pramukh}</span>
                <span className="font-mono text-[11px] text-brand-700">{f.kutumbNo} · {f.milkatNo}</span>
              </div>
              <div className="flex items-center justify-between mt-1 text-[12px] text-ink-500">
                <span>{f.prabhag} · {toDeva(f.members.length)} सदस्य</span>
                <span className="font-mono">{f.mobile}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Right: selected family members */}
      <div className="lg:col-span-8 space-y-4">
        <div className="card p-4">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="h-11 w-11 rounded-xl bg-brand-800 text-white grid place-items-center"><UsersRound className="h-5 w-5" /></div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="chip bg-brand-100 text-brand-700 font-mono">{sel.kutumbNo}</span>
                <span className="text-[12px] text-ink-500">मिळकत क्र.: <b className="font-mono text-ink-700">{sel.milkatNo}</b></span>
                <span className="text-[17px] font-bold text-ink-900">{sel.pramukh}</span>
              </div>
              <div className="text-[12.5px] text-ink-500 mt-0.5">{sel.prabhag} · मोबाईल क्र.: {sel.mobile}</div>
            </div>
            <span className="chip bg-canvas border border-line text-ink-600 ml-auto">{toDeva(sel.members.length)} सर्व सदस्य</span>
          </div>
        </div>

        <div className="card p-4 sm:p-5">
          <h3 className="font-semibold text-ink-900">सर्व सदस्य — एकत्रित कुटुंब नोंदवही</h3>
          <p className="text-[12px] text-ink-400 mt-0.5 mb-3">प्रत्येक सदस्याचे वय, लिंग, मोबाईल क्रमांक व घेतलेल्या योजना व लाभाचा तपशील येथे थेट संपादित करा.</p>
          <div className="space-y-3">
            {sel.members.map((m) => (
              <div key={m.id} className="rounded-xl border border-line p-3.5">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-start">
                  <div className="md:col-span-4">
                    <div className="font-semibold text-ink-900 text-[14px]">{m.name}</div>
                    <span className="chip bg-brand-100 text-brand-700 mt-1">{m.relation}</span>
                  </div>
                  <div className="md:col-span-2">
                    <label className="label !mb-1 text-[11px]">लिंग</label>
                    <select className="input !py-1.5" value={m.gender} onChange={(e) => patchMember(m.id, { gender: e.target.value as Member["gender"] })}>
                      <option value="पुरुष">पुरुष</option>
                      <option value="स्त्री">स्त्री</option>
                    </select>
                  </div>
                  <div className="md:col-span-1">
                    <label className="label !mb-1 text-[11px]">वय</label>
                    <input type="number" className="input !py-1.5 !px-2 text-center" value={m.age} onChange={(e) => patchMember(m.id, { age: Number(e.target.value) })} />
                  </div>
                  <div className="md:col-span-3">
                    <label className="label !mb-1 text-[11px]">मोबाईल क्र.</label>
                    <input className="input !py-1.5" placeholder="मोबाईल जोडा" value={m.mobile} onChange={(e) => patchMember(m.id, { mobile: e.target.value })} />
                  </div>
                  <div className="md:col-span-2 flex md:justify-end md:pt-5">
                    <button className="btn-del" onClick={() => confirm("हा सदस्य काढायचा?", () => removeMember(m.id))}>काढा</button>
                  </div>
                </div>

                {/* schemes */}
                <div className="mt-3 pt-3 border-t border-line">
                  <div className="text-[11px] font-medium text-ink-500 mb-1.5">घेतलेल्या योजना (वर्ष व लाभ तपशील)</div>
                  <div className="space-y-1.5">
                    {m.schemes.length === 0 && <div className="text-[12.5px] text-ink-400">अद्याप कोणतीही योजना घेतलेली नाही</div>}
                    {m.schemes.map((s) => (
                      <div key={s.id} className="flex items-start justify-between gap-2 rounded-lg bg-brand-50/60 border border-brand-100 px-3 py-2">
                        <div>
                          <div className="text-[13px] font-medium text-brand-800">{s.name} <span className="text-ink-400 font-normal">({toDeva(s.year)})</span></div>
                          <div className="text-[12px] text-ink-500">{s.detail}</div>
                        </div>
                        <button onClick={() => removeScheme(m.id, s.id)} className="p-1 text-ink-400 hover:text-red-600"><X className="h-4 w-4" /></button>
                      </div>
                    ))}
                  </div>
                  <button className="btn-edit mt-2" onClick={() => { setSchemeFor(m); setSchemeDraft({ year: "2025" }); }}>
                    <Plus className="h-3.5 w-3.5" /> योजना जोडा / अद्ययावत करा
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Add member */}
        <div className="card p-4 sm:p-5">
          <h3 className="font-semibold text-ink-900">+ नवीन सदस्य जोडा (सर्व सदस्य)</h3>
          <p className="text-[12px] text-ink-400 mt-0.5 mb-3">पत्नी, मुलगा, मुलगी किंवा इतर सदस्यांची नोंद थेट याच कुटुंबात करा.</p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            <div className="col-span-2 md:col-span-1"><label className="label">पूर्ण नाव *</label><input className="input" placeholder="उदा. कविता देशमुख" value={memberDraft.name ?? ""} onChange={(e) => setMemberDraft({ ...memberDraft, name: e.target.value })} /></div>
            <div><label className="label">नाते *</label><select className="input" value={memberDraft.relation} onChange={(e) => setMemberDraft({ ...memberDraft, relation: e.target.value })}>{RELATIONS.map((r) => <option key={r}>{r}</option>)}</select></div>
            <div><label className="label">लिंग *</label><select className="input" value={memberDraft.gender} onChange={(e) => setMemberDraft({ ...memberDraft, gender: e.target.value })}><option value="पुरुष">पुरुष</option><option value="स्त्री">स्त्री</option></select></div>
            <div><label className="label">वय *</label><input type="number" className="input" placeholder="32" value={memberDraft.age ?? ""} onChange={(e) => setMemberDraft({ ...memberDraft, age: e.target.value })} /></div>
            <div><label className="label">मोबाईल क्र. (ऐच्छिक)</label><input className="input" placeholder="१० अंकी मोबाईल" value={memberDraft.mobile ?? ""} onChange={(e) => setMemberDraft({ ...memberDraft, mobile: e.target.value })} /></div>
            <div><label className="label">प्राथमिक योजना (ऐच्छिक)</label><select className="input" value={memberDraft.scheme ?? ""} onChange={(e) => setMemberDraft({ ...memberDraft, scheme: e.target.value })}><option value="">-- काहीही नाही --</option>{SCHEMES.map((s) => <option key={s}>{s}</option>)}</select></div>
          </div>
          <div className="mt-3">
            <button className="btn-primary" onClick={addMember}><Plus className="h-4 w-4" /> कुटुंबात सदस्य जोडा</button>
          </div>
        </div>
      </div>

      {/* Add scheme modal */}
      <Modal
        open={!!schemeFor}
        title="घेतलेला योजना लाभ जोडा"
        onClose={() => setSchemeFor(null)}
        footer={<><button className="btn-ghost" onClick={() => setSchemeFor(null)}>रद्द करा</button><button className="btn-primary" onClick={addScheme}>जतन करा</button></>}
      >
        {schemeFor && <p className="text-[12.5px] text-ink-500 mb-3 -mt-1">{schemeFor.name} ({schemeFor.relation})</p>}
        <FormFields
          fields={[
            { key: "name", label: "योजना निवडा *", full: true, type: "select", options: [...SCHEMES] },
            { key: "year", label: "लाभ मिळालेले वर्ष *", full: true },
            { key: "detail", label: "लाभ तपशील *", full: true, placeholder: "उदा. वार्षिक रु. ६,००० थेट लाभ" },
          ]}
          value={schemeDraft}
          onChange={setSchemeDraft}
        />
      </Modal>
      {node}
    </div>
  );
}
