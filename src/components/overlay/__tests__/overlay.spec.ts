import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { Overlay } from '../index'

describe('Overlay', () => {
  it('hidden by default', () => {
    const wrapper = mount(Overlay)
    expect(wrapper.find('.dx-overlay').isVisible()).toBe(false)
  })

  it('visible when show is true', () => {
    const wrapper = mount(Overlay, { props: { show: true } })
    expect(wrapper.find('.dx-overlay').isVisible()).toBe(true)
  })

  it('applies custom z-index', () => {
    const wrapper = mount(Overlay, { props: { show: true, zIndex: 3000 } })
    expect(wrapper.find('.dx-overlay').attributes('style')).toContain('z-index: 3000')
  })

  it('emits click event', async () => {
    const wrapper = mount(Overlay, { props: { show: true } })
    await wrapper.find('.dx-overlay').trigger('click')
    expect(wrapper.emitted('click')).toHaveLength(1)
  })
})
