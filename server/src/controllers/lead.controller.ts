import { Request, Response, NextFunction } from 'express';
import leadService from '../services/lead.service';
import ApiResponse from '../utils/ApiResponse';

class LeadController {
  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const userId = req.user?.userId;
      if (!userId) {
        res.status(401).json(ApiResponse.error('Unauthorized'));
        return;
      }

      const lead = await leadService.create(req.body, userId);
      res.status(201).json(ApiResponse.success(lead, 'Lead created successfully'));
    } catch (error) {
      next(error);
    }
  }

  async getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { leads, pagination } = await leadService.getAll(req.query as never);
      res.status(200).json(ApiResponse.paginated(leads, pagination));
    } catch (error) {
      next(error);
    }
  }

  async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const lead = await leadService.getById(req.params.id);
      res.status(200).json(ApiResponse.success(lead));
    } catch (error) {
      next(error);
    }
  }

  async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const lead = await leadService.update(req.params.id, req.body);
      res.status(200).json(ApiResponse.success(lead, 'Lead updated successfully'));
    } catch (error) {
      next(error);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      await leadService.delete(req.params.id);
      res.status(200).json(ApiResponse.success(null, 'Lead deleted successfully'));
    } catch (error) {
      next(error);
    }
  }

  async exportAll(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const leads = await leadService.getAllForExport(req.query as never);
      res.status(200).json(ApiResponse.success(leads));
    } catch (error) {
      next(error);
    }
  }
}

export default new LeadController();
