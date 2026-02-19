import { prisma } from "../lib/prisma";
import { parseExcel, requireHeaders, getCell, toStr, toIntOrNull, RowError } from "./excel.service";

const REQUIRED = ["PROGRAM_ID", "STREAM", "SECOND_STREAM", "PROGRAM_TYPE", "SINGLE_DUAL", "ALT_NAME", "DURATION"];

export async function listAcademicPrograms(page = 1, q = "") {
    const pageSize = 20;
    const where = q ? { stream: { contains: q, mode: "insensitive" as const } } : {};

    const [items, total] = await Promise.all([
        prisma.academicProgram.findMany({
            where,
            skip: (page - 1) * pageSize,
            take: pageSize,
            orderBy: { programId: "asc" },
        }),
        prisma.academicProgram.count({ where }),
    ]);

    return { items, total, page, pageSize };
}

export async function createAcademicProgram(body: any) {
    const programId = toIntOrNull(body.programId);
    const stream = toStr(body.stream); // streamFirst -> stream
    const secondStream = toStr(body.secondStream);
    const programType = toStr(body.programType);
    const singleDual = toStr(body.singleDual);
    const altName = toStr(body.altName);
    const duration = toIntOrNull(body.duration);

    if (!programId) throw new Error("programId is required");
    if (!stream) throw new Error("stream is required");
    if (!programType) throw new Error("programType is required");
    if (!singleDual) throw new Error("singleDual is required");
    if (!altName) throw new Error("altName is required");
    if (!duration) throw new Error("duration is required");

    return prisma.academicProgram.create({
        data: {
            programId,
            stream,
            secondStream: secondStream || "",
            programType,
            singleDual,
            altName,
            duration,
        },
    });
}

export async function importAcademicProgramExcel(buffer: Buffer) {
    const rows = parseExcel(buffer);
    requireHeaders(rows, REQUIRED);

    const errors: RowError[] = [];
    const data: any[] = [];

    rows.forEach((r, idx) => {
        const rowNo = idx + 2;

        const programId = toIntOrNull(getCell(r, "PROGRAM_ID"));
        const stream = toStr(getCell(r, "STREAM"));
        const secondStream = toStr(getCell(r, "SECOND_STREAM"));
        const programType = toStr(getCell(r, "PROGRAM_TYPE"));
        const singleDual = toStr(getCell(r, "SINGLE_DUAL"));
        const altName = toStr(getCell(r, "ALT_NAME"));
        const duration = toIntOrNull(getCell(r, "DURATION"));

        const rowErrors: string[] = [];
        if (!programId) rowErrors.push("PROGRAM_ID is required (number)");
        if (!stream) rowErrors.push("STREAM is required");
        if (!programType) rowErrors.push("PROGRAM_TYPE is required");
        if (!singleDual) rowErrors.push("SINGLE_DUAL is required");
        if (!altName) rowErrors.push("ALT_NAME is required");
        if (!duration) rowErrors.push("DURATION is required (number)");

        if (rowErrors.length) {
            errors.push({ row: rowNo, errors: rowErrors, raw: r });
            return;
        }

        data.push({
            programId,
            stream,
            secondStream: secondStream || "",
            programType,
            singleDual,
            altName,
            duration,
        });
    });

    if (errors.length) return { inserted: 0, errors };

    // Upsert by programId (unique)
    await prisma.$transaction(
        data.map((d) =>
            prisma.academicProgram.upsert({
                where: { programId: d.programId },
                update: d,
                create: d,
            })
        )
    );

    return { inserted: data.length, errors: [] as RowError[] };
}

export const academicProgramTemplateHeaders = REQUIRED;
export const academicProgramTemplateSample = [
    {
        PROGRAM_ID: 10,
        STREAM: "Aerospace Engineering",
        SECOND_STREAM: "",
        PROGRAM_TYPE: "BTECH",
        SINGLE_DUAL: "SINGLE",
        ALT_NAME: "Aerospace Engineering (4 Years, Bachelor of Technology)",
        DURATION: 4,
    },
];
