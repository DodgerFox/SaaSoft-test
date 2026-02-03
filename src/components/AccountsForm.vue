<script lang="ts" setup>
import { reactive, computed } from "vue";
import { useI18n } from "vue-i18n";
import { useAccountsStore, Account, Label } from "../stores/accounts";
import { useNotificationsStore } from "../stores/notifications";
import { PlusIcon, TrashIcon } from "@heroicons/vue/24/outline";

const store = useAccountsStore();
const notifications = useNotificationsStore();

// Локальная карта ошибок: { [id]: { login?: string, password?: string, labels?: string } }
type ErrorsMap = Record<
  string,
  { login?: string; password?: string; labels?: string }
>;

const errors = reactive<ErrorsMap>({});
const { t } = useI18n();

function labelsToInput(labels: Label[]) {
  return labels.map((l) => l.text).join("; ");
}

function inputToLabels(raw: string): Label[] {
  if (!raw) return [];
  return raw
    .split(";")
    .map((s) => s.trim())
    .filter((s) => s.length > 0)
    .map((text) => ({ text }));
}

function add() {
  const a = store.addAccount();
  // инициализируем запись ошибок для нового аккаунта
  errors[a.id] = {};
  notifications.push({ type: "success", message: t("notifications.added") });
}

function remove(id: string) {
  store.deleteAccount(id);
  delete errors[id];
  notifications.push({ type: "info", message: t("notifications.deleted") });
}

function validateAndSave(account: Account) {
  const e: { login?: string; password?: string; labels?: string } = {};
  // валидация меток: каждая метка не более 50 символов
  const rawLabels = labelsToInput(account.labels);
  if (rawLabels.length > 0) {
    const arr = inputToLabels(rawLabels);
    for (const l of arr) {
      if (l.text.length > 50) {
        e.labels = t("errors.labelTooLong");
        break;
      }
    }
  }

  if (!account.login || account.login.trim().length === 0) {
    e.login = t("errors.loginRequired");
  } else if (account.login.length > 100) {
    e.login = t("errors.loginMax");
  }

  if (account.type === "Local") {
    if (!account.password || account.password === "") {
      e.password = t("errors.passwordRequired");
    } else if (account.password.length > 100) {
      e.password = t("errors.passwordMax");
    }
  }

  errors[account.id] = e;
  const hasError = Object.keys(e).length > 0;
  if (!hasError) {
      // для LDAP пароля нет — приводим к null
    const toSave: Account = {
      ...account,
      labels: account.labels.map((l) => ({ text: l.text })),
      password: account.type === "LDAP" ? null : account.password,
    };
    store.updateAccount(toSave);
    // уведомляем об успешном сохранении
    notifications.push({ type: "success", message: t("notifications.saved") });
  }
}

const accounts = computed(() => store.accounts);
</script>

<template>
  <section class="accounts-form">
    <div class="header">
      <h2>{{ t("header.title") }}</h2>
      <button
        class="add-btn"
        type="button"
        @click="add"
        :aria-label="t('aria.add')"
      >
        <PlusIcon class="btn-icon" />
      </button>
    </div>

    <div class="hint">{{ t("hint") }}</div>

    <div class="list">
      <div class="row labels" v-if="accounts.length === 0">
        {{ t('empty') }}
      </div>
      <div class="row header-row">
        <div class="col label-col">{{ t("columns.labels") }}</div>
        <div class="col type-col">{{ t("columns.type") }}</div>
        <div class="col login-col">{{ t("columns.login") }}</div>
        <div class="col pass-col">{{ t("columns.password") }}</div>
        <div class="col actions-col"></div>
      </div>

      <div class="row item-row" v-for="acc in accounts" :key="acc.id">
        <div class="col label-col">
          <input
            :class="{ invalid: errors[acc.id]?.labels }"
            type="text"
            :value="labelsToInput(acc.labels)"
            @blur="
              (e) => {
                acc.labels = inputToLabels(
                  (e.target as HTMLInputElement).value,
                );
                validateAndSave(acc);
              }
            "
            maxlength="250"
            :placeholder="t('placeholders.labels')"
          />
        </div>

        <div class="col type-col">
          <select v-model="acc.type" @change="() => validateAndSave(acc)">
            <option value="Local">{{ t("types.local") }}</option>
            <option value="LDAP">{{ t("types.ldap") }}</option>
          </select>
        </div>

        <div class="col login-col">
          <input
            :class="{ invalid: errors[acc.id]?.login }"
            type="text"
            v-model="acc.login"
            @blur="() => validateAndSave(acc)"
            maxlength="100"
            :placeholder="t('placeholders.login')"
          />
        </div>

        <div class="col pass-col">
          <input
            v-if="acc.type === 'Local'"
            :class="{ invalid: errors[acc.id]?.password }"
            type="password"
            v-model="acc.password"
            @blur="() => validateAndSave(acc)"
            maxlength="100"
            :placeholder="t('placeholders.password')"
          />
          <div v-else class="na">{{ t('na') }}</div>
        </div>

        <div class="col actions-col">
          <button
            class="del-btn"
            type="button"
            @click="remove(acc.id)"
            :aria-label="t('aria.delete')"
          >
            <TrashIcon class="btn-icon" />
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
h2 {
  margin: 0;
}
.add-btn {
  padding: 8px 12px;
  font-size: 16px;
  cursor: pointer;
  background: var(--brand);
  color: white;
  border: none;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border-radius: 8px;
}
.add-btn .btn-icon {
  stroke: white;
}
.add-btn svg {
  display: block;
}
.btn-icon {
  width: 18px;
  height: 18px;
  display: inline-block;
  stroke: currentColor;
  fill: none;
}
.hint {
  margin: 12px 0;
  background: #f4f7fb;
  padding: 10px;
  border-radius: 6px;
  color: #333;
}
.list {
  margin-top: 8px;
}
.row {
  display: flex;
  gap: 12px;
  align-items: center;
  padding: 8px 0;
}
.header-row {
  font-weight: 600;
  color: #666;
  border-bottom: 1px solid #eee;
  padding-bottom: 12px;
}
.item-row {
  border-bottom: 1px solid #f0f0f0;
}
.col {
  display: flex;
  align-items: center;
}
.label-col {
  flex: 2;
}
.type-col {
  flex: 1;
}
.login-col {
  flex: 2;
}
.pass-col {
  flex: 1;
}
.actions-col {
  width: 48px;
}
input[type="text"],
input[type="password"],
select {
  width: 100%;
  padding: 8px;
  border: 1px solid #cfd8e3;
  border-radius: 6px;
}
input.invalid,
select.invalid {
  border-color: #d9534f;
}
.del-btn {
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 6px;
  border-radius: 6px;
}
.del-btn svg {
  display: block;
}
.btn-icon {
  width: 18px;
  height: 18px;
  display: inline-block;
  stroke: currentColor;
  fill: none;
}
.na {
  color: #999;
  font-style: italic;
}
.row.labels {
  padding: 18px 0;
  color: #666;
}
@media (max-width: 320px) {
  .header {
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
  }
  .header h2 {
    font-size: 18px;
  }
  .add-btn {
    align-self: flex-start;
    padding: 6px 10px;
    font-size: 14px;
  }
  .hint {
    font-size: 13px;
    padding: 8px;
  }
  .row.header-row {
    display: none;
  } /* hide header labels to save space */
  .row.item-row {
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
    padding: 10px 0;
  }
  .col {
    width: 100%;
  }
  .actions-col {
    width: auto;
    display: flex;
    justify-content: flex-end;
  }
  .label-col input {
    font-size: 14px;
  }
  .login-col input,
  .pass-col input,
  select {
    font-size: 14px;
  }
  .list {
    margin-top: 6px;
  }
}
</style>
