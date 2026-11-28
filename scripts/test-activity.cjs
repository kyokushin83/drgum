const assert=require('node:assert/strict');
const {summarize}=require('../activity.js');
const fixture={schemaVersion:1,updatedAt:'2026-11-28T00:00:00Z',cases:[
 {country:'일본',departureMonth:'2025-12',preparationChecks:[true,true,true,true],name:'MUST NOT PUBLISH',phone:'MUST NOT PUBLISH'},
 {country:'미국',departureMonth:'2026-10',preparationChecks:[true,false,true,false]},
 {country:'일본',departureMonth:null,preparationChecks:[false,false,false,false]},
 {country:'<script>',departureMonth:'2026-10',preparationChecks:[true,true,true,true]}
]};
const board=summarize(fixture);
assert.equal(board.cases.length,3);
assert.equal(board.latest,'2026-10');
assert.equal(board.checked,1);
assert.deepEqual(board.countries,[['일본',2],['미국',1]]);
assert(!JSON.stringify(board).includes('MUST NOT PUBLISH'));
assert.throws(()=>summarize({...fixture,cases:[]}));
assert.throws(()=>summarize({...fixture,updatedAt:'invalid'}));
console.log('PASS: statistics, chronology, partial records, empty/error states and public-field projection');
