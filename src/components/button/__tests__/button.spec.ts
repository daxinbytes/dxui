import { describe, expect, it } from 'vitest'
import { createApp } from 'vue'
import { mount } from '@vue/test-utils'
import { Button } from '../index'

describe('Button', () => {
  it('renders with default classes', () => {
    const wrapper = mount(Button)
    expect(wrapper.classes()).toContain('dx-button')
    expect(wrapper.classes()).not.toContain('dx-button--primary')
    expect(wrapper.classes()).not.toContain('dx-button--large')
  })

  it('applies type and size modifiers', () => {
    const wrapper = mount(Button, { props: { type: 'primary', size: 'large' } })
    expect(wrapper.classes()).toContain('dx-button--primary')
    expect(wrapper.classes()).toContain('dx-button--large')
  })

  it('applies boolean modifiers', () => {
    const wrapper = mount(Button, {
      props: { plain: true, round: true, block: true, disabled: true },
    })
    expect(wrapper.classes()).toContain('dx-button--plain')
    expect(wrapper.classes()).toContain('dx-button--round')
    expect(wrapper.classes()).toContain('dx-button--block')
    expect(wrapper.classes()).toContain('dx-button--disabled')
    expect(wrapper.attributes('disabled')).toBeDefined()
  })

  it('emits click event', async () => {
    const wrapper = mount(Button)
    await wrapper.trigger('click')
    expect(wrapper.emitted('click')).toHaveLength(1)
  })

  it('does not emit click when disabled', async () => {
    const wrapper = mount(Button, { props: { disabled: true } })
    await wrapper.trigger('click')
    expect(wrapper.emitted('click')).toBeUndefined()
  })

  it('does not emit click when loading', async () => {
    const wrapper = mount(Button, { props: { loading: true } })
    expect(wrapper.find('.dx-button__loading').exists()).toBe(true)
    await wrapper.trigger('click')
    expect(wrapper.emitted('click')).toBeUndefined()
  })

  it('renders slot content', () => {
    const wrapper = mount(Button, { slots: { default: '提交' } })
    expect(wrapper.find('.dx-button__text').text()).toBe('提交')
  })

  it('can be registered via app.use', () => {
    const app = createApp({ render: () => null })
    app.use(Button)
    const components = (app as unknown as { _context: { components: Record<string, unknown> } })
      ._context.components
    expect(components.DxButton).toBeTruthy()
  })
})
