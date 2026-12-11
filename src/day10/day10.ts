interface Vec2 {
	x: number
	y: number
}
interface Zone {
	grid: string[][]
	robots: Vec2[]
}

const parseZones = (input: string): Zone[] => {
	return input.split('\n\n').map(z => {
		const grid = z.split('\n').map(l => l.split(''))
		const robots: Vec2[] = []
		for (let y = 0; y < grid.length; y++) {
			const line = grid[y]
			for (let x = 0; x < line.length; x++) {
				if (line[x] === '@') {
					line[x] = '.'
					robots.push({ x, y })
				}
			}
		}
		return { grid, robots }
	})
}
const dirs: [string, [number, number], string][] = [
	['D', [0, 1], 'U'],
	['R', [1, 0], 'L'],
	['L', [-1, 0], 'R'],
	['U', [0, -1], 'D']
]

const path = (grid: string[][], prev: Array<string>, x: number, y: number, robots: Vec2[]): string[] | null => {
	const dest = robots.map(r => {
		const current = grid?.[r.y]?.[r.x]
		if (current === 'S') {
			return current
		}
		return grid?.[r.y + y]?.[r.x + x]
	})
	if (dest.every(x => x === 'S')) {
		return prev
	}
	if (dest.every(x => x === '.' || x === 'S')) {
		return dirs.filter(dir => dir[2] !== prev.at(-1)).reduce<string[] | null>((acc, [dir, [nx, ny]]) => {
			const newRobots = robots.map(r => {
				const current = grid?.[r.y]?.[r.x]
				if (current === 'S') {
					return r
				}
				return { x: r.x + x, y: r.y + y }
			})
			const res = path(grid, [...prev, dir], nx, ny, newRobots)
			if (res) return res
			return acc
		}, null)
	}
	return null
}

const toKey = (robots: Vec2[]) => robots.map(({ x, y }) => `${x}-${y}`).join(',')

const getDistances = (grid: string[][]): number[][] => {
	return grid.map((line, y) => {
		return line.map((c, x) => {
			if (c === '#') {
				return Infinity
			}
			return path(grid, [], 0, 0, [{ x, y }])!.length
		})
	})

}

const path2 = ({ grid, robots }: Zone) => {
	let queue = [robots]
	const seen = new Set([toKey(robots)])
	let steps = 0
	const distances = getDistances(grid)
	const estimate = (rs: Vec2[]) => Math.max(...rs.map(r => distances[r.y][r.x]))

	const queues: { state: Vec2[], steps: number }[][] = []
	const best = new Map<string, number>()
	const add = (state: Vec2[], steps: number) => {
		const key = toKey(state)
		if ((best.get(key) ?? Infinity) <= steps) return
		best.set(key, steps)
		const total = steps + estimate(state)
		queues[total] ??= []
		queues[total].push({ state, steps })
	}
	add(robots, 0)

	let total = 0
	while (total < queues.length) {
		const queue = queues[total] ?? []
		while (queue.length > 0) {
			const { state, steps } = queue.pop()!
			if (steps > best.get(toKey(state))!) continue 
			if (estimate(state) === 0) return steps

			for (const [, [dx, dy]] of dirs) {
				add(state.map(r =>
					grid[r.y + dy][r.x + dx] === '#' ? r : { x: r.x + dx, y: r.y + dy }
				), steps + 1)
			}
		}
		total++
	}
	throw new Error()
}



export function part1(input: string) {
	const zones = parseZones(input)
	const res = zones.map(z => z.robots.map(r => path(z.grid, [], 0, 0, [r])!.length))
	return res.reduce((ac, x) => ac * x.reduce((acc, v) => acc + v, 0), 1)

}
export function part2(input: string) {
	const zones = parseZones(input)
	const res = zones.map(path2).reduce((acc, v) => acc * v, 1)
	return res
}