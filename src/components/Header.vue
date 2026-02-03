<script lang="ts" setup>
import { computed } from "vue";
import { useUiStore } from "../stores/ui";
import { useI18n } from "vue-i18n";

const ui = useUiStore();
const lang = computed(() => ui.lang);
const { t } = useI18n();

function toggleLang() {
  ui.toggleLang();
}
</script>

<template>
  <header class="header">
    <div class="left">
      <a
        class="logo"
        href="https://saasoft.orgs.biz/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img
          class="logo-img"
          src="https://sun9-69.userapi.com/s/v1/ig2/surbtbt1WsQjhAFD7kxAwG3FD7vV1ZMSxCzAHMXcQsv7ox2SjGUxtOe-qdyr1ibOnkwLxIRDZrzB9ni4-WucucmV.jpg?size=200x200&quality=95&crop=0,0,650,650&ava=1"
          :alt="t('header.logoAlt')"
        />
        <span class="logo-text">{{ t('header.logoText') }}</span>
      </a>
    </div>

    <div class="right">
      <button class="btn lang" @click="toggleLang" :title="t('lang.toggle')">
        <span class="lang-label">{{ lang.toUpperCase() }}</span>
      </button>
    </div>
  </header>
</template>

<style scoped>
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 16px 0px;
  border-bottom: 1px solid var(--border);
  background: var(--surface);
}
.left .logo {
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  color: var(--text);
}
.logo-img {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  object-fit: cover;
}
.logo-text {
  font-weight: 600;
}
.right {
  display: flex;
  align-items: center;
  gap: 8px;
}
.btn {
  background: transparent;
  border: 1px solid var(--border);
  padding: 6px 8px;
  border-radius: 8px;
  cursor: pointer;
  color: var(--text);
  display: inline-flex;
  align-items: center;
}
.lang-label {
  font-weight: 600;
}
@media (max-width: 320px) {
  .header-bar {
    padding: 10px 12px;
    gap: 8px;
  }
  .logo-img {
    width: 32px;
    height: 32px;
  }
  .logo-text {
    display: none;
  }
  .btn {
    padding: 4px 6px;
    font-size: 13px;
  }
}
</style>
