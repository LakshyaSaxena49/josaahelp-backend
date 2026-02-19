import { prisma } from "../lib/prisma";
import {
    parseExcel,
    requireHeaders,
    getCell,
    toStr,
    toIntOrNull,
    toFloatOrNull,
    RowError,
} from "./excel.service";

const REQUIRED = [
    "INSTITUTE_ID",
    "NAME",
    "TYPE",
    "STATE",
    "CITY",
    "REGION",
    "BOYS_HOSTEL_NUMBER",
    "GIRLS_HOSTEL_NUMBER",
    "FEE",
    "NEAREST_AIRPORT",
    "NEAREST_AIRPORT_DISTANCE",
    "NEAREST_RAILWAY_STATION",
    "NEAREST_RAILWAY_STATION_DISTANCE",
    "NEAREST_BUS_STATION",
    "NEAREST_BUS_STATION_DISTANCE",
    "NIRF_RANK",
    "EST_YEAR",
];

export async function listInstitutes(page = 1, q = "") {
    const pageSize = 20;
    const where = q ? { name: { contains: q, mode: "insensitive" as const } } : {};

    const [items, total] = await Promise.all([
        prisma.institute.findMany({
            where,
            skip: (page - 1) * pageSize,
            take: pageSize,
            orderBy: { name: "asc" },
        }),
        prisma.institute.count({ where }),
    ]);

    return { items, total, page, pageSize };
}

export async function createInstitute(body: any) {
    const instituteId = toIntOrNull(body.instituteId);
    const name = toStr(body.name);

    if (!instituteId) throw new Error("instituteId is required");
    if (!name) throw new Error("name is required");

    const type = toStr(body.type);
    const state = toStr(body.state);
    const city = toStr(body.city);
    const region = toStr(body.region);

    return prisma.institute.create({
        data: {
            instituteId,
            name,
            type,
            state,
            city,
            region,

            boysHostelNumber: toIntOrNull(body.boysHostelNumber) ?? 0,
            girlsHostelNumber: toIntOrNull(body.girlsHostelNumber) ?? 0,

            fee: toFloatOrNull(body.fee) ?? 0,

            nearestAirport: toStr(body.nearestAirport),
            nearestAirportDistance: toIntOrNull(body.nearestAirportDistance) ?? 0,

            nearestRailwayStation: toStr(body.nearestRailwayStation),
            nearestRailwayStationDistance: toIntOrNull(body.nearestRailwayStationDistance) ?? 0,

            nearestBusStation: toStr(body.nearestBusStation),
            nearestBusStationDistance: toIntOrNull(body.nearestBusStationDistance) ?? 0,

            nirfRank: toIntOrNull(body.nirfRank) ?? 0,
            estYear: toIntOrNull(body.estYear) ?? 0,
        },
    });
}

export async function importInstituteExcel(buffer: Buffer) {
    const rows = parseExcel(buffer);
    requireHeaders(rows, REQUIRED);

    const errors: RowError[] = [];
    const data: any[] = [];

    rows.forEach((r, idx) => {
        const rowNo = idx + 2;

        const instituteId = toIntOrNull(getCell(r, "INSTITUTE_ID"));
        const name = toStr(getCell(r, "NAME"));

        const rowErrors: string[] = [];
        if (!instituteId) rowErrors.push("INSTITUTE_ID is required (number)");
        if (!name) rowErrors.push("NAME is required");

        if (rowErrors.length) {
            errors.push({ row: rowNo, errors: rowErrors, raw: r });
            return;
        }

        data.push({
            instituteId,
            name,
            type: toStr(getCell(r, "TYPE")),
            state: toStr(getCell(r, "STATE")),
            city: toStr(getCell(r, "CITY")),
            region: toStr(getCell(r, "REGION")),

            boysHostelNumber: toIntOrNull(getCell(r, "BOYS_HOSTEL_NUMBER")) ?? 0,
            girlsHostelNumber: toIntOrNull(getCell(r, "GIRLS_HOSTEL_NUMBER")) ?? 0,

            fee: toFloatOrNull(getCell(r, "FEE")) ?? 0,

            nearestAirport: toStr(getCell(r, "NEAREST_AIRPORT")),
            nearestAirportDistance: toIntOrNull(getCell(r, "NEAREST_AIRPORT_DISTANCE")) ?? 0,

            nearestRailwayStation: toStr(getCell(r, "NEAREST_RAILWAY_STATION")),
            nearestRailwayStationDistance: toIntOrNull(getCell(r, "NEAREST_RAILWAY_STATION_DISTANCE")) ?? 0,

            nearestBusStation: toStr(getCell(r, "NEAREST_BUS_STATION")),
            nearestBusStationDistance: toIntOrNull(getCell(r, "NEAREST_BUS_STATION_DISTANCE")) ?? 0,

            nirfRank: toIntOrNull(getCell(r, "NIRF_RANK")) ?? 0,
            estYear: toIntOrNull(getCell(r, "EST_YEAR")) ?? 0,
        });
    });

    if (errors.length) return { inserted: 0, errors };

    // Upsert by instituteId (unique)
    // Prisma createMany can't update, so we do transaction upserts
    const ops = data.map((d) =>
        prisma.institute.upsert({
            where: { instituteId: d.instituteId },
            update: d,
            create: d,
        })
    );

    await prisma.$transaction(ops);
    return { inserted: data.length, errors: [] as RowError[] };
}

export const instituteTemplateHeaders = REQUIRED;
export const instituteTemplateSample = [
    {
        INSTITUTE_ID: 50,
        NAME: "Atal Bihari Vajpayee Indian Institute of Information Technology & Management Gwalior",
        TYPE: "IIIT",
        STATE: "Madhya Pradesh",
        CITY: "Gwalior",
        REGION: "Central",
        BOYS_HOSTEL_NUMBER: 7,
        GIRLS_HOSTEL_NUMBER: 2,
        FEE: 70000,
        NEAREST_AIRPORT: "Gwalior Airport",
        NEAREST_AIRPORT_DISTANCE: 12,
        NEAREST_RAILWAY_STATION: "Gwalior Junction",
        NEAREST_RAILWAY_STATION_DISTANCE: 3,
        NEAREST_BUS_STATION: "Gwalior Bus Stand",
        NEAREST_BUS_STATION_DISTANCE: 1,
        NIRF_RANK: 74,
        EST_YEAR: 1997,
    },
];
