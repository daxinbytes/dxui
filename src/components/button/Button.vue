<script setup lang="ts">
import { computed } from 'vue'
import { createNamespace } from '../../utils/create'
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
  }),
)

const onClick = (event: MouseEvent) => {
  if (!props.disabled && !props.loading) {
    emit('click', event)
  }
}
</script>

<template>
  <button :class="classes" :type="nativeType" :disabled="disabled || loading" @click="onClick">
    <span v-if="loading" :class="bem('loading')" />
    <span :class="bem('text')">
      <slot />
    </span>
  </button>
</template>
