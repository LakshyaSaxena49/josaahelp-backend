import { prisma } from '../../lib/prisma';
import { ok, fail } from '../../utils/response';

/**
 * GET /api/student/dashboard
 * Aggregated data for the logged-in student's dashboard.
 */
export async function getStudentDashboard(studentId: number) {
    // 1. Basic profile
    const student = await prisma.student.findUnique({
        where: { id: studentId },
        include: {
            seatTypeRelation: true,
        },
    });

    if (!student) {
        return fail('Student not found');
    }

    // 2. Scores with exam details
    const scores = await prisma.score.findMany({
        where: { studentId },
        include: {
            exam: true, // examName, year, required, etc.
        },
        orderBy: { createdAt: 'desc' },
    });

    // 3. Recent activity logs
    const activities = await prisma.userLog.findMany({
        where: { studentId },
        orderBy: { createdAt: 'desc' },
        take: 20,
    });

    // 4. Feedback summary (count + last feedback)
    const [feedbackCount, lastFeedback] = await Promise.all([
        prisma.feedback.count({ where: { userId: studentId } }),
        prisma.feedback.findFirst({
            where: { userId: studentId },
            orderBy: { createdAt: 'desc' },
        }),
    ]);

    // 5. Mock forms (which exams they have saved)
    const mockForms = await prisma.mockForm.findMany({
        where: { studentId },
        include: {
            exam: true, // examName, year
        },
        orderBy: { updatedAt: 'desc' },
    });

    // 6. Build clean response object
    const dashboard = {
        profile: {
            id: student.id,
            name: student.name,
            email: student.email,
            mobile: student.mobile,
            city: student.city,
            state: student.state,
            gender: student.gender,
            seatType: student.seatTypeRelation
                ? {
                    id: student.seatTypeRelation.id,
                    code: student.seatTypeRelation.code,
                    description: student.seatTypeRelation.description,
                }
                : null,
            isEmailVerified: student.isEmailVerified,
            isMobileVerified: student.isMobileVerified,
            lastLogin: student.lastLogin,
            createdAt: student.createdAt,
        },

        scores: scores.map((s) => ({
            id: s.id,
            examId: s.examId,
            examName: s.exam.examName,
            examYear: s.exam.year,
            required: s.exam.required,
            rankType: s.exam.rankType,
            percentile: s.percentile,
            rank: s.rank,
            rollNumber: s.rollNumber,
            createdAt: s.createdAt,
        })),

        activities: activities.map((a) => ({
            id: a.id,
            activity: a.activity,
            ipAddress: a.ipAddress,
            createdAt: a.createdAt,
        })),

        feedback: {
            total: feedbackCount,
            last: lastFeedback
                ? {
                    id: lastFeedback.id,
                    feedback: lastFeedback.feedback,
                    createdAt: lastFeedback.createdAt,
                }
                : null,
        },

        mockForms: mockForms.map((m) => ({
            examId: m.examId,
            examName: m.exam.examName,
            examYear: m.exam.year,
            jsonText: m.jsonText,
            updatedAt: m.updatedAt,
        })),
    };

    return ok(dashboard);
}
