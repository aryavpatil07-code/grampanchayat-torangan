import React, { useRef, useState } from "react";
import { FileUp, FileDown, FileSpreadsheet, CheckCircle2 } from "lucide-react";
import { readWorkbook, exportRows, exportTemplate, type Row } from "../lib/excel";
import { archiveUpload } from "../lib/supabase";
import { currentVillage } from "../lib/store";

export type ColMap = { key: string; header: string };

/**
 * Excel import / export / template buttons for a table.
 * - `columns` maps internal keys <-> Marathi headers used in the sheet.
 * - `onImport` receives parsed rows (already mapped back to internal keys).
 */
export function ExcelBar({
  columns,
  rows,
  fileBase,
  onImport,
  sample,
  compact,
  showTemplate = true,
}: {
  columns: ColMap[];
  rows: Row[];
  fileBase: string;
  onImport: (rows: Row[]) => void;
  sample?: Row;
  compact?: boolean;
  showTemplate?: boolean;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [toast, setToast] = useState<string | null>(null);

  const headers = columns.map((c) => c.header);

  function flash(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  }

  async function handleFile(file: File) {
    try {
      const raw = await readWorkbook(file);
      const mapped = raw.map((r) => {
        const out: Row = {};
        for (const c of columns) {
          // accept either Marathi header or internal key as the column name
          out[c.key] = r[c.header] ?? r[c.key] ?? "";
        }
        return out;
      });
      onImport(mapped);
      flash(`${mapped.length} नोंदी आयात झाल्या`);
      // keep the original file in the database storage (cloud mode only, never blocks)
      const v = currentVillage();
      if (v) void archiveUpload(file, v, fileBase, mapped.length);
    } catch (e) {
      flash("फाइल वाचता आली नाही");
    }
  }

  function doExport() {
    const data = rows.map((r) => {
      const out: Row = {};
      for (const c of columns) out[c.header] = r[c.key];
      return out;
    });
    exportRows(data, `${fileBase}.xlsx`, fileBase.slice(0, 28));
    flash("Excel निर्यात झाले");
  }

  function doTemplate() {
    const s = sample
      ? Object.fromEntries(columns.map((c) => [c.header, sample[c.key] ?? ""]))
      : undefined;
    exportTemplate(headers, `${fileBase}_template.xlsx`, s);
    flash("Template डाउनलोड झाले");
  }

  const btn = compact ? "btn-ghost !px-2.5 !py-1.5 text-[12.5px]" : "btn-ghost";

  return (
    <div className="flex items-center gap-2 flex-wrap relative">
      {showTemplate && (
        <button className={btn} onClick={doTemplate}>
          <FileSpreadsheet className="h-4 w-4" /> Template (.xlsx)
        </button>
      )}
      <button
        className={btn}
        onClick={() => fileRef.current?.click()}
        title=".xlsx / .csv आयात करा"
      >
        <FileUp className="h-4 w-4" /> Excel आयात
      </button>
      <button className={btn} onClick={doExport}>
        <FileDown className="h-4 w-4" /> Excel निर्यात
      </button>
      <input
        ref={fileRef}
        type="file"
        accept=".xlsx,.xls,.csv"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) handleFile(f);
          e.target.value = "";
        }}
      />
      {toast && (
        <span className="chip bg-brand-600 text-white absolute -bottom-9 left-0 shadow-pop whitespace-nowrap z-10">
          <CheckCircle2 className="h-3.5 w-3.5" /> {toast}
        </span>
      )}
    </div>
  );
}
