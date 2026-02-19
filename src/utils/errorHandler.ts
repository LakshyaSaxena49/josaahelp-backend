import { NextFunction, Request, Response } from 'express';
import { fail } from './response';

export function asyncHandler<T extends (...args: any[]) => Promise<any>>(fn: T) {
  return (req: Request, res: Response, next: NextFunction) =>
    Promise.resolve(fn(req, res, next)).catch(next);
}

export function globalErrorHandler(err: any, _req: Request, res: Response, _next: NextFunction) {
  console.error(err);
  const status = err.status || 500;
  res.status(status).json(fail(err.message || 'Internal Server Error'));
}
export default { asyncHandler, globalErrorHandler };

export function notFound(req: Request, res: Response, next: NextFunction) {
  res.status(404).json(fail('Not Found'));
}