import { describe, expect, test } from 'bun:test'
import { part1, part2 } from '.'

const example1 = `7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`

const example2 = `1-2,6
2-1,3,7
3-2,8,4
4-3,9,5
5-4,10
6-1,7,11
7-2,6,8,12
8-3,7,9,13
9-4,8,10,14
10-5,9,15
11-6,12,16
12-7,11,13,17
13-8,12,14,18
14-9,13,15,19
15-10,14,20
16-11,17,21
17-12,16,18,22
18-13,17,19,23
19-14,18,20,24
20-15,19,25
21-16,22
22-17,21,23
23-18,22,24
24-19,23,25
25-20,24`.trim()

describe('day 06', () => {
  test('part 1', () => {
    expect(part1(example1)).toBe(6)
    expect(part1(example2)).toBe(13)
  })

  test.todo('part 2', () => {
    expect(part2(example1)).toBe(0)
  })
})
