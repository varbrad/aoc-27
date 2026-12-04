import { lines } from '../../utils'

type XY = `${number},${number}`
const toXY = (x: number, y: number): XY => `${x},${y}`

const parse = (input: string) => {
  const rows = lines(input)
  const set = new Set<XY>()
  const bounds = { left: Infinity, right: -Infinity, top: Infinity, bottom: -Infinity }

  for (let y = 0; y < rows.length; ++y) {
    const row = rows[y]
    if (!row) continue
    for (let x = 0; x < row.length; ++x) {
      if (row[x] === '#') {
        set.add(toXY(x, y))
        if (x > bounds.right) bounds.right = x
        if (x < bounds.left) bounds.left = x
        if (y > bounds.bottom) bounds.bottom = y
        if (y < bounds.top) bounds.top = y
      }
    }
  }
  return { trees: set, bounds }
}

export const part1 = (input: string) => {
  const { trees, bounds } = parse(input)

  let squares = 0
  // Loop through all trees, and only ever go right and down
  for (let y = bounds.top; y <= bounds.bottom; ++y) {
    for (let x = bounds.left; x <= bounds.right; ++x) {
      // Is there a tree here?
      if (!trees.has(toXY(x, y))) continue
      // We have a tree, try stepping along
      for (let i = 1; i <= bounds.right; ++i) {
        // Is there a tree to our right?
        if (!trees.has(toXY(x + i, y))) continue
        // bottom?
        if (!trees.has(toXY(x, y + i))) continue
        // bottom right?
        if (!trees.has(toXY(x + i, y + i))) continue
        // We have a square!
        squares++
      }
    }
  }

  return squares
}

export const part2 = (_: string) => 0
