import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { filterItems, normalizeItems, newItem } from '../src/items.js'
const read = name => JSON.parse(readFileSync(new URL('../src/data/' + name, import.meta.url)))
const items = normalizeItems(read('items.json'))
test('Исходные 12 задач', () => assert.equal(items.length, 12))
test('Фильтры преподавателя', () => {
  for (const filter of read('filters.json')) assert.equal(filterItems(items, filter.id, '').length, filter.id === 'all' ? 12 : 4)
})
test('Поиск без учёта регистра и пробелов', () => assert.equal(filterItems(items, 'all', ' ЗАДАЧА 12 ').length, 1))
test('Пустой результат', () => assert.equal(filterItems(items, 'all', 'xxx').length, 0))
test('Пустое название отклоняется', () => assert.equal(newItem(items, '  ', 'new', 1), null))
test('Создание записи', () => assert.deepEqual(newItem(items, ' Тест ', 'doing', 2), { id: 13, title: 'Тест', status: 'doing', priority: 2 }))
test('Состояния из dataset', () => assert.deepEqual(read('ui_states.json').map(x => x.state), ['loading','error','empty','success']))
