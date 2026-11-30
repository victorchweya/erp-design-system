import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils'
import PrimeVue from 'primevue/config'
import Tooltip from 'primevue/tooltip'
import DailySourcingPlanBlock from '../backoffice/daily-sourcing-plan/DailySourcingPlanBlock.vue'
import SourcingReviewForm from '../backoffice/daily-sourcing-plan/SourcingReviewForm.vue'
import { demoPlan, demoReviews } from '../backoffice/daily-sourcing-plan/demo-plan'

enableAutoUnmount(afterEach)
beforeEach(() => {
  vi.stubGlobal('matchMedia', () => ({
    matches: false,
    addEventListener() {},
    removeEventListener() {},
  }))
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  )
})
afterEach(() => vi.unstubAllGlobals())
const global = { plugins: [PrimeVue], directives: { tooltip: Tooltip } }

it('requires a reason for a changed quantity or unit before emitting a review', async () => {
  const row = demoPlan[0]!
  const review = { quantity: 100, unit: 'KG', remarks: 'Keep this note', reason: '' }
  const wrapper = mount(SourcingReviewForm, { global, props: { row, modelValue: review } })
  await wrapper.get('form').trigger('submit')
  expect(wrapper.emitted('save')).toBeUndefined()
  expect(wrapper.find('[aria-invalid="true"]').exists()).toBe(true)
  await wrapper.setProps({ modelValue: { ...review, reason: 'Expected order not yet entered' } })
  await wrapper.get('form').trigger('submit')
  expect(wrapper.emitted('save')?.[0]?.[0]).toMatchObject({
    quantity: 100,
    remarks: 'Keep this note',
  })
  expect(row.buyToday).toBe(80)

  await wrapper.setProps({ modelValue: { ...review, quantity: row.buyToday, unit: 'Crate' } })
  await wrapper.get('form').trigger('submit')
  expect(wrapper.emitted('save')).toHaveLength(1)
})

it('keeps the review draft when an expanded row is collapsed and reopened', async () => {
  const wrapper = mount(DailySourcingPlanBlock, {
    global,
    props: { rows: demoPlan, planDate: '2026-11-13', reviews: demoReviews },
  })
  await wrapper.get('textarea[name="remarks"]').setValue('A new operations note')
  await wrapper.get('button[aria-label="Collapse Tomato"]').trigger('click')
  expect(wrapper.find('textarea').exists()).toBe(false)
  await wrapper.get('button[aria-label="Expand Tomato"]').trigger('click')
  expect(wrapper.get<HTMLTextAreaElement>('textarea[name="remarks"]').element.value).toBe(
    'A new operations note',
  )
  await wrapper.get('form').trigger('submit')
  expect(wrapper.emitted('saveReview')?.[0]).toEqual([
    'tomato',
    {
      ...demoReviews.tomato,
      remarks: 'A new operations note',
    },
  ])
  expect(wrapper.get('tbody').text()).toContain('80 KG')
  expect(demoPlan[0]!.buyToday).toBe(80)
})

it('searches product and SKU locally and restores rows when search is cleared', async () => {
  const wrapper = mount(DailySourcingPlanBlock, {
    global,
    props: { rows: demoPlan, planDate: '2026-11-13', reviews: demoReviews },
  })
  await wrapper.get('input[aria-label="Search sourcing plan"]').setValue('DEMO-102')
  await flushPromises()
  expect(wrapper.get('tbody').text()).toContain('Carrot')
  expect(wrapper.get('tbody').text()).not.toContain('Tomato')
  await wrapper.get('button[aria-label="Clear search"]').trigger('click')
  await flushPromises()
  expect(wrapper.get('tbody').text()).toContain('Tomato')
  expect(wrapper.get('tbody').text()).toContain('Avocado')
  expect(wrapper.emitted('refresh')).toBeUndefined()
})
