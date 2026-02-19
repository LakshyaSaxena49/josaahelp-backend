import { Request, Response } from "express";
import { getRankTable } from "./rank.service";

export async function fetchRankTable(req: Request, res: Response) {
    const data = await getRankTable(req.query);
    res.json({ success: true, ...data });
}
