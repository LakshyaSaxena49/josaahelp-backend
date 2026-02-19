// backend/src/lib/mailer.ts
import nodemailer from 'nodemailer';

const emailUser = process.env.MAIL_FROM_EMAIL!;
const emailPass = process.env.MAIL_APP_PASSCODE!;
const fromName = process.env.MAIL_FROM_NAME ?? 'JoSAA Help';
const fromEmail = `"${fromName}" <${emailUser}>`;

// single, reusable transporter
export const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: emailUser,
    pass: emailPass,
  },
  // pool: true // enable for high volume
});

export async function sendOtpEmail(to: string, otp: string, minutes = 10) {
  const html = `
  <div style="background:#f6f9fc;padding:30px 0;font-family:Arial,Helvetica,sans-serif;">
    <table width="100%" cellspacing="0" cellpadding="0">
      <tr>
        <td align="center">
          <table width="100%" max-width="520" style="background:#ffffff;border-radius:8px;padding:32px;box-shadow:0 4px 12px rgba(0,0,0,0.08);">
            
            <!-- Header -->
            <tr>
              <td align="center" style="padding-bottom:20px;">
                <h2 style="margin:0;color:#1f2937;">JoSAA Help</h2>
                <p style="margin:6px 0 0;font-size:14px;color:#6b7280;">
                  Secure Account Verification
                </p>
              </td>
            </tr>

            <!-- Divider -->
            <tr>
              <td style="border-top:1px solid #e5e7eb;padding:20px 0;"></td>
            </tr>

            <!-- Body -->
            <tr>
              <td style="color:#374151;font-size:15px;line-height:1.6;">
                <p>Hello,</p>
                <p>
                  Use the verification code below to complete your sign-in.
                  This code is valid for <strong>${minutes} minutes</strong>.
                </p>
              </td>
            </tr>

            <!-- OTP Box -->
            <tr>
              <td align="center" style="padding:24px 0;">
                <div style="
                  display:inline-block;
                  padding:14px 28px;
                  font-size:28px;
                  font-weight:700;
                  letter-spacing:6px;
                  color:#111827;
                  background:#f3f4f6;
                  border-radius:6px;
                ">
                  ${otp}
                </div>
              </td>
            </tr>

            <!-- Warning -->
            <tr>
              <td style="color:#6b7280;font-size:14px;line-height:1.5;">
                <p>
                  If you did not request this code, please ignore this email.
                  For your security, do not share this code with anyone.
                </p>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="padding-top:24px;border-top:1px solid #e5e7eb;color:#9ca3af;font-size:12px;text-align:center;">
                <p style="margin:0;">
                  © ${new Date().getFullYear()} JoSAA Help. All rights reserved.
                </p>
                <p style="margin:6px 0 0;">
                  This is an automated message, please do not reply.
                </p>
              </td>
            </tr>

          </table>
        </td>
      </tr>
    </table>
  </div>
  `;

  return transporter.sendMail({
    from: fromEmail,
    to,
    subject: 'Your JoSAA Help verification code',
    html,
  });
}

