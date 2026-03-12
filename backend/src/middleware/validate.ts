import { Request, Response, NextFunction } from 'express';
import { ZodSchema, ZodError } from 'zod';
import { ApiError } from './errorHandler';

type RequestPart = 'body' | 'query' | 'params';

export function validate(schema: ZodSchema, part: RequestPart = 'body') {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req[part]);
    if (!result.success) {
      const error = result.error as ZodError;
      next(new ApiError(422, 'Validation failed', error.flatten().fieldErrors));
      return;
    }
    req[part] = result.data;
    next();
  };
}
