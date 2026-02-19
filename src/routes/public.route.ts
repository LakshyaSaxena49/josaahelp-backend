// backend/src/routes/public.route.ts
import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { asyncHandler } from '../utils/errorHandler';

// content controllers
import { getPublicNews } from '../api/admin/news.controller';
import { getAllBlogs, getPublicBlog, getLatestBlogs } from '../api/public/blogs.controller';
import { getExams } from '../api/public/exams.controller';
import { getGenders, getQuota, getSeatTypes } from '../api/public/data.controller';
import { getInstitutes, getInstitutesData } from '../api/public/institute.controller';
import { addSiteLog } from '../api/public/logs.controller';
import {
    getCollegeTrends,
    getCollegeTrendsFilters,
    getTrends,
} from '../api/public/collegeTrends.controller';
import { addRank, getRankData, getRecommendedColleges } from '../api/public/ranks.controller';

// auth/controller functions (placed in src/api/public/auth.controller.ts)
import {
    studentLogin,
    studentRegister,
    sendOtp,
    verifyEmailOtp,
    setPassword,
    
} from '../api/public/auth.controller';

export const publicRouter = Router();

/**
 * Light rate-limits:
 * - generalLimiter: gentle limit for login/register (protects from mass requests)
 * - otpSendLimiter: stricter for sending OTPs
 * - otpVerifyLimiter: limit for verification attempts
 */
const generalLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 120,
    standardHeaders: true,
    legacyHeaders: false,
});

const otpSendLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 6, // tune as necessary
    message: { success: false, message: 'Too many OTP requests, try later.' },
});

const otpVerifyLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 12,
    message: { success: false, message: 'Too many attempts, try later.' },
});

// health check
publicRouter.get('/health', (_req, res) => res.json({ ok: true }));

// --- STUDENT AUTH ROUTES ---
publicRouter.post(
    '/register',
    generalLimiter,
    asyncHandler(async (req, res) => {
        const result = await studentRegister(req.body);
        if (result.success === false) return res.status(400).json(result);
        return res.status(201).json(result);
    })
);

publicRouter.post(
    '/login',
    generalLimiter,
    asyncHandler(async (req, res) => {
        const result = await studentLogin(req.body);
        if (result.success === false) return res.status(401).json(result);
        return res.status(200).json(result);
    })
);

// --- OTP & PASSWORD (public) ---
// Email OTP: send & verify
publicRouter.post(
    '/otp/email/send',
    otpSendLimiter,
    asyncHandler(async (req, res) => res.json(await sendOtp(req.body)))
);
publicRouter.post(
    '/otp/email/verify',
    otpVerifyLimiter,
    asyncHandler(async (req, res) => res.json(await verifyEmailOtp(req.body)))
);

// Set password (after OTP verify)
publicRouter.post('/password/set', asyncHandler(async (req, res) => res.json(await setPassword(req.body))));

// // Mobile OTP (SMS/WhatsApp): send & verify
// publicRouter.post(
//     '/otp/mobile/send',
//     otpSendLimiter,
//     asyncHandler(async (req, res) => res.json(await sendOtpNumber(req.body)))
// );
// publicRouter.post(
//     '/otp/mobile/verify',
//     otpVerifyLimiter,
//     asyncHandler(async (req, res) => res.json(await verifyOtpNumber(req.body)))
// );

// --- CONTENT ROUTES ---
publicRouter.get('/news', asyncHandler(async (_req, res) => res.json(await getPublicNews())));
publicRouter.get('/blogs', asyncHandler(async (_req, res) => res.json(await getAllBlogs())));
publicRouter.get('/blogs/latest', asyncHandler(async (_req, res) => res.json(await getLatestBlogs())));
publicRouter.get(
    '/blogs/:id',
    asyncHandler(async (req, res) => res.json(await getPublicBlog({ id: Number(req.params.id) })))
);

// --- DATA ROUTES ---
publicRouter.get('/exams', asyncHandler(async (_req, res) => res.json(await getExams())));
publicRouter.get('/genders', asyncHandler(async (_req, res) => res.json(await getGenders())));
publicRouter.get('/quota', asyncHandler(async (_req, res) => res.json(await getQuota())));
publicRouter.get('/seat-types', asyncHandler(async (_req, res) => res.json(await getSeatTypes())));
publicRouter.get('/institutes', asyncHandler(async (_req, res) => res.json(await getInstitutes())));
publicRouter.get(
    '/institutes/data',
    asyncHandler(async (req, res) => res.json(await getInstitutesData(req.query)))
);

// --- LOGGING ---
publicRouter.post('/site-log', asyncHandler(async (req, res) => res.json(await addSiteLog(req.body))));

// --- COLLEGE TRENDS ---
publicRouter.get('/college-trends', asyncHandler(async (req, res) => res.json(await getCollegeTrends(req.query))));
publicRouter.get('/college-trends/filters', asyncHandler(async (_req, res) => res.json(await getCollegeTrendsFilters())));
publicRouter.get('/college-trends/summary', asyncHandler(async (req, res) => res.json(await getTrends(req.query))));

// --- RANKS ---
publicRouter.get('/ranks', asyncHandler(async (req, res) => res.json(await getRankData(req.query))));
publicRouter.get('/recommended-colleges', asyncHandler(async (req, res) => res.json(await getRecommendedColleges(req.query))));
publicRouter.post('/ranks', asyncHandler(async (req, res) => res.json(await addRank(req.body))));
