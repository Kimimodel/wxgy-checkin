'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { nextIndex, resolveActive, nextActiveId } = require('../lib/rotate');

const photos = [{ id: 'a' }, { id: 'b' }, { id: 'c' }];

test('nextIndex：顺序循环，末尾回到第一张', () => {
  assert.equal(nextIndex(0, 3), 1);
  assert.equal(nextIndex(1, 3), 2);
  assert.equal(nextIndex(2, 3), 0);
});

test('nextIndex：只有一张时原地不动，空列表与非法索引有兜底', () => {
  assert.equal(nextIndex(0, 1), 0);
  assert.equal(nextIndex(-1, 0), -1);
  assert.equal(nextIndex(5, 3), 1, '越界索引按第一张处理再前进');
  assert.equal(nextIndex(0, 1.5), -1, '非整数数量视为空列表');
});

test('resolveActive：找到当前照片，id 失效时回落到第一张', () => {
  assert.deepEqual(resolveActive(photos, 'b'), { item: { id: 'b' }, index: 1 });
  assert.deepEqual(resolveActive(photos, 'gone'), { item: { id: 'a' }, index: 0 });
  assert.deepEqual(resolveActive([], 'a'), { item: null, index: -1 });
});

test('nextActiveId：关闭轮换或不足两张时不切换', () => {
  assert.equal(nextActiveId(photos, 'a', false), null);
  assert.equal(nextActiveId([{ id: 'a' }], 'a', true), null);
  assert.equal(nextActiveId(photos, 'gone', true), null);
});

test('nextActiveId：用掉中间一张后指向下一张，末尾回绕到第一张', () => {
  assert.equal(nextActiveId(photos, 'a', true), 'b');
  assert.equal(nextActiveId(photos, 'b', true), 'c');
  assert.equal(nextActiveId(photos, 'c', true), 'a');
});
