<template>
  <div class="accounts-list">
    <template v-if="accounts.length">
      <AccountItem
        v-for="acc in accounts"
        :key="acc.id"
        :model="acc"
        @remove="onRemove"
        @save="onSave"
      />
    </template>

    <el-empty
      v-else
      description="Список пуст. Нажмите +, чтобы добавить запись"
      class="accounts-list__empty"
    />
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useAccountsStore } from '@/store/accounts'
import type { Account } from '@/types'
import AccountItem from './AccountItem.vue'

const store = useAccountsStore()
const { accounts } = storeToRefs(store)

const onRemove = (id: string) => {
  store.remove(id)
}

function onSave(acc: Account) {
  store.upsert(acc)
}
</script>

<style lang="scss" scoped>
.accounts-list {
  display: flex;
  flex-direction: column;
  gap: 16px;

  &__empty {
    // отступы/центрирование на случай размещения в сетке
    margin: 8px 0;
  }
}
</style>
