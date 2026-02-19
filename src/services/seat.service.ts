import { prisma } from "../lib/prisma";
import { parseExcel, requireHeaders, getCell, toStr, RowError } from "./excel.service";

const REQUIRED = ["CODE", "DESCRIPTION"];

export async function listSeats() {
    return prisma.seatType.findMany({ orderBy: { id: "asc" } });
}

export async function createSeat(body: any) {
    const code = toStr(body.code);
    const description = toStr(body.description);

    if (!code) throw new Error("code is required");

    return prisma.seatType.create({
        data: { code, description: description || "" },
    });
}

export async function importSeatExcel(buffer: Buffer) {
    const rows = parseExcel(buffer);
    requireHeaders(rows, REQUIRED);

    const errors: RowError[] = [];
    const unique = new Map<string, { code: string; description: string }>();

    rows.forEach((r, idx) => {
        const rowNo = idx + 2;

        const code = toStr(getCell(r, "CODE"));
        const description = toStr(getCell(r, "DESCRIPTION"));

        const rowErrors: string[] = [];
        if (!code) rowErrors.push("CODE is required");

        if (rowErrors.length) {
            errors.push({ row: rowNo, errors: rowErrors, raw: r });
            return;
        }

        unique.set(code, { code, description: description || "" });
    });

    if (errors.length) return { inserted: 0, errors };

    const result = await prisma.seatType.createMany({
        data: [...unique.values()], // description always string
        skipDuplicates: true,
    });

    return { inserted: result.count, errors: [] as RowError[] };
}

export const seatTemplateHeaders = ["CODE", "DESCRIPTION"];
export const seatTemplateSample = [{ CODE: "OPEN", DESCRIPTION: "" }];
