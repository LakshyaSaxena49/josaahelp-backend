import { z } from 'zod';
import { prisma } from '../../lib/prisma';
import { ok, fail } from '../../utils/response';
import bcrypt from 'bcryptjs';
import { signStudentToken } from '../../lib/jwt';
import { addMinutes } from 'date-fns';
import { generateSecureOtp } from '../../lib/utils';
import { sendOtpEmail } from '../../lib/mailer';

/* ===========================
   LOGIN
=========================== */

const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
});

export async function studentLogin(body: unknown) {
    try {
        const { email, password } = loginSchema.parse(body);

        const student = await prisma.student.findUnique({ where: { email } });
        if (!student) return fail('Invalid credentials');

        const valid = await bcrypt.compare(password, student.passwordHash);
        if (!valid) return fail('Invalid credentials');

        const token = await signStudentToken({ id: student.id, role: 'STUDENT' });

        await prisma.student.update({
            where: { id: student.id },
            data: { lastLogin: new Date() },
        });

        return ok({
            token,
            student: { id: student.id, name: student.name, email: student.email },
        });
    } catch (error) {
        if (error instanceof z.ZodError) {
            return fail('Invalid login data', JSON.stringify(error.errors));
        }
        console.error('Student Login Error:', error);
        return fail('Could not login.');
    }
}

/* ===========================
   REGISTER
=========================== */

const registerSchema = z.object({
    name: z.string().min(2),
    email: z.string().email(),
    password: z.string().min(8),
});

export async function studentRegister(body: unknown) {
    try {
        const data = registerSchema.parse(body);

        const existing = await prisma.student.findUnique({
            where: { email: data.email },
        });
        if (existing) return fail('Email is already in use.');

        const passwordHash = await bcrypt.hash(data.password, 10);

        const student = await prisma.student.create({
            data: {
                email: data.email,
                name: data.name,
                passwordHash,
            },
        });

        const token = await signStudentToken({
            id: student.id,
            role: 'STUDENT',
        });

        return ok({
            token,
            student: { id: student.id, name: student.name, email: student.email },
        });
    } catch (error) {
        if (error instanceof z.ZodError) {
            return fail('Invalid registration data', JSON.stringify(error.errors));
        }
        console.error('Student Registration Error:', error);
        return fail('Could not register student.');
    }
}

/* ===========================
   EMAIL OTP – SEND
=========================== */

const emailSchema = z.object({
    email: z.string().email(),
});

export async function sendOtp(body: unknown) {
    try {
        const { email } = emailSchema.parse(body);

        const student = await prisma.student.findUnique({ where: { email } });
        if (!student) return fail('Student not found.');

        const otpPlain = generateSecureOtp(Number(process.env.OTP_LENGTH ?? 6));
        const hashedOtp = await bcrypt.hash(otpPlain, 10);
        const expiredAt = addMinutes(
            new Date(),
            Number(process.env.OTP_EXPIRY_MINUTES ?? 10)
        );

        await prisma.forgetPassword.create({
            data: {
                email,
                hashedOtp, // ✅ FIXED
                expiredAt,
            },
        });

        await sendOtpEmail(email, otpPlain, Number(process.env.OTP_EXPIRY_MINUTES ?? 10));

        return ok({ message: 'OTP sent to your email.' });
    } catch (error) {
        if (error instanceof z.ZodError) {
            return fail('Invalid data', JSON.stringify(error.errors));
        }
        console.error('sendOtp error:', error);
        return fail('Could not send OTP.');
    }
}

/* ===========================
   EMAIL OTP – VERIFY
=========================== */

const verifyEmailSchema = z.object({
    email: z.string().email(),
    otp: z.string(),
});

