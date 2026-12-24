import { lines } from '../../utils'

type Input = { seed: string; start: number; length: number }

const parse = (input: string): Input => {
  const seed = /Seed: (\w+)/.exec(input)?.at(1)
  const start = /Password start: (\d+)/.exec(input)?.at(1)
  const length = /Password length: (\d+)/.exec(input)?.at(1)
  if (seed === undefined || start === undefined || length === undefined)
    throw new Error('parse error')

  return {
    seed,
    start: Number(start),
    length: Number(length),
  }
}

const solve = (input: Input, extension?: number) => {
  let seed = input.seed
  const start = input.start + (extension ?? 0)

  let i = 1
  while (seed.length <= start + input.length) {
    // Get the substring from (i-1) to 2i - 1
    const substr = seed
      .slice(i - 1, 2 * i - 1)
      .split('')
      .reverse()
      .join('')
    // Append to the end of seed
    seed = seed + substr
    ++i
  }

  const password = seed.slice(start - 1, start + input.length - 1)
  return password
}

export const part1 = (input: string) => solve(parse(input))
export const part2 = (input: string) => solve(parse(input), 100_000_000)
// export const part2 = (input: string) => solve(parse(input), 100_000_000_000_000)
