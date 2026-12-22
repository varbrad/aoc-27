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

const transforms: ((p: XY) => XY)[] = [
  ({ x, y }) => ({ x, y }),
  ({ x, y }) => ({ x: -x, y }),
  ({ x, y }) => ({ x, y: -y }),
  ({ x, y }) => ({ x: -x, y: -y }),
  ({ x, y }) => ({ x: y, y: x }),
  ({ x, y }) => ({ x: -y, y: x }),
  ({ x, y }) => ({ x: y, y: -x }),
  ({ x, y }) => ({ x: -y, y: -x }),
]
const createLocator = (layout: number[][], known: Record<number, XY>) => {
  const positions = new Map(layout.flatMap((row, y) => row.map((id, x) => [id, { x, y }] as const)))
  const positionOf = (id: number) => {
    const position = positions.get(id)
    if (!position) throw new Error(`Unknown ID ${id}`)
    return position
  }

  for (const transform of transforms) {
    const [shift, ...others] = Object.entries(known).map(([id, target]) => {
      const { x, y } = transform(positionOf(Number(id)))
      return { x: target.x - x, y: target.y - y }
    })
    if (!shift || others.some((o) => o.x !== shift.x || o.y !== shift.y)) continue

    return (id: number): XY => {
      const { x, y } = transform(positionOf(id))
      return { x: x + shift.x, y: y + shift.y }
    }
  }
  throw new Error('No orientation fits the known positions')
}

export const part2 = (input: string, options?: Part2Options) => {
  const idToFind = options?.id ?? 2026
  const map = options?.map ?? { 1: { x: 47, y: 30 }, 2: { x: 29, y: 59 }, 3: { x: 56, y: 35 } }

  const grid = parse(input)
  const layout = toLayout(grid)

  const locate = createLocator(layout, map)
  const { x, y } = locate(idToFind)

  return `${x},${y}`
}
