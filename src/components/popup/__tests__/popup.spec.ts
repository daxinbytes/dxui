import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { Popup } from '../index'

const mountPopup = (props = {}, slots = { default: '内容' }) =>
  mount(Popup, { props, slots, attachTo: document.body })

describe('Popup', () => {
  it('hidden by default and visible when show', async () => {
    const wrapper = mountPopup()
    expect(wrapper.find('.dx-popup').isVisible()).toBe(false)

    await wrapper.setProps({ show: true })
    expect(wrapper.find('.dx-popup').isVisible()).toBe(true)
    wrapper.unmount()
  })

  it('emits open/close on show toggle', async () => {
    const wrapper = mountPopup()
    await wrapper.setProps({ show: true })
    expect(wrapper.emitted('open')).toHaveLength(1)

    await wrapper.setProps({ show: false })
    expect(wrapper.emitted('close')).toHaveLength(1)
    wrapper.unmount()
  })

  it('emits update:show on overlay click', async () => {
    const wrapper = mountPopup({ show: true })
    const overlay = document.querySelector('.dx-overlay')!
    expect(overlay).toBeTruthy()
    overlay.dispatchEvent(new Event('click'))
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('update:show')?.[0]).toEqual([false])
    expect(wrapper.emitted('click-overlay')).toHaveLength(1)
    wrapper.unmount()
  })

  it('keeps open when closeOnClickOverlay is false', async () => {
    const wrapper = mountPopup({ show: true, closeOnClickOverlay: false })
    const overlay = document.querySelector('.dx-overlay')!
    overlay.dispatchEvent(new Event('click'))
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('update:show')).toBeUndefined()
    wrapper.unmount()
  })

  it('renders without overlay', () => {
    const wrapper = mountPopup({ show: true, overlay: false })
    expect(document.querySelector('.dx-overlay')).toBeNull()
    expect(wrapper.find('.dx-popup').isVisible()).toBe(true)
    wrapper.unmount()
  })

  it('applies position modifier', () => {
    const wrapper = mountPopup({ show: true, position: 'bottom', round: true })
    expect(wrapper.find('.dx-popup').classes()).toContain('dx-popup--bottom')
    expect(wrapper.find('.dx-popup').classes()).toContain('dx-popup--round')
    wrapper.unmount()
  })

  it('teleports to body when teleport prop is set', () => {
    const wrapper = mountPopup({ show: true, teleport: 'body' })
    // 组件本体处不应有弹出层内容
    expect(wrapper.find('.dx-popup').exists()).toBe(false)
    expect(document.querySelectorAll('.dx-popup').length).toBe(1)
    wrapper.unmount()
  })

  it('applies custom z-index to popup and overlay', () => {
    const wrapper = mountPopup({ show: true, zIndex: 3000 })
    expect(wrapper.find('.dx-popup').attributes('style')).toContain('z-index: 3000')
    expect(document.querySelector('.dx-overlay')?.getAttribute('style')).toContain('z-index: 2999')
    wrapper.unmount()
  })
})
