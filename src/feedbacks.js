import { combineRgb } from '@companion-module/base'
import { SOURCE, TARGET } from './options.js'

export function getFeedbacks(instance) {
	return {
		source_button: {
			type: 'boolean',
			name: 'Source is selected for a target',
			defaultStyle: { color: combineRgb(100, 100, 100), bgcolor: combineRgb(0, 255, 0) },
			options: [SOURCE, TARGET],
			callback: ({ options }) => instance.device?.isSelected(options.srcNumber, options.trgNumber) ?? false,
		},
	}
}
