const getBarcodes = (input: string) => {
	return input.split('\n').filter(x => x.length > 0).map(x => x.split(''))
}
const getBarcode = (input: string) => {
	return input.split('').filter(x => x !== '\n')
}

const identical = (arr: string[]) => {
	return [...new Set(arr)].filter(x => x !== '?' && x !== undefined).length <= 1
}
// 7373
export function part1(input: string) {
	const barcodes = getBarcodes(input)
	let int = 0
	for (let barcode of barcodes) {
		for (let i = 1; i <= barcode.length; i++) {
			let parts = []
			let tempBarcode = [...barcode]
			while (tempBarcode.length > i) {
				parts.push(tempBarcode.slice(0, i))
				tempBarcode = tempBarcode.slice(i)
			}
			parts.push(tempBarcode)
			if (parts[0].every((_x, i) => identical(parts.map(x => x[i])))) {
				int += i
				break
			}
		}

	}
	return int
}
export function part2(input: string) {
	const barcodes = [getBarcode(input)]
	let int = 0
	for (let barcode of barcodes) {
		for (let i = 1; i <= barcode.length; i++) {
			let parts = []
			let tempBarcode = [...barcode]
			while (tempBarcode.length > i) {
				parts.push(tempBarcode.slice(0, i))
				tempBarcode = tempBarcode.slice(i)
			}
			parts.push(tempBarcode)
			if (parts[0].every((_x, i) => identical(parts.map(x => x[i])))) {
				int += i
				break
			}
		}

	}
	return int
}