<script setup lang="ts">
import { computed } from 'vue'
import { createNamespace } from '../../utils/create'
import { cellEmits, cellProps } from './cell'

defineOptions({ name: 'DxCell' })

const props = defineProps(cellProps)
const emit = defineEmits(cellEmits)
const { bem } = createNamespace('cell')

const classes = computed(() => bem('', { center: props.center, link: props.isLink }))

const onClick = (event: MouseEvent) => {
  emit('click', event)
}
</script>

<template>
  <div :class="classes" @click="onClick">
    <slot name="icon" />
    <div :class="bem('wrapper')">
      <div :class="bem('title')">
        <slot name="title">{{ title }}</slot>
        <div v-if="label || $slots.label" :class="bem('label')">
          <slot name="label">{{ label }}</slot>
        </div>
      </div>
      <div :class="bem('value')">
        <slot>{{ value }}</slot>
      </div>
    </div>
    <slot name="right-icon">
      <span v-if="isLink" :class="bem('arrow')" />
    </slot>
  </div>
</template>
