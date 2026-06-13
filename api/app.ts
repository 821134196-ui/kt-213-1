/**
 * This is a API server
 */

import express, {
  type Request,
  type Response,
  type NextFunction,
} from 'express'
import cors from 'cors'
import path from 'path'
import dotenv from 'dotenv'
import { fileURLToPath } from 'url'
import authRoutes from './routes/auth.js'
import measurementRoutes from './routes/measurements.js'
import patternRoutes from './routes/patterns.js'
import fabricRoutes from './routes/fabrics.js'
import workOrderRoutes from './routes/workorders.js'
import deliveryRoutes from './routes/delivery.js'
import aftersaleRoutes from './routes/aftersale.js'
import seedRoutes from './routes/seed.js'
import orderRoutes from './routes/orders.js'

// for esm mode
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// load env
dotenv.config()

const app: express.Application = express()

app.use(cors())
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

/**
 * API Routes
 */
app.use('/api/auth', authRoutes)
app.use('/api/measurements', measurementRoutes)
app.use('/api/patterns', patternRoutes)
app.use('/api/fabrics', fabricRoutes)
app.use('/api/workorders', workOrderRoutes)
app.use('/api/orders', orderRoutes)
app.use('/api/delivery', deliveryRoutes)
app.use('/api/aftersale', aftersaleRoutes)
app.use('/api/seed', seedRoutes)

/**
 * health
 */
app.use(
  '/api/health',
  (req: Request, res: Response, next: NextFunction): void => {
    res.status(200).json({
      success: true,
      message: 'ok',
    })
  },
)

/**
 * error handler middleware
 */
app.use((error: Error, req: Request, res: Response, next: NextFunction) => {
  res.status(500).json({
    success: false,
    error: 'Server internal error',
  })
})

/**
 * 404 handler
 */
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: 'API not found',
  })
})

export default app
