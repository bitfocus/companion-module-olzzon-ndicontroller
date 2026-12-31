import { InstanceStatus } from '@companion-module/base'

const POLL_INTERVAL = 300
const RETRY_INTERVAL = 5000
const TIMEOUT = 5000

export class NdiController {
	/** @type {string[]} */
	sources = []
	/** @type {(number | undefined)[]} the selected source of each target, counted from 0 */
	selected = []

	#url
	#events
	#abort = new AbortController()
	#timer
	#connected = false

	/**
	 * @param {{ host: string, port: number }} options
	 * @param {{ onStatus: Function, onLog: Function, onChange: Function }} events
	 */
	constructor({ host, port }, events) {
		this.#events = events
		if (!host) {
			events.onStatus(InstanceStatus.BadConfig, 'Enter the address of NDI Controller')
			return
		}
		this.#url = `http://${host}:${port}`
		events.onStatus(InstanceStatus.Connecting)
	}

	destroy() {
		clearTimeout(this.#timer)
		this.#abort.abort()
	}

	/** Reads the state again and again until destroy() is called */
	async poll() {
		if (!this.#url) return
		try {
			const state = await (await this.#request('GET', '/state')).json()
			this.#update(state)
			if (!this.#connected) this.#events.onStatus(InstanceStatus.Ok)
			this.#connected = true
		} catch (err) {
			if (this.#abort.signal.aborted) return
			this.#connected = false
			this.#events.onStatus(InstanceStatus.ConnectionFailure, err.cause?.message ?? err.message)
		}
		this.#timer = setTimeout(() => this.poll(), this.#connected ? POLL_INTERVAL : RETRY_INTERVAL)
	}

	/** @param {number} source @param {number} target both counted from 1 */
	async setCrosspoint(source, target) {
		if (!this.#url) return
		try {
			await this.#request('POST', `/setmatrix?source=${source}&target=${target}`)
		} catch (err) {
			if (this.#abort.signal.aborted) return
			this.#events.onLog('warn', `Setting the cross point failed: ${err.cause?.message ?? err.message}`)
		}
	}

	/** @param {number} source @param {number} target both counted from 1 */
	isSelected(source, target) {
		return this.selected[target - 1] === source - 1
	}

	async #request(method, path) {
		const res = await fetch(this.#url + path, {
			method,
			signal: AbortSignal.any([this.#abort.signal, AbortSignal.timeout(TIMEOUT)]),
		})
		if (!res.ok) throw new Error(`NDI Controller answered with ${res.status} ${res.statusText}`.trim())
		return res
	}

	#update({ sources = [], targets = [] }) {
		const labels = sources.map((source) => source.label ?? '')
		const selected = targets.map((target) => target.selectedSource)
		if (JSON.stringify([labels, selected]) === JSON.stringify([this.sources, this.selected])) return
		this.sources = labels
		this.selected = selected
		this.#events.onChange()
	}
}
