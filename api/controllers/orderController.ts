import type { Response } from 'express';
import {
  createOrder,
  getOrders,
  getOrder,
  pay,
  updateOrderStatus,
  type OrderStatus,
  type CreateOrderData,
} from '../services/orderService.js';
import type { ApiResponse, Order, PaginatedResponse } from '../../shared/types.js';
import type { AuthRequest } from '../middleware/auth.js';

export async function createOrderHandler(
  req: AuthRequest,
  res: Response
): Promise<void> {
  try {
    const data = req.body as CreateOrderData;

    if (
      !data.customerId ||
      !data.customerName ||
      !data.styleType ||
      !data.styleConfig ||
      !data.fabricId ||
      !data.fabricName ||
      !data.measurementMethod ||
      !data.shippingAddress
    ) {
      const response: ApiResponse<null> = {
        code: 400,
        data: null,
        message: '参数不完整',
      };
      res.status(400).json(response);
      return;
    }

    const order = createOrder(data);

    const response: ApiResponse<Order> = {
      code: 200,
      data: order,
      message: 'success',
    };
    res.status(200).json(response);
  } catch (error) {
    const message = error instanceof Error ? error.message : '创建订单失败';
    const response: ApiResponse<null> = {
      code: 400,
      data: null,
      message,
    };
    res.status(400).json(response);
  }
}

export async function getOrdersHandler(
  req: AuthRequest,
  res: Response
): Promise<void> {
  try {
    const { customerId, status, page, pageSize } = req.query;

    const result = getOrders({
      customerId: customerId as string | undefined,
      status: status as string | undefined,
      page: page ? parseInt(page as string, 10) : undefined,
      pageSize: pageSize ? parseInt(pageSize as string, 10) : undefined,
    });

    const response: ApiResponse<PaginatedResponse<Order>> = {
      code: 200,
      data: result,
      message: 'success',
    };
    res.status(200).json(response);
  } catch (error) {
    const message = error instanceof Error ? error.message : '获取订单列表失败';
    const response: ApiResponse<null> = {
      code: 500,
      data: null,
      message,
    };
    res.status(500).json(response);
  }
}

export async function getOrderHandler(
  req: AuthRequest,
  res: Response
): Promise<void> {
  try {
    const { id } = req.params;

    const order = getOrder(id);

    if (!order) {
      const response: ApiResponse<null> = {
        code: 404,
        data: null,
        message: '订单不存在',
      };
      res.status(404).json(response);
      return;
    }

    const response: ApiResponse<Order> = {
      code: 200,
      data: order,
      message: 'success',
    };
    res.status(200).json(response);
  } catch (error) {
    const message = error instanceof Error ? error.message : '获取订单详情失败';
    const response: ApiResponse<null> = {
      code: 500,
      data: null,
      message,
    };
    res.status(500).json(response);
  }
}

export async function payHandler(
  req: AuthRequest,
  res: Response
): Promise<void> {
  try {
    const { orderId, method } = req.body;

    if (!orderId || !method) {
      const response: ApiResponse<null> = {
        code: 400,
        data: null,
        message: '参数不完整',
      };
      res.status(400).json(response);
      return;
    }

    const order = pay(orderId, method);

    const response: ApiResponse<Order> = {
      code: 200,
      data: order,
      message: '支付成功',
    };
    res.status(200).json(response);
  } catch (error) {
    const message = error instanceof Error ? error.message : '支付失败';
    const response: ApiResponse<null> = {
      code: 400,
      data: null,
      message,
    };
    res.status(400).json(response);
  }
}

export async function updateOrderStatusHandler(
  req: AuthRequest,
  res: Response
): Promise<void> {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      const response: ApiResponse<null> = {
        code: 400,
        data: null,
        message: '状态不能为空',
      };
      res.status(400).json(response);
      return;
    }

    const order = updateOrderStatus(id, status as OrderStatus);

    const response: ApiResponse<Order> = {
      code: 200,
      data: order,
      message: 'success',
    };
    res.status(200).json(response);
  } catch (error) {
    const message = error instanceof Error ? error.message : '更新订单状态失败';
    const response: ApiResponse<null> = {
      code: 400,
      data: null,
      message,
    };
    res.status(400).json(response);
  }
}
