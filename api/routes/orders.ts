import { Router } from 'express';
import {
  createOrderHandler,
  getOrdersHandler,
  getOrderHandler,
  payHandler,
  updateOrderStatusHandler,
} from '../controllers/orderController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();

router.use(authMiddleware);

router.post('/', createOrderHandler);
router.get('/', getOrdersHandler);
router.get('/:id', getOrderHandler);
router.post('/pay', payHandler);
router.put('/:id/status', updateOrderStatusHandler);

export default router;
