<script setup lang="ts">
// Компонент футера
</script>

<template>
  <footer class="footer">
    <a
      class="dev-link"
      href="https://alexey-chernov.netlify.app/"
      target="_blank"
      rel="noopener noreferrer"
    >
      <span class="dev-avatar">
        <img
          src="https://alexey-chernov.netlify.app/assets/avatar-78ZQqUhJ.webp"
          :alt="$t('footer.avatarAlt')"
        />
      </span>
      <span class="dev-text">{{ $t('footer.devText') }}</span>
    </a>
  </footer>
</template>

<style scoped>
.footer {
  display: flex;
  justify-content: center;
  padding: 18px 0;
  margin-top: 28px;
  position: fixed;
  bottom: 0;
  background-color: white;
  right: 0;
  left: 0;
}
.dev-link {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  color: var(--text);
}
.dev-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgb(23, 23, 23);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.dev-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.dev-text {
  font-weight: 600;
}
@media (max-width: 320px) {
  .site-footer {
    padding: 12px 0;
    margin-top: 18px;
  }
  .dev-avatar {
    width: 32px;
    height: 32px;
  }
  .dev-text {
    font-size: 13px;
  }
}
</style>
