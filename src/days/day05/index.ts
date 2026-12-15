import { identity } from '../../utils'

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

const solve = <T>(
  input: string,
  settings: {
    init: T
    precheck?: (state: T) => boolean
    toValue: (state: T) => number
    toT: (v: number, last: T) => T
    cacheSkip?: boolean
  },
) => {
  const ops = toOperators(input)

  const nSet = new Set<number>()
  const states: T[] = [settings.init]

  while (states.length > 0) {
    // Take the last state
    const lastState = states.pop()
    if (lastState === undefined) break

    if (settings.precheck?.(lastState)) continue

    // Otherwise, lets perform the op for each button
    for (const op of ops) {
      const next = applyOp(op, settings.toValue(lastState))
      if (next > 9999) continue
      if (settings.cacheSkip && nSet.has(next)) continue
      nSet.add(next)
      // Otherwise we have a new value! Add it to the states
      states.push(settings.toT?.(next, lastState))
    }
  }

  const uniques = nSet.values().reduce((acc, cur) => acc + cur, 0)
  return uniques
}

export const part1 = (input: string) =>
  solve(input, {
    init: { n: 0, v: 0 },
    precheck: (i) => i.n >= 3,
    toT: (v, last) => ({ n: last.n + 1, v }),
    toValue: (i) => i.v,
  })

export const part2 = (input: string) =>
  solve(input, { init: 0, toT: identity, toValue: identity, cacheSkip: true })
