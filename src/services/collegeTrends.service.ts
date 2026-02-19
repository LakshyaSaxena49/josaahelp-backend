import { prisma } from "../lib/prisma";
import { parseExcel, toStr, toIntOrNull, RowError } from "./excel.service";

// Base columns required
const BASE_REQUIRED = ["INSTITUTE", "ACADEMICPROGRAMNAME", "QUOTA", "SEATTYPE", "GENDER"];

function mapWideTrendRow(raw: any) {
    // normalize base fields by searching keys case-insensitively
    const obj: any = {};
    const keys = Object.keys(raw);

    const get = (name: string) => {
        const target = name.toUpperCase();
        const k = keys.find(x => x.toUpperCase() === target);
        return k ? raw[k] : null;
    };

    obj.institute = toStr(get("Institute"));
    obj.academicProgramName = toStr(get("AcademicProgramName"));
    obj.quota = toStr(get("Quota"));
    obj.seatType = toStr(get("SeatType"));
    obj.gender = toStr(get("Gender"));
    obj.examName = toStr(get("Exam")) || "MAINS";

    // Map year/round headers like "2017_R1_OR" => prisma field "y2017_R1_OR"
    for (const k of keys) {
        const key = String(k).trim();
        if (/^\d{4}_.+_(OR|CR)$/i.test(key)) {
            obj[`y${key}`] = toIntOrNull(raw[k]);
        }
    }

    return obj;
}

export async function importCollegeTrendsWideExcel(buffer: Buffer) {
    const rows = parseExcel(buffer);

    // Check required base headers exist (case-insensitive)
    if (!rows.length) throw new Error("Empty Excel sheet");
    const headers = Object.keys(rows[0]).map(h => h.toUpperCase());
    const missing = BASE_REQUIRED.filter(h => !headers.includes(h));
    if (missing.length) throw new Error(`Missing headers: ${missing.join(", ")}`);

    const errors: RowError[] = [];
    const upserts = [];

    for (let i = 0; i < rows.length; i++) {
        const rowNo = i + 2;
        const mapped = mapWideTrendRow(rows[i]);

        const rowErrors: string[] = [];
        if (!mapped.institute) rowErrors.push("Institute is required");
        if (!mapped.academicProgramName) rowErrors.push("AcademicProgramName is required");
        if (!mapped.quota) rowErrors.push("Quota is required");
        if (!mapped.seatType) rowErrors.push("SeatType is required");
        if (!mapped.gender) rowErrors.push("Gender is required");

        if (rowErrors.length) {
            errors.push({ row: rowNo, errors: rowErrors, raw: rows[i] });
            continue;
        }

        upserts.push(
            prisma.collegeTrend.upsert({
                where: {
                    examName_institute_academicProgramName_quota_seatType_gender: {
                        examName: mapped.examName,
                        institute: mapped.institute,
                        academicProgramName: mapped.academicProgramName,
                        quota: mapped.quota,
                        seatType: mapped.seatType,
                        gender: mapped.gender,
                    },
                },
                update: mapped,
                create: mapped,
            })
        );
    }

    if (errors.length) return { upserted: 0, errors };

    // Batch in chunks to avoid too big transaction
    const CHUNK = 300;
    let count = 0;

    for (let i = 0; i < upserts.length; i += CHUNK) {
        const chunk = upserts.slice(i, i + CHUNK);
        await prisma.$transaction(chunk);
        count += chunk.length;
    }

    return { upserted: count, errors: [] as RowError[] };
}

export function buildCollegeTrendsTemplateHeaders() {
    // Base headers + a few sample year columns
    return [
        "Institute",
        "AcademicProgramName",
        "Quota",
        "SeatType",
        "Gender",
        "Exam",
        "2024_R1_OR",
        "2024_R1_CR",
        "2024_R2_OR",
        "2024_R2_CR",
        "2024_CSAB1_OR",
        "2024_CSAB1_CR",
    ];
}

export function buildCollegeTrendsTemplateSample() {
    return [
        {
            Institute: "Dr. B R Ambedkar National Institute of Technology, Jalandhar",
            AcademicProgramName: "Bio Technology (4 Years, Bachelor of Technology)",
            Quota: "HS",
            SeatType: "OPEN",
            Gender: "Gender-Neutral",
            Exam: "MAINS",
            "2024_R1_OR": 19049,
            "2024_R1_CR": 37034,
        },
    ];
}

export async function getRankTable({
    year,
    round,
    examName,
}: {
    year: string;
    round: string;
    examName: string;
}) {
    const OR = `y${year}_${round}_OR`;
    const CR = `y${year}_${round}_CR`;

    const rows = await prisma.collegeTrend.findMany({
        where: { examName },
        select: {
            institute: true,
            academicProgramName: true,
            quota: true,
            seatType: true,
            gender: true,
            [OR]: true,
            [CR]: true,
        },
        take: 500,
    });

    return rows
        .filter(r => r[OR] !== null || r[CR] !== null)
        .map(r => ({
            institute: r.institute,
            academicProgram: r.academicProgramName,
            quota: r.quota,
            seat: r.seatType,
            gender: r.gender,
            openingRank: r[OR],
            closingRank: r[CR],
        }));
}
