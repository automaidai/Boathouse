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
 const sheet={getLastRow:()=>rows.length+1, getRange:(row,col,count,width)=>{
  reads.push([row,col,count,width]);
  return {getDisplayValues:()=>[header],getValues:()=>rows};
 }};
 const context=vm.createContext({SpreadsheetApp:{getActiveSpreadsheet:()=>({getSheetByName:name=>name==='Anfragen'?sheet:null})},ContentService:{MimeType:{JSON:'json'},createTextOutput:text=>({setMimeType:()=>JSON.parse(text)})},Utilities:{formatDate:()=>{throw new Error('not used')}}});
 vm.runInContext(script,context);
 return {result:context.doGet(),reads};
}

test('sheet adapter only reads status and dates and excludes open/cancelled inquiries',()=>{
 const {result,reads}=runSheet([['Neu','2027-01-01','2027-01-09'],['Bestätigt','2027-01-30','2027-02-03'],['Storniert','2027-02-04','2027-02-10'],[' Blockiert ','2027-02-10','2027-02-12']]);
 assert.equal(result.ok,true);
 assert.deepEqual(JSON.parse(JSON.stringify(result.intervals)),intervals);
 assert.deepEqual(reads,[[1,2,1,3],[2,2,4,3]]);
});

test('sheet adapter fails closed on unknown status, invalid occupied dates or changed headers',()=>{
 assert.equal(runSheet([['Gebcuht','2027-01-01','2027-01-02']]).result.ok,false);
 assert.equal(runSheet([['Gebucht','2027-02-30','2027-03-04']]).result.ok,false);
 assert.equal(runSheet([],['Arrival','Departure','Status']).result.ok,false);
 assert.equal(runSheet([]).result.ok,true);
});
