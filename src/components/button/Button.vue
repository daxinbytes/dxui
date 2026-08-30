<script setup lang="ts">
import type { CSSProperties } from 'vue'
import { computed } from 'vue'
import { createNamespace } from '../../utils/create'
import { Icon } from '../icon'
import { buttonEmits, buttonProps } from './button'

defineOptions({ name: 'DxButton' })

const props = defineProps(buttonProps)
const emit = defineEmits(buttonEmits)
const { bem } = createNamespace('button')

const classes = computed(() =>
  bem('', {
    [props.type]: props.type !== 'default',
    [props.size]: props.size !== 'normal',
    plain: props.plain,
    round: props.round,
    block: props.block,
    disabled: props.disabled,
    loading: props.loading,
    gradient: !!props.color && props.color.includes('gradient'),
  }),
)

// color 自定义颜色：默认白字 + 背景；plain 时颜色作为文字色、透明背景
const colorStyle = computed(() => {
  if (!props.color) {
    return undefined
  }
  const style: CSSProperties = {}
  if (props.plain) {
    style.color = props.color
    style.background = 'transparent'
    style.borderColor = props.color
  } else {
    style.color = '#fff'
    style.background = props.color
    if (!props.color.includes('gradient')) {
      style.borderColor = props.color
    }
  }
  return style
})

const onClick = (event: MouseEvent) => {
  if (!props.disabled && !props.loading) {
    emit('click', event)
  }
}
</script>

<template>
  <component
    :is="tag"
    :class="classes"
    :style="colorStyle"
    :type="tag === 'button' ? nativeType : undefined"
    :href="tag === 'a' ? url : undefined"
    :disabled="tag === 'button' && (disabled || loading) ? true : undefined"
    @click="onClick"
  >
    <span v-if="loading" :class="bem('loading')" />
    <Icon
      v-if="!loading && icon && iconPosition === 'left'"
      :name="icon"
      :class="bem('icon')"
    />
    <span v-if="loading && loadingText" :class="bem('text')">{{ loadingText }}</span>
    <span v-else-if="!loading" :class="bem('text')">
      <slot />
    </span>
    <Icon
      v-if="!loading && icon && iconPosition === 'right'"
      :name="icon"
      :class="bem('icon')"
    />
  </component>
</template>
