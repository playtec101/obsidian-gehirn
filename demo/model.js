/* Public synthetic reference model. No real documents, server calls or AI. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.DemoModel = api;
})(typeof window !== 'undefined' ? window : null, function () {
  'use strict';
  const records = Object.freeze([
    {id:'DEMO-START',path:'Start.md',title:'Willkommen',text:'Fiktives Beispiel: Ein Wissensarchiv mit echten Ordnerpfaden, verknüpften Dateien und nachvollziehbaren Quellen.'},
    {id:'DEMO-BB',path:'Bibliothekar/Übersicht.md',title:'Bibliothekar',text:'Hier beginnt die Navigation. Der öffentliche Beispiel-Bibliothekar hat keinen Zugriff auf ein Produktivsystem.'},
    {id:'DEMO-EIN-01',path:'Finanzen/Einkäufe/2026/Januar/Beispielbeleg-A.md',title:'Beispielbeleg A',text:'FIKTIVER DEMOBELEG. Datum 15.01.2026, Gesamtbetrag 12,34 EUR.',facts:{kind:'einkauf',date:'2026-01-15',amountMinor:1234,currency:'EUR',evidence:'Gesamtbetrag'}},
    {id:'DEMO-EIN-02',path:'Finanzen/Einkäufe/2026/Februar/Beispielbeleg-B.md',title:'Beispielbeleg B',text:'FIKTIVER DEMOBELEG. Datum 12.02.2026, Gesamtbetrag 23,45 EUR.',facts:{kind:'einkauf',date:'2026-02-12',amountMinor:2345,currency:'EUR',evidence:'Gesamtbetrag'}},
    {id:'DEMO-RE-01',path:'Finanzen/Rechnungen/Beispielrechnung.md',title:'Beispielrechnung',text:'FIKTIVE DEMORECHNUNG. Datum und Betrag in diesem Beispiel absichtlich nicht vollständig erfasst.',facts:{kind:'rechnung',date:'2026-01-20'}},
    {id:'DEMO-HA-01',path:'Haus/Wartung/Beispiel-Termin.md',title:'Wartungstermin',text:'FIKTIVER DEMOTERMIN. Die Beispielwartung ist am 03.03.2026 vorgesehen.',facts:{kind:'wartung',date:'2026-03-03',evidence:'Termin'}},
    {id:'DEMO-HA-02',path:'Haus/Garten/Beispielplan.md',title:'Gartenplan',text:'Fiktive Notiz über eine kleine Kräuterfläche.'},
    {id:'DEMO-WI-01',path:'Wissen/Lernen/Index-Grundlagen.md',title:'Index-Grundlagen',text:'Stabile Quellenreferenzen und maschinenlesbare Felder statt erfundener Antworten.'},
    {id:'DEMO-WI-02',path:'Wissen/Lesen/Beispielnotiz.md',title:'Lesenotiz',text:'Eine synthetische, neutrale Lesenotiz.'},
    {id:'DEMO-TE-01',path:'Technik/Dokumentation/Beispielgerät.md',title:'Gerätenotiz',text:'Fiktives Gerät mit allgemeiner Dokumentation. Keine echten IP-Adressen oder Zugangsdaten.'}
  ].map(Object.freeze));
  const byId = new Map(records.map(r => [r.id, r]));
  const folders = new Map();
  folders.set('',{path:'',name:'Hauptordner',parent:null,children:[],files:[]});
  for (const record of records) {
    const parts=record.path.split('/'); parts.pop(); let here=folders.get('');
    for (const name of parts) {
      const p=here.path ? here.path+'/'+name : name;
      if (!folders.has(p)) { folders.set(p,{path:p,name,parent:here.path,children:[],files:[]}); here.children.push(p); }
      here=folders.get(p);
    }
    here.files.push(record.id);
  }
  function folderOf(r) { return r.path.split('/').slice(0,-1).join('/'); }
  function children(path) { const f=folders.get(path); return f ? {folders:f.children.map(p=>folders.get(p)),files:f.files.map(id=>byId.get(id))} : null; }
  function breadcrumb(path) { const f=folders.get(path); if(!f)return []; const out=[f];while(out[0].parent!==null)out.unshift(folders.get(out[0].parent));return out; }
  function count(path) { const v=children(path); return v?v.files.length+v.folders.reduce((a,f)=>a+count(f.path),0):0; }
  function latest(kind) {
    const rows=records.filter(r=>r.facts?.kind===kind);
    const validDate=d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&!Number.isNaN(Date.parse(d))&&new Date(d+'T00:00:00Z').toISOString().slice(0,10)===d;
    if(rows.some(r=>!validDate(r.facts.date)))return {ok:false,reason:'Keine eindeutige Chronologie belegt.'};
    rows.sort((a,b)=>b.facts.date.localeCompare(a.facts.date));
    if(!rows.length||rows.filter(r=>r.facts.date===rows[0].facts.date).length!==1)return {ok:false,reason:'Keine eindeutige Quelle vorhanden.'};
    return {ok:true,record:rows[0]};
  }
  function query(question) {
    const kind=question==='latest-purchase'?'einkauf':question==='latest-service'?'wartung':question==='invoice-amount'?'rechnung':null;
    if(!kind)return {ok:false,reason:'Diese Demo beantwortet nur die drei angegebenen Beispiel-Fragefamilien.'};
    const pick=latest(kind); if(!pick.ok)return pick; const f=pick.record.facts;
    if(kind==='wartung')return {ok:true,answer:f.date.split('-').reverse().join('.'),source:pick.record,evidence:f.evidence};
    if(!Number.isSafeInteger(f.amountMinor)||f.amountMinor<0||f.currency!=='EUR'||!f.evidence)return {ok:false,reason:'Kein eindeutig belegter Betrag; die Beispielrechnung ist absichtlich unvollständig.',source:pick.record};
    const answer=(f.amountMinor/100).toLocaleString('de-DE',{minimumFractionDigits:2,maximumFractionDigits:2})+' EUR';
    return {ok:true,answer,source:pick.record,evidence:f.evidence};
  }
  return Object.freeze({records,folders,byId,children,breadcrumb,count,folderOf,query});
});
