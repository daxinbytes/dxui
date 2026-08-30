<script setup lang="ts">
import { computed } from 'vue'
import { createNamespace } from '../../utils/create'
import { overlayEmits, overlayProps } from './overlay'

defineOptions({ name: 'DxOverlay' })

const props = defineProps(overlayProps)
const emit = defineEmits(overlayEmits)
const { bem } = createNamespace('overlay')

const style = computed(() => ({
  zIndex: props.zIndex,
  ...props.customStyle,
}))

const onClick = (event: MouseEvent) => {
  emit('click', event)
}
</script>

<template>
  <Transition name="dx-fade">
    <div v-show="show" :class="bem()" :style="style" @click="onClick" />
  </Transition>
</template>
