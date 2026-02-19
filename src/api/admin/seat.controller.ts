import { Request, Response } from "express";
import * as XLSX from "xlsx";
import {
    listSeats,
    createSeat,
    importSeatExcel,
    seatTemplateHeaders,
    seatTemplateSample,
} from "../../services/seat.service";

export async function getSeats(_req: Request, res: Response) {
    const data = await listSeats();
    return res.json({ success: true, data });
}

export async function postSeat(req: Request, res: Response) {
    const data = await createSeat(req.body);
    return res.status(201).json({ success: true, data });
}

export async function importSeats(req: Request, res: Response) {
    if (!req.file?.buffer) return res.status(400).json({ success: false, message: "file is required" });

    const result = await importSeatExcel(req.file.buffer);
    if (result.errors.length) return res.status(400).json({ success: false, ...result });

    return res.json({ success: true, ...result });
}

export async function downloadseatTemplate(_req: Request, res: Response) {
    const ws = XLSX.utils.json_to_sheet(seatTemplateSample, { header: seatTemplateHeaders });
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "SeatType");

    const buf = XLSX.write(wb, { type: "buffer", bookType: "xlsx" });

    res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    res.setHeader("Content-Disposition", "attachment; filename=seats_template.xlsx");
    return res.send(buf);
}
