const times: Record<string, number> = {
	'|': 2,
	'-': 3,
	'F': 5,
	'7': 7,
	'L': 11,
	'J': 13
}
const printGrid = (grid: string[][]) => {
	console.log(grid.map(x => x.join('')).join('\n'))
}

const getPrintTime = (grid: string[][]) => {
	let total = 0
	for (let y = 0; y < grid.length; y++) {
		const line = grid[y]
		for (let x = 0; x < line.length; x++) {
			total += (times[line[x]] ?? 0) * ((y + 1) + (x * 1000))

		}
	}
	return total
}

const getGrid = (input: string) => input.split('\n').filter(x => x.length > 0).map(l => l.split(''))
const connect = (t: string, matches: string[]) => {
	if (t === '.') {
		return undefined
	} else {
		return matches.includes(t)
	}
}
const fillGrid = (grid: string[][]) => {
	let changed = true
	while (changed === true) {
		changed = false
		for (let y = 0; y < grid.length; y++) {
			const line = grid[y]
			for (let x = 0; x < line.length; x++) {
				if (grid[y][x] !== '.') {
					continue
				}
				const set = (t: string) => {
					if (grid[y][x] !== t) {
						changed = true
						grid[y][x] = t
					}
				}
				const trace = line[x]
				const N = grid?.[y - 1]?.[x]
				const S = grid?.[y + 1]?.[x]
				const E = grid?.[y]?.[x + 1]
				const W = grid?.[y]?.[x - 1]
				const connectN = connect(N, ['F', '7', '|'])
				const connectS = connect(S, ['L', 'J', '|'])
				const connectW = connect(W, ['L', 'F', '-'])
				const connectE = connect(E, ['J', '7', '-'])
				if (connectN === false && connectW === false) set('F')
				if (connectN === false && connectE === false) set('7')
				if (connectS === false && connectW === false) set('L')
				if (connectS === false && connectE === false) set('J')
				if (connectN === false && connectS === false) set('-')
				if (connectW === false && connectE === false) set('|')
				if (connectN && connectS) set('|')
				if (connectW && connectE) set('-')
				if (connectS && connectE) set('F')
				if (connectS && connectW) set('7')
				if (connectN && connectW) set('J')
				if (connectN && connectE) set('L')
			}
		}
	}
	return grid
}

interface Operation {
	x: number, y: number, from: string, to: string
}
const applyOperation = (grid: string[][], { x, y, to }: Operation) => {
	grid[y][x] = to
}
const reverseOperation = (grid: string[][], { x, y, from }: Operation) => {
	grid[y][x] = from
}

const tryToFillGrid = (grid: string[][]) => {
	const operations: Operation[] = []
	const invalid: Record<string, string[]> = {}
	const dots: [number, number][] = []
	for (let y = 0; y < grid.length; y++) {
		for (let x = 0; x < grid[y].length; x++) {
			if (grid[y][x] === '.') dots.push([x, y])
		}
	}
	let i = 0
	while (i < dots.length) {

		for (let y = 0; y < grid.length; y++) {
			const line = grid[y]
			for (let x = 0; x < line.length; x++) {
				if (grid[y][x] !== '.') {
					continue
				}
				const set = (t: string) => {
					const op = { x, y, from: grid[y][x], to: t }
					operations.push(op)
					applyOperation(grid, op)
				}
				const key = `${x}-${y}`
				const possible = new Set<string>()
				const addPossible = (...str: string[]) => str.forEach(x => possible.add(x))
				const N = grid?.[y - 1]?.[x]
				const S = grid?.[y + 1]?.[x]
				const E = grid?.[y]?.[x + 1]
				const W = grid?.[y]?.[x - 1]
				const connectN = connect(N, ['F', '7', '|'])
				const connectS = connect(S, ['L', 'J', '|'])
				const connectW = connect(W, ['L', 'F', '-'])
				const connectE = connect(E, ['J', '7', '-'])
			
			}
		}
		// console.log(operations)
	}
}

export function part1(input: string) {
	let grid = getGrid(input)
	grid = fillGrid(grid)
	return getPrintTime(grid)
}
export function part2(input: string) {
	let grid = getGrid(input)
	grid = fillGrid(grid)
	tryToFillGrid(grid)
	printGrid(grid)
	return getPrintTime(grid)

}
// F7F-7F7F-7
// |||FJ||L7|
// ||||FJL-J|
// |LJLJF---J
// L--7#L---7
// F--JF-7F7|
// |F7#L7||||
// |||F7|LJLJ
// |||||L---7
// LJLJL----J