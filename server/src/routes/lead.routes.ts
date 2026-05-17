import { Router } from 'express';
import leadController from '../controllers/lead.controller';
import authMiddleware from '../middleware/auth.middleware';
import roleMiddleware from '../middleware/role.middleware';
import validate from '../middleware/validate.middleware';
import { createLeadSchema, updateLeadSchema, leadQuerySchema } from '../utils/validators';
import { UserRole } from '../types/auth.types';

const router = Router();

// All routes require authentication
router.use(authMiddleware);

// GET /api/leads/export - Export all leads (must be before /:id)
router.get('/export', validate(leadQuerySchema, 'query'), leadController.exportAll);

// GET /api/leads - List leads with filters and pagination
router.get('/', validate(leadQuerySchema, 'query'), leadController.getAll);

// POST /api/leads - Create a new lead
router.post('/', validate(createLeadSchema), leadController.create);

// GET /api/leads/:id - Get single lead
router.get('/:id', leadController.getById);

// PUT /api/leads/:id - Update lead
router.put('/:id', validate(updateLeadSchema), leadController.update);

// DELETE /api/leads/:id - Delete lead (Admin only)
router.delete(
  '/:id',
  roleMiddleware(UserRole.ADMIN),
  leadController.delete
);

export default router;
