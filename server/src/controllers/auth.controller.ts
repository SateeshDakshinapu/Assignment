import { Request, Response, NextFunction } from 'express';
import authService from '../services/auth.service';
import ApiResponse from '../utils/ApiResponse';

class AuthController {
  async register(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const result = await authService.register(req.body);
      res.status(201).json(ApiResponse.success(result, 'User registered successfully'));
    } catch (error) {
      next(error);
    }
  }

  async login(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const result = await authService.login(req.body);
      res.status(200).json(ApiResponse.success(result, 'Login successful'));
    } catch (error) {
      next(error);
    }
  }

  async getProfile(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const userId = req.user?.userId;
      if (!userId) {
        res.status(401).json(ApiResponse.error('Unauthorized'));
        return;
      }

      const result = await authService.getProfile(userId);
      res.status(200).json(ApiResponse.success(result));
    } catch (error) {
      next(error);
    }
  }
}

export default new AuthController();