export async function verifyEmailOtp(body: unknown) {
    try {
        const { email, otp } = verifyEmailSchema.parse(body);

        const record = await prisma.forgetPassword.findFirst({
            where: {
                email,
                isOtpVerified: false,
                expiredAt: { gt: new Date() },
            },
            orderBy: { createdAt: 'desc' },
        });

        if (!record) return fail('Invalid or expired OTP.');

        const match = await bcrypt.compare(otp, record.otp);
        if (!match) return fail('Invalid or expired OTP.');

        await prisma.forgetPassword.update({
            where: { id: record.id },
            data: { isOtpVerified: true },
        });

        const student = await prisma.student.findUnique({ where: { email } });
        if (!student) return fail('Student not found.');

        const token = await signStudentToken({
            id: student.id,
            role: 'STUDENT',
        });

        return ok({
            token,
            student: {
                id: student.id,
                name: student.name,
                email: student.email,
            },
        });
    } catch (error) {
        console.error('verifyEmailOtp error', error);
        return fail('Could not verify OTP.');
    }
}


/* ===========================
   SET NEW PASSWORD
=========================== */

const setPasswordSchema = z.object({
    email: z.string().email(),
    password: z.string().min(8),
});

export async function setPassword(body: unknown) {
    try {
        const { email, password } = setPasswordSchema.parse(body);

        const verifiedOtp = await prisma.forgetPassword.findFirst({
            where: {
                email,
                isOtpVerified: true,
                expiredAt: { gt: new Date() },
            },
            orderBy: { createdAt: 'desc' },
        });

        if (!verifiedOtp) return fail('OTP not verified.');

        const student = await prisma.student.findUnique({ where: { email } });
        if (!student) return fail('Student not found.');

        const passwordHash = await bcrypt.hash(password, 10);

        await prisma.student.update({
            where: { email },
            data: { passwordHash },
        });

        await prisma.forgetPassword.deleteMany({ where: { email } });

        return ok({ message: 'Password updated successfully.' });
    } catch (error) {
        if (error instanceof z.ZodError) {
            return fail('Invalid data', JSON.stringify(error.errors));
        }
        console.error('setPassword error:', error);
        return fail('Could not set password.');
    }
}


// --- MOBILE OTP ---
// const mobileSchema = z.object({ mobile: z.string().min(10) });

// export async function sendOtpNumber(body: unknown) {
//     try {
//         const { mobile } = mobileSchema.parse(body);

//         // optional: check student exists for this mobile
//         const student = await prisma.student.findFirst({ where: { mobile } });
//         if (!student) return fail('Mobile number not registered.');

//         const otpPlain = generateSecureOtp(Number(process.env.OTP_LENGTH ?? 4));
//         const otpHash = await bcrypt.hash(otpPlain, 10);
//         const expiry = addMinutes(new Date(), Number(process.env.OTP_EXPIRY_MINUTES ?? 5));

//         await prisma.whatsappOtp.create({
//             data: { mobile, otp: otpHash, expiredAt: expiry },
//         });

//         await sendOtpSms(mobile, otpPlain, Number(process.env.OTP_EXPIRY_MINUTES ?? 5));

//         return ok({ message: 'OTP sent to your mobile.' });
//     } catch (error) {
//         if (error instanceof z.ZodError) return fail('Invalid data', JSON.stringify(error.errors));
//         console.error('sendOtpNumber error', error);
//         return fail('Could not send OTP to mobile.');
//     }
// }

// const verifyMobileSchema = z.object({
//     mobile: z.string().min(10),
//     otp: z.string()
// });

// export async function verifyOtpNumber(body: unknown) {
//     try {
//         const { mobile, otp } = verifyMobileSchema.parse(body);

//         const record = await prisma.whatsappOtp.findFirst({
//             where: {
//                 mobile,
//                 isOtpVerified: false,
//                 expiredAt: { gt: new Date() },
//             },
//             orderBy: { createdAt: 'desc' },
//         });

//         if (!record) return fail('Invalid or expired OTP.');

//         const match = await bcrypt.compare(otp, record.otp);
//         if (!match) return fail('Invalid or expired OTP.');

//         await prisma.whatsappOtp.update({
//             where: { id: record.id },
//             data: { isOtpVerified: true },
//         });

//         // mark student mobile verified (if student exists)
//         await prisma.student.updateMany({
//             where: { mobile },
//             data: { isMobileVerified: true },
//         });

//         return ok({ message: 'Mobile verified successfully.' });
//     } catch (error) {
//         if (error instanceof z.ZodError) return fail('Invalid data', JSON.stringify(error.errors));
//         console.error('verifyOtpNumber error', error);
//         return fail('Could not verify mobile OTP.');
//     }
// }
