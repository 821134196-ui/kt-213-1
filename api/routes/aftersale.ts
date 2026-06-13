import { Router } from 'express';
import * as aftersaleController from '../controllers/aftersaleController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();

router.post('/', authMiddleware, aftersaleController.createAftersale);
router.get('/:id', authMiddleware, aftersaleController.getAftersale);
router.get('/order/:orderId', authMiddleware, aftersaleController.getOrderAftersales);
router.put('/:id/process', authMiddleware, aftersaleController.processAftersale);

export default router;
