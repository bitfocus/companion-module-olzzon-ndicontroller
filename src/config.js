export const DEFAULT_PORT = 5901

export function getConfigFields() {
	return [
		{
			type: 'textinput',
			id: 'url',
			label: 'Address of the computer that runs NDI Controller',
			width: 8,
			default: '127.0.0.1',
			minLength: 1,
		},
		{
			type: 'number',
			id: 'port',
			label: 'Port',
			width: 4,
			default: DEFAULT_PORT,
			min: 1,
			max: 65535,
		},
	]
}
