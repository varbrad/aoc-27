export const lines = (input: string) =>
  input
    .trim()
    .split('\n')
    .map((n) => n.trim())

export const ints = (input: string) => lines(input).map(Number)

export const isDefined = <T>(item: T | undefined): item is T => item !== undefined
