const parseInput = (input: string) => {
	const lines = input.split('\n').map(x => x.split(': '))
	const seed = lines[0][1]
	const start = Number(lines[1][1])
	const length = Number(lines[2][1])
	return { seed, start, length }
}
export function part1(input: string) {
	const { seed, start, length } = parseInput(input)
	let str = seed
	let step = 1
	while (str.length < start + length) {
		str += str.slice(step - 1, step - 1 + step).split('').reverse().join('')
		step += 1
	}
	return str.slice(start - 1, start - 1 + length)
}

const findChar = (seed: string, position: number) => {
	const length = seed.length
	while (position > length) {
		const diff = position - length
		let step = Math.floor(Math.sqrt(2 * diff))
		while (step * (step + 1) / 2 < diff) {
			step++
		}
		while (step > 1 && (step - 1) * step / 2 >= diff) {
			step--
		}
		const offset = diff - step * (step - 1) / 2
		position = 2 * step - offset
	}
	return seed[position - 1]
}

export function part2(input: string) {
	let { seed, start, length } = parseInput(input)
	start += 100000000000000
	let str = ''
	for (let i = start; i < start + length; i++) {
		str += findChar(seed, i)
	}
	return str
}