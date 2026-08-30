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

  it('applies custom color as background with white text', () => {
    const wrapper = mount(Button, { props: { color: '#f80' } })
    expect(wrapper.attributes('style')).toContain('background: rgb(255, 136, 0)')
    expect(wrapper.attributes('style')).toContain('color: rgb(255, 255, 255)')
  })

  it('applies gradient color', () => {
    const wrapper = mount(Button, {
      props: { color: 'linear-gradient(to right, #ff6034, #ee0a24)' },
    })
    expect(wrapper.attributes('style')).toContain(
      'background: linear-gradient(to right, #ff6034, #ee0a24)',
    )
    expect(wrapper.classes()).toContain('dx-button--gradient')
  })

  it('applies custom color as text color when plain', () => {
    const wrapper = mount(Button, { props: { color: '#f80', plain: true } })
    expect(wrapper.attributes('style')).toContain('color: rgb(255, 136, 0)')
    expect(wrapper.attributes('style')).toContain('background: transparent')
  })

  it('shows loading text while loading', () => {
    const wrapper = mount(Button, {
      props: { loading: true, loadingText: '加载中...' },
      slots: { default: '提交' },
    })
    expect(wrapper.find('.dx-button__text').text()).toBe('加载中...')
  })

  it('renders left icon by default', () => {
    const wrapper = mount(Button, { props: { icon: 'plus' } })
    const children = wrapper.element.children
    expect(children[0].classList.contains('dx-icon')).toBe(true)
    expect(wrapper.findAll('.dx-icon')).toHaveLength(1)
  })

  it('renders right icon when iconPosition is right', () => {
    const wrapper = mount(Button, { props: { icon: 'plus', iconPosition: 'right' } })
    const children = wrapper.element.children
    expect(children[children.length - 1].classList.contains('dx-icon')).toBe(true)
  })

  it('hides icon while loading', () => {
    const wrapper = mount(Button, { props: { icon: 'plus', loading: true } })
    expect(wrapper.findAll('.dx-icon')).toHaveLength(0)
  })

  it('renders as anchor with url when tag is a', () => {
    const wrapper = mount(Button, { props: { tag: 'a', url: 'https://example.com' } })
    expect(wrapper.element.tagName).toBe('A')
    expect(wrapper.attributes('href')).toBe('https://example.com')
  })
})
