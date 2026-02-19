import { Request, Response } from "express";
import { prisma } from "../../lib/prisma";

function safeInt(v: any, fallback: number) {
    const n = Number(v);
    return Number.isFinite(n) ? Math.trunc(n) : fallback;
}

export async function getRecommendations(req: Request, res: Response) {
    const examName = String(req.query.examName || "MAINS");
    const quota = String(req.query.quota || "AI");
    const seatType = String(req.query.seatType || "OPEN");
    const gender = String(req.query.gender || "Gender-Neutral");
    const year = safeInt(req.query.year, 2024);
    const round = String(req.query.round || "R6"); // you can change default
    const rank = safeInt(req.query.rank, 0);

    if (!rank) return res.status(400).json({ success: false, message: "rank is required" });

    const crField = `y${year}_${round}_CR`;

    // Dream/Target/Safe buckets using simple multipliers
    const dreamMax = Math.floor(rank * 0.9);
    const targetMax = rank;
    const safeMax = Math.floor(rank * 1.1);

    // Prisma can't dynamically type-check field names, so use select: false approach by reading full row.
    // For performance, keep limit modest.
    const baseWhere: any = { examName, quota, seatType, gender };

    const items = await prisma.collegeTrend.findMany({
        where: baseWhere,
        take: 3000, // cap; we filter in JS for dynamic field
    });

    const scored = items
        .map((it) => {
            const cr = (it as any)[crField] as number | null;
            return { it, cr };
        })
        .filter((x) => x.cr != null && x.cr > 0)
        .sort((a, b) => (a.cr! - b.cr!));

    const dream = scored.filter(x => x.cr! >= dreamMax && x.cr! < targetMax).slice(0, 30);
    const target = scored.filter(x => x.cr! >= targetMax && x.cr! <= safeMax).slice(0, 30);
    const safe = scored.filter(x => x.cr! > safeMax).slice(0, 30);

    const pick = (x: any) => ({
        institute: x.it.institute,
        academicProgramName: x.it.academicProgramName,
        quota: x.it.quota,
        seatType: x.it.seatType,
        gender: x.it.gender,
        closingRank: x.cr,
    });

    return res.json({
        success: true,
        meta: { examName, quota, seatType, gender, year, round, rank },
        data: {
            dream: dream.map(pick),
            target: target.map(pick),
            safe: safe.map(pick),
        },
    });
}
