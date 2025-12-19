import { readFileSync } from 'node:fs';

const input: string[] = readFileSync('./input.txt', 'utf8').trim().split('')

type Coord = { x: number; y: number };

const deltas: Record<string, Coord> = {
    '^': { x: 0, y: 1 },
    'v': { x: 0, y: -1 },
    '>': { x: 1, y: 0 },
    '<': { x: -1, y: 0 },
};


const partOne = (inp: string[]) => {
    const visited = new Set<string>(['0x0']);

    inp.reduce((pos, dir) => {
        const { x, y } = deltas[dir];

        const next = {
            x: pos.x + x,
            y: pos.y + y,
        };

        visited.add(`${next.x}x${next.y}`);
        return next;
    }, { x: 0, y: 0 });

    return visited.size;
};

const partTwo = () => {
    const traverse = (inp: string[]) => {
        const visited = new Set<string>(['0x0']);

        inp.reduce((pos, dir) => {
            const { x, y } = deltas[dir];

            const next = {
                x: pos.x + x,
                y: pos.y + y,
            };

            visited.add(`${next.x}x${next.y}`);
            return next;
        }, { x: 0, y: 0 });

        return visited;
    }

    const santaDirections = input.filter((item, index) => index % 2 === 0);
    const roboSantaDirections = input.filter((item, index) => index % 2 === 1);

    const merge = new Set([...traverse(santaDirections), ...traverse(roboSantaDirections)])

    return merge.size

}
console.log(partOne(input))
console.log(partTwo())
