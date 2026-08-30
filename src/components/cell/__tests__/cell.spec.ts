import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { icons } from '../../icon'
import { Cell } from '../index'

describe('Cell', () => {
  it('renders title and value from props', () => {
    const wrapper = mount(Cell, { props: { title: '标题', value: '内容' } })
    expect(wrapper.find('.dx-cell__title').text()).toContain('标题')
    expect(wrapper.find('.dx-cell__value').text()).toBe('内容')
  })

  it('renders label', () => {
    const wrapper = mount(Cell, { props: { title: '标题', label: '描述信息' } })
    expect(wrapper.find('.dx-cell__label').text()).toBe('描述信息')
  })

  it('supports slots overriding title and value', () => {
    const wrapper = mount(Cell, {
      props: { title: '默认标题' },
      slots: { title: '自定义标题', default: '自定义内容' },
    })
    expect(wrapper.find('.dx-cell__title').text()).toContain('自定义标题')
    expect(wrapper.find('.dx-cell__value').text()).toBe('自定义内容')
  })

  it('shows arrow when isLink', () => {
    const wrapper = mount(Cell, { props: { title: '标题', isLink: true } })
    expect(wrapper.find('.dx-cell__arrow').exists()).toBe(true)
    expect(wrapper.classes()).toContain('dx-cell--link')
  })

  it('emits click event', async () => {
    const wrapper = mount(Cell, { props: { title: '标题' } })
    await wrapper.trigger('click')
    expect(wrapper.emitted('click')).toHaveLength(1)
  })

  it('applies center modifier', () => {
    const wrapper = mount(Cell, { props: { title: '标题', center: true } })
    expect(wrapper.classes()).toContain('dx-cell--center')
  })

  it('applies large size modifier', () => {
    const wrapper = mount(Cell, { props: { title: '标题', size: 'large' } })
    expect(wrapper.classes()).toContain('dx-cell--large')
  })

  it('shows required star', () => {
    const wrapper = mount(Cell, { props: { title: '标题', required: true } })
    expect(wrapper.classes()).toContain('dx-cell--required')
  })

  it('respects border=false on the cell itself', () => {
    const wrapper = mount(Cell, { props: { title: '标题', border: false } })
    expect(wrapper.classes()).toContain('dx-cell--borderless')
  })

  it('renders directional arrow when arrowDirection is set', () => {
    const wrapper = mount(Cell, { props: { title: '标题', isLink: true, arrowDirection: 'up' } })
    const arrow = wrapper.find('.dx-cell__arrow')
    expect(arrow.exists()).toBe(true)
    // arrow-up 图标的 path 与右箭头不同，验证方向切换生效
    expect(arrow.html()).toContain(icons['arrow-up'].replace(/\/>/, ''))
  })
})
