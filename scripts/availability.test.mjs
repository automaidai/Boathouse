import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import {isDate, addDays, validStay, isBlocked, parseAvailability} from '../lib/availability.mjs';

const intervals = [{arrival:'2027-01-30',departure:'2027-02-03'}, {arrival:'2027-02-10',departure:'2027-02-12'}];

test('night boundaries allow adjacent stays but reject blocked and crossing stays',()=>{
 assert.equal(validStay('2027-01-28','2027-01-30',intervals,'2027-01-01'),true);
 assert.equal(validStay('2027-02-03','2027-02-10',intervals,'2027-01-01'),true);
 assert.equal(validStay('2027-01-29','2027-02-04',intervals,'2027-01-01'),false);
 assert.equal(validStay('2027-01-30','2027-02-01',intervals,'2027-01-01'),false);
 assert.equal(isBlocked('2027-02-02',intervals),true);
 assert.equal(isBlocked('2027-02-03',intervals),false);
 assert.equal(validStay('2027-01-29','2027-01-29',[], '2027-01-01'),false);
 assert.equal(validStay('2026-12-31','2027-01-02',[], '2027-01-01'),false);
});

test('real dates work across leap days, year boundaries and DST',()=>{
 assert.equal(isDate('2027-02-29'),false);
 assert.equal(isDate('2028-02-29'),true);
 assert.equal(isDate('2027-02-31'),false);
 assert.equal(addDays('2026-12-31'),'2027-01-01');
 assert.equal(addDays('2028-02-28'),'2028-02-29');
 assert.equal(addDays('2027-03-28'),'2027-03-29');
});

test('upstream failures and malformed intervals never become free dates',()=>{
 for(const payload of [{}, {ok:false,intervals:[]}, {ok:true}, {ok:true,intervals:[{arrival:'2027-02-30',departure:'2027-03-05'}]}, {ok:true,intervals:[{arrival:'2027-02-10',departure:'2027-02-09'}]}]) assert.throws(()=>parseAvailability(payload));
 assert.deepEqual(parseAvailability({ok:true,intervals:[]}).intervals,[]);
 assert.deepEqual(parseAvailability({ok:true,intervals:[{...intervals[0],name:'private',email:'private'}]}).intervals,[intervals[0]]);
});

const script = await readFile(new URL('./availability.gs',import.meta.url),'utf8');
function runSheet(rows,header=['Status','Anreise','Abreise']) {
 const reads=[];
 const context=vm.createContext({Sheets:{Spreadsheets:{Values:{get:(id,range,options)=>{
  reads.push([id,range,options.valueRenderOption,options.dateTimeRenderOption]);
  return {values:[header,...rows]};
 }}}},ContentService:{MimeType:{JSON:'json'},createTextOutput:text=>({setMimeType:()=>JSON.parse(text)})},Utilities:{formatDate:()=>{throw new Error('not used')}}});
 vm.runInContext(script,context);
 return {result:context.doGet(),reads};
}

test('sheet adapter only reads status and dates and excludes open/cancelled inquiries',()=>{
 const {result,reads}=runSheet([['Neu','2027-01-01','2027-01-09'],['Bestätigt','2027-01-30','2027-02-03'],['Storniert','2027-02-04','2027-02-10'],[' Blockiert ','2027-02-10','2027-02-12']]);
 assert.equal(result.ok,true);
 assert.deepEqual(JSON.parse(JSON.stringify(result.intervals)),intervals);
 assert.deepEqual(reads,[['1FoCS9L46vp3rGuXlePwf-eUIa0mF2CYhYHhPd5sKkkA',"'Anfragen'!B:D",'UNFORMATTED_VALUE','SERIAL_NUMBER']]);
});

test('sheet adapter fails closed on unknown status, invalid occupied dates or changed headers',()=>{
 assert.equal(runSheet([['Gebcuht','2027-01-01','2027-01-02']]).result.ok,false);
 assert.equal(runSheet([['Gebucht','2027-02-30','2027-03-04']]).result.ok,false);
 assert.equal(runSheet([],['Arrival','Departure','Status']).result.ok,false);
 assert.equal(runSheet([]).result.ok,true);
});


test('native Sheets serial dates are interpreted as calendar dates',()=>{
 const serial = date=>(Date.parse(date+'T00:00:00Z')-Date.UTC(1899,11,30))/86400000;
 const result=runSheet([['Bestätigt',serial('2027-03-28'),serial('2027-03-30')]]).result;
 assert.equal(result.ok,true);
 assert.equal(result.intervals[0].arrival,'2027-03-28');
 assert.equal(result.intervals[0].departure,'2027-03-30');
});

test('booking endpoint checks fresh availability before delivering an inquiry',async()=>{
 const source=await readFile(new URL('../app/api/booking/route.js',import.meta.url),'utf8');
 const code=source.replace("import {getAvailability} from '../../../lib/availability-server';",'const getAvailability = () => globalThis.__testAvailability();').replace("'../../../lib/availability.mjs'",JSON.stringify(new URL('../lib/availability.mjs',import.meta.url).href));
 const {POST}=await import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'));
 const oldFetch=globalThis.fetch;
 const oldSource=process.env.BOATHOUSE_BOOKING_WEBHOOK, oldKey=process.env.BOATHOUSE_BOOKING_API_KEY;
 process.env.BOATHOUSE_BOOKING_WEBHOOK='https://example.test/isolated-test-only';
 process.env.BOATHOUSE_BOOKING_API_KEY='test-only';
 const today='2090-01-01';
 const body={arrival:'2090-01-10',departure:'2090-01-12',guests:2,firstName:'Test',lastName:'Calendar',phone:'030123456',email:'calendar@example.test',message:'',requestId:'00000000-0000-4000-8000-000000000001'};
 const request=(payload=body)=>({headers:new Headers({'origin':'https://example.test','content-type':'application/json'}),nextUrl:new URL('https://example.test/api/booking'),text:async()=>JSON.stringify(payload)});
 let deliveries=0;
 globalThis.fetch=async()=>{deliveries++;return Response.json({ok:true});};
 try {
  globalThis.__testAvailability=async()=>({today,intervals:[{arrival:'2090-01-11',departure:'2090-01-14'}]});
  assert.equal((await POST(request())).status,409);
  assert.equal(deliveries,0);
  globalThis.__testAvailability=async()=>{throw new Error('source_down');};
  assert.equal((await POST(request())).status,503);
  assert.equal(deliveries,0);
  globalThis.__testAvailability=async()=>({today,intervals:[]});
  assert.equal((await POST(request({...body,departure:'2090-01-10'}))).status,400);
  assert.equal(deliveries,0);
  assert.equal((await POST(request())).status,200);
  assert.equal(deliveries,1);
 } finally {
  globalThis.fetch=oldFetch;
  delete globalThis.__testAvailability;
  if(oldSource===undefined) delete process.env.BOATHOUSE_BOOKING_WEBHOOK; else process.env.BOATHOUSE_BOOKING_WEBHOOK=oldSource;
  if(oldKey===undefined) delete process.env.BOATHOUSE_BOOKING_API_KEY; else process.env.BOATHOUSE_BOOKING_API_KEY=oldKey;
 }
});
