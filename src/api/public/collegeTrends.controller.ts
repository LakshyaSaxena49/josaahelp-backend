import { z } from 'zod';
import { prisma } from '../../lib/prisma';
import { ok, fail } from '../../utils/response';

// --- This filter schema is correct ---
const filterSchema = z.object({
  institute: z.string().optional(),
  academicProgramName: z.string().optional(),
  quota: z.string().optional(),
  seatType: z.string().optional(),
  gender: z.string().optional(),
  examName: z.string().optional(),
  // These are now strings because 'year' and 'round' are not numbers in the DB
  // They are used to build column names
  year: z.string().optional(),
  round: z.string().optional(),
});

/**
 * [FIXED] Gets specific rank data based on all filters.
 * This is for your "Rank Predictor" / main data table.
 */
export async function getCollegeTrends(query: unknown) {
  try {
    const {
      institute,
      academicProgramName,
      quota,
      seatType,
      gender,
      examName,
      year,
      round
    } = filterSchema.parse(query);

    // This is the CRITICAL part.
    // If year and round are provided, we dynamically build the column names.
    let rankSelect = {};
    if (year && round) {
      // Example: year="2023", round="R1" -> "y2023_R1_OR"
      const col_OR = `y${year}_${round}_OR`;
      const col_CR = `y${year}_${round}_CR`;
      rankSelect = {
        [col_OR]: true,
        [col_CR]: true,
      };
    }

    const rows = await prisma.collegeTrend.findMany({
      where: {
        ...(institute ? { institute } : {}),
        ...(academicProgramName ? { academicProgramName } : {}),
        ...(quota ? { quota } : {}),
        ...(seatType ? { seatType } : {}),
        ...(gender ? { gender } : {}),
        ...(examName ? { examName } : {}),
      },
      select: {
        institute: true,
        academicProgramName: true,
        quota: true,
        seatType: true,
        gender: true,
        examName: true,
        ...rankSelect, // Dynamically add the rank columns
      },
      take: 200, // safety cap
    });
    return ok(rows);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return fail('Invalid filters.', JSON.stringify(error.errors));
    }
    console.error("GetCollegeTrends Error:", error);
    return fail("Could not fetch trends.");
  }
}

/**
 * [FIXED] Gets all unique values for filter dropdowns.
 */
export async function getCollegeTrendsFilters() {
  // Years and Rounds are hard-coded because they are part of the
  // fixed database schema, not dynamic data.
  const years = ["2024", "2023", "2022", "2021", "2020", "2019", "2018", "2017"];
  const rounds = ["R1", "R2", "R3", "R4", "R5", "R6", "CSAB1", "CSAB2"];

  const [institutes, programs, quotas, seats, genders, exams] = await Promise.all([
    prisma.collegeTrend.findMany({ select: { institute: true }, distinct: ['institute'] }),
    prisma.collegeTrend.findMany({ select: { academicProgramName: true }, distinct: ['academicProgramName'] }),
    prisma.collegeTrend.findMany({ select: { quota: true }, distinct: ['quota'] }),
    prisma.collegeTrend.findMany({ select: { seatType: true }, distinct: ['seatType'] }),
    prisma.collegeTrend.findMany({ select: { gender: true }, distinct: ['gender'] }),
    prisma.collegeTrend.findMany({ select: { examName: true }, distinct: ['examName'] }),
  ]);

  return ok({
    institutes: institutes.map(x => x.institute).filter(Boolean),
    programs: programs.map(x => x.academicProgramName).filter(Boolean),
    quotas: quotas.map(x => x.quota).filter(Boolean),
    seatTypes: seats.map(x => x.seatType).filter(Boolean),
    genders: genders.map(x => x.gender).filter(Boolean),
    exams: exams.map(x => x.examName).filter(Boolean),
    years: years,   // <-- Now includes years
    rounds: rounds, // <-- Now includes rounds
  });
}

/**
 * [CORRECTED] This is your "getTrends" function.
 * It shows rank changes for one program over multiple years.
 */
export async function getTrends(query: unknown) {
  // You can add filters here later if you want
  const records = await prisma.collegeTrend.findMany({
    // where: { ... } // Add filters here
    select: {
      institute: true,
      academicProgramName: true,
      quota: true,
      gender: true,
      y2023_R6_CR: true,
      y2022_R6_CR: true,
      y2021_R6_CR: true,
      y2020_R6_CR: true,
    },
    take: 200,
  });

  const formatted = records.map(r => ({
    institute: r.institute,
    program: r.academicProgramName,
    quota: r.quota,
    gender: r.gender,
    closingRanks: {
      "2020": r.y2020_R6_CR,
      "2021": r.y2021_R6_CR,
      "2022": r.y2022_R6_CR,
      "2023": r.y2023_R6_CR,
    },
  }));

  return ok(formatted);
}

// NOTE: The 'addCollegeTrend' and 'getAllCollegeTrends' functions
// were removed because they were incorrect and not suitable for this
// "wide" data structure. Data is likely added via a separate admin
// script, not a simple form.