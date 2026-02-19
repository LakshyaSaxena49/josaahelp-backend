// backend/src/routes/student.route.ts
import { Router } from 'express';
import { auth } from '../middleware/auth.middleware';
import { asyncHandler } from '../utils/errorHandler';

// --- Import all your controllers ---
import { addFeedback, getFeedback } from '../api/student/feedback.controller';
import { addScore, getScores } from '../api/student/score.controller'; // Added getScores
import { getProfile, updateStudent, saveToken } from '../api/student/profile.controller';
import { saveActivity, getStudentActivity } from '../api/student/activity.controller';
import { saveMockForm, getMockForm } from '../api/student/mockForm.controller';
import { getStudentDashboard } from '../api/student/dashboard.controller';
import { rankPredictor } from "../api/admin/rankPredictor.controller";


export const studentRouter = Router();

// This line protects ALL routes below with STUDENT authentication
studentRouter.use(auth('STUDENT'));

// --- Dashboard Route ---
studentRouter.get('/dashboard', asyncHandler(async (req, res) =>
    res.json(await getStudentDashboard(req.user!.id))
));


// --- Profile Routes ---
studentRouter.get('/profile', asyncHandler(async (req, res) =>
    res.json(await getProfile(req.user!.id))
));
studentRouter.put('/profile', asyncHandler(async (req, res) =>
    res.json(await updateStudent(req.user!.id, req.body))
));

// --- Feedback Routes ---
studentRouter.post('/feedback', asyncHandler(async (req, res) =>
    res.json(await addFeedback(req.user!.id, req.body))
));
studentRouter.get('/feedback', asyncHandler(async (req, res) =>
    res.json(await getFeedback(req.user!.id))
));

// --- Score Routes ---
studentRouter.post('/scores', asyncHandler(async (req, res) =>
    res.json(await addScore(req.user!.id, req.body))
));
// --- ADDED THIS ROUTE ---
studentRouter.get('/scores', asyncHandler(async (req, res) =>
    res.json(await getScores(req.user!.id))
));

// --- Activity Routes (NEW) ---
studentRouter.post("/activity", asyncHandler(async (req, res) =>
    res.json(await saveActivity(req.user!.id, req.body))
));
studentRouter.get("/activity", asyncHandler(async (req, res) =>
    res.json(await getStudentActivity(req.user!.id))
));

// --- Mock Form Routes (NEW & SECURED) ---
studentRouter.post("/mock-form", asyncHandler(async (req, res) =>
    // We pass req.user!.id to make it secure
    res.json(await saveMockForm(req.user!.id, req.body))
));
studentRouter.get("/mock-form", asyncHandler(async (req, res) =>
    // We pass req.user!.id to make it secure
    res.json(await getMockForm(req.user!.id, req.query))
));

// --- SAVE FCM TOKEN ---
studentRouter.post('/token/save', asyncHandler(async (req, res) =>
    res.json(await saveToken(req.user!.id, req.body))
));

// Rank Predictor (User-facing)
studentRouter.post(
    "/rank-predictor",
    asyncHandler(rankPredictor)
);
