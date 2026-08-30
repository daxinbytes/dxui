export type StringModifier = string | number

export type Modifier =
  | StringModifier
  | Array<StringModifier | Record<string, unknown> | undefined | null>
  | Record<string, unknown>
  | undefined
  | null

function flattenModifiers(modifier: Modifier, out: string[]): void {
  if (!modifier) {
    return
  }
  if (typeof modifier === 'string' || typeof modifier === 'number') {
    out.push(String(modifier))
  } else if (Array.isArray(modifier)) {
    modifier.forEach((item) => flattenModifiers(item, out))
  } else {
    for (const [key, value] of Object.entries(modifier)) {
      if (value) {
        out.push(key)
      }
    }
  }
}

/**
 * BEM 命名工具，生成 `dx-<name>__<element>--<modifier>` 形式的类名。
 *
 * @example
 * const { name, bem } = createNamespace('button')
 * bem()                          // 'dx-button'
 * bem('text')                    // 'dx-button__text'
 * bem('', { disabled: true })    // 'dx-button dx-button--disabled'
 * bem('text', 'disabled')        // 'dx-button__text dx-button__text--disabled'
 */
export function createNamespace(name: string) {
  const block = `dx-${name}`

  const bem = (elementOrModifier?: string | Modifier, modifier?: Modifier): string => {
    let element: string | undefined
    let mods: Modifier

    if (elementOrModifier === undefined || typeof elementOrModifier === 'string') {
      element = elementOrModifier
      mods = modifier
    } else {
      mods = elementOrModifier
    }

    const base = element ? `${block}__${element}` : block
    const result = [base]
    const flat: string[] = []
    flattenModifiers(mods, flat)
    flat.forEach((mod) => result.push(`${base}--${mod}`))
    return result.join(' ')
  }

  return { name: block, bem }
}
