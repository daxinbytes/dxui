<script setup lang="ts">
import { computed } from 'vue'
import { createNamespace } from '../../utils/create'
import { cellGroupProps } from './cell-group'

defineOptions({ name: 'DxCellGroup' })

const props = defineProps(cellGroupProps)
const { bem } = createNamespace('cell-group')

const classes = computed(() => bem('', { inset: props.inset }))
</script>

<template>
  <div :class="classes">
    <div v-if="title || $slots.title" :class="bem('title')">
      <slot name="title">{{ title }}</slot>
    </div>
    <slot />
  </div>
</template>
