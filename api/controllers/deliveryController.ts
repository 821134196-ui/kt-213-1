import type { Request, Response } from 'express';
import * as deliveryService from '../services/deliveryService.js';
import type { ApiResponse } from '../../shared/types.js';

export async function shipOrder(req: Request, res: Response): Promise<void> {
  try {
    const { orderId, carrier, trackingNo } = req.body;

    if (!orderId || !carrier || !trackingNo) {
      res.status(400).json({
        code: 400,
        data: null,
        message: '缺少必要参数：orderId, carrier, trackingNo',
      } as ApiResponse);
      return;
    }

    const delivery = deliveryService.ship(orderId, carrier, trackingNo);

    res.status(200).json({
      code: 200,
      data: delivery,
      message: '发货成功',
    } as ApiResponse);
  } catch (error) {
    console.error('shipOrder error:', error);
    res.status(500).json({
      code: 500,
      data: null,
      message: '发货失败',
    } as ApiResponse);
  }
}

export async function getDelivery(req: Request, res: Response): Promise<void> {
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

    const delivery = deliveryService.getDelivery(orderId);

    res.status(200).json({
      code: 200,
      data: delivery,
      message: '获取成功',
    } as ApiResponse);
  } catch (error) {
    console.error('getDelivery error:', error);
    res.status(500).json({
      code: 500,
      data: null,
      message: '获取交付信息失败',
    } as ApiResponse);
  }
}

export async function confirmDelivery(req: Request, res: Response): Promise<void> {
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

    const delivery = deliveryService.confirmDelivery(orderId);

    res.status(200).json({
      code: 200,
      data: delivery,
      message: '签收成功',
    } as ApiResponse);
  } catch (error) {
    console.error('confirmDelivery error:', error);
    res.status(500).json({
      code: 500,
      data: null,
      message: '确认签收失败',
    } as ApiResponse);
  }
}
