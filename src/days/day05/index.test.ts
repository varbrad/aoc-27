import { describe, expect, test } from 'bun:test'
import { part1, part2 } from '.'

const example = `[9] [*9] [/2] [1->9] [oct] [bksp]`.trim()

describe('day 05', () => {
  test('part 1', () => {
    expect(part1(example)).toBe(4268)
  })

  test('part 2', () => {
    expect(part2(example)).toBe(35332647)
  })
})
