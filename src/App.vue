<script lang="ts" setup>
import AccountsForm from './components/AccountsForm.vue'
import Notifications from './components/Notifications.vue'
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'
</script>

<template>
  <div class="app-root">
    <Header />

    <main class="content">
      <AccountsForm />
    </main>

    <Notifications />
    <Footer />
  </div>
</template>

<style>
  body { margin: 0;}
  :root {
    --surface: #ffffff;
    --text: #111827;
    --border: #e5e7eb;
    --brand: #2563eb;
  }
  .app-root {
    font-family: Inter, Arial, Helvetica, sans-serif;
    padding: 24px;
    max-width: 900px;
    margin: 0 auto;
    background: var(--surface);
    color: var(--text);
    min-height: 100vh;
  }
  .content { padding-top: 20px }
  @media (max-width: 320px) {
    .app-root { padding: 12px; max-width: 100%; }
    .content { padding-top: 12px }
  }
</style>
