const waypoints = 'roygbv'

const getPrecomputed = () => {
  const precomputed = new Map<string, number>()
  for (let i = 0; i < waypoints.length; i++) {
    for (let j = 0; j < waypoints.length; j++) {
      const a = waypoints[i]
      const b = waypoints[j]
      let dist = j - i
      if (dist <= 0) dist += waypoints.length
      precomputed.set(`${a},${b}`, dist)
    }
  }
  return precomputed
}

const solve = (input: string) => {
  const precomputed = getPrecomputed()
  let steps = 0
  for (let i = 0; i < input.length - 1; i++) {
    const a = input[i]
    const b = input[i + 1]

    const dist = precomputed.get(`${a},${b}`) ?? 0
    steps += dist
  }
  return steps
}

const rearrange = (input: string) =>
  input
    .split('')
    .sort((a, b) => {
      const indexA = waypoints.indexOf(a)
      const indexB = waypoints.indexOf(b)

      // r is always first
      if (indexA === 0) return -1
      if (indexB === 0) return 1

      return indexB - indexA
    })
    .join('')

export const part1 = (input: string) => solve(`r${input}`)
export const part2 = (input: string) => solve(rearrange(`r${input}`))
