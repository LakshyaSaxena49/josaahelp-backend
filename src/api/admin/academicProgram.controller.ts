import { Request, Response } from "express";
import * as XLSX from "xlsx";
import {
    listAcademicPrograms,
    createAcademicProgram,
    importAcademicProgramExcel,
    academicProgramTemplateHeaders,
    academicProgramTemplateSample,
} from "../../services/academicProgram.service";

export async function getAcademicPrograms(req: Request, res: Response) {
    const page = Number(req.query.page || 1);
    const q = String(req.query.q || "");
    const data = await listAcademicPrograms(page, q);
    return res.json({ success: true, data });
}

export async function addAcademicPrograms(req: Request, res: Response) {
    const data = await createAcademicProgram(req.body);
    return res.status(201).json({ success: true, data });
}

export async function uploadAcademicProgramExcel(req: Request, res: Response) {
    if (!req.file?.buffer) return res.status(400).json({ success: false, message: "file is required" });

    const result = await importAcademicProgramExcel(req.file.buffer);
    if (result.errors.length) return res.status(400).json({ success: false, ...result });

    return res.json({ success: true, ...result });
}

export async function downloadAcademicProgramTemplate(_req: Request, res: Response) {
    const ws = XLSX.utils.json_to_sheet(academicProgramTemplateSample, { header: academicProgramTemplateHeaders });
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "AcademicPrograms");

    const buf = XLSX.write(wb, { type: "buffer", bookType: "xlsx" });

    res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    res.setHeader("Content-Disposition", "attachment; filename=academic_programs_template.xlsx");
    return res.send(buf);
}
