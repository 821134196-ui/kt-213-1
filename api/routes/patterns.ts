import { Router } from 'express';
import { authMiddleware } from '../middleware/auth.js';
import {
  generatePatternHandler,
  getPatternHandler,
  approvePatternHandler,
  rejectPatternHandler,
  getPatternVersionsHandler,
  getLatestPatternHandler,
} from '../controllers/patternController.js';

const router = Router();

router.post('/generate', authMiddleware, generatePatternHandler);
router.get('/:id', getPatternHandler);
router.post('/:id/approve', authMiddleware, approvePatternHandler);
router.post('/:id/reject', authMiddleware, rejectPatternHandler);
router.get('/versions/:orderId', getPatternVersionsHandler);
router.get('/latest/:orderId', getLatestPatternHandler);

export default router;
