import { lines } from '../../utils'

type XY = [number, number]

type Instruction =
  | {
      op: 'set'
      xy: XY
    }
  | { op: 'diff'; dxy: XY; origin: string }
  | { op: 'between'; a: string; b: string }

const parse = (input: string): Map<string, Instruction> => {
  const rows = lines(input)
  const map = new Map<string, Instruction>()
  rows.forEach((row) => {
    // Set
    const set = /(\w+) is at (\d+),(\d+)/.exec(row)
    if (set) {
      const [id, x, y] = set.slice(1)
      if (id === undefined || x === undefined || y === undefined) throw new Error('parse error')
      map.set(id, { op: 'set', xy: [Number(x), Number(y)] })
      return
    }
    // Diff
    const diff = /(\w+) is ([+-]\d+),([+-]\d+) from (\w+)/.exec(row)
    if (diff) {
      const [id, dx, dy, origin] = diff.slice(1)
      if (id === undefined || dx === undefined || dy === undefined || origin === undefined)
        throw new Error('parse error')
      map.set(id, { op: 'diff', dxy: [Number(dx), Number(dy)], origin })
      return
    }
    // Between
    const between = /(\w+) is between (\w+) and (\w+)/.exec(row)
    if (between) {
      const [id, a, b] = between.slice(1)
      if (id === undefined || a === undefined || b === undefined) throw new Error('parse error')
      map.set(id, { op: 'between', a, b })
      return
    }
    throw new Error('parse error')
  })
  return map
}

const solve = (input: string, find: string) => {
  const map = parse(input)
  const solvedMap = new Map<string, XY>()

  const openList = [find]

  while (openList.length > 0) {
    const id = openList.at(-1)
    if (id === undefined) throw new Error('No final element!')

    // Is it in the solved map already? if so, remove and continue
    if (solvedMap.has(id)) {
      openList.pop()
      continue
    }

    // Get the instruction from the map
    const ins = map.get(id)
    if (ins === undefined) throw new Error(`No instruction for ${id}!`)

    // Is it a set? If so, add to the solve map, remove, and skip
    if (ins.op === 'set') {
      solvedMap.set(id, ins.xy)
      openList.pop()
      continue
    }

    // Is it a diff?
    if (ins.op === 'diff') {
      // Do we have the origin in the solve map?
      const xy = solvedMap.get(ins.origin)
      // If so, do the maths, set the new id, and remove this from the openList
      if (xy !== undefined) {
        const x = xy[0] + ins.dxy[0]
        const y = xy[1] + ins.dxy[1]
        solvedMap.set(id, [x, y])
        openList.pop()
        continue
      } else {
        // otherwise add to the list to solve, and continue
        openList.push(ins.origin)
        continue
      }
    }

    if (ins.op === 'between') {
      // Do we have both a and b in solve map?
      const a = solvedMap.get(ins.a)
      const b = solvedMap.get(ins.b)
      // At least one of them is missing
      if (a === undefined || b === undefined) {
        // Then add to the open list to solve, and continue
        if (a === undefined) openList.push(ins.a)
        if (b === undefined) openList.push(ins.b)
      } else {
        // We have both! lets get their xys, and calculate
        const x = (a[0] + b[0]) / 2
        const y = (a[1] + b[1]) / 2
        solvedMap.set(id, [x, y])
        openList.pop()
      }
    }
  }

  const shovel = solvedMap.get(find)
  return shovel?.join(',') ?? '?'
}

export const part1 = (input: string) => solve(input, 'SHOVEL')
export const part2 = (_: string) => '???'
