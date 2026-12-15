export const lines = (input: string) =>
  input
    .trim()
    .split('\n')
    .map((n) => n.trim())

export const ints = (input: string) => lines(input).map(Number)

export const isDefined = <T>(item: T | undefined): item is T => item !== undefined

export const chunk = <T>(arr: T[], size: number): T[][] => {
  const res: T[][] = []
  const chunks = Math.ceil(arr.length / size)
  for (let i = 0; i < chunks; i++) {
    res.push(arr.slice(i * size, i * size + size))
  }
  return res
}

export const sum = (a: number, b: number) => a + b

export const identity = <T>(a: T): T => a
