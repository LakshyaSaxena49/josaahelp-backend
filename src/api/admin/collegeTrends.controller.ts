import { Request, Response } from "express";
import * as trendsService from "../../services/collegeTrends.service";

export async function uploadCollegeTrendsExcel(req: Request, res: Response) {
    if (!req.file?.buffer) return res.status(400).json({ success: false, message: "file required" });

    const result = await trendsService.importCollegeTrendsWideExcel(req.file.buffer);
    res.status(result.errors.length ? 400 : 200).json({ success: result.errors.length === 0, ...result });
}
