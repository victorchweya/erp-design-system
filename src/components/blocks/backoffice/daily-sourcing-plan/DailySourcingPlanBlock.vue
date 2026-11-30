<script setup lang="ts">
import { computed, ref, useId, useTemplateRef, watch } from 'vue'
import type DataTable from 'primevue/datatable'
import type Popover from 'primevue/popover'
import ChevronDown from '@primeicons/vue/chevron-down'
import ChevronRight from '@primeicons/vue/chevron-right'
import FilterSlash from '@primeicons/vue/filter-slash'
import Inbox from '@primeicons/vue/inbox'
import Pencil from '@primeicons/vue/pencil'
import Refresh from '@primeicons/vue/refresh'
import Search from '@primeicons/vue/search'
import SlidersH from '@primeicons/vue/sliders-h'
import Times from '@primeicons/vue/times'
import Upload from '@primeicons/vue/upload'
import RecordDetailHeaderBlock from '@/components/blocks/headers/RecordDetailHeaderBlock.vue'
import TableHeaderActionsBlock from '@/components/blocks/tables/TableHeaderActionsBlock.vue'
import { formatDate, formatNumber } from '@/utils/format'
import SourcingRecommendationDetails from './SourcingRecommendationDetails.vue'
import type { SourcingPlanRow, SourcingReview } from './sourcing-plan'

const props = defineProps<{
  rows: SourcingPlanRow[]
  planDate: string
  reviews: Record<string, SourcingReview>
}>()
const emit = defineEmits<{
  saveReview: [id: string, review: SourcingReview]
  raiseOrder: [rows: SourcingPlanRow[]]
  refresh: []
}>()
const id = useId()
const table = useTemplateRef<InstanceType<typeof DataTable>>('table')
const filtersPopover = useTemplateRef<InstanceType<typeof Popover>>('filtersPopover')
const searchInput = useTemplateRef<{ $el: HTMLInputElement }>('searchInput')
const query = ref('')
const actionFilter = ref<string | null>(null)
const category = ref<string | null>(null)
const selected = ref<SourcingPlanRow[]>([])
const first = ref(0)
const pageSize = ref(50)
const expandedRows = ref<Record<string, boolean>>(props.rows[0] ? { [props.rows[0].id]: true } : {})
// Keep edits outside expanded content so collapsing a row does not discard its draft.
const drafts = ref<Record<string, SourcingReview>>({ ...props.reviews })
const actionOptions = [
  { label: 'Needs action today', value: 'today' },
  { label: 'Extra order needed', value: 'urgent' },
  { label: 'Next planned order', value: 'planned' },
  { label: 'Covered', value: 'covered' },
]
const columns = [
  { key: 'product', label: 'Product', required: true },
  { key: 'grade', label: 'Grade' },
  { key: 'sku', label: 'SKU' },
  { key: 'action', label: 'Action', required: true },
  { key: 'buyToday', label: 'Buy today', required: true },
  { key: 'orderBy', label: 'Order by' },
  { key: 'deliveredOn', label: 'Delivered on' },
]
const visibleColumns = ref(columns.map(({ key }) => key))
const categories = computed(() => [...new Set(props.rows.map((row) => row.category))])
const activeFilterCount = computed(() => Number(!!actionFilter.value) + Number(!!category.value))
const filteredRows = computed(() => {
  const search = query.value.trim().toLowerCase()
  return props.rows
    .filter(
      (row) =>
        `${row.product} ${row.grade} ${row.sku}`.toLowerCase().includes(search) &&
        (!category.value || row.category === category.value) &&
        (!actionFilter.value ||
          (actionFilter.value === 'today'
            ? row.urgency === 'urgent' || row.urgency === 'today'
            : row.urgency === actionFilter.value)),
    )
    .map((row) => ({
      ...row,
      buyTodayLabel: `${formatNumber(row.buyToday)} ${row.unit}`,
      orderByLabel: formatDate(row.orderBy),
      deliveredOnLabel: formatDate(row.deliveredOn),
    }))
})
watch([query, actionFilter, category], () => {
  first.value = 0
})

function reviewFor(row: SourcingPlanRow): SourcingReview {
  return drafts.value[row.id] ?? { quantity: row.buyToday, unit: row.unit, remarks: '', reason: '' }
}
function clearFilters() {
  actionFilter.value = null
  category.value = null
}
function resetSearchAndFilters() {
  clearFilters()
  clearSearch()
}
function clearSearch() {
  query.value = ''
  searchInput.value?.$el.focus()
}
function edit(row: SourcingPlanRow) {
  expandedRows.value = { ...expandedRows.value, [row.id]: true }
}
</script>

