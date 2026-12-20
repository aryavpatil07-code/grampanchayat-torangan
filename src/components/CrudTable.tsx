import React, { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import {
  SectionTitle,
  SearchBox,
  RowActions,
  Pager,
  Modal,
  FormFields,
  useConfirm,
  type FieldDef,
} from "./ui";
import { ExcelBar } from "./ExcelBar";
import { uid } from "../lib/store";

export type Col<T> = {
  key: string;
  header: React.ReactNode;
  excelHeader?: string;
  align?: "left" | "right" | "center";
  width?: string;
  mono?: boolean;
  excel?: boolean; // default true
  render?: (row: T, update: (patch: Partial<T>) => void) => React.ReactNode;
};

export function CrudTable<T extends { id: string }>({
  index,
  title,
  tableTag,
  columns,
  rows,
  onChange,
  formFields,
  defaults,
  addLabel = "नवीन नोंद जोडा",
  excelBase,
  searchKeys,
  numbered = true,
  extraActions,
  footerNote,
  pageSize,
  editLabel,
  delLabel,
  showTemplate,
}: {
  index?: string;
  title: React.ReactNode;
  tableTag?: string;
  columns: Col<T>[];
  rows: T[];
  onChange: (rows: T[]) => void;
  formFields: FieldDef[];
  defaults: Partial<T>;
  addLabel?: string;
  excelBase?: string;
  searchKeys?: (keyof T)[];
  numbered?: boolean;
  extraActions?: React.ReactNode;
  footerNote?: React.ReactNode;
  pageSize?: number;
  editLabel?: string;
  delLabel?: string;
  showTemplate?: boolean;
}) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState<T | null>(null);
  const [draft, setDraft] = useState<Record<string, any>>({});
  const { confirm, node: confirmNode } = useConfirm();

  const filtered = useMemo(() => {
    if (!searchKeys || !query.trim()) return rows;
    const q = query.toLowerCase();
    return rows.filter((r) =>
      searchKeys.some((k) => String(r[k] ?? "").toLowerCase().includes(q))
    );
  }, [rows, query, searchKeys]);

  const pages = pageSize ? Math.max(1, Math.ceil(filtered.length / pageSize)) : 1;
  const pageRows = pageSize ? filtered.slice((page - 1) * pageSize, page * pageSize) : filtered;
  const offset = pageSize ? (page - 1) * pageSize : 0;

  function updateRow(id: string, patch: Partial<T>) {
    onChange(rows.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  }

  function openAdd() {
    setEditing(null);
    setDraft({ ...defaults });
    setOpen(true);
  }
  function openEdit(r: T) {
    setEditing(r);
    setDraft({ ...r });
    setOpen(true);
  }
  function close() {
    setOpen(false);
    setDraft({});
    setEditing(null);
  }
  function save() {
    if (editing) {
      onChange(rows.map((r) => (r.id === editing.id ? ({ ...r, ...draft } as T) : r)));
    } else {
      onChange([...rows, { ...draft, id: uid("row") } as T]);
    }
    close();
  }

  const excelCols = columns
    .filter((c) => c.excel !== false)
    .map((c) => ({ key: c.key, header: c.excelHeader ?? c.key }));

  return (
    <div className="card p-4 sm:p-5">
      <SectionTitle index={index} tableTag={tableTag}>
        {title}
      </SectionTitle>

      <div className="flex items-center gap-2 flex-wrap mb-3">
        {searchKeys && (
          <SearchBox value={query} onChange={setQuery} placeholder="नाव, क्रमांक शोधा..." />
        )}
        <div className="flex items-center gap-2 flex-wrap ml-auto">
          {extraActions}
          {excelBase && (
            <ExcelBar
              columns={excelCols}
              rows={rows as any}
              fileBase={excelBase}
              sample={rows[0] as any}
              onImport={(imported) => {
                const mapped = imported.map((r) => ({ ...defaults, ...r, id: uid("imp") })) as T[];
                onChange([...rows, ...mapped]);
              }}
              compact
              showTemplate={showTemplate}
            />
          )}
          <button className="btn-primary" onClick={openAdd}>
            <Plus className="h-4 w-4" /> {addLabel}
          </button>
        </div>
      </div>

      <div className="table-wrap rounded-xl border border-line">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              {numbered && <th className="th w-12">अ.क्र.</th>}
              {columns.map((c) => (
                <th key={c.key} className="th" style={{ textAlign: c.align, width: c.width }}>
                  {c.header}
                </th>
              ))}
              <th className="th text-right w-24">कृती</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr>
                <td className="td text-center text-ink-400 py-8" colSpan={columns.length + 2}>
                  कोणतीही नोंद नाही. “{addLabel}” वर क्लिक करा किंवा Excel आयात करा.
                </td>
              </tr>
            )}
            {pageRows.map((r, i) => (
              <tr key={r.id} className="hover:bg-brand-50/40">
                {numbered && <td className="td text-ink-400">{offset + i + 1}</td>}
                {columns.map((c) => (
                  <td
                    key={c.key}
                    className={`td ${c.mono ? "font-mono text-[12.5px]" : ""}`}
                    style={{ textAlign: c.align }}
                  >
                    {c.render
                      ? c.render(r, (patch) => updateRow(r.id, patch))
                      : (r as any)[c.key]}
                  </td>
                ))}
                <td className="td">
                  <RowActions
                    editLabel={editLabel}
                    delLabel={delLabel}
                    onEdit={() => openEdit(r)}
                    onDelete={() =>
                      confirm("ही नोंद काढायची?", () => onChange(rows.filter((x) => x.id !== r.id)))
                    }
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {pageSize && filtered.length > pageSize ? (
        <Pager page={page} pages={pages} onPage={setPage} total={filtered.length} tag={tableTag} />
      ) : (
        footerNote && <div className="mt-3 text-[12px] text-ink-400">{footerNote}</div>
      )}

      <Modal
        open={open}
        title={editing ? "नोंद संपादित करा" : addLabel}
        onClose={close}
        footer={
          <>
            <button className="btn-ghost" onClick={close}>
              रद्द करा
            </button>
            <button className="btn-primary" onClick={save}>
              जतन करा
            </button>
          </>
        }
      >
        <FormFields fields={formFields} value={draft} onChange={setDraft} />
      </Modal>

      {confirmNode}
    </div>
  );
}
