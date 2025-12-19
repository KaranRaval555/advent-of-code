import crypto from 'crypto'

const input = 'iwrupvqb'
const generateMD5Hash = (str: string) => crypto.createHash('md5').update(str).digest('hex');

const puzzle = (inp: string, prefix: string) => {
    let hash = generateMD5Hash(inp)
    let counter = 0;
    while (!hash.startsWith(prefix)) {
        counter++;
        hash = generateMD5Hash(inp + counter.toString())
    }
    return counter
}

const partOne = puzzle(input, '00000')
const partTwo = puzzle(input, '000000')

console.log(partOne)
console.log(partTwo)
