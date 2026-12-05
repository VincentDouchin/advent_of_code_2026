type Button = {
	type: 'add' | 'mul' | 'div'
	digit: number
} | {
	type: 'rep'
	digit: number
	origin: number
} | {
	type: 'oct' | 'rem'
}

const getButtons = (input: string): Button[] => {
	return input.split(' ').map(x => x.split('').slice(1, -1).join('')).map(x => {
		if (x === 'oct') {
			return { type: x }
		} else if (x === 'bksp') {
			return { type: 'rem' }
		} else if (x.startsWith('*')) {
			return { type: 'mul', digit: Number(x.split('')[1]) }
		} else if (x.startsWith('/')) {
			return { type: 'div', digit: Number(x.split('')[1]) }
		} else if (x.includes('->')) {
			return { type: 'rep', origin: Number(x.split('')[0]), digit: Number(x.split('')[3]) }
		} else {
			return { type: 'add', digit: Number(x) }
		}
	})
}

const press = (number: number, button: Button) => {
	switch (button.type) {
		case 'add': {
			return Number(String(number) + String(button.digit))
		}
		case 'mul': {
			return number * button.digit
		}
		case 'div': {
			return Math.floor(number / button.digit)
		}
		case "oct": {
			return Number(number.toString(8))
		}
		case "rem": {
			return Number(String(number).split('').slice(0, -1).join(''))
		}
		case "rep": {
			return Number(String(number).replace(new RegExp(String(button.origin), 'g'), String(button.digit)))
		}
	}
}

const pathPart1 = (input: number, steps = 0, memo: Set<number>, buttons: Button[], pressed: Button[]) => {
	memo.add(input)
	if (pressed.length === 3) {
		return
	}
	for (const button of buttons) {
		pathPart1(press(input, button), steps + 1, memo, buttons, [...pressed, button])
	}

}
const pathPart2 = (input: number, steps = 0, memo: Set<number>, buttons: Button[], pressed: Button[]) => {
	if (input > 9999 || memo.has(input)) {
		return
	}
	memo.add(input)
	for (const button of buttons) {
		pathPart2(press(input, button), steps + 1, memo, buttons, [...pressed, button])
	}

}

export function part1(input: string) {
	const buttons = getButtons(input)
	const memo = new Set<number>()
	pathPart1(0, 0, memo, buttons, [])
	return [...memo].reduce((acc, v) => acc + v, 0)
}
export function part2(input: string) {
	const buttons = getButtons(input)
	const memo = new Set<number>()
	pathPart2(0, 0, memo, buttons, [])
	return [...memo].reduce((acc, v) => acc + v, 0)

}