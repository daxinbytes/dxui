import { describe, expect, it } from 'vitest'
import { createApp } from 'vue'
import { mount } from '@vue/test-utils'
import { Icon } from '../index'

describe('Icon', () => {
  it('renders svg for a known icon name', () => {
    const wrapper = mount(Icon, { props: { name: 'arrow' } })
    expect(wrapper.classes()).toContain('dx-icon')
    expect(wrapper.find('path').exists()).toBe(true)
  })

  it('renders empty svg for unknown icon name', () => {
    const wrapper = mount(Icon, { props: { name: 'not-exist' } })
    expect(wrapper.find('path').exists()).toBe(false)
  })

  it('applies numeric size as px', () => {
    const wrapper = mount(Icon, { props: { name: 'cross', size: 24 } })
    expect(wrapper.attributes('style')).toContain('width: 24px')
    expect(wrapper.attributes('style')).toContain('height: 24px')
  })

  it('applies string size and color', () => {
    const wrapper = mount(Icon, { props: { name: 'cross', size: '2em', color: 'red' } })
    expect(wrapper.attributes('style')).toContain('width: 2em')
    expect(wrapper.attributes('style')).toContain('color: red')
  })

  it('uses currentColor by default', () => {
    const wrapper = mount(Icon, { props: { name: 'cross' } })
    expect(wrapper.attributes('stroke')).toBe('currentColor')
  })

  it('can be registered via app.use', () => {
    const app = createApp({ render: () => null })
    app.use(Icon)
    const components = (app as unknown as { _context: { components: Record<string, unknown> } })
      ._context.components
    expect(components.DxIcon).toBeTruthy()
  })
})
