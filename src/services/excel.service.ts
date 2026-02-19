import * as XLSX from "xlsx";

export type RowError = {
    row: number;               // excel row number (starting 2 because header is row 1)
    errors: string[];
    raw: Record<string, any>;  // original row object
};

export function parseExcel(buffer: Buffer): Record<string, any>[] {
    const wb = XLSX.read(buffer, { type: "buffer" });
    const sheetName = wb.SheetNames[0];
    const ws = wb.Sheets[sheetName];

    // defval keeps empty cells instead of undefined
    const json = XLSX.utils.sheet_to_json(ws, { defval: "" }) as Record<string, any>[];
    return json;
}

export function requireHeaders(rows: Record<string, any>[], required: string[]) {
    const first = rows[0] || {};
    const headers = Object.keys(first).map(h => h.trim());

    const missing = required.filter(r => !headers.includes(r));
    if (missing.length) {
        throw new Error(`Missing required columns: ${missing.join(", ")}`);
    }
}

export function getCell(row: Record<string, any>, header: string) {
    // exact match first, else try case-insensitive
    if (row[header] !== undefined) return row[header];
    const key = Object.keys(row).find(k => k.trim().toLowerCase() === header.trim().toLowerCase());
    return key ? row[key] : undefined;
}

export function toStr(v: any): string {
    if (v === null || v === undefined) return "";
    return String(v).trim();
}

export function toIntOrNull(v: any): number | null {
    const s = toStr(v);
    if (!s) return null;
    const n = Number(s);
    return Number.isFinite(n) ? Math.trunc(n) : null;
}

export function toFloatOrNull(v: any): number | null {
    const s = toStr(v);
    if (!s) return null;
    const n = Number(s);
    return Number.isFinite(n) ? n : null;
}
