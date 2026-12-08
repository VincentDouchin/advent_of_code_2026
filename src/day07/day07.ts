type Coord = {
	type: 'from'
	x: number
	y: number
	from: string
	name: string
} | {
	type: 'between'
	a: string
	b: string
	name: string
} | {
	type: 'at'
	x: number
	y: number
	name: string
} | {
	type: "away"
	middle: string
	opposite: string
	name: string
}
const parseCoords = (input: string): Coord[] => {
	return input.split('\n').filter(x => x.length > 0).map(str => {
		const parts = str.split(' ')
		if (str.includes('between')) {
			return {
				type: 'between',
				name: parts[0],
				a: parts[3],
				b: parts[5]
			}
		} else if (str.includes('at')) {
			const [x, y] = parts[3].split(',').map(Number)
			return {
				type: 'at',
				name: parts[0],
				x, y
			}
		} else {
			const [x, y] = parts[2].split(',').map(Number)
			return {
				type: 'from',
				name: parts[0],
				from: parts[4],
				x, y

			}
		}
	})
}

const addExtraNodes = (coords: Coord[]) => {
	const betweenNodes = coords.filter(x => x.type === 'between')
	for (const node of betweenNodes) {
		coords.push({
			type: 'away',
			middle: node.name,
			name: node.a,
			opposite: node.b
		})
		coords.push({
			type: 'away',
			middle: node.name,
			opposite: node.a,
			name: node.b
		})
	}
	const fromNodes = coords.filter(x => x.type === 'from')
	for (const node of fromNodes) {
		coords.push({
			name: node.from,
			from: node.name,
			type: 'from',
			x: -node.x,
			y: -node.y,
		})
	}
	return coords
}



const findCoords = (path: Coord[], target: string, coords: Coord[], memo: Record<string, [number, number]>, dead: Set<string>): [number, number] | undefined => {
	console.log(path, target)
	if (memo[target]) {
		return memo[target]
	}
	if (dead.has(target)) return // already resolving this up the stack
	dead.add(target)
	const nodes = coords.filter(x => x.name === target && !path.includes(x))

	while (nodes.length > 0) {
		const node = nodes.pop()!
		if (node.type === 'at') {
			memo[target] = [node.x, node.y]
		} else if (node.type === 'from') {
			const fromCoords = findCoords([...path, node], node.from, coords, memo, dead)
			if (fromCoords) {
				memo[target] = [node.x + fromCoords[0], node.y + fromCoords[1]]
			}
		} else if (node.type === 'away') {
			const middle = findCoords([...path, node], node.middle, coords, memo, dead)
			const opposite = findCoords([...path, node], node.opposite, coords, memo, dead)
			if (middle && opposite) {
				memo[target] = [middle[0] * 2 - opposite[0], middle[1] * 2 - opposite[1]]
			}
		} else if (node.type === 'between') {
			const fromCoordsA = findCoords([...path, node], node.a, coords, memo, dead)
			const fromCoordsB = findCoords([...path, node], node.b, coords, memo, dead)
			if (fromCoordsA && fromCoordsB) {
				memo[target] = [(fromCoordsA[0] + fromCoordsB[0]) / 2, (fromCoordsA[1] + fromCoordsB[1]) / 2]
			}
		}
		if (memo[target]) {
			break
		}


	}
	dead.delete(target)
	return memo[target]

}

export function part1(input: string) {
	const memo = {}
	const dead = new Set<string>()
	const coords = parseCoords(input)

	return findCoords([], "SHOVEL", coords, memo, dead)

}
export function part2(input: string) {
	const memo = {}
	const dead = new Set<string>()
	const coords = addExtraNodes(parseCoords(input))
	return findCoords([], "X", coords, memo, dead)


}