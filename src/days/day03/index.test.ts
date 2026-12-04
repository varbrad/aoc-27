import { describe, expect, test } from 'bun:test'
import { part1, part2 } from '.'

describe('day 03', () => {
  test('part 1', () => {
    expect(
      part1(`#.###
             .##.#
             ##.##
             .#.#.
             .##.#`),
    ).toBe(1)
    expect(
      part1(`#####
             #####
             #####
             #####
             #####`),
    ).toBe(30)
  })

  test.todo('part 2', () => {
    expect(
      part2(`..#..
             .....
             #...#
             .....
             ..#..`),
    ).toBe(1)
  })
})
