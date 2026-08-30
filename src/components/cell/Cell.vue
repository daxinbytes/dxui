<script setup lang="ts">
import { computed, inject, unref } from 'vue'
import { createNamespace } from '../../utils/create'
import { Icon } from '../icon'
import { cellEmits, cellProps } from './cell'

defineOptions({ name: 'DxCell' })

const props = defineProps(cellProps)
const emit = defineEmits(cellEmits)
const { bem } = createNamespace('cell')

// CellGroup 下发的 border 配置；脱离分组时默认显示分隔线
const group = inject<{ border: boolean } | null>('dxCellGroup', null)

const arrowName = computed(() =>
  props.arrowDirection === 'right' ? 'arrow' : `arrow-${props.arrowDirection}`,
)

const classes = computed(() =>
  bem('', {
    large: props.size === 'large',
    center: props.center,
    link: props.isLink,
    required: props.required,
    // 未显式设置 border 时跟随分组，分组默认开启分隔线
    borderless: (props.border ?? unref(group?.border) ?? true) === false,
  }),
)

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
      <Icon v-if="isLink" :name="arrowName" :class="bem('arrow')" />
    </slot>
  </div>
</template>
