import { Request, Response } from "express";
import { predictColleges } from "../../services/rankPredictor.service";

export async function rankPredictor(req: Request, res: Response) {
    const {
        rank,
        year,
        round,
        examName = "MAINS",
        quotaId,
        seatTypeId,
        genderId,
        instituteId,
        academicProgramId,
    } = req.body;

    const data = await predictColleges({
        rank: Number(rank),
        year: year ? Number(year) : undefined,
        
        examName,
        quotaId: quotaId ? Number(quotaId) : undefined,
        seatTypeId: seatTypeId ? Number(seatTypeId) : undefined,
        genderId: genderId ? Number(genderId) : undefined,
        instituteId: instituteId ? Number(instituteId) : undefined,
        academicProgramId: academicProgramId
            ? Number(academicProgramId)
            : undefined,
    });

    return res.json({
        success: true,
        data, // { safe, moderate, ambitious }
    });
}
