<script setup lang="ts">
import type { CSSProperties } from 'vue'
import { computed } from 'vue'
import { createNamespace } from '../../utils/create'
import { icons } from './icons'

defineOptions({ name: 'DxIcon' })

const props = withDefaults(
  defineProps<{
    /** 图标名 */
    name: string
    /** 图标大小，如 20、'20px'、'2em' */
    size?: number | string
    /** 图标颜色，默认继承文字色（currentColor） */
    color?: string
  }>(),
  {
    size: undefined,
    color: undefined,
  },
)
const { bem } = createNamespace('icon')

const inner = computed(() => icons[props.name as keyof typeof icons] ?? '')

const style = computed(() => {
  const s: CSSProperties = {}
  if (props.size != null) {
    s.width = typeof props.size === 'number' ? `${props.size}px` : props.size
    s.height = s.width
  }
  if (props.color) {
    s.color = props.color
  }
  return s
})
</script>

<template>
  <svg
    :class="bem()"
    :style="style"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    v-html="inner"
  />
</template>
