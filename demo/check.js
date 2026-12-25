'use strict';
function inspectScenes(text, ids = ['01','02','03']) {
  const rows = [], errors = [], seen = new Set();
  text.split(/\r?\n/).forEach((line,i) => {
    if (!line.trim()) return;
    const m = /^(\d+)\s*\|\s*(.+)$/.exec(line.trim());
    if (!m) { errors.push('第 '+(i+1)+' 行格式有误或缺译文'); return; }
    const id=m[1];
    if (seen.has(id)) errors.push('重复场号 '+id);
    if (!ids.includes(id)) errors.push('未知场号 '+id);
    seen.add(id);
    rows.push({id, translation:m[2]});
  });
  for (const id of ids) if (!seen.has(id)) errors.push('缺少场号 '+id);
  if (!errors.length && rows.some((row,i)=>row.id!==ids[i])) errors.push('场次顺序不一致');
  return {errors,rows};
}
if (typeof module !== 'undefined') module.exports = inspectScenes;
