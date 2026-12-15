import { lines } from '../../utils'

type Operator =
  | { op: 'append'; value: number }
  | { op: 'mul'; value: number }
  | { op: 'div'; value: number }
  | { op: 'replace'; a: number; b: number }
  | { op: 'oct' }
  | { op: 'bksp' }

const toOperators = (input: string): Operator[] =>
  input
    .trim()
    .split(/\s+/g)
    .map<Operator>((v) => {
      if (v === '[bksp]') return { op: 'bksp' }
      if (v === '[oct]') return { op: 'oct' }

      const replace = /\[(\d+)->(\d+)\]/.exec(v)
      if (replace) return { op: 'replace', a: Number(replace[1]), b: Number(replace[2]) }

      const div = /\[\/(\d+)\]/.exec(v)
      if (div) return { op: 'div', value: Number(div[1]) }

      const mul = /\[\*(\d+)\]/.exec(v)
      if (mul) return { op: 'mul', value: Number(mul[1]) }

      const append = /\[(\d+)\]/.exec(v)
      if (append) return { op: 'append', value: Number(append[1]) }

      throw new Error(`Unknown button ${v}`)
    })

const applyOp = (operator: Operator, v: number): number => {
  switch (operator.op) {
    case 'append':
      return Number(`${v}${operator.value}`)
    case 'mul':
      return v * operator.value
    case 'div':
      return Math.trunc(v / operator.value)
    case 'replace':
      return Number(`${v}`.replaceAll(String(operator.a), String(operator.b)))
    case 'oct':
      return Number(v.toString(8))
    case 'bksp':
      return Math.trunc(v / 10)
    default:
      return v
  }
}

export const part1 = (input: string) => {
  const ops = toOperators(input)

  const nSet = new Set<number>()
  const states = [{ ops: 0, value: 0 }]

  while (states.length > 0) {
    // Take the last state
    const lastState = states.pop()
    if (!lastState) break

    // Have we already done 3 ops? If so, skip
    if (lastState.ops >= 3) continue

    // Otherwise, lets perform the op for each button
    for (const op of ops) {
      const next = applyOp(op, lastState.value)
      // If next is already in the set, ignore it (we've already seen it before)
      // if (nSet.has(next)) continue
      nSet.add(next)
      // Otherwise we have a new value! Add it to the states
      states.push({ ops: lastState.ops + 1, value: next })
    }
  }

  const uniques = nSet.values().reduce((acc, cur) => acc + cur, 0)
  return uniques
}

export const part2 = (input: string) => {
  const ops = toOperators(input)

  const nSet = new Set<number>()
  const states = [0]

  while (states.length > 0) {
    // Take the last state
    const lastState = states.pop()
    if (lastState === undefined) break

    // Otherwise, lets perform the op for each button
    for (const op of ops) {
      const next = applyOp(op, lastState)
      // If value in cache, or is above 9999, then just continue (we can't proceed)
      if (next > 9999 || nSet.has(next)) continue
      // Otherwise we have a new value! Add it to the states
      nSet.add(next)
      states.push(next)
    }
  }

  const uniques = nSet.values().reduce((acc, cur) => acc + cur, 0)
  return uniques
}
