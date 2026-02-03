<script lang="ts" setup>
import { computed } from "vue";
import { useNotificationsStore } from "../stores/notifications";
import { useI18n } from "vue-i18n";
import {
  CheckIcon,
  XCircleIcon,
  InformationCircleIcon,
} from "@heroicons/vue/24/outline";

// Компонент для отображения уведомлений
const store = useNotificationsStore();
const items = computed(() => store.items);
const { t } = useI18n();

function close(id: string) {
  store.remove(id);
}
</script>

<template>
  <div class="notifications-wrapper">
    <transition-group name="notif" tag="div">
      <div v-for="n in items" :key="n.id" class="notif" :class="n.type">
        <div class="left">
          <span class="icon">
            <CheckIcon v-if="n.type === 'success'" class="icon-svg" />
            <XCircleIcon v-else-if="n.type === 'error'" class="icon-svg" />
            <InformationCircleIcon v-else class="icon-svg" />
          </span>
          <div class="msg">{{ n.message }}</div>
        </div>
        <button class="close" @click="close(n.id)" :aria-label="t('aria.close')">×</button>
      </div>
    </transition-group>
  </div>
</template>

<style scoped>
.notifications-wrapper {
  position: fixed;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1000;
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: center;
  min-width: 220px;
  max-width: 90%;
  pointer-events: none; /* allow clicks through empty areas */
}
.notif {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px;
  border-radius: 8px;
  color: #fff;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
  pointer-events: auto; /* enable clicking the close button */
  min-width: 240px;
  max-width: 560px;
}
.notif .left {
  display: flex;
  align-items: center;
  gap: 12px;
}
.notif .icon {
  display: inline-flex;
  width: 20px;
  height: 20px;
  align-items: center;
  justify-content: center;
}
.notif .msg {
  line-height: 1.2;
}
.icon-svg {
  width: 20px;
  height: 20px;
}
.icon-svg {
  stroke: currentColor;
  fill: none;
}
.notif.success {
  background: #28a745;
}
.notif.error {
  background: #dc3545;
}
.notif.info {
  background: #017bff;
}
.notif .close {
  background: transparent;
  border: none;
  color: inherit;
  font-size: 16px;
  cursor: pointer;
}
.notif-enter-from,
.notif-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
.notif-enter-active,
.notif-leave-active {
  transition: all 200ms ease;
}
</style>
