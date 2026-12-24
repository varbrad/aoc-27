import { describe, expect, test } from 'bun:test'
import { part1, part2 } from '.'

const example = `
Seed: abcde
Password start: 60
Password length: 8
`.trim()

describe('day 08', () => {
  test('part 1', () => {
    expect(part1(example)).toBe('dceacbed')
  })

  test('part 2', () => {
    expect(part2(example)).toBe('edebcaac')
  })
})
