import assert from 'node:assert/strict'
import { once } from 'node:events'
import http from 'node:http'
import { test } from 'node:test'
import { NdiController } from '../src/controller.js'

test('reads the sources and switches them', async (t) => {
	const requests = []
	const server = http
		.createServer((req, res) => {
			if (req.method === 'POST') requests.push(req.url)
			res.end(JSON.stringify({ sources: [{ label: 'Cam 1' }, {}], targets: [{ selectedSource: 1 }] }))
		})
		.listen(0, '127.0.0.1')
	await once(server, 'listening')
	const device = new NdiController(
		{ host: '127.0.0.1', port: server.address().port },
		{ onStatus: () => {}, onLog: () => {}, onChange: () => {} },
	)
	t.after(() => {
		device.destroy()
		server.close()
		server.closeAllConnections()
	})
	await device.poll()
	assert.deepEqual(device.sources, ['Cam 1', ''])
	assert.deepEqual([device.isSelected(2, 1), device.isSelected(1, 1), device.isSelected(1, 2)], [true, false, false])
	await device.setCrosspoint(1, 1)
	assert.deepEqual(requests, ['/setmatrix?source=1&target=1'])
})
