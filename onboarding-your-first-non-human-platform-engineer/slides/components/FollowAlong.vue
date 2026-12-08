<script setup lang="ts">
// A row of QR codes to the docs of a stage. `pages` are keys of ../docs.ts.
// Each code is also a link, for people who have the slides as a PDF.
import { docs } from '../docs'

withDefaults(defineProps<{ pages: string[]; size?: string }>(), { size: '10rem' })
</script>

<template>
  <div class="fa">
    <a v-for="p in pages" :key="p" class="fa__item" :href="docs[p].url" target="_blank">
      <span class="fa__qr" :style="{ width: size, height: size }"><QRCode :data="docs[p].url" dark="#000000" /></span>
      <span class="fa__label">{{ docs[p].label }}</span>
      <span class="fa__from">{{ docs[p].from }}</span>
    </a>
  </div>
</template>

<style scoped>
.fa { display: flex; flex-wrap: wrap; justify-content: center; gap: 1.6rem 3.5rem; }
.fa__item { display: flex; flex-direction: column; align-items: center; text-decoration: none !important; border: none !important; color: var(--p-fg) !important; }
.fa__qr { display: block; padding: 0.35rem; background: #ffffff; border: 1.5px solid var(--p-border); border-radius: 10px; }
.fa__label { margin-top: 0.5rem; font-size: 1.25rem; font-weight: 700; line-height: 1.25; }
.fa__from { font-family: var(--slidev-font-mono); font-size: 0.95rem; color: var(--p-fg-muted); }
</style>
