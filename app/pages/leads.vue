<script setup lang="ts">
import { ref, h, resolveComponent, onMounted, onUnmounted } from 'vue'
import type { TableColumn } from '@nuxt/ui'

const UBadge = resolveComponent('UBadge')
const supabase = useSupabaseClient()

type Lead = {
  id: number
  name: string
  email: string
  category: string
  priority: 'high' | 'medium' | 'low'
  summary: string
  created_at: string
}

const leads = ref<Lead[]>([])
const loading = ref(false)

// ✅ Fetch Leads
const fetchLeads = async () => {
  loading.value = true

  const { data, error } = await supabase
    .from('leads')
    .select('*')
    .order('created_at', { ascending: false })

  if (!error && data) {
    leads.value = data
  } else {
    console.error(error)
  }

  loading.value = false
}

onMounted(fetchLeads)

// ✅ Realtime
const channel = supabase
  .channel('realtime-leads')
  .on(
    'postgres_changes',
    { event: '*', schema: 'public', table: 'leads' },
    payload => {
      if (payload.eventType === 'INSERT') {
        const exists = leads.value.find(l => l.id === payload.new.id)
        if (!exists) leads.value.unshift(payload.new as Lead)
      }

      if (payload.eventType === 'UPDATE') {
        const i = leads.value.findIndex(l => l.id === payload.new.id)
        if (i !== -1) leads.value[i] = payload.new as Lead
      }

      if (payload.eventType === 'DELETE') {
        leads.value = leads.value.filter(l => l.id !== payload.old.id)
      }
    }
  )
  .subscribe()

onUnmounted(() => {
  supabase.removeChannel(channel)
})

// ✅ Columns (Nuxt UI v3 format)
const columns: TableColumn<Lead>[] = [
  {
    accessorKey: 'name',
    header: 'Name'
  },
  {
    accessorKey: 'email',
    header: 'Email'
  },
  {
    accessorKey: 'category',
    header: 'Category'
  },
  {
    accessorKey: 'priority',
    header: 'Priority',
    cell: ({ row }) => {
      const value = row.getValue('priority') as Lead['priority']

      const color = {
        high: 'error',
        medium: 'warning',
        low: 'success'
      }[value]

      return h(
        UBadge,
        { variant: 'subtle', color, class: 'capitalize' },
        () => value
      )
    }
  },
  {
    accessorKey: 'summary',
    header: 'Summary'
  },
  {
    accessorKey: 'created_at',
    header: 'Created',
    cell: ({ row }) => {
      return new Date(row.getValue('created_at')).toLocaleString('en-US', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    }
  }
]
</script>

<template>
  <div class="p-6">
    <UCard>
      <template #header>
        <div class="flex items-center justify-between">
          <h2 class="text-xl font-bold">Leads</h2>
          <UBadge color="success" variant="subtle">Realtime</UBadge>
        </div>
      </template>

      <UTable
        :data="leads"
        :columns="columns"
        :loading="loading"
        class="flex-1"
      />
    </UCard>
  </div>
</template>
