import * as XLSX from "xlsx";

export type Row = Record<string, any>;

/** Read the first sheet of an uploaded .xlsx / .csv file into an array of objects. */
export function readWorkbook(file: File): Promise<Row[]> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(reader.error);
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target!.result as ArrayBuffer);
        const wb = XLSX.read(data, { type: "array" });
        const first = wb.SheetNames[0];
        const rows = XLSX.utils.sheet_to_json<Row>(wb.Sheets[first], {
          defval: "",
          raw: false,
        });
        resolve(rows);
      } catch (err) {
        reject(err);
      }
    };
    reader.readAsArrayBuffer(file);
  });
}

/** Trigger a download of the given rows as an .xlsx file. */
export function exportRows(rows: Row[], fileName: string, sheetName = "Sheet1") {
  const ws = XLSX.utils.json_to_sheet(rows.length ? rows : [{}]);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, sheetName.slice(0, 31));
  XLSX.writeFile(wb, fileName.endsWith(".xlsx") ? fileName : fileName + ".xlsx");
}

/** Download a template (header row only) as .xlsx. */
export function exportTemplate(headers: string[], fileName: string, sample?: Row) {
  const ws = XLSX.utils.json_to_sheet(sample ? [sample] : [], { header: headers });
  if (!sample) XLSX.utils.sheet_add_aoa(ws, [headers]);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Template");
  XLSX.writeFile(wb, fileName.endsWith(".xlsx") ? fileName : fileName + ".xlsx");
}
