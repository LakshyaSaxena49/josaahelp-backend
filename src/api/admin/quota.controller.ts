import { Request, Response } from "express";
import * as XLSX from "xlsx";
import {
    listQuota,
    createQuota,
    importQuotaExcel,
    quotaTemplateHeaders,
    quotaTemplateSample,
} from "../../services/quota.service";

export async function getQuota(_req: Request, res: Response) {
    const data = await listQuota();
    return res.json({ success: true, data });
}

export async function addQuota(req: Request, res: Response) {
    const data = await createQuota(req.body);
    return res.status(201).json({ success: true, data });
}

export async function uploadQuotaExcel(req: Request, res: Response) {
    if (!req.file?.buffer) {
        return res.status(400).json({ success: false, message: "file is required" });
    }

    const result = await importQuotaExcel(req.file.buffer);

    if (result.errors.length) {
        return res.status(400).json({ success: false, ...result });
    }

    return res.json({ success: true, ...result });
}

export async function downloadQuotaTemplate(_req: Request, res: Response) {
    const ws = XLSX.utils.json_to_sheet(quotaTemplateSample, {
        header: quotaTemplateHeaders,
    });
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Quota");

    const buf = XLSX.write(wb, { type: "buffer", bookType: "xlsx" });

    res.setHeader(
        "Content-Type",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
    res.setHeader(
        "Content-Disposition",
        "attachment; filename=quota_template.xlsx"
    );

    res.send(buf);
}
