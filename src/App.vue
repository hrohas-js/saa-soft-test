<template>
  <div class="accounts">
    <header class="accounts__header">
      <h1 class="accounts__title">
        Учетные записи
      </h1>
      <el-button 
        type="primary" 
        round 
        class="accounts__add-btn"
        @click="onAdd"
      >
        +
      </el-button>
    </header>

    <el-alert
      type="info"
      :closable="false"
      title="Подсказка для поля Метка"
      description="Вводите несколько меток через точку с запятой ;  (каждая до 50 символов)."
      show-icon
      class="accounts__hint"
    />

    <AccountManager class="accounts__manager" />
  </div>
</template>

<script setup lang="ts">
import { useAccountsStore } from '@/store/accounts'
import AccountManager from '@/components/AccountManager.vue'

const store = useAccountsStore()

const onAdd = () => {
  store.addEmpty()
}
</script>

<style lang="scss" scoped>
.accounts {
  max-width: 960px;
  margin: 24px auto;
  padding: 0 16px;

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 16px;
    gap: 12px;
  }

  &__title {
    font-size: 1.5rem;
    font-weight: 600;
    margin: 0;
  }

  &__add-btn {
    font-size: 1.2rem;
    padding: 0 14px;
    line-height: 1;
  }

  &__hint {
    margin-bottom: 16px;
  }

  &__manager {
    margin-top: 8px;
  }
}
</style>
