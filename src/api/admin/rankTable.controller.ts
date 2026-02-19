import { Request, Response } from "express";
import { rankPredictorSchema } from "../../validators/rankPredictor.schema";
import { predictColleges } from "../../services/rankPredictor.service";

export async function getAdminRankTable(req: Request, res: Response) {
    const parsed = rankPredictorSchema.parse(req.body);

    const result = await predictColleges(parsed);

    return res.json({
        success: true,
        data: result,
    });
}
