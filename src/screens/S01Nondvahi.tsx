import { Users, HousePlus, User, UserRound } from "lucide-react";
import { ScreenHeader } from "../components/ScreenHeader";
import { CrudTable, type Col } from "../components/CrudTable";
import { StatCard, Badge, toDeva } from "../components/ui";
import { useSlice, setSlice } from "../lib/store";
import type { FamilyRow } from "../lib/seed";
import { NAV } from "../lib/nav";

export function S01Nondvahi() {
  const rows = useSlice("nondvahi");
  const pop = rows.reduce((s, r) => s + (Number(r.members) || 0), 0);
  const male = rows.reduce((s, r) => s + (Number(r.male) || 0), 0);
  const female = rows.reduce((s, r) => s + (Number(r.female) || 0), 0);
  const nav = NAV[0];

  const columns: Col<FamilyRow>[] = [
    { key: "kutumbNo", header: "कुटुंब क्र.", mono: true },
    { key: "milkatNo", header: "मिळकत क्र.", mono: true },
    {
      key: "pramukh",
      header: "कुटुंब प्रमुख",
      render: (r) => <span className="font-medium text-ink-900">{r.pramukh}</span>,
    },
    { key: "prabhag", header: "प्रभाग व वार्ड" },
    {
      key: "members",
      header: "एकूण सदस्य",
      render: (r) => <Badge>{toDeva(r.members)} सदस्य</Badge>,
    },
    { key: "mobile", header: "मोबाईल क्र.", mono: true },
  ];

  return (
    <div>
      <ScreenHeader icon={nav.icon} num={nav.num} title={nav.title} status="नोंदणी अद्ययावत" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        <StatCard label="एकूण लोकसंख्या" value={toDeva(pop)} sub="नोंदीतील सर्व सदस्य" icon={<Users className="h-5 w-5" />} />
        <StatCard label="एकूण कुटुंब संख्या" value={toDeva(rows.length)} sub="नोंदीकृत कुटुंब प्रमुख" icon={<HousePlus className="h-5 w-5" />} />
        <StatCard label="पुरुष" value={toDeva(male)} sub="पुरुषांची नवे पडताळणीसाठी मिळेल" icon={<User className="h-5 w-5" />} accent="#1f7d44" />
        <StatCard label="स्त्री (महिला)" value={toDeva(female)} sub="महिलांची नावे पडताळणीसाठी मिळेल" icon={<UserRound className="h-5 w-5" />} accent="#b45bb0" />
      </div>

      <CrudTable<FamilyRow>
        title="तोरंगण (ग्रंबक) — नोंदणीकृत कुटुंब नोंद वही"
        tableTag="kutumb_nondvahi_table"
        columns={columns}
        rows={rows}
        onChange={(r) => setSlice("nondvahi", r)}
        excelBase="kutumb_nondvahi"
        searchKeys={["pramukh", "kutumbNo", "milkatNo", "mobile"]}
        addLabel="नवीन कुटुंब प्रमुख जोडा"
        defaults={{ kutumbNo: "", milkatNo: "", pramukh: "", prabhag: "", male: 0, female: 0, members: 0, mobile: "" }}
        formFields={[
          { key: "kutumbNo", label: "कुटुंब क्र.", placeholder: "KUT-105" },
          { key: "milkatNo", label: "मिळकत क्र.", placeholder: "MIL-xxx" },
          { key: "pramukh", label: "कुटुंब प्रमुखाचे नाव", full: true },
          { key: "prabhag", label: "प्रभाग व वार्ड", full: true },
          { key: "male", label: "पुरुष सदस्य", type: "number" },
          { key: "female", label: "स्त्री सदस्य", type: "number" },
          { key: "members", label: "एकूण सदस्य", type: "number" },
          { key: "mobile", label: "मोबाईल क्र.", type: "tel" },
        ]}
      />
    </div>
  );
}
