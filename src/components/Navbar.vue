<script setup>
/**
 * 导航项配置。后续增加页面时，只需在这里追加一项。
 */
const navItems = [
  { label: '首页', to: '/home' },
  { label: '作品集', to: '/portfolio' }
]
</script>

<template>
  <header class="navbar">
    <nav class="navbar-nav" aria-label="网站导航">
      <router-link
        v-for="item in navItems"
        :key="item.to"
        :to="item.to"
        class="navbar-link"
      >
        {{ item.label }}
      </router-link>
    </nav>
  </header>
</template>

<style scoped>
.navbar {
  width: 100%;
  height: var(--navbar-height);
  background: var(--color-navbar);
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding-right: var(--navbar-padding-right);
}

.navbar-nav {
  display: flex;
  align-items: center;
  gap: var(--navbar-link-gap);
}

.navbar-link {
  color: var(--color-nav-text);
  font-size: var(--navbar-font-size);
  font-weight: 700;
  line-height: 1;
  cursor: pointer;
}

.navbar-link.router-link-active {
  color: var(--color-nav-text);
}
</style>
