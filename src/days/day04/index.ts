import { chunk, lines, sum } from '../../utils'

const solve = (input: string) => {
  const values = input.trim().split('')
  const uniqueValues = new Set(values)
  uniqueValues.delete('?')

  const minSize = Math.max(uniqueValues.size, 1)

  outer: for (let i = minSize; i < input.length; ++i) {
    const fragments = chunk(values, i)

    // Compare all fragments, ensure they are compatible
    for (let j = 0; j < fragments.length - 1; ++j) {
      for (let k = 0; k < fragments.length; ++k) {
        const a = fragments.at(j)
        const b = fragments.at(k)

        if (!a || !b) continue

        // Is a compatible with b?
        const size = a.length
        for (let l = 0; l < size; ++l) {
          const aV = a.at(l) ?? '?'
          const bV = b.at(l) ?? '?'

          if (aV === '?' || bV === '?') continue
          if (aV !== bV) continue outer
        }
      }
    }

    // If we got here, the overlap is compatible with this size
    return i
  }

  // Otherwise the smallest repeating unit is the entire string itself
  return input.length
}

export const part1 = (input: string) => lines(input).map(solve).reduce(sum, 0)
export const part2 = (input: string) => solve(input.replaceAll(/[\s]/g, ''))
