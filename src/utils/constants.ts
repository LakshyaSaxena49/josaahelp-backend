export const OTP_TTL_MINUTES = 10;
export const OTP_LENGTH = 6;
export const JWT_SECRET = process.env.JWT_SECRET!;
export const JWT_EXPIRES_IN = '7d';
export const PASSWORD_RESET_TOKEN_TTL_MINUTES = 15;
export const MAX_LOGIN_ATTEMPTS = 5;
export const LOGIN_ATTEMPT_WINDOW_MINUTES = 15;
export const PORT = process.env.PORT || 3000;