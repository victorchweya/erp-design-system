export interface SourcingReview {
  quantity: number | null
  unit: string
  remarks: string
  reason: string
}

export interface SourcingPlanRow {
  id: string
  product: string
  grade: string
  sku: string
  category: string
  unit: string
  approvedUnits: string[]
  action: string
  actionDetail: string
  urgency: 'urgent' | 'today' | 'planned' | 'covered'
  buyToday: number
  orderBy: string | null
  deliveredOn: string | null
  datesAreNextPlanned: boolean
  stockNow: number
  stockSource: string
  ordersToday: number
  ordersTomorrow: number
  customers: string
  modelForecastToday: number
  demandTodayUsed: number
  demandTodaySetBy: string
  nextOrder: { quantity: number; orderBy: string; deliveredOn: string } | null
  stockLastsUntil: string | null
  planningInputs: { label: string; value: string }[]
}

export const reviewReasons = [
  'Supplier delivery days',
  'Supplier minimum order / bulk buy',
  'Supplier unavailable',
  'Stock was zero (not counted)',
  'Stock count wrong',
  'Customer reducing orders',
  'Customer increasing orders',
  'Standing customer order',
  'Expected order not yet entered',
  'Ripeness mix',
  'Quality issue',
  'Price too high',
  'Already planned elsewhere',
  'Other',
]
