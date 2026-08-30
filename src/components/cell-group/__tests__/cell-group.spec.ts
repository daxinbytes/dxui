import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import { mount } from '@vue/test-utils'
import { Cell } from '../../cell'
import { CellGroup } from '../index'

describe('CellGroup', () => {
  it('renders title from prop', () => {
    const wrapper = mount(CellGroup, { props: { title: '分组标题' } })
    expect(wrapper.find('.dx-cell-group__title').text()).toBe('分组标题')
  })

  it('does not render title element without title', () => {
    const wrapper = mount(CellGroup)
    expect(wrapper.find('.dx-cell-group__title').exists()).toBe(false)
  })

  it('applies inset modifier', () => {
    const wrapper = mount(CellGroup, { props: { inset: true } })
    expect(wrapper.classes()).toContain('dx-cell-group--inset')
  })

  it('renders cell children', () => {
    const wrapper = mount(CellGroup, {
      slots: { default: () => [h(Cell, { title: 'A' }), h(Cell, { title: 'B' })] },
    })
    expect(wrapper.findAll('.dx-cell')).toHaveLength(2)
  })

  it('border=false hides separators of child cells', () => {
    const wrapper = mount(CellGroup, {
      props: { border: false },
      slots: { default: () => h(Cell, { title: 'A' }) },
    })
    expect(wrapper.find('.dx-cell').classes()).toContain('dx-cell--borderless')
  })

  it('border=true keeps separators of child cells', () => {
    const wrapper = mount(CellGroup, {
      props: { border: true },
      slots: { default: () => h(Cell, { title: 'A' }) },
    })
    expect(wrapper.find('.dx-cell').classes()).not.toContain('dx-cell--borderless')
  })

  it('cell border prop overrides group setting', () => {
    const wrapper = mount(CellGroup, {
      props: { border: false },
      slots: { default: () => h(Cell, { title: 'A', border: true }) },
    })
    expect(wrapper.find('.dx-cell').classes()).not.toContain('dx-cell--borderless')
  })
})
