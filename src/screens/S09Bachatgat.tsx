import { PiggyBank, Users2, Landmark, Wallet } from "lucide-react";
import { ModuleHeader } from "../components/ScreenHeader";
import { CrudTable, type Col } from "../components/CrudTable";
import { StatCard, Badge, toDeva } from "../components/ui";
import { rupeesDeva } from "../lib/format";
import { useSlice, setSlice } from "../lib/store";
import type { BachatRow } from "../lib/seed";
import { NAV } from "../lib/nav";

const BIZ: Record<string, "brand" | "amber" | "blue" | "slate"> = {
  Dairy: "blue",
  Tailoring: "amber",
  "Masala / Papad": "brand",
  "Agriculture Processing": "brand",
  Handicraft: "slate",
  Custom: "slate",
};

export function S09Bachatgat() {
  const rows = useSlice("bachatgat");
  const nav = NAV[8];
  const totalLoan = rows.reduce((s, r) => s + (Number(r.loanAmount) || 0), 0);
  const totalMembers = rows.reduce((s, r) => s + (Number(r.members) || 0), 0);

  const columns: Col<BachatRow>[] = [
    { key: "name", header: "बचत गटाचे नाव", render: (r) => <span className="font-medium text-ink-900">{r.name}</span> },
    { key: "founded", header: "स्थापना दिनांक", mono: true },
    { key: "business", header: "व्यवसाय प्रकार", render: (r) => <Badge color={BIZ[r.business] ?? "slate"}>{r.business}</Badge> },
    { key: "loanDate", header: "मंजूर कर्ज दिनांक", mono: true, render: (r) => r.loanDate || <span className="text-ink-400">mm/dd/yyyy</span> },
    {
      key: "loanAmount",
      header: "मंजूर कर्ज (₹)",
      align: "right",
      render: (r) =>
        r.loanAmount > 0 ? <span className="font-semibold text-brand-700 tnum">{rupeesDeva(r.loanAmount)}</span> : <span className="text-ink-400">कर्ज नाही</span>,
    },
    {
      key: "members",
      header: "सदस्य संख्या व दिलेली रक्कम",
      render: (r) => (
        <span className="text-[13px]">
          {toDeva(r.members)} सदस्य · <span className="tnum">{rupeesDeva(r.loanAmount)}</span>
        </span>
      ),
    },
  ];

  return (
    <div>
      <ModuleHeader icon={nav.icon} num="९" title="गावातील बचत गट" titleEn="Gaavatil Bachatgat" subtitle="ग्रामपंचायत तोरंगण (त्र्यंबक) · महिला व स्वयंसहायता बचत गट नोंदवही" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        <StatCard label="एकूण बचत गट" value={toDeva(rows.length)} sub="महिला व स्वयंसहायता गट" icon={<PiggyBank className="h-5 w-5" />} />
        <StatCard label="एकूण सदस्य संख्या" value={toDeva(totalMembers)} sub="सर्व गटांमधील सदस्य" icon={<Users2 className="h-5 w-5" />} />
        <StatCard label="एकूण मंजूर कर्ज" value={rupeesDeva(totalLoan)} sub={`${toDeva(rows.filter((r) => r.loanAmount > 0).length)} गट कर्ज मंजूर`} icon={<Landmark className="h-5 w-5" />} />
        <StatCard label="वाटप झालेली एकूण रक्कम" value={rupeesDeva(totalLoan)} sub="एकूण रक्कम वितरित" icon={<Wallet className="h-5 w-5" />} accent="#b45309" tone="warn" />
      </div>

      <CrudTable<BachatRow>
        title="बचत गट यादी"
        tableTag="bachatgat_groups_table"
        columns={columns}
        rows={rows}
        onChange={(r) => setSlice("bachatgat", r)}
        excelBase="bachatgat_groups"
        searchKeys={["name", "business"]}
        addLabel="नवीन बचत गट जोडा"
        defaults={{ name: "", founded: "", business: "Dairy", loanDate: "", loanAmount: 0, members: 0 }}
        formFields={[
          { key: "name", label: "बचत गटाचे नाव", full: true },
          { key: "founded", label: "स्थापना दिनांक", placeholder: "mm/dd/yyyy" },
          { key: "business", label: "व्यवसाय प्रकार", type: "select", options: Object.keys(BIZ) },
          { key: "loanDate", label: "मंजूर कर्ज दिनांक", placeholder: "mm/dd/yyyy" },
          { key: "loanAmount", label: "मंजूर कर्ज (₹)", type: "number" },
          { key: "members", label: "सदस्य संख्या", type: "number" },
        ]}
      />
    </div>
  );
}
