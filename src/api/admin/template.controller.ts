import { Request, Response } from "express";
import * as XLSX from "xlsx";

import {
    quotaTemplateHeaders,
    quotaTemplateSample,
} from "../../services/quota.service";

import {
    seatTemplateHeaders,
    seatTemplateSample,
} from "../../services/seat.service";

import {
    instituteTemplateHeaders,
    instituteTemplateSample,
} from "../../services/institute.service";

import {
    academicProgramTemplateHeaders,
    academicProgramTemplateSample,
} from "../../services/academicProgram.service";

import {
    buildCollegeTrendsTemplateHeaders,
    buildCollegeTrendsTemplateSample,
} from "../../services/collegeTrends.service";

function sendTemplate(
    res: Response,
    headers: string[],
    sample: any[],
    name: string
) {
    const ws = XLSX.utils.json_to_sheet(sample, { header: headers });
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, name);

    const buf = XLSX.write(wb, { type: "buffer", bookType: "xlsx" });

    res.setHeader(
        "Content-Type",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
    res.setHeader(
        "Content-Disposition",
        `attachment; filename=${name}.xlsx`
    );
    res.send(buf);
}

export const downloadQuotaTemplate = async (_: Request, res: Response) =>
    sendTemplate(res, quotaTemplateHeaders, quotaTemplateSample, "quota_template");

export const downloadSeatsTemplate = async (_: Request, res: Response) =>
    sendTemplate(res, seatTemplateHeaders, seatTemplateSample, "seats_template");

export const downloadInstituteTemplate = async (_: Request, res: Response) =>
    sendTemplate(
        res,
        instituteTemplateHeaders,
        instituteTemplateSample,
        "institutes_template"
    );

export const downloadAcademicProgramTemplate = async (_: Request, res: Response) =>
    sendTemplate(
        res,
        academicProgramTemplateHeaders,
        academicProgramTemplateSample,
        "academic_programs_template"
    );

export const downloadCollegeTrendsTemplate = async (_: Request, res: Response) =>
    sendTemplate(
        res,
        buildCollegeTrendsTemplateHeaders(),
        buildCollegeTrendsTemplateSample(),
        "college_trends_template"
    );
