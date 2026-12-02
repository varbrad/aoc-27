export const lines = (input: string) => input.trim().split('\n')

export const ints = (input: string) => lines(input).map(Number)
