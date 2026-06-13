import { Router, type Request, type Response } from 'express';
import { runSeed } from '../seed/init.js';
import type { ApiResponse } from '../../shared/types.js';

const router = Router();

router.post('/init', (req: Request, res: Response): void => {
  try {
    runSeed();
    res.status(200).json({
      code: 200,
      data: null,
      message: '种子数据初始化成功',
    } as ApiResponse);
  } catch (error) {
    console.error('seed init error:', error);
    res.status(500).json({
      code: 500,
      data: null,
      message: '种子数据初始化失败',
    } as ApiResponse);
  }
});

export default router;
