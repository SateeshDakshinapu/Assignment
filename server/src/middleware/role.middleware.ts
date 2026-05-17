import { Request, Response, NextFunction } from 'express';
import { UserRole } from '../types/auth.types';
import ApiError from '../utils/ApiError';

const roleMiddleware = (...allowedRoles: UserRole[]) => {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      return next(ApiError.unauthorized('Authentication required'));
    }

    if (!allowedRoles.includes(req.user.role as UserRole)) {
      return next(
        ApiError.forbidden('You do not have permission to perform this action')
      );
    }

    next();
  };
};

export default roleMiddleware;
