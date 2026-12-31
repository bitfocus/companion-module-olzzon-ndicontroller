const number = (id, label) => ({ type: 'number', id, label, default: 1, min: 1, max: 100, asInteger: true })

export const SOURCE = number('srcNumber', 'Source number')
export const TARGET = number('trgNumber', 'Target number')
