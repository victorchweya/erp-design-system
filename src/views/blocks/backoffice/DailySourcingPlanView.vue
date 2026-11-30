<script setup lang="ts">
import { ref } from 'vue'
import CheckCircle from '@primeicons/vue/check-circle'
import InfoCircle from '@primeicons/vue/info-circle'
import DailySourcingPlanBlock from '@/components/blocks/backoffice/daily-sourcing-plan/DailySourcingPlanBlock.vue'
import { demoPlan, demoReviews } from '@/components/blocks/backoffice/daily-sourcing-plan/demo-plan'
import type {
  SourcingPlanRow,
  SourcingReview,
} from '@/components/blocks/backoffice/daily-sourcing-plan/sourcing-plan'

const reviews = ref({ ...demoReviews })
const feedback = ref('')
const severity = ref<'success' | 'info'>('info')
function saveReview(id: string, review: SourcingReview) {
  reviews.value = { ...reviews.value, [id]: review }
  severity.value = 'success'
  feedback.value = `Review saved for ${demoPlan.find((row) => row.id === id)?.product}. The original Buy today suggestion is unchanged. This example keeps changes only while the page is open.`
}
function raiseOrder(rows: SourcingPlanRow[]) {
  severity.value = 'info'
  feedback.value = `${rows.length} products selected for a supplier order in this example. No order has been created.`
}
function refresh() {
  severity.value = 'info'
  feedback.value =
    'The fictional plan is up to date. Your review entries, search and filters have been kept.'
}
</script>

<template>
  <div class="w-full p-4">
    <DailySourcingPlanBlock
      :rows="demoPlan"
      planDate="2026-11-13"
      :reviews="reviews"
      @save-review="saveReview"
      @raise-order="raiseOrder"
      @refresh="refresh"
    >
      <template #feedback>
        <Message v-if="feedback" :severity="severity" variant="outlined">
          <template #icon="{ class: iconClass }"
            ><component
              :is="severity === 'success' ? CheckCircle : InfoCircle"
              :class="iconClass"
              aria-hidden="true"
          /></template>
          {{ feedback }}
        </Message>
      </template>
    </DailySourcingPlanBlock>
  </div>
</template>
