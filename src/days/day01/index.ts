import { ints } from '../../utils'

const solve = (input: string, type: 'min' | 'max') => {
  const items = ints(input)
  const map = new Map<number, number>()
  items.forEach((item) => {
    map.set(item, (map.get(item) ?? 0) + 1)
  })

  return Array.from(map.entries())
    .sort((a, b) => {
      switch (type) {
        case 'max':
          return b[1] - a[1]
        default:
          return a[1] - b[1]
      }
    })
    .slice(0, 3)
    .reduce((acc, v) => acc * v[0], 1)
}

export const part1 = (input: string) => solve(input, 'max')
export const part2 = (input: string) => solve(input, 'min')
