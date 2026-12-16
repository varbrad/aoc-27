import { lines } from '../../utils'

type Grid = Map<number, Set<number>>

const parse = (input: string): Grid => {
  const rows = input
    .trim()
    .split('\n')
    .map((n) => n.trim())
  const grid: Grid = new Map()
  rows.forEach((line) => {
    const [, a, b] = /(\d+)-(.+)/.exec(line)
    const poleA = Number(a)
    const toPoles = String(b).trim().split(',').map(Number)
    toPoles.forEach((poleB) => {
      const aSet = grid.get(poleA) ?? new Set<number>()
      const bSet = grid.get(poleB) ?? new Set<number>()
      aSet.add(poleB)
      bSet.add(poleA)
      grid.set(poleA, aSet)
      grid.set(poleB, bSet)
    })
  })
  return grid
}

export const part1 = (input: string) => {
  const grid = parse(input)

  const openList = Array.from(grid.keys())
  const depthMap = new Map<number, number>()

  let depth = 0
  while (openList.length > 0) {
    // Loop thru the openList and find all `i+1` connectors
    for (let j = openList.length - 1; j >= 0; --j) {
      const value = openList[j]
      if (value === undefined) continue

      // Get neighbour depths
      const ns = Array.from(grid.get(value) ?? []).map((id) => depthMap.get(id) ?? -1)
      if (depth === 0) {
        if (ns.length !== 4) {
          depthMap.set(value, 1)
          openList.splice(j, 1)
        }
      } else {
        const isAtDepth = ns.some((v) => v === depth)
        if (isAtDepth) {
          depthMap.set(value, depth + 1)
          openList.splice(j, 1)
        }
      }
    }
    ++depth
  }

  const max = { id: -1, depth: -1 }
  depthMap.entries().forEach(([id, depth]) => {
    if (depth > max.depth) {
      max.id = id
      max.depth = depth
    }
  })

  return max.id
}

export const part2 = (input: string) => {
  return undefined
}
