interface Link {
	from: string
	to: string[]
}
interface Vec2 {
	x: number
	y: number
}

const getLinks = (input: string) => {
	return input.split('\n').filter(x => x.length > 0).map(x => {
		const [start, end] = x.split('-')
		return { from: start, to: end.split(',') }
	})
}

const consolidateLinks = (links: Link[]) => {
	const res: Record<string, string[]> = {}
	for (const link of links) {
		res[link.from] ??= []
		res[link.from].push(...link.to)
		for (const dest of link.to) {
			res[dest] ??= []
			res[dest].push(link.from)
		}
	}
	return Object.entries(res).map(x => ({ from: x[0], to: x[1] }))
}

export function part1(input: string) {
	let links = consolidateLinks(getLinks(input))
	const corners = links.filter(l => l.to.length === 2)
	links = links.filter(x => !corners.includes(x))
	const bags = corners.map(x => ([[x]]))
	while (links.length > 1) {
		for (const bag of bags) {
			const lastDiagRow = bag.at(-1)!
			const newDiagRow = links.filter(l => lastDiagRow.some(x => x.to.includes(l.from)))
			links = links.filter(x => !newDiagRow.includes(x))
			bag.push(newDiagRow)
		}
	}
	return links[0].from
}

const getPath = (pathMemo: Record<string, number> = {}) => (from: Link, links: Link[], target: string) => {
	const key = from.from + '-' + target
	if (pathMemo[key] !== undefined) {
		return pathMemo[key]
	}
	let visited = new Set<Link>()
	let queue = [from]
	let steps = 0
	while (true) {
		if (queue.some(x => x.from === target)) {
			pathMemo[key] = steps
			return steps
		}
		const newQueue: Link[] = []
		for (const node of queue) {
			for (const leaf of node.to.map(x => links.find(y => y.from === x)!)) {
				if (!visited.has(leaf)) {
					newQueue.push(leaf)
					visited.add(leaf)
				}
			}
		}
		queue = newQueue
		steps += 1

	}
}


const dist = (x: number, y: number, c: { x: number; y: number }) => Math.abs(x - c.x) + Math.abs(y - c.y)

export function part2(input: string) {
	let links = consolidateLinks(getLinks(input))
	const corners = links.filter(x => x.to.length === 2)

	const path = getPath()
	const TL = corners[0]
	const BR = corners.reduce<[number, Link | null] | null>((acc, v) => {
		const dist = path(v, links, TL.from)
		if (acc === null || dist > acc[0]) {
			return [dist, v]
		}
		return acc
	}, null)![1]!
	const [BL, TR] = corners.filter(x => x !== TL && x !== BR)


	const fillSide = (start: Link, end: Link, sideLength: number, links: Link[], grid: Map<string, { x: number, y: number }>, coords: (i: number) => ({ x: number, y: number })) => {
		let last = start
		for (let i = 1; i < sideLength; i++) {
			for (const link of links.filter(x => x.to.includes(last.from))) {
				if (path(start, links, link.from) === i && path(end, links, link.from) === sideLength - i) {
					grid.set(link.from, coords(i))
					last = link
				}
			}
		}
	}
	const sideLength = path(TL, links, TR.from)
	const grid: Map<string, Vec2> = new Map([
		[TL.from, { x: 0, y: 0 }],
		[TR.from, { x: 0, y: sideLength }],
		[BL.from, { x: sideLength, y: 0 }],
		[BR.from, { x: sideLength, y: sideLength }]]
	)
	fillSide(TL, TR, sideLength, links, grid, i => ({ x: 0, y: i }))
	fillSide(TL, BL, sideLength, links, grid, i => ({ x: i, y: 0 }))
	fillSide(TR, BR, sideLength, links, grid, i => ({ x: i, y: sideLength }))
	fillSide(BL, BR, sideLength, links, grid, i => ({ x: sideLength, y: i }))
	for (let y = 1; y < sideLength; y++) {
		const left = grid.entries().find(([k, v]) => v.y === y && v.x === 0)![0]
		const right = grid.entries().find(([k, v]) => v.y === y && v.x === sideLength)![0]
		const lLink = links.find(x => x.from === left)!
		const rLink = links.find(x => x.from === right)!
		console.log(y)
		fillSide(lLink, rLink, sideLength, links, grid, (i) => ({ x: i, y }))
	}

	const arrow = (p: Vec2, q: Vec2): Vec2 => ({ x: p.x - q.x, y: p.y - q.y })

	const real1 = { x: 47, y: 30 }
	const real2 = { x: 29, y: 59 }
	const real3 = { x: 56, y: 35 }

	const local1to2 = arrow(grid.get('2')!, grid.get('1')!)
	const local1to3 = arrow(grid.get('3')!, grid.get('1')!)
	const local1to2026 = arrow(grid.get('2026')!, grid.get('1')!)

	const real1to2 = arrow(real2, real1)
	const real1to3 = arrow(real3, real1)

	const denominator = local1to2.x * local1to3.y - local1to2.y * local1to3.x
	const a = (local1to2026.x * local1to3.y - local1to2026.y * local1to3.x) / denominator
	const b = (local1to2.x * local1to2026.y - local1to2.y * local1to2026.x) / denominator

	const x = real1.x + a * real1to2.x + b * real1to3.x
	const y = real1.y + a * real1to2.y + b * real1to3.y
	return x + ',' + y

}