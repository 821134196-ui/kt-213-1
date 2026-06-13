import { Router, type Request, type Response } from 'express'
import {
  createFabricHandler,
  getFabricsHandler,
  getFabricHandler,
  updateStockHandler,
  getStockLogsHandler,
} from '../controllers/fabricController.js'

const router = Router()

router.post('/', createFabricHandler as any)
router.get('/', getFabricsHandler as any)
router.get('/:id', getFabricHandler as any)
router.post('/:id/stock', updateStockHandler as any)
router.get('/:id/stock-logs', getStockLogsHandler as any)

export default router