<template>
  <section class="flex min-w-0 flex-col gap-6 text-color" :aria-labelledby="`${id}-title`">
    <RecordDetailHeaderBlock
      title="Daily sourcing plan"
      :title-id="`${id}-title`"
      heading-tag="h1"
      :showBack="false"
    >
      <template #metadata>
        <div class="flex flex-col gap-1 text-sm text-muted">
          <p>Review what to buy today, when it is needed and why.</p>
          <p>
            <time :datetime="planDate">{{ formatDate(planDate) }}</time> · Fictional example
          </p>
        </div>
      </template>
      <template #actions>
        <Button
          type="button"
          size="small"
          :disabled="!selected.length"
          @click="emit('raiseOrder', selected)"
        >
          <Upload aria-hidden="true" />Raise supplier order
        </Button>
      </template>
    </RecordDetailHeaderBlock>
    <slot name="feedback" />
    <DataTable
      ref="table"
      v-model:expandedRows="expandedRows"
      v-model:selection="selected"
      v-model:first="first"
      v-model:rows="pageSize"
      :value="filteredRows"
      dataKey="id"
      size="small"
      stripedRows
      showGridlines
      scrollable
      paginator
      :rowsPerPageOptions="[15, 50, 100, 200]"
      paginatorTemplate="RowsPerPageDropdown PrevPageLink PageLinks NextPageLink"
      class="erp-table-pagination"
      :tableProps="{ 'aria-label': 'Daily sourcing plan' }"
      tableStyle="min-width: 70rem"
      exportFilename="daily-sourcing-plan"
    >
      <template #header>
        <div class="flex flex-col gap-2">
          <div class="flex flex-wrap items-center gap-2">
            <IconField class="min-w-48 flex-1">
              <InputIcon><Search aria-hidden="true" /></InputIcon>
              <InputText
                ref="searchInput"
                v-model="query"
                name="search"
                size="small"
                fluid
                placeholder="Search product, grade or SKU"
                aria-label="Search sourcing plan"
              />
              <InputIcon v-if="query"
                ><button
                  type="button"
                  aria-label="Clear search"
                  class="-m-1 rounded-xs p-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                  @click="clearSearch"
                >
                  <Times aria-hidden="true" /></button
              ></InputIcon>
            </IconField>
            <Button
              type="button"
              outlined
              size="small"
              aria-haspopup="dialog"
              :aria-controls="`${id}-filters`"
              @click="filtersPopover?.toggle($event)"
              ><SlidersH aria-hidden="true" />Filter<span v-if="activeFilterCount">{{
                activeFilterCount
              }}</span></Button
            >
            <TableHeaderActionsBlock
              v-model:visibleColumns="visibleColumns"
              :columns="columns"
              @export="table?.exportCSV()"
            />
            <Button
              v-tooltip.top="'Refresh'"
              type="button"
              size="small"
              severity="secondary"
              text
              iconOnly
              aria-label="Refresh sourcing plan"
              @click="emit('refresh')"
              ><Refresh aria-hidden="true"
            /></Button>
          </div>
          <div v-if="activeFilterCount" class="flex flex-wrap items-center gap-2 text-sm">
            <Chip
              v-if="actionFilter"
              :label="actionOptions.find((option) => option.value === actionFilter)?.label"
              removable
              @remove="actionFilter = null"
            />
            <Chip v-if="category" :label="category" removable @remove="category = null" />
            <Button
              v-tooltip.top="'Clear filters'"
              type="button"
              severity="secondary"
              text
              iconOnly
              size="small"
              aria-label="Clear filters"
              @click="clearFilters"
              ><FilterSlash aria-hidden="true"
            /></Button>
          </div>
        </div>
        <Popover :id="`${id}-filters`" ref="filtersPopover" aria-label="Sourcing plan filters">
          <div class="flex w-64 max-w-full flex-col gap-4">
            <div class="flex items-center justify-between gap-4">
              <h2 class="font-medium">Filters</h2>
              <Button type="button" severity="secondary" text size="small" @click="clearFilters"
                >Clear</Button
              >
            </div>
            <div class="flex flex-col gap-1">
              <label :for="`${id}-action`" class="font-medium">Action</label
              ><Select
                :inputId="`${id}-action`"
                v-model="actionFilter"
                name="action"
                :options="actionOptions"
                optionLabel="label"
                optionValue="value"
                placeholder="All actions"
                showClear
                size="small"
                fluid
              />
            </div>
            <div class="flex flex-col gap-1">
              <label :for="`${id}-category`" class="font-medium">Category</label
              ><Select
                :inputId="`${id}-category`"
                v-model="category"
                name="category"
                :options="categories"
                placeholder="All categories"
                showClear
                size="small"
                fluid
              />
            </div>
            <div class="flex justify-end">
              <Button type="button" size="small" @click="filtersPopover?.hide()">Done</Button>
            </div>
          </div>
        </Popover>
      </template>
      <Column selectionMode="multiple" headerStyle="width: 3rem" :exportable="false" />
      <Column headerStyle="width: 3rem" :exportable="false">
        <template #body="{ data, rowTogglerCallback }">
          <Button
            type="button"
            severity="secondary"
            text
            rounded
            iconOnly
            size="small"
            :aria-label="`${expandedRows[data.id] ? 'Collapse' : 'Expand'} ${data.product}`"
            :aria-expanded="!!expandedRows[data.id]"
            :aria-controls="`${id}-${data.id}-details`"
            @click="rowTogglerCallback"
          >
            <ChevronDown v-if="expandedRows[data.id]" aria-hidden="true" /><ChevronRight
              v-else
              aria-hidden="true"
            />
          </Button>
        </template>
      </Column>
      <Column field="product" header="Product" sortable />
      <Column v-if="visibleColumns.includes('grade')" field="grade" header="Grade" sortable />
      <Column v-if="visibleColumns.includes('sku')" field="sku" header="SKU" sortable />
      <Column field="action" header="Action">
        <template #body="{ data }"
          ><div
            class="flex flex-col gap-1"
            :class="
              data.urgency === 'urgent'
                ? 'text-danger'
                : data.urgency === 'today'
                  ? 'text-primary'
                  : undefined
            "
          >
            <p class="font-medium">{{ data.action }}</p>
            <p class="text-sm" :class="data.urgency === 'urgent' ? 'text-danger' : 'text-muted'">
              {{ data.actionDetail }}
            </p>
          </div></template
        >
      </Column>
      <Column field="buyTodayLabel" sortField="buyToday" header="Buy today" sortable>
        <template #body="{ data }"
          ><p class="whitespace-nowrap font-medium tabular-nums">
            {{ data.buyTodayLabel }}
          </p></template
        >
      </Column>
      <Column
        v-if="visibleColumns.includes('orderBy')"
        field="orderByLabel"
        sortField="orderBy"
        header="Order by"
        sortable
      >
        <template #body="{ data }"
          ><div class="flex flex-col gap-1 whitespace-nowrap">
            <p>{{ data.orderByLabel }}</p>
            <p v-if="data.datesAreNextPlanned" class="text-sm text-muted">Next planned</p>
          </div></template
        >
      </Column>
      <Column
        v-if="visibleColumns.includes('deliveredOn')"
        field="deliveredOnLabel"
        sortField="deliveredOn"
        header="Delivered on"
        sortable
      >
        <template #body="{ data }"
          ><div class="flex flex-col gap-1 whitespace-nowrap">
            <p>{{ data.deliveredOnLabel }}</p>
            <p v-if="data.datesAreNextPlanned" class="text-sm text-muted">Next planned</p>
          </div></template
        >
      </Column>
      <Column headerStyle="width: 3rem" :exportable="false">
        <template #body="{ data }"
          ><Button
            v-tooltip.top="'Review quantity'"
            type="button"
            text
            rounded
            iconOnly
            size="small"
            :aria-label="`Review ${data.product}`"
            @click="edit(data)"
            ><Pencil aria-hidden="true" /></Button
        ></template>
      </Column>
      <template #expansion="{ data }">
        <div :id="`${id}-${data.id}-details`">
          <SourcingRecommendationDetails
            :row="data"
            :modelValue="reviewFor(data)"
            @update:modelValue="drafts[data.id] = $event"
            @save="emit('saveReview', data.id, $event)"
          />
        </div>
      </template>
      <template #paginatorstart
        ><div class="flex w-full items-center gap-2 text-sm text-muted">
          <p role="status">
            {{ filteredRows.length }} rows<span v-if="selected.length">
              · {{ selected.length }} selected</span
            >
          </p>
          <span class="ml-auto">Rows per page</span>
        </div></template
      >
      <template #empty
        ><div class="flex flex-col items-center gap-3 py-8 text-center">
          <Inbox :size="32" class="text-muted" aria-hidden="true" />
          <h2 class="text-base font-medium">
            {{ rows.length ? 'No matching products' : 'No sourcing plan yet' }}
          </h2>
          <p class="text-sm text-muted">
            {{
              rows.length
                ? 'Try another search or clear your filters.'
                : 'Products will appear when a plan is available.'
            }}
          </p>
          <Button
            v-if="query || activeFilterCount"
            type="button"
            size="small"
            outlined
            @click="resetSearchAndFilters"
            >Reset search and filters</Button
          >
        </div></template
      >
    </DataTable>
  </section>
</template>
