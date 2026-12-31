import { SOURCE, TARGET } from './options.js'

export function getActions(instance) {
	return {
		set_crosspoint: {
			name: 'Set Cross Point',
			options: [SOURCE, TARGET],
			callback: ({ options }) => instance.device?.setCrosspoint(options.srcNumber, options.trgNumber),
		},
	}
}
