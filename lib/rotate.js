'use strict';

// 多张打卡照片的轮换计算。纯函数，不碰文件系统，方便单元测试。

/** 归一化索引：非法或越界回落到 0，空列表返回 -1 */
function clampIndex(i, count) {
  if (!Number.isInteger(count) || count <= 0) return -1;
  return Number.isInteger(i) && i >= 0 && i < count ? i : 0;
}

/** 轮换时的下一张索引；只有一张时原地不动 */
function nextIndex(current, count) {
  const i = clampIndex(current, count);
  if (i < 0) return -1;
  if (count === 1) return 0;
  return (i + 1) % count;
}

/** 找到当前生效的照片；当前 id 失效时回落到第一张 */
function resolveActive(list, activeId) {
  if (!Array.isArray(list) || !list.length) return { item: null, index: -1 };
  const i = list.findIndex((it) => it && it.id === activeId);
  const index = i >= 0 ? i : 0;
  return { item: list[index], index };
}

/** 用掉某张照片后，算出下一张应生效的 id；不需要轮换时返回 null */
function nextActiveId(list, usedId, rotate) {
  if (!rotate || !Array.isArray(list) || list.length < 2) return null;
  const i = list.findIndex((it) => it && it.id === usedId);
  if (i < 0) return null;
  return list[nextIndex(i, list.length)].id;
}

module.exports = { nextIndex, resolveActive, nextActiveId };
