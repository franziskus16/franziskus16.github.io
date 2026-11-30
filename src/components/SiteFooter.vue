<script setup lang="ts">
import { profile } from "../data/content";
</script>

<template>
  <footer class="footer">
    <div class="page footer__inner">
      <span>{{ profile.name }} · {{ profile.location }}</span>
      <span>Built with Vue 3 and TypeScript · <a href="https://github.com/franziskus16/franziskus16.github.io">Source</a></span>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  border-top: 1px solid var(--line);
}

.footer__inner {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px;
  padding-block: 28px;
  font-size: 14px;
  color: var(--subtle);
}

.footer a {
  color: var(--subtle);
}
</style>
