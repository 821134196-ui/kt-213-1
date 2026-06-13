import { Router } from 'express';
import { authMiddleware } from '../middleware/auth.js';
import {
  createMeasurementHandler,
  getMeasurementHandler,
  getMeasurementByIdHandler,
  updateMeasurementHandler,
  getCustomerHistoryHandler,
  calculateDiffHandler,
} from '../controllers/measurementController.js';

const router = Router();

router.post('/', authMiddleware, createMeasurementHandler);
router.get('/order/:orderId', getMeasurementHandler);
router.get('/:id', getMeasurementByIdHandler);
router.put('/:id', authMiddleware, updateMeasurementHandler);
router.get('/customer/:customerId', getCustomerHistoryHandler);
router.get('/diff/:customerId', calculateDiffHandler);

export default router;
