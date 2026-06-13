import type { Request, Response } from 'express';
import * as aftersaleService from '../services/aftersaleService.js';
import type { ApiResponse } from '../../shared/types.js';
import type { AuthRequest } from '../middleware/auth.js';

export async function createAftersale(req: Request, res: Response): Promise<void> {
  try {
    const { orderId, type, description, photos } = req.body;

    if (!orderId || !type || !description) {
      res.status(400).json({
        code: 400,
        data: null,
        message: '缺少必要参数：orderId, type, description',
      } as ApiResponse);
      return;
    }

    if (!['alteration', 'repair', 'remake'].includes(type)) {
      res.status(400).json({
        code: 400,
        data: null,
        message: 'type 参数无效，有效值：alteration, repair, remake',
      } as ApiResponse);
      return;
    }

    const aftersale = aftersaleService.createAftersale({
      orderId,
      type,
      description,
      photos,
    });

    res.status(200).json({
      code: 200,
      data: aftersale,
      message: '售后申请创建成功',
    } as ApiResponse);
  } catch (error) {
    console.error('createAftersale error:', error);
    res.status(500).json({
      code: 500,
      data: null,
      message: '创建售后申请失败',
    } as ApiResponse);
  }
}

export async function getAftersale(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;

    if (!id) {
      res.status(400).json({
        code: 400,
        data: null,
        message: '缺少售后记录ID',
      } as ApiResponse);
      return;
    }

    const aftersale = aftersaleService.getAftersale(id);

    if (!aftersale) {
      res.status(404).json({
        code: 404,
        data: null,
        message: '售后记录不存在',
      } as ApiResponse);
      return;
    }

    res.status(200).json({
      code: 200,
      data: aftersale,
      message: '获取成功',
    } as ApiResponse);
  } catch (error) {
    console.error('getAftersale error:', error);
    res.status(500).json({
      code: 500,
      data: null,
      message: '获取售后记录失败',
    } as ApiResponse);
  }
}

export async function getOrderAftersales(req: Request, res: Response): Promise<void> {
  try {
    const { orderId } = req.params;

    if (!orderId) {
      res.status(400).json({
        code: 400,
        data: null,
        message: '缺少订单ID',
      } as ApiResponse);
      return;
    }

    const aftersales = aftersaleService.getOrderAftersales(orderId);

    res.status(200).json({
      code: 200,
      data: aftersales,
      message: '获取成功',
    } as ApiResponse);
  } catch (error) {
    console.error('getOrderAftersales error:', error);
    res.status(500).json({
      code: 500,
      data: null,
      message: '获取订单售后列表失败',
    } as ApiResponse);
  }
}

export async function processAftersale(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const { status, note } = req.body;
    const operator = req.user?.name || 'system';

    if (!id || !status) {
      res.status(400).json({
        code: 400,
        data: null,
        message: '缺少必要参数：id, status',
      } as ApiResponse);
      return;
    }

    if (!['in_progress', 'completed', 'rejected'].includes(status)) {
      res.status(400).json({
        code: 400,
        data: null,
        message: 'status 参数无效，有效值：in_progress, completed, rejected',
      } as ApiResponse);
      return;
    }

    const aftersale = aftersaleService.processAftersale(id, status, operator, note);

    if (!aftersale) {
      res.status(404).json({
        code: 404,
        data: null,
        message: '售后记录不存在',
      } as ApiResponse);
      return;
    }

    res.status(200).json({
      code: 200,
      data: aftersale,
      message: '处理成功',
    } as ApiResponse);
  } catch (error) {
    console.error('processAftersale error:', error);
    res.status(500).json({
      code: 500,
      data: null,
      message: '处理售后失败',
    } as ApiResponse);
  }
}
