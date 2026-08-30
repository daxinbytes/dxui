<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { createNamespace } from '../../utils/create'
import { lockPageScroll, unlockPageScroll } from '../../utils/scroll-lock'
import { useGlobalZIndex } from '../../utils/z-index'
import { overlayEmits, overlayProps } from './overlay'

defineOptions({ name: 'DxOverlay' })

const props = defineProps(overlayProps)
const emit = defineEmits(overlayEmits)
const { bem } = createNamespace('overlay')

// 显式传入时使用传入值；否则显示时从全局计数器取值（保证多遮罩层叠正确）
const zIndex = ref<number | string | undefined>(props.zIndex)

const style = computed(() => ({
  zIndex: zIndex.value,
  transitionDuration: props.duration != null ? `${props.duration}s` : undefined,
  ...props.customStyle,
}))

const lockedBySelf = ref(false)

watch(
  () => props.show,
  (show) => {
    if (show) {
      if (props.zIndex == null) {
        zIndex.value = useGlobalZIndex()
      }
      if (props.lockScroll && !lockedBySelf.value) {
        lockPageScroll()
        lockedBySelf.value = true
      }
    } else if (lockedBySelf.value) {
      unlockPageScroll()
      lockedBySelf.value = false
    }
  },
  { immediate: true },
)

onBeforeUnmount(() => {
  if (lockedBySelf.value) {
    unlockPageScroll()
    lockedBySelf.value = false
  }
})

const onClick = (event: MouseEvent) => {
  emit('click', event)
}
</script>

<template>
  <Transition name="dx-fade">
    <div v-show="show" :class="[bem(), customClass]" :style="style" @click="onClick" />
  </Transition>
</template>
