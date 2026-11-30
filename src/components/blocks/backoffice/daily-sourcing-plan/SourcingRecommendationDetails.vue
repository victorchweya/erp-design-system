<script setup lang="ts">
import ExclamationTriangle from '@primeicons/vue/exclamation-triangle'
import { formatDate, formatNumber } from '@/utils/format'
import SourcingReviewForm from './SourcingReviewForm.vue'
import type { SourcingPlanRow, SourcingReview } from './sourcing-plan'

defineProps<{ row: SourcingPlanRow }>()
const review = defineModel<SourcingReview>({ required: true })
defineEmits<{ save: [review: SourcingReview] }>()
</script>

<template>
  <div class="flex flex-col gap-4 p-4 text-sm" :aria-label="`Recommendation for ${row.product}`">
    <h3 class="text-base font-medium">Why this quantity?</h3>
    <dl class="grid grid-cols-2 gap-4 lg:grid-cols-4">
      <div class="flex flex-col gap-1">
        <dt class="text-muted">Stock now</dt>
        <dd class="font-medium tabular-nums">{{ formatNumber(row.stockNow) }} {{ row.unit }}</dd>
        <dd class="text-muted">Stock source: {{ row.stockSource }}</dd>
      </div>
      <div class="flex flex-col gap-1">
        <dt class="text-muted">Confirmed customer orders</dt>
        <dd>
          Today
          <span class="font-medium tabular-nums"
            >{{ formatNumber(row.ordersToday) }} {{ row.unit }}</span
          >
        </dd>
        <dd>
          Tomorrow
          <span class="font-medium tabular-nums"
            >{{ formatNumber(row.ordersTomorrow) }} {{ row.unit }}</span
          >
        </dd>
      </div>
      <div class="flex flex-col gap-1">
        <dt class="text-muted">Model forecast today</dt>
        <dd class="font-medium tabular-nums">
          {{ formatNumber(row.modelForecastToday) }} {{ row.unit }}
        </dd>
      </div>
      <div class="flex flex-col gap-1">
        <dt class="text-muted">Demand today used</dt>
        <dd class="font-medium tabular-nums">
          {{ formatNumber(row.demandTodayUsed) }} {{ row.unit }}
        </dd>
        <dd class="text-muted">Set by {{ row.demandTodaySetBy.toLowerCase() }}</dd>
      </div>
    </dl>
    <p class="text-muted">{{ row.customers }}</p>
    <Message
      v-if="row.datesAreNextPlanned && row.urgency === 'urgent'"
      severity="warn"
      variant="outlined"
    >
      <template #icon="{ class: iconClass }"
        ><ExclamationTriangle :class="iconClass" aria-hidden="true"
      /></template>
      Extra-order timing needs confirmation. The dates shown refer to the next planned order.
    </Message>
    <section
      class="flex flex-col gap-3 border-t border-surface pt-4"
      :aria-label="`Next planned order for ${row.product}`"
    >
      <div class="flex items-center gap-3">
        <h3 class="text-base font-medium">Next planned order</h3>
        <p class="text-muted">Planning only</p>
      </div>
      <dl v-if="row.nextOrder" class="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div class="flex flex-col gap-1">
          <dt class="text-muted">Quantity</dt>
          <dd class="font-medium tabular-nums">
            {{ formatNumber(row.nextOrder.quantity) }} {{ row.unit }}
          </dd>
        </div>
        <div class="flex flex-col gap-1">
          <dt class="text-muted">Order by</dt>
          <dd class="font-medium">{{ formatDate(row.nextOrder.orderBy) }}</dd>
        </div>
        <div class="flex flex-col gap-1">
          <dt class="text-muted">Delivered on</dt>
          <dd class="font-medium">{{ formatDate(row.nextOrder.deliveredOn) }}</dd>
        </div>
        <div class="flex flex-col gap-1">
          <dt class="text-muted">Stock lasts until</dt>
          <dd class="font-medium">{{ formatDate(row.stockLastsUntil) }}</dd>
        </div>
      </dl>
      <p v-else class="text-muted">No separate future order is planned.</p>
    </section>
    <details v-if="row.planningInputs.length" class="border-t border-surface pt-4">
      <summary class="cursor-pointer font-medium">More planning inputs</summary>
      <dl class="grid grid-cols-2 gap-4 py-4 lg:grid-cols-3">
        <div v-for="input in row.planningInputs" :key="input.label" class="flex flex-col gap-1">
          <dt class="text-muted">{{ input.label }}</dt>
          <dd class="font-medium">{{ input.value }}</dd>
        </div>
      </dl>
    </details>
    <SourcingReviewForm v-model="review" :row="row" @save="$emit('save', $event)" />
  </div>
</template>
