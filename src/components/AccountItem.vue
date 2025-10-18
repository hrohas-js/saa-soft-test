<template>
  <el-card 
    shadow="hover" 
    class="account-card"
  >
    <div class="account-card__row">
      <div 
        class="account-card__field" 
        :class="{ 'account-card__field--error': !!errors.labels }"
      >
        <label class="account-card__label">
          Метка
        </label>
        <el-tooltip
          content="Необязательно. Несколько меток — через ; каждая до 50 символов"
          placement="top"
        >
          <el-input
            v-model="labelsInput"
            placeholder="например: prod; админы"
            @blur="validateAndSave('labels')"
          />
        </el-tooltip>
        <p 
          v-if="errors.labels" 
          class="account-card__error-text"
        >
          {{ errors.labels }}
        </p>
      </div>

      <div 
        class="account-card__field" 
        :class="{ 'account-card__field--error': !!errors.type }"
      >
        <label class="account-card__label">
          Тип записи
        </label>
        <el-select
          v-model="local.type"
          placeholder="Выберите тип"
          @change="onTypeChange"
        >
          <el-option 
            label="LDAP" 
            value="LDAP" 
          />
          <el-option 
            label="Локальная" 
            value="Локальная" 
          />
        </el-select>
      </div>

      <div 
        class="account-card__field" 
        :class="{ 'account-card__field--error': !!errors.login }"
      >
        <label class="account-card__label">
          Логин<span class="account-card__req">*</span>
        </label>
        <el-input
          v-model="local.login"
          placeholder="Обязательное поле"
          @blur="validateAndSave('login')"
        />
        <p 
          v-if="errors.login" 
          class="account-card__error-text"
        >
          {{ errors.login }}
        </p>
      </div>

      <div
        v-if="local.type === 'Локальная'"
        class="account-card__field"
        :class="{ 'account-card__field--error': !!errors.password }"
      >
        <label class="account-card__label">
          Пароль<span class="account-card__req">*</span>
        </label>
        <el-input
          v-model="passwordInput"
          show-password
          placeholder="Обязательное поле для Локальной"
          @blur="validateAndSave('password')"
        />
        <p 
          v-if="errors.password" 
          class="account-card__error-text"
        >
          {{ errors.password }}
        </p>
      </div>

      <div class="account-card__actions">
        <el-popconfirm
          title="Удалить учетную запись?"
          confirm-button-text="Да"
          cancel-button-text="Нет"
          @confirm="$emit('remove', local.id)"
        >
          <template #reference>
            <el-button type="danger" plain>
              Удалить
            </el-button>
          </template>
        </el-popconfirm>
      </div>
    </div>
  </el-card>
</template>

<script setup lang="ts">
import { reactive, ref, watch } from 'vue'
import type { Account } from '@/types'
import { parseLabels, validateLabelsInput, validateLogin, validatePassword } from '@/utils/validation'

const props = defineProps<{ model: Account }>()
const emit = defineEmits<{ (e: 'remove', id: string): void; (e: 'save', acc: Account): void }>()

const local = reactive<Account>({ ...props.model })

const labelsInput = ref(local.labels.map(l => l.text).join('; '))
const passwordInput = ref(local.password ?? '')

const errors = reactive<{ labels: string | null; login: string | null; password: string | null; type: string | null }>({
  labels: null,
  login: null,
  password: null,
  type: null,
})

watch(() => props.model, (m) => {
  Object.assign(local, m)
  labelsInput.value = m.labels.map(l => l.text).join('; ')
  passwordInput.value = m.password ?? ''
})

const onTypeChange = () => {
  if (local.type === 'LDAP') {
    passwordInput.value = ''
    local.password = null
  }
  validateAndSave('type')
}

const validateAll = (): boolean => {
  errors.labels = validateLabelsInput(labelsInput.value)
  errors.login = validateLogin(local.login)
  errors.password = validatePassword(local.type, local.password ?? passwordInput.value)
  return !errors.labels && !errors.login && !errors.password
}

const validateAndSave = (field: 'labels' | 'login' | 'password' | 'type') => {
  if (field === 'labels') {
    errors.labels = validateLabelsInput(labelsInput.value)
  }
  if (field === 'login') {
    errors.login = validateLogin(local.login)
  }
  if (field === 'password') {
    const pwd = local.type === 'Локальная' ? passwordInput.value : null
    errors.password = validatePassword(local.type, pwd)
  }
  if (field === 'type') {
    const pwd = local.type === 'Локальная' ? passwordInput.value : null
    errors.password = validatePassword(local.type, pwd)
  }

  if (validateAll()) {
    const next: Account = {
      ...local,
      labels: parseLabels(labelsInput.value),
      password: local.type === 'LDAP' ? null : passwordInput.value,
    }
    emit('save', next)
  }
}
</script>

<style lang="scss" scoped>
.account-card {
  border-radius: 12px;

  &__row {
    display: grid;
    grid-template-columns: repeat(12, 1fr);
    gap: 16px;
    align-items: end;
  }

  &__field {
    grid-column: span 3;
    display: flex;
    flex-direction: column;
    gap: 6px;

    &--error {
      // Подсветка ошибок по ТЗ для el-input и el-select
      :deep(.el-input__wrapper),
      :deep(.el-select .el-input__wrapper) {
        box-shadow: 0 0 0 1px var(--el-color-danger) inset !important;
      }
    }
  }

  &__label {
    font-weight: 600;
  }

  &__req {
    color: #f56c6c;
    margin-left: 4px;
  }

  &__actions {
    grid-column: span 12;
    display: flex;
    justify-content: flex-end;
  }

  &__error-text {
    color: var(--el-color-danger);
    font-size: 12px;
    margin: 0;
  }

  @media (max-width: 960px) {
    &__field {
      grid-column: span 12;
    }

    &__actions {
      justify-content: stretch;
    }
  }
}
</style>
