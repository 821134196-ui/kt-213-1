import type { ApiResponse, WorkOrder, Fabric, DeliveryInfo, QCResult, PaginatedResponse, MeasurementData, PatternVersion, Order } from '../../shared/types'

const BASE_URL = '/api'

function getToken(): string | null {
  return localStorage.getItem('token')
}

async function request<T>(url: string, options: RequestInit = {}): Promise<T> {
  const token = getToken()
  const headers = new Headers(options.headers || {})
  headers.set('Content-Type', 'application/json')

  if (token) {
    headers.set('Authorization', `Bearer ${token}`)
  }

  const response = await fetch(`${BASE_URL}${url}`, {
    ...options,
    headers,
  })

  const data: ApiResponse<T> = await response.json()

  if (data.code !== 0 && data.code !== 200) {
    throw new Error(data.message || 'Request failed')
  }

  return data.data as T
}

export const api = {
  get<T>(path: string): Promise<T> {
    return request<T>(path, { method: 'GET' })
  },

  post<T>(path: string, data?: unknown): Promise<T> {
    return request<T>(path, {
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    })
  },

  put<T>(path: string, data?: unknown): Promise<T> {
    return request<T>(path, {
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    })
  },

  patch<T>(path: string, data?: unknown): Promise<T> {
    return request<T>(path, {
      method: 'PATCH',
      body: data ? JSON.stringify(data) : undefined,
    })
  },

  delete<T>(path: string): Promise<T> {
    return request<T>(path, { method: 'DELETE' })
  },
}

export const workOrderApi = {
  getWorkOrders: (params?: { status?: string; station?: string; page?: number; pageSize?: number }) => {
    const query = new URLSearchParams()
    if (params?.status) query.set('status', params.status)
    if (params?.station) query.set('station', params.station)
    if (params?.page) query.set('page', params.page.toString())
    if (params?.pageSize) query.set('pageSize', params.pageSize.toString())
    return request<PaginatedResponse<WorkOrder>>(`/workorders?${query.toString()}`)
  },

  getWorkOrder: (id: string) => {
    return request<WorkOrder>(`/workorders/${id}`)
  },

  transition: (id: string, targetStatus: string, operator: string, notes?: string) => {
    return request<WorkOrder>(`/workorders/${id}/transition`, {
      method: 'POST',
      body: JSON.stringify({ targetStatus, operator, notes }),
    })
  },

  submitQC: (id: string, qcData: QCResult) => {
    return request<WorkOrder>(`/workorders/${id}/qc`, {
      method: 'POST',
      body: JSON.stringify(qcData),
    })
  },

  reportDefect: (id: string, data: { description: string; severity: string }) => {
    return request<WorkOrder>(`/workorders/${id}/defect`, {
      method: 'POST',
      body: JSON.stringify(data),
    })
  },
}

export const fabricApi = {
  getFabrics: (params?: { season?: string; composition?: string; inStock?: boolean; page?: number; pageSize?: number }) => {
    const query = new URLSearchParams()
    if (params?.season) query.set('season', params.season)
    if (params?.composition) query.set('composition', params.composition)
    if (params?.inStock !== undefined) query.set('inStock', String(params.inStock))
    if (params?.page) query.set('page', params.page.toString())
    if (params?.pageSize) query.set('pageSize', params.pageSize.toString())
    return request<PaginatedResponse<Fabric>>(`/fabrics?${query.toString()}`)
  },

  getFabric: (id: string) => {
    return request<Fabric>(`/fabrics/${id}`)
  },

  getStockLogs: (id: string) => {
    return request<any[]>(`/fabrics/${id}/stock-logs`)
  },
}

export const deliveryApi = {
  getDelivery: (orderId: string) => {
    return request<DeliveryInfo>(`/delivery/${orderId}`)
  },

  shipOrder: (orderId: string, carrier: string, trackingNo: string) => {
    return request<DeliveryInfo>('/delivery/ship', {
      method: 'POST',
      body: JSON.stringify({ orderId, carrier, trackingNo }),
    })
  },

  confirmDelivery: (orderId: string) => {
    return request<DeliveryInfo>(`/delivery/${orderId}/confirm`, {
      method: 'POST',
    })
  },
}

export const measurementApi = {
  createMeasurement: (orderId: string, data: MeasurementData, notes?: string) => {
    return request<{ id: string }>('/measurements', {
      method: 'POST',
      body: JSON.stringify({ orderId, data, notes }),
    })
  },

  getMeasurement: (orderId: string) => {
    return request<{ id: string; data: MeasurementData; notes?: string }>(
      `/measurements/order/${orderId}`
    )
  },

  getMeasurementById: (id: string) => {
    return request<{ id: string; data: MeasurementData; notes?: string }>(
      `/measurements/${id}`
    )
  },

  updateMeasurement: (id: string, data: Partial<MeasurementData>, notes?: string) => {
    return request<{ id: string }>(`/measurements/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ data, notes }),
    })
  },

  getCustomerHistory: (customerId: string) => {
    return request<
      { id: string; date: string; styleType: string; measurements: MeasurementData }[]
    >(`/measurements/customer/${customerId}`)
  },

  calculateDiff: (customerId: string, fromId: string, toId: string) => {
    return request<Record<string, number>>(
      `/measurements/diff/${customerId}?fromId=${fromId}&toId=${toId}`
    )
  },
}

export const patternApi = {
  generatePattern: (measurementId: string, styleType: string) => {
    return request<PatternVersion>('/patterns/generate', {
      method: 'POST',
      body: JSON.stringify({ measurementId, styleType }),
    })
  },

  getPattern: (id: string) => {
    return request<PatternVersion>(`/patterns/${id}`)
  },

  approvePattern: (id: string) => {
    return request<PatternVersion>(`/patterns/${id}/approve`, {
      method: 'POST',
    })
  },

  rejectPattern: (id: string, reason: string) => {
    return request<PatternVersion>(`/patterns/${id}/reject`, {
      method: 'POST',
      body: JSON.stringify({ reason }),
    })
  },

  getPatternVersions: (orderId: string) => {
    return request<PatternVersion[]>(`/patterns/versions/${orderId}`)
  },

  getLatestPattern: (orderId: string) => {
    return request<PatternVersion>(`/patterns/latest/${orderId}`)
  },
}

export const orderApi = {
  getOrders: (params?: { status?: string; page?: number; pageSize?: number }) => {
    const query = new URLSearchParams()
    if (params?.status) query.set('status', params.status)
    if (params?.page) query.set('page', params.page.toString())
    if (params?.pageSize) query.set('pageSize', params.pageSize.toString())
    return request<PaginatedResponse<Order>>(`/orders?${query.toString()}`)
  },

  getOrder: (id: string) => {
    return request<Order>(`/orders/${id}`)
  },
}

export default api
