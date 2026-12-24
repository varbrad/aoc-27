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

const getCharacter = (seed: string, position: number) => {
  let pos = position
  while (pos >= seed.length) {
    const lengthIn = pos - seed.length // How far into the string are we (unwinding per step)
    const step = Math.floor((Math.sqrt(8 * lengthIn + 1) - 1) / 2) + 1 // What step did we come from
    const offset = lengthIn - (step * (step - 1)) / 2 // Then amend by the offset
    pos = 2 * step - 2 - offset // Fix the position and go again if we are still outside the seed
  }
  // We are now at a pos "in" the seed, return it
  return seed.charAt(pos)
}

const solve = (input: Input, extension: number = 0) => {
  let str = ''
  for (let i = 0; i < input.length; ++i) {
    str += getCharacter(input.seed, input.start + extension - 1 + i)
  }
  return str
}

export const part1 = (input: string) => solve(parse(input))
export const part2 = (input: string) => solve(parse(input), 100_000_000_000_000)
