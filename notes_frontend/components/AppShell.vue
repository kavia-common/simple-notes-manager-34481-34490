<template>
  <div class="app-shell">
    <header class="ocean-header header">
      <button class="sidebar-toggle" @click="sidebarOpen = !sidebarOpen" aria-label="Toggle sidebar" aria-expanded="sidebarOpen">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
      </button>
      <NuxtLink to="/" class="brand">
        <span class="logo">📝</span>
        <span class="title">Ocean Notes</span>
      </NuxtLink>
      <div class="header-actions">
        <NuxtLink to="/notes/new" class="btn" aria-label="Create Note">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 5v14M5 12h14" stroke="white" stroke-width="2" stroke-linecap="round"/>
          </svg>
          New Note
        </NuxtLink>
      </div>
    </header>

    <div class="main">
      <aside class="sidebar surface-card" :class="{ open: sidebarOpen }">
        <slot name="sidebar" />
      </aside>
      <section class="content">
        <slot />
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';

const sidebarOpen = ref(false);
onMounted(() => {
  const mq = window.matchMedia('(min-width: 900px)');
  sidebarOpen.value = mq.matches;
});
</script>

<style scoped>
@import '~/assets/css/theme.css';

.app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.header {
  position: sticky;
  top: 0;
  z-index: 10;
  padding: 12px 16px;
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 12px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--color-text);
  text-decoration: none;
  font-weight: 700;
}

.logo {
  font-size: 18px;
}

.title {
  letter-spacing: 0.2px;
}

.header-actions {
  display: flex;
  gap: 8px;
}

.sidebar-toggle {
  border: 1px solid rgba(17,24,39,0.12);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  width: 38px;
  height: 38px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow-sm);
  color: var(--color-text);
}

.main {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
  padding: 16px;
}

.sidebar {
  position: sticky;
  top: 64px;
  height: fit-content;
  padding: 12px;
  transform: translateY(0);
  display: none;
}

.sidebar.open {
  display: block;
}

.content {
  min-height: 60vh;
}

@media (min-width: 900px) {
  .main {
    grid-template-columns: 280px 1fr;
    align-items: start;
  }
  .sidebar {
    display: block;
  }
  .sidebar-toggle {
    display: none;
  }
}
</style>
