import { describe, expect, it } from 'vitest'
import { DxuiResolver } from '../index'

describe('DxuiResolver', () => {
  it('resolves DxButton with style side effects', () => {
    const resolver = DxuiResolver()
    expect(resolver.type).toBe('component')
    expect(resolver.resolve('DxButton')).toEqual({
      name: 'Button',
      from: 'dxui',
      sideEffects: 'dxui/es/components/button/style/index.mjs',
    })
  })

  it('resolves multi-word component names to kebab-case dirs', () => {
    const resolver = DxuiResolver()
    expect(resolver.resolve('DxCellGroup')).toEqual({
      name: 'CellGroup',
      from: 'dxui',
      sideEffects: 'dxui/es/components/cell-group/style/index.mjs',
    })
    expect(resolver.resolve('DxCell')).toEqual({
      name: 'Cell',
      from: 'dxui',
      sideEffects: 'dxui/es/components/cell/style/index.mjs',
    })
  })

  it('ignores non-dxui components', () => {
    const resolver = DxuiResolver()
    expect(resolver.resolve('VanButton')).toBeUndefined()
    expect(resolver.resolve('ElButton')).toBeUndefined()
    expect(resolver.resolve('Dx')).toBeUndefined()
    expect(resolver.resolve('DxUnknown')).toBeUndefined()
  })

  it('supports disabling style imports', () => {
    const resolver = DxuiResolver({ importStyle: false })
    expect(resolver.resolve('DxButton')).toEqual({
      name: 'Button',
      from: 'dxui',
      sideEffects: undefined,
    })
  })
})
