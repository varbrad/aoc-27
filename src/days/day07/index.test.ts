import { describe, expect, test } from 'bun:test'
import { part1, part2 } from '.'

const example = `
A is at 10606,13707
B is +17,-161 from A
C is -91,+60 from D
E is at 10379,13888
G is +0,-0 from H
SHOVEL is between F and C
F is at 9960,13817
D is between E and B
`.trim()

describe('day 07', () => {
  test('part 1', () => {
    expect(part1(example)).toBe('10185,13797')
  })

  test.todo('part 2', () => {
    expect(part2(example)).toBe('?')
  })
})
