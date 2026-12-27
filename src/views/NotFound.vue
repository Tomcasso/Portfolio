<template>
  <div class="page">
    <main class="page-main not-found-main">
      <p class="not-found-text">页面未找到</p>
      <router-link class="not-found-link" to="/portfolio">返回作品集</router-link>
    </main>
  </div>
</template>

<style scoped>
.not-found-main {
  padding: var(--portfolio-padding-top) var(--page-padding-x);
}

.not-found-text {
  color: var(--color-text);
  font-size: clamp(18px, 2vw, 24px);
  margin-bottom: 16px;
}

.not-found-link {
  color: var(--color-title);
  text-decoration: underline;
  cursor: pointer;
}
</style>
