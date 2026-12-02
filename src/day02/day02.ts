export function part1(input: string) {

	const program = input.split('')
	const path = "roygbv".split('')
	let dist = 0
	let last = 'r'
	for (const color of program) {
		if (color === last) {
			dist += 6
		} else {
			let d = path.indexOf(color) - path.indexOf(last)
			if (d < 0) {
				d += 6
			}
			dist += d
			last = color
		}
	}
	return dist
}
export function part2(input: string) {
	const program = input.split('')
	const path = "oygbvr".split('')
	const newProgram = program.sort((a, b) => path.indexOf(b) - path.indexOf(a)).join('')
	return part1(newProgram)
}