import { z } from "zod";
import { prisma } from "../../lib/prisma";
import { ok } from "../../utils/response";

const saveSchema = z.object({
    activity: z.string().min(2),
    ipAddress: z.string().optional(),
});

export async function saveActivity(userId: number, body: unknown) {
    const { activity, ipAddress } = saveSchema.parse(body);
    const data = await prisma.userLog.create({
        data: { studentId: userId, ipAddress: ipAddress ?? "unknown", activity },
    });
    return ok(data);
}

export async function getStudentActivity(userId: number) {
    const logs = await prisma.userLog.findMany({
        where: { studentId: userId },
        orderBy: { createdAt: "desc" },
        take: 100,
    });
    return ok(logs);
}
