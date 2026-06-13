import { create } from 'zustand'
import type { WorkOrder, Fabric, DeliveryInfo } from '../../shared/types'
import { workOrderApi, fabricApi, deliveryApi } from '@/utils/api'

interface FactoryState {
  workOrders: WorkOrder[]
  fabrics: Fabric[]
  currentWorkOrder: WorkOrder | null
  currentFabric: Fabric | null
  deliveryInfo: DeliveryInfo | null
  loading: boolean
  error: string | null

  fetchWorkOrders: (params?: { status?: string; station?: string }) => Promise<void>
  fetchWorkOrder: (id: string) => Promise<void>
  transitionWorkOrder: (id: string, targetStatus: string, operator: string, notes?: string) => Promise<void>
  submitQC: (id: string, qcData: any) => Promise<void>

  fetchFabrics: (params?: any) => Promise<void>
  fetchFabric: (id: string) => Promise<void>

  fetchDelivery: (orderId: string) => Promise<void>
  shipOrder: (orderId: string, carrier: string, trackingNo: string) => Promise<void>
  confirmDelivery: (orderId: string) => Promise<void>
}

export const useFactoryStore = create<FactoryState>((set) => ({
  workOrders: [],
  fabrics: [],
  currentWorkOrder: null,
  currentFabric: null,
  deliveryInfo: null,
  loading: false,
  error: null,

  fetchWorkOrders: async (params) => {
    set({ loading: true, error: null })
    try {
      const result = await workOrderApi.getWorkOrders(params)
      set({ workOrders: result.items })
    } catch (err: any) {
      set({ error: err.message })
    } finally {
      set({ loading: false })
    }
  },

  fetchWorkOrder: async (id: string) => {
    set({ loading: true, error: null })
    try {
      const workOrder = await workOrderApi.getWorkOrder(id)
      set({ currentWorkOrder: workOrder })
    } catch (err: any) {
      set({ error: err.message })
    } finally {
      set({ loading: false })
    }
  },

  transitionWorkOrder: async (id: string, targetStatus: string, operator: string, notes?: string) => {
    set({ loading: true, error: null })
    try {
      const workOrder = await workOrderApi.transition(id, targetStatus, operator, notes)
      set({ currentWorkOrder: workOrder })
    } catch (err: any) {
      set({ error: err.message })
    } finally {
      set({ loading: false })
    }
  },

  submitQC: async (id: string, qcData: any) => {
    set({ loading: true, error: null })
    try {
      const workOrder = await workOrderApi.submitQC(id, qcData)
      set({ currentWorkOrder: workOrder })
    } catch (err: any) {
      set({ error: err.message })
    } finally {
      set({ loading: false })
    }
  },

  fetchFabrics: async (params) => {
    set({ loading: true, error: null })
    try {
      const result = await fabricApi.getFabrics(params)
      set({ fabrics: result.items })
    } catch (err: any) {
      set({ error: err.message })
    } finally {
      set({ loading: false })
    }
  },

  fetchFabric: async (id: string) => {
    set({ loading: true, error: null })
    try {
      const fabric = await fabricApi.getFabric(id)
      set({ currentFabric: fabric })
    } catch (err: any) {
      set({ error: err.message })
    } finally {
      set({ loading: false })
    }
  },

  fetchDelivery: async (orderId: string) => {
    set({ loading: true, error: null })
    try {
      const delivery = await deliveryApi.getDelivery(orderId)
      set({ deliveryInfo: delivery })
    } catch (err: any) {
      set({ error: err.message })
    } finally {
      set({ loading: false })
    }
  },

  shipOrder: async (orderId: string, carrier: string, trackingNo: string) => {
    set({ loading: true, error: null })
    try {
      const delivery = await deliveryApi.shipOrder(orderId, carrier, trackingNo)
      set({ deliveryInfo: delivery })
    } catch (err: any) {
      set({ error: err.message })
    } finally {
      set({ loading: false })
    }
  },

  confirmDelivery: async (orderId: string) => {
    set({ loading: true, error: null })
    try {
      const delivery = await deliveryApi.confirmDelivery(orderId)
      set({ deliveryInfo: delivery })
    } catch (err: any) {
      set({ error: err.message })
    } finally {
      set({ loading: false })
    }
  },
}))
