import { describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import { mount } from '@vue/test-utils'
import { Popup } from '../index'

// 使用真实 Transition（VTU 默认 stub 会让 v-show/v-if 动画语义失真）。
// jsdom 不支持 CSS 过渡，enter/leave 不会结束：显示路径可断言 isVisible，
// 隐藏路径（leave 进行中）只断言事件。
const mountPopup = async (props = {}, slots = { default: '内容' }) => {
  const wrapper = mount(Popup, {
    props,
    slots,
    attachTo: document.body,
    global: { stubs: { transition: false } },
  })
  await nextTick()
  await nextTick()
  return wrapper
}

describe('Popup', () => {
  it('does not render content before first show (lazyRender)', () => {
    const wrapper = mount(Popup, {
      global: { stubs: { transition: false } },
    })
    expect(wrapper.find('.dx-popup').exists()).toBe(false)
    wrapper.unmount()
  })

  it('renders and visible after show', async () => {
    const wrapper = await mountPopup()
    expect(wrapper.find('.dx-popup').exists()).toBe(false)

    await wrapper.setProps({ show: true })
    await nextTick()
    await nextTick()
    expect(wrapper.find('.dx-popup').isVisible()).toBe(true)
    wrapper.unmount()
  })

  it('emits open/close on show toggle', async () => {
    const wrapper = await mountPopup()
    await wrapper.setProps({ show: true })
    expect(wrapper.emitted('open')).toHaveLength(1)

    await wrapper.setProps({ show: false })
    expect(wrapper.emitted('close')).toHaveLength(1)
    wrapper.unmount()
  })

  it('does not emit close on initial mount with show=false', async () => {
    const wrapper = await mountPopup()
    expect(wrapper.emitted('close')).toBeUndefined()
    wrapper.unmount()
  })

  it('emits update:show on overlay click', async () => {
    const wrapper = await mountPopup({ show: true })
    const overlay = document.querySelector('.dx-overlay')!
    expect(overlay).toBeTruthy()
    overlay.dispatchEvent(new Event('click'))
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('update:show')?.[0]).toEqual([false])
    expect(wrapper.emitted('click-overlay')).toHaveLength(1)
    wrapper.unmount()
  })

  it('keeps open when closeOnClickOverlay is false', async () => {
    const wrapper = await mountPopup({ show: true, closeOnClickOverlay: false })
    const overlay = document.querySelector('.dx-overlay')!
    overlay.dispatchEvent(new Event('click'))
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('update:show')).toBeUndefined()
    wrapper.unmount()
  })

  it('before-close returning false blocks closing', async () => {
    const wrapper = await mountPopup({
      show: true,
      beforeClose: () => false,
    })
    document.querySelector('.dx-overlay')!.dispatchEvent(new Event('click'))
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('update:show')).toBeUndefined()
    expect(wrapper.emitted('click-overlay')).toHaveLength(1)
    wrapper.unmount()
  })

  it('before-close returning true allows closing', async () => {
    const wrapper = await mountPopup({
      show: true,
      beforeClose: () => true,
    })
    document.querySelector('.dx-overlay')!.dispatchEvent(new Event('click'))
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('update:show')?.[0]).toEqual([false])
    wrapper.unmount()
  })

  it('before-close resolving false (async) blocks closing', async () => {
    const wrapper = await mountPopup({
      show: true,
      beforeClose: () => Promise.resolve(false),
    })
    document.querySelector('.dx-overlay')!.dispatchEvent(new Event('click'))
    await Promise.resolve()
    await nextTick()
    expect(wrapper.emitted('update:show')).toBeUndefined()
    wrapper.unmount()
  })

  it('renders without overlay', async () => {
    const wrapper = await mountPopup({ show: true, overlay: false })
    expect(document.querySelector('.dx-overlay')).toBeNull()
    expect(wrapper.find('.dx-popup').isVisible()).toBe(true)
    wrapper.unmount()
  })

  it('applies position and round modifiers', async () => {
    const wrapper = await mountPopup({ show: true, position: 'bottom', round: true })
    expect(wrapper.find('.dx-popup').classes()).toContain('dx-popup--bottom')
    expect(wrapper.find('.dx-popup').classes()).toContain('dx-popup--round')
    wrapper.unmount()
  })

  it('renders close icon when closeable and emits update:show on click', async () => {
    const wrapper = await mountPopup({ show: true, closeable: true })
    expect(wrapper.find('.dx-popup__close').exists()).toBe(true)
    await wrapper.find('.dx-popup__close').trigger('click')
    expect(wrapper.emitted('update:show')?.[0]).toEqual([false])
    wrapper.unmount()
  })

  it('teleports to body when teleport prop is set', async () => {
    const wrapper = await mountPopup({ show: true, teleport: 'body' })
    // 组件本体处不应有弹出层内容
    expect(wrapper.find('.dx-popup').exists()).toBe(false)
    expect(document.querySelectorAll('.dx-popup').length).toBe(1)
    wrapper.unmount()
  })

  it('applies custom z-index to popup and overlay', async () => {
    const wrapper = await mountPopup({ show: true, zIndex: 3000 })
    expect(wrapper.find('.dx-popup').attributes('style')).toContain('z-index: 3000')
    expect(document.querySelector('.dx-overlay')?.getAttribute('style')).toContain('z-index: 2999')
    wrapper.unmount()
  })

  it('locks body scroll while shown and unlocks on hide', async () => {
    const wrapper = await mountPopup({ show: true })
    expect(document.body.style.overflow).toBe('hidden')

    await wrapper.setProps({ show: false })
    expect(document.body.style.overflow).toBe('')
    wrapper.unmount()
  })

  it('keeps scroll locked while any stacked popup is shown', async () => {
    const first = await mountPopup({ show: true })
    const second = await mountPopup({ show: true })

    // 第一个关闭时第二个仍在，滚动应保持锁定
    await first.setProps({ show: false })
    expect(document.body.style.overflow).toBe('hidden')

    await second.setProps({ show: false })
    expect(document.body.style.overflow).toBe('')

    first.unmount()
    second.unmount()
  })

  it('unlocks scroll on unmount while shown', async () => {
    const wrapper = await mountPopup({ show: true })
    expect(document.body.style.overflow).toBe('hidden')

    wrapper.unmount()
    await nextTick()
    expect(document.body.style.overflow).toBe('')
  })

  it('does not lock scroll when lockScroll is false', async () => {
    const wrapper = await mountPopup({ show: true, lockScroll: false })
    expect(document.body.style.overflow).not.toBe('hidden')
    wrapper.unmount()
  })

  it('increases z-index globally for stacked popups', async () => {
    const first = await mountPopup({ show: true })
    const second = await mountPopup({ show: true })

    const firstZ = Number(first.find('.dx-popup').attributes('style')?.match(/z-index: (\d+)/)?.[1])
    const secondZ = Number(
      second.find('.dx-popup').attributes('style')?.match(/z-index: (\d+)/)?.[1],
    )
    expect(secondZ).toBeGreaterThan(firstZ)

    first.unmount()
    second.unmount()
  })
})
