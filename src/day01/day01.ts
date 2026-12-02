export function part1(input: string) {
	const lines = input.split("\n").filter(line => line.length > 0);
	const counts = lines.reduce<Record<string, number>>((acc, line) => {
		acc[line] ||= 0
		acc[line] += 1
		return acc
	}, {})
	const res = Object.entries(counts).sort((a, b) => b[1] - a[1])
		.filter((_x, i) => i < 3)
		.reduce<number>((acc, [x]) => acc * Number(x), 1)
	return res
}
export function part2(input: string) {
	const lines = input.split("\n").filter(line => line.length > 0);
	const counts = lines.reduce<Record<string, number>>((acc, line) => {
		acc[line] ||= 0
		acc[line] += 1
		return acc
	}, {})
	const res = Object.entries(counts).sort((a, b) => a[1] - b[1])
		.filter((_x, i) => i < 3)
		.reduce<number>((acc, [x]) => acc * Number(x), 1)
	return res
}