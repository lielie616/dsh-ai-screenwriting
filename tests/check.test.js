const check = require('../demo/check.js');
const assert = require('node:assert/strict');
const a='01 | A', b='02 | B', c='03 | C';
const cases=[
  [[a,b,c],[]],[[a,c],['缺少场号 02']],[[a,b,b,c],['重复场号 02']],
  [[b,a,c],['场次顺序不一致']],[[a,b,c,'04 | D'],['未知场号 04']],
  [[a,'02 | ',c],['第 2 行格式有误或缺译文','缺少场号 02']],
  [[a,'02 | Her brother hands Nora the recording.',c],[]],
  [[],['缺少场号 01','缺少场号 02','缺少场号 03']]
];
for(const [rows,expected] of cases) assert.deepEqual(check(rows.join('\r\n')).errors,expected);
console.log(cases.length+' structure cases passed');
