import { Router } from 'express';
import * as deliveryController from '../controllers/deliveryController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();

router.post('/ship', authMiddleware, deliveryController.shipOrder);
router.get('/:orderId', authMiddleware, deliveryController.getDelivery);
router.post('/:orderId/confirm', authMiddleware, deliveryController.confirmDelivery);

export default router;
