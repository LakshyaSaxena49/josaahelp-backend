// backend/src/routes/admin.route.ts
import { Router } from "express";
import { asyncHandler } from "../utils/errorHandler";
import { auth } from "../middleware/auth.middleware";
import { upload } from "../middleware/multer";

/* ---------- AUTH ---------- */
import { adminLogin } from "../api/admin/login.controller";

/* ---------- NEWS ---------- */
import {
  addNews,
  getAdminNews,
  getAdminNewsById,
  updateNews,
} from "../api/admin/news.controller";

/* ---------- BLOGS ---------- */
import {
  getAdminBlogs,
  updateBlog,
  addBlog,
  getAdminBlogById,
  deleteBlog,
} from "../api/admin/blogs.controller";

/* ---------- LOGS ---------- */
import { getSiteAccessLogs } from "../api/admin/logs.controller";

/* ---------- QUOTA ---------- */
import {
  getQuota,
  addQuota,
  uploadQuotaExcel,
  downloadQuotaTemplate,
} from "../api/admin/quota.controller";

/* ---------- SEATS ---------- */
import {
  getSeats,
  postSeat,
  importSeats,
} from "../api/admin/seat.controller";
import { downloadSeatsTemplate } from "../api/admin/template.controller";

/* ---------- INSTITUTES ---------- */
import {
  getInstitutes,
  addInstitute,
  uploadInstituteExcel,
} from "../api/admin/institute.controller";
import { downloadInstituteTemplate } from "../api/admin/template.controller";

/* ---------- ACADEMIC PROGRAMS ---------- */
import {
  getAcademicPrograms,
  addAcademicPrograms,
  uploadAcademicProgramExcel,
} from "../api/admin/academicProgram.controller";
import { downloadAcademicProgramTemplate } from "../api/admin/template.controller";

/* ---------- COLLEGE TRENDS ---------- */
import {
  uploadCollegeTrendsExcel,
} from "../api/admin/collegeTrends.controller";
import { downloadCollegeTrendsTemplate } from "../api/admin/template.controller";

/* ---------- RANK TABLE ---------- */
import { getAdminRankTable } from "../api/admin/rankTable.controller";

/* ---------- RANK PREDICTOR ---------- */
import { rankPredictor } from "../api/admin/rankPredictor.controller";

export const adminRouter = Router();

/* =======================
   PUBLIC ROUTES
======================= */
adminRouter.post(
  "/login",
  asyncHandler(async (req, res) => {
    const result = await adminLogin(req.body);
    return res.status(result.success ? 200 : 401).json(result);
  })
);


/* =======================
   PROTECTED ROUTES
======================= */
adminRouter.use(auth("ADMIN"));

/* ---------- NEWS ---------- */
adminRouter.get("/news", asyncHandler(getAdminNews));
adminRouter.post("/news", asyncHandler(addNews));
adminRouter.get("/news/:id", asyncHandler(getAdminNewsById));
adminRouter.put("/news/:id", asyncHandler(updateNews));

/* ---------- BLOGS ---------- */
adminRouter.get("/blogs", asyncHandler(getAdminBlogs));
adminRouter.get("/blogs/:id", asyncHandler(getAdminBlogById));
adminRouter.post("/blogs", asyncHandler(addBlog));
adminRouter.put("/blogs/:id", asyncHandler(updateBlog));
adminRouter.delete("/blogs/:id", asyncHandler(deleteBlog));

/* ---------- SITE LOGS ---------- */
adminRouter.get("/site-logs", asyncHandler(getSiteAccessLogs));

/* ---------- QUOTA ---------- */
adminRouter.get("/quota", asyncHandler(getQuota));
adminRouter.post("/quota", asyncHandler(addQuota));
adminRouter.post("/import/quota", upload.single("file"), asyncHandler(uploadQuotaExcel));
adminRouter.get("/template/quota", asyncHandler(downloadQuotaTemplate));

/* ---------- SEATS ---------- */
adminRouter.get("/seats", asyncHandler(getSeats));
adminRouter.post("/seats", asyncHandler(postSeat));
adminRouter.post("/import/seats", upload.single("file"), asyncHandler(importSeats));
adminRouter.get("/template/seats", asyncHandler(downloadSeatsTemplate));

/* ---------- INSTITUTES ---------- */
adminRouter.get("/institutes", asyncHandler(getInstitutes));
adminRouter.post("/institutes", asyncHandler(addInstitute));
adminRouter.post("/import/institutes", upload.single("file"), asyncHandler(uploadInstituteExcel));
adminRouter.get("/template/institutes", asyncHandler(downloadInstituteTemplate));

/* ---------- ACADEMIC PROGRAMS ---------- */
adminRouter.get("/academic-programs", asyncHandler(getAcademicPrograms));
adminRouter.post("/academic-programs", asyncHandler(addAcademicPrograms));
adminRouter.post("/import/academic-programs", upload.single("file"), asyncHandler(uploadAcademicProgramExcel));
adminRouter.get("/template/academic-programs", asyncHandler(downloadAcademicProgramTemplate));

/* ---------- COLLEGE TRENDS ---------- */
adminRouter.post("/import/college-trends", upload.single("file"), asyncHandler(uploadCollegeTrendsExcel));
adminRouter.get("/template/college-trends", asyncHandler(downloadCollegeTrendsTemplate));

/* ---------- RANK TABLE ---------- */
adminRouter.get("/rank-table", asyncHandler(getAdminRankTable));

/* ---------- RANK PREDICTOR ---------- */
adminRouter.post("/rank-predictor", asyncHandler(rankPredictor));
