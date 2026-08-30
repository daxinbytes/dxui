<script setup lang="ts">
import { computed, provide, toRef } from 'vue'
import { createNamespace } from '../../utils/create'
import { cellGroupProps } from './cell-group'

defineOptions({ name: 'DxCellGroup' })

const props = defineProps(cellGroupProps)
const { bem } = createNamespace('cell-group')

// 向子 Cell 下发分隔线配置
provide('dxCellGroup', { border: toRef(props, 'border') })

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
