import { readFileSync } from "node:fs"

const input = readFileSync('./input.txt', 'utf8').trim().split('\n')


const parseInput = (): [number[], number[]] => {
    const l1: number[] = []
    const l2: number[] = []

    for (const line of input) {
        const [x, y] = line.split('  ')
        l1.push(+x)
        l2.push(+y)
    }
    return [l1, l2]
}

const partOne = () => {
    const [l1, l2]: [number[], number[]] = parseInput()

    l1.sort((a, b) => a - b)
    l2.sort((a, b) => a - b)

    let total = 0
    for (let i = 0; i < l1.length; i++) {
        total += Math.abs(l1[i]! - l2[i]!)
    }
    return total
}

const partTwo = () => {
    const [l1, l2]: [number[], number[]] = parseInput()

    const countBy = (nums: number[]) => {
        const freqency: Map<number, number> = new Map()
        for (let i = 0; i < nums.length; i++) {
            freqency.set(nums[i]!, (freqency.get(nums[i]!) || 0) + 1)
        }
        return freqency
    }

    const counts = countBy(l2)

    let total = 0;
    for (let i = 0; i < l1.length; i++) {
        total += l1[i]! * (counts.get(l1[i]!) || 0)
    }
    return total
}
console.log(partOne())
console.log(partTwo())
