type Grid = Map<number, Set<number>>

const parse = (input: string): Grid => {
  const rows = input
    .trim()
    .split('\n')
    .map((n) => n.trim())
  const grid: Grid = new Map()
  rows.forEach((line) => {
    const result = /(\d+)-(.+)/.exec(line)
    if (!result) throw new Error()
    const a = result.at(1)
    const b = result.at(2)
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

const toLayout = (grid: Grid): number[][] => {
  const placed = new Set<number>()
  const connections = (id: number) => grid.get(id) ?? new Set<number>()
  const isCorner = (id: number) => connections(id).size === 2

  const place = (id: number | undefined) => {
    if (id === undefined) throw new Error('Incomplete grid')
    placed.add(id)
    return id
  }
  const nextUnplaced = (id: number, maxConnections = 4) =>
    [...connections(id)].find((n) => !placed.has(n) && connections(n).size <= maxConnections)

  // Walk the outer edge from one corner to the next
  let current = place([...grid.keys()].find(isCorner))
  let row = [current]
  do {
    current = place(nextUnplaced(current, 3))
    row.push(current)
  } while (!isCorner(current))

  const layout = [row]
  while (placed.size < grid.size) {
    row = row.map((above) => place(nextUnplaced(above)))
    layout.push(row)
  }
  return layout
}

export const part1 = (input: string) => {
  const grid = parse(input)
  const layout = toLayout(grid)
  const midpoint = Math.floor(layout.length / 2)
  return layout.at(midpoint)?.at(midpoint) ?? -1
}

type XY = { x: number; y: number }
type Part2Options = {
  map?: Record<number, XY>
  id?: number
}

export const part2 = (input: string, options?: Part2Options) => {
  const idToFind = options?.id ?? 2026
  const map = options?.map ?? { 1: { x: 47, y: 30 }, 2: { x: 29, y: 59 }, 3: { x: 56, y: 35 } }

  const grid = parse(input)
  const layout = toLayout(grid)

  return -1
}
