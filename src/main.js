import { InstanceBase } from '@companion-module/base'
import { getActions } from './actions.js'
import { DEFAULT_PORT, getConfigFields } from './config.js'
import { NdiController } from './controller.js'
import { getFeedbacks } from './feedbacks.js'
import { UpgradeScripts } from './upgrades.js'

export { UpgradeScripts }

export default class NdiControllerInstance extends InstanceBase {
	/** @type {NdiController | undefined} */
	device

	#sourceCount = 0

	async init(config) {
		this.setActionDefinitions(getActions(this))
		this.setFeedbackDefinitions(getFeedbacks(this))
		await this.configUpdated(config)
	}

	async configUpdated(config) {
		await this.destroy()
		this.device = new NdiController(
			{ host: config.url, port: config.port || DEFAULT_PORT },
			{
				onStatus: (status, message) => this.updateStatus(status, message),
				onLog: (level, message) => this.log(level, message),
				onChange: () => this.#showState(),
			},
		)
		this.checkAllFeedbacks()
		void this.device.poll()
	}

	async destroy() {
		this.device?.destroy()
		this.device = undefined
	}

	getConfigFields() {
		return getConfigFields()
	}

	#showState() {
		const { sources } = this.device
		if (sources.length !== this.#sourceCount) {
			this.#sourceCount = sources.length
			this.setVariableDefinitions(
				Object.fromEntries(sources.map((_, i) => [`source${i + 1}`, { name: `Name of source ${i + 1}` }])),
			)
		}
		this.setVariableValues(Object.fromEntries(sources.map((label, i) => [`source${i + 1}`, label])))
		this.checkFeedbacks('source_button')
	}
}
