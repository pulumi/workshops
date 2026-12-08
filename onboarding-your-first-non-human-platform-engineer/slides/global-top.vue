<script setup>
import { computed, unref } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'

// Corner stage strip. Hidden on the slides that own the whole canvas: the cover,
// the end, and the slides that render the big strip themselves (the agenda slide,
// detected by its routeAlias, and the stage dividers, which set `divider: true`).
//
// In export (print mode) every slide renders at once and useNav() is stuck at 1.
// The context's own $nav is fixed to the slide being printed, so it comes first.
const nav = useNav()
let ctx = null
try { ctx = useSlideContext() } catch { ctx = null }

const page = computed(() => unref(unref(ctx?.$nav)?.currentSlideNo) || nav.currentSlideNo?.value || 1)
// Frontmatter by page number from the slide list; the slide context's own
// $frontmatter does not carry routeAlias.
const fm = computed(() => nav.slides?.value?.[page.value - 1]?.meta?.slide?.frontmatter ?? {})

const hidden = computed(() => {
  const f = fm.value
  return f.routeAlias === 'stage-map' || f.divider === true || ['cover', 'end'].includes(f.layout) || f.bleed === true || !!f.video
})

// `video: <name>` in a slide's frontmatter: the demo video fills the slide, and the first click plays it.
const video = computed(() => (nav.isPrintMode.value ? null : fm.value.video))
</script>

<template>
  <div v-if="!hidden" class="stage-corner">
    <StageMap size="sm" :page="page" />
  </div>
  <!-- `speaker: lizzie` in a slide's frontmatter: the slide is Lizzie's. -->
  <div v-if="fm.speaker === 'lizzie'" class="bookmark">
    <span class="bookmark__face" style="background-image: url(/img/lizzie-siegle.jpg)" />
    <span>Lizzie</span>
  </div>
  <DemoVideo v-if="video" :key="video" :name="video" :active="nav.clicks.value > 0" @start="nav.next()" />
  <!-- The theme's own page number reads "1 / N" on every page of the PDF, so style.css hides it. -->
  <PartnerLogos v-if="!fm.video" />
  <span v-if="!fm.video" class="page-no">{{ page }} / {{ nav.total.value }}</span>
</template>

<style scoped>
.stage-corner {
  position: absolute;
  top: 1.1rem;
  right: 1.6rem;
  z-index: 20;
  opacity: 0.75;
  transition: opacity .2s;
}
.bookmark {
  position: absolute;
  top: 0;
  right: 13rem;
  z-index: 20;
  width: 5.6rem;
  padding: 0.7rem 0 1.3rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.2rem;
  background: #5a30c5;
  color: #fff;
  font-size: 1.05rem;
  font-weight: 700;
  clip-path: polygon(0 0, 100% 0, 100% 100%, 50% calc(100% - 1rem), 0 100%);
}
.bookmark__face { width: 2.8rem; height: 2.8rem; border-radius: 50%; border: 2px solid #fff; background-size: 230%; background-position: 50% 8%; }
.page-no {
  position: absolute;
  left: 3.5rem;
  bottom: 1.6rem;
  z-index: 20;
  font-size: 0.8rem;
  color: var(--p-fg-muted);
  font-variant-numeric: tabular-nums;
}
.stage-corner:hover { opacity: 1; }
</style>
