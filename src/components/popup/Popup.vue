<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { createNamespace } from '../../utils/create'
import { lockPageScroll, unlockPageScroll } from '../../utils/scroll-lock'
import { useGlobalZIndex } from '../../utils/z-index'
import { Icon } from '../icon'
import Overlay from '../overlay/Overlay.vue'
import { popupEmits, popupProps } from './popup'

defineOptions({ name: 'DxPopup' })

const props = defineProps(popupProps)
const emit = defineEmits(popupEmits)
const { bem } = createNamespace('popup')

// open/close 事件只在 show 真实变化时触发（区别于组件挂载时的初始状态）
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

// 懒渲染与显示状态：首次显示前不渲染内容；rendered 先置 true 挂载（隐藏态），
// nextTick 后再置 visible 以触发进入动画
const rendered = ref(!props.lazyRender)
const visible = ref(false)

watch(
  () => props.show,
  (show) => {
    if (show) {
      if (!rendered.value) {
        rendered.value = true
        nextTick(() => {
          visible.value = true
        })
      } else {
        visible.value = true
      }
    } else {
      visible.value = false
    }
  },
  { immediate: true },
)

// z-index：显式传入时用传入值；否则每次显示时从全局计数器递增，保证多弹层层叠正确
const zIndex = ref<number | string | undefined>(props.zIndex)
const overlayZIndex = computed(() =>
  zIndex.value != null ? Number(zIndex.value) - 1 : undefined,
)

const style = computed(() => ({
  zIndex: zIndex.value,
  transitionDuration: props.duration != null ? `${props.duration}s` : undefined,
}))

const overlayStyle = computed(() => ({
  transitionDuration: props.duration != null ? `${props.duration}s` : undefined,
  ...props.overlayStyle,
}))

const transitionName = computed(() =>
  props.position === 'center' ? 'dx-fade' : `dx-popup-slide-${props.position}`,
)

const classes = computed(() =>
  bem('', {
    round: props.round,
    [props.position]: true,
    'safe-area-inset-bottom': props.safeAreaInsetBottom && props.position === 'bottom',
  }),
)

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

/** 统一收口关闭动作：经 before-close 拦截后再提交 update:show */
const requestClose = (action: 'overlay' | 'close-button') => {
  if (!props.beforeClose) {
    emit('update:show', false)
    return
  }
  const result = props.beforeClose(action)
  if (result instanceof Promise) {
    result
      .then((allowed) => {
        if (allowed !== false) {
          emit('update:show', false)
        }
      })
      .catch(() => {})
  } else if (result !== false) {
    emit('update:show', false)
  }
}

const onClickOverlay = () => {
  emit('click-overlay')
  if (props.closeOnClickOverlay) {
    requestClose('overlay')
  }
}

const onClickCloseIcon = () => {
  requestClose('close-button')
}
</script>

<template>
  <Teleport to="body" :disabled="!teleport">
    <Overlay
      v-if="overlay"
      :show="show"
      :z-index="overlayZIndex"
      :duration="duration"
      :lock-scroll="false"
      :custom-style="overlayStyle"
      :custom-class="overlayClass"
      @click="onClickOverlay"
    />
    <Transition
      v-if="rendered"
      :name="transitionName"
      @after-enter="emit('opened')"
      @after-leave="emit('closed')"
    >
      <div
        v-show="visible"
        :class="classes"
        :style="style"
        :role="position === 'center' ? 'dialog' : undefined"
        :aria-modal="position === 'center' ? 'true' : undefined"
      >
        <slot />
        <Icon
          v-if="closeable"
          :name="closeIcon"
          :class="bem('close')"
          @click="onClickCloseIcon"
        />
      </div>
    </Transition>
  </Teleport>
</template>
