import { readFileSync } from 'node:fs'

const input = readFileSync('./input.txt', 'utf8').trim().split('\n')

type Command = 'on' | 'off' | 'toggle'

const puzzle = (applyCommand) => {

    const parseLine = (line: string): [Command, [number, number], [number, number]] => {
        const parts = line.split(' ')
        const command: Command = parts[0] === 'turn' ? (parts[1] as Command) : 'toggle'
        const range = line.match(/\d+,\d+/g)!
        const [x1, y1] = range[0].split(',').map(Number)
        const [x2, y2] = range[1]!.split(',').map(Number)
        return [command, [x1, y1], [x2, y2]]
    }

    const size = 1000
    const grid: number[][] = Array.from({ length: size }, () => Array(size).fill(0))

    input.map(parseLine).forEach(([command, [x1, y1], [x2, y2]]: [Command, [number, number], [number, number]]) => {
        for (let y = y1; y <= y2; y++) {
            for (let x = x1; x <= x2; x++) {
                const nextState = applyCommand(command, grid[y][x])
                grid[y][x] += nextState
            }
        }
    })

    return grid.flat().reduce((acc, x) => acc + x, 0)
}


const partOne = puzzle((command: Command, cell: number) =>
    command === 'toggle' ? 1 - cell : command === 'on' ? 1 : 0)

const partTwo = puzzle((command: Command, cell: number) =>
    command === 'toggle' ? 2 : command === 'off' && cell === 0 ? 0 : command === 'on' ? 1 : -1)


console.log(partOne)
console.log(partTwo)
