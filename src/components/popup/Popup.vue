<script setup lang="ts">
import { computed, watch } from 'vue'
import { createNamespace } from '../../utils/create'
import Overlay from '../overlay/Overlay.vue'
import { popupEmits, popupProps } from './popup'

defineOptions({ name: 'DxPopup' })

const props = defineProps(popupProps)
const emit = defineEmits(popupEmits)
const { bem } = createNamespace('popup')

watch(
  () => props.show,
  (show) => {
    if (show) {
      emit('open')
    } else {
      emit('close')
    }
  },
)

const transitionName = computed(() =>
  props.position === 'center' ? 'dx-fade' : `dx-popup-slide-${props.position}`,
)

const style = computed(() =>
  props.zIndex != null ? { zIndex: props.zIndex as number | string } : undefined,
)

const overlayZIndex = computed(() =>
  props.zIndex != null ? Number(props.zIndex) - 1 : undefined,
)

const onClickOverlay = () => {
  emit('click-overlay')
  if (props.closeOnClickOverlay) {
    emit('update:show', false)
  }
}
</script>

<template>
  <Teleport to="body" :disabled="!teleport">
    <Overlay v-if="overlay" :show="show" :z-index="overlayZIndex" @click="onClickOverlay" />
    <Transition
      :name="transitionName"
      @after-enter="emit('opened')"
      @after-leave="emit('closed')"
    >
      <div v-show="show" :class="bem('', { round, [position]: true })" :style="style">
        <slot />
      </div>
    </Transition>
  </Teleport>
</template>
