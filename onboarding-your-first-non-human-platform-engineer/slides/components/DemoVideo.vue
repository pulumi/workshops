<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

// A full-slide demo video. `global-top.vue` shows it on every slide that sets
// `video: <name>` and `clicks: 1` in its frontmatter. The first click plays it.
// The files are in ../recordings, which Git ignores. Without them, the slide shows its title card.
const props = defineProps({ name: String, active: Boolean })
const emit = defineEmits(['start'])
const files = import.meta.glob('../../recordings/*.mp4', { eager: true, query: '?url', import: 'default' })
const src = files[`../../recordings/${props.name}.mp4`]
const el = ref(null)

// Space (or a click on the video) pauses. The presenter window and the slide
// window both play the video, so they tell each other.
const channel = new BroadcastChannel('demo-video')
function apply(paused, time) {
  if (!el.value) return
  el.value.currentTime = time
  paused ? el.value.pause() : el.value.play().catch(() => {})
}
function toggle() {
  if (!el.value) return
  if (!props.active) return emit('start')
  const paused = !el.value.paused
  apply(paused, el.value.ended ? 0 : el.value.currentTime)
  channel.postMessage({ name: props.name, paused, time: el.value.currentTime })
}
channel.onmessage = ({ data }) => { if (props.active && data.name === props.name) apply(data.paused, data.time) }

function onKey(e) {
  if (!src || !props.active || e.code !== 'Space' || e.target.closest?.('input, textarea, [contenteditable]')) return
  // Slidev would go to the next slide.
  e.preventDefault()
  e.stopImmediatePropagation()
  if (e.type === 'keydown' && !e.repeat) toggle()
}

const sync = () => apply(!props.active, 0)
watch(() => props.active, sync, { flush: 'post' })
onMounted(() => {
  sync()
  for (const t of ['keydown', 'keyup']) window.addEventListener(t, onKey, true)
})
onBeforeUnmount(() => {
  for (const t of ['keydown', 'keyup']) window.removeEventListener(t, onKey, true)
  channel.close()
})
</script>

<template>
  <video v-if="src" ref="el" class="demo-video" :src="src" muted playsinline preload="auto" @click.stop="toggle" />
  <div v-if="src && !active" class="demo-play" aria-hidden="true"><ph-play-fill /></div>
</template>

<style scoped>
.demo-video { position: absolute; inset: 0; z-index: 30; width: 100%; height: 100%; object-fit: contain; background: #1a1230; pointer-events: auto; cursor: pointer; }
.demo-play { position: absolute; left: 50%; bottom: 14%; z-index: 31; transform: translateX(-50%); display: grid; place-items: center; width: 6rem; height: 6rem; border-radius: 50%; background: #5a30c5; color: #fff; font-size: 2.8rem; pointer-events: none; }
</style>
