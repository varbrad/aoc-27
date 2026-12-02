import { describe, expect, test } from 'bun:test'
import { part1, part2 } from '.'

describe('day 02', () => {
  test('part 1', () => {
    expect(part1('obbvb')).toBe(16)
  })

  test('part 2', () => {
    expect(part2('rybryb')).toBe(32)
  })
})
