const {test} = require('node:test'), assert = require('node:assert/strict');
const {parseNumber, calculate, briefText} = require('../scripts/city-services/tools.js');
for (const [raw,expected] of [['0',0],[' 0,25 ',.25],['1 234 567,89',1234567.89],['1\u00a0234.5',1234.5],['1\u202f234',1234],['1000000000000',1e12]]) test('strict numeric input '+raw,()=>assert.equal(parseNumber(raw),expected));
for (const raw of ['', ' ', '-1', '-0', '+1', '1e3', 'Infinity', 'NaN', '12foo', '1,2.3', '1 23', '1  234', '1,000,000', '.5', '1.', '0.0000001', '1000000000001', '<script>']) test('reject malformed/empty/range '+JSON.stringify(raw),()=>assert.throws(()=>parseNumber(raw)));
test('integer counts have a separate bounded contract',()=>{assert.equal(parseNumber('10 000',10000,true),10000);for(const v of ['1.5','10001'])assert.throws(()=>parseNumber(v,10000,true));});
test('creator sum and CPM use entered forecasts, including decimal commas',()=>{
 assert.deepEqual(calculate('influencer-marketing',[{cost:'1 200,50',views:'2000'},{cost:'799,50',views:'3000'}]),{cost:2000,views:5000,cpm:400});
 assert.deepEqual(calculate('influencer-marketing',[{cost:'0',views:'0'}]),{cost:0,views:0,cpm:null});
 assert.deepEqual(calculate('influencer-marketing',[{cost:'200',views:'0'}]),{cost:200,views:0,cpm:null});
});
test('Telegram keeps official Ads and direct placements separate',()=>{
 assert.deepEqual(calculate('telegram-marketing',[{budget:'600',rate:'20',cost:'90',views:'3000'}]),{budget:600,adsViews:30000,directCost:90,directViews:3000,directCPM:30});
 assert.deepEqual(calculate('telegram-marketing',[{budget:'0',rate:'20',cost:'0',views:'0'}]),{budget:0,adsViews:0,directCost:0,directViews:0,directCPM:null});
 assert.throws(()=>calculate('telegram-marketing',[{budget:'600',rate:'0',cost:'90',views:'3000'}]));
});
test('outdoor counts locations × 30-day periods and adds per-row production/extras once',()=>{
 assert.deepEqual(calculate('outdoor-advertising',[{count:'2',periods:'3',rate:'100',production:'50',extras:'25'},{count:'1',periods:'2',rate:'200',production:'100',extras:'0'}]),{placement:1000,production:150,extras:25,total:1175});
 assert.deepEqual(calculate('outdoor-advertising',[{count:'0',periods:'0',rate:'0',production:'0',extras:'0'}]),{placement:0,production:0,extras:0,total:0});
});
test('empty values are never silently zero and all aggregate/ratio overflow is refused',()=>{
 for (const [service,rows] of [
  ['influencer-marketing',[{cost:'',views:'2'}]],
  ['influencer-marketing',[{cost:'1000000000000',views:'0.000001'}]],
  ['telegram-marketing',[{budget:'1000000000000',rate:'0.000001',cost:'0',views:'0'}]],
  ['outdoor-advertising',[{count:'10000',periods:'10000',rate:'1000000000000',production:'0',extras:'0'}]],
  ['outdoor-advertising',[{count:'1.5',periods:'1',rate:'1',production:'0',extras:'0'}]]
 ]) assert.throws(()=>calculate(service,rows));
 assert.throws(()=>calculate('other',[{}])); assert.throws(()=>calculate('influencer-marketing',[])); assert.throws(()=>calculate('influencer-marketing',Array(21).fill({cost:'1',views:'1'})));
});
for (const locale of ['uz','ru']) test('export retains actual user text, checklist states and entered assumptions '+locale,()=>{
 const value=briefText({locale,city:'SYNTHETIC CITY',service:'SYNTHETIC SERVICE',answers:[{prompt:'SYNTHETIC QUESTION',value:' <img src=x onerror=alert(1)> '},{prompt:'EMPTY',value:''}],checks:[{label:'CHECK A',checked:true},{label:'CHECK B',checked:false}],assumptions:['Cost: 20 UZS'],result:'CPM: 10'});
 for(const token of ['SYNTHETIC CITY','SYNTHETIC SERVICE','SYNTHETIC QUESTION','<img src=x onerror=alert(1)>','EMPTY','[x] CHECK A','[ ] CHECK B','Cost: 20 UZS','CPM: 10'])assert.ok(value.includes(token),token);
 assert.doesNotMatch(value,/undefined|NaN|Infinity/);
});
