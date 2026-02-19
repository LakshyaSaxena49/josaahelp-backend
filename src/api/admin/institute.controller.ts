import { Request, Response } from "express";
import * as XLSX from "xlsx";
import {
    listInstitutes,
    createInstitute,
    importInstituteExcel,
    instituteTemplateHeaders,
    instituteTemplateSample,
} from "../../services/institute.service";

export async function getInstitutes(req: Request, res: Response) {
    const page = Number(req.query.page || 1);
    const q = String(req.query.q || "");
    const data = await listInstitutes(page, q);
    return res.json({ success: true, data });
}

export async function addInstitute(req: Request, res: Response) {
    const data = await createInstitute(req.body);
    return res.status(201).json({ success: true, data });
}

export async function uploadInstituteExcel(req: Request, res: Response) {
    if (!req.file?.buffer) return res.status(400).json({ success: false, message: "file is required" });

    const result = await importInstituteExcel(req.file.buffer);
    if (result.errors.length) return res.status(400).json({ success: false, ...result });

    return res.json({ success: true, ...result });
}

