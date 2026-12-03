const getGrid = (input: string) => {
	return input.split('\n').filter(x => x.length > 0).flatMap((r, y) => r.split('').map((val, x) => ({ val, x, y })).filter(({ val }) => val !== '.'))
}

const squareId = (corners: { x: number, y: number }[]) => {
	return corners.map(({ x, y }) => `${x}-${y}`).toSorted((a, b) => a.localeCompare(b)).join(',')
}

export function part1(input: string) {
	const grid = getGrid(input)
	const maxX = grid.reduce((acc, v) => Math.max(acc, v.x), 0)
	const squares = new Set<string>()
	for (const tl of grid) {
		for (let trx = tl.x + 1; trx <= maxX; trx++) {
			const tr = grid.find(tr => tr.x === trx && tl.y === tr.y)
			if (tr) {
				const edge = trx - tl.x
				const by = tl.y + edge

				const bl = grid.find(bl => bl.x === tl.x && bl.y === by)
				const br = grid.find(br => br.x === tr.x && br.y === by)
				if (bl && br) {
					squares.add(squareId([tl, tr, bl, br]))
				}
			}
		}
	}
	return squares
}
export function part2(input: string) {
	const grid = getGrid(input)
	const squares = part1(input)
	for (const tl of grid) {
		for (const tr of grid) {
			if (tr.x >= tl.x && tr.y >= tl.y && (tr.x !== tl.x && tr.y !== tl.y)) {
				const xDiff = tr.x - tl.x
				const yDiff = tr.y - tl.y
				const bl = grid.find(bl => bl.x === tl.x - yDiff && bl.y === tl.y + xDiff)
				const br = grid.find(br => br.x === tr.x - yDiff && br.y === tr.y + xDiff)
				if (bl && br) {
					squares.add(squareId([tl, tr, bl, br]))
				}
			}
		}
	}
	return squares.size
}