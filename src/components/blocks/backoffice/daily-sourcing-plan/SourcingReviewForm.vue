<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import { formatNumber } from '@/utils/format'
import { reviewReasons, type SourcingPlanRow, type SourcingReview } from './sourcing-plan'

const props = defineProps<{ row: SourcingPlanRow }>()
const review = defineModel<SourcingReview>({ required: true })
const emit = defineEmits<{ save: [review: SourcingReview] }>()
const id = useId()
const attempted = ref(false)
const changed = computed(
  () => review.value.quantity !== props.row.buyToday || review.value.unit !== props.row.unit,
)
const quantityInvalid = computed(
  () =>
    review.value.quantity === null ||
    !Number.isFinite(review.value.quantity) ||
    review.value.quantity < 0 ||
    (review.value.unit !== 'KG' && !Number.isInteger(review.value.quantity)),
)
const reasonInvalid = computed(() => changed.value && !review.value.reason)

function update<K extends keyof SourcingReview>(key: K, value: SourcingReview[K]) {
  review.value = { ...review.value, [key]: value }
}

function save(event: Event) {
  attempted.value = true
  if (quantityInvalid.value || reasonInvalid.value) {
    ;(event.currentTarget as HTMLFormElement)
      .querySelector<HTMLElement>('[aria-invalid="true"]')
      ?.focus()
    return
  }
  emit('save', { ...review.value })
}
</script>

<template>
  <form
    class="flex flex-col gap-4 border-t border-surface pt-4"
    @submit.prevent="save"
    novalidate
    :aria-label="`Review ${row.product}`"
  >
    <div class="flex flex-wrap items-center justify-between gap-2">
      <h3 class="text-base font-medium">Planner review</h3>
      <p class="text-sm text-muted">
        Original Buy today:
        <span class="font-medium text-color">{{ formatNumber(row.buyToday) }} {{ row.unit }}</span>
      </p>
    </div>
    <div class="grid grid-cols-1 gap-4 md:grid-cols-4">
      <div class="flex flex-col gap-1">
        <label :for="`${id}-quantity`" class="font-medium">Approved requisition</label>
        <InputNumber
          :inputId="`${id}-quantity`"
          name="approvedQuantity"
          :modelValue="review.quantity"
          :min="0"
          :maxFractionDigits="review.unit === 'KG' ? 2 : 0"
          size="small"
          fluid
          :invalid="attempted && quantityInvalid"
          :aria-describedby="attempted && quantityInvalid ? `${id}-quantity-error` : undefined"
          @update:modelValue="update('quantity', $event)"
        />
        <Message
          v-if="attempted && quantityInvalid"
          :id="`${id}-quantity-error`"
          severity="error"
          variant="simple"
          size="small"
          >Enter a valid quantity of zero or more.</Message
        >
      </div>
      <div class="flex flex-col gap-1">
        <label :for="`${id}-unit`" class="font-medium">Approved unit</label>
        <Select
          :inputId="`${id}-unit`"
          name="approvedUnit"
          :modelValue="review.unit"
          :options="row.approvedUnits"
          size="small"
          fluid
          @update:modelValue="update('unit', $event)"
        />
      </div>
      <div class="flex flex-col gap-1 md:col-span-2">
        <label :for="`${id}-reason`" class="font-medium">Reason if different</label>
        <Select
          :inputId="`${id}-reason`"
          name="reason"
          :modelValue="review.reason"
          :options="reviewReasons"
          placeholder="Select a reason"
          size="small"
          fluid
          :invalid="attempted && reasonInvalid"
          :aria-describedby="attempted && reasonInvalid ? `${id}-reason-error` : undefined"
          @update:modelValue="update('reason', $event)"
        />
        <Message
          v-if="attempted && reasonInvalid"
          :id="`${id}-reason-error`"
          severity="error"
          variant="simple"
          size="small"
          >Choose a reason for changing the suggestion.</Message
        >
      </div>
    </div>
    <div class="flex flex-col gap-1">
      <label :for="`${id}-remarks`" class="font-medium">Operations remarks</label>
      <Textarea
        :id="`${id}-remarks`"
        name="remarks"
        :modelValue="review.remarks"
        rows="2"
        size="small"
        fluid
        @update:modelValue="update('remarks', $event)"
      />
    </div>
    <div class="flex flex-wrap items-center justify-between gap-3">
      <p class="text-sm text-muted">Saving a review keeps the original suggestion visible.</p>
      <Button type="submit" outlined size="small">Save review</Button>
    </div>
  </form>
</template>
