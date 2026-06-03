// data.js — All diesel log entries
// To add a new entry, insert an object into the LOGS array:
// { date: 'YYYY-MM-DD', type: 'supply' | 'consumption', gen: 'GEN-A' | 'GEN-B' | 'GEN-C' | 'TANK-1', litres: Number, officer: 'Name', note: 'Text' }

const LOGS = [
  { date:'2025-06-02', type:'consumption', gen:'GEN-A',  litres:80,   officer:'Adaeze O.', note:'8hrs runtime' },
  { date:'2025-06-02', type:'consumption', gen:'GEN-B',  litres:30,   officer:'Adaeze O.', note:'Server uptime' },
  { date:'2025-06-01', type:'supply',      gen:'TANK-1', litres:500,  officer:'Musa K.',   note:'Forte Petroleum' },
  { date:'2025-05-31', type:'consumption', gen:'GEN-C',  litres:55,   officer:'Adaeze O.', note:'ATM power' },
  { date:'2025-05-30', type:'consumption', gen:'GEN-A',  litres:90,   officer:'Adaeze O.', note:'Full day' },
  { date:'2025-05-28', type:'supply',      gen:'TANK-1', litres:1000, officer:'Musa K.',   note:'Bulk supply' },
  { date:'2025-05-27', type:'consumption', gen:'GEN-B',  litres:25,   officer:'Adaeze O.', note:'Night shift' },
  { date:'2025-05-26', type:'consumption', gen:'GEN-C',  litres:60,   officer:'Musa K.',   note:'ATM + exterior' },
  { date:'2025-05-23', type:'supply',      gen:'TANK-1', litres:500,  officer:'Musa K.',   note:'Forte Petroleum' },
  { date:'2025-05-20', type:'consumption', gen:'GEN-A',  litres:85,   officer:'Adaeze O.', note:'Loan drive day' },
  { date:'2025-04-30', type:'consumption', gen:'GEN-A',  litres:700,  officer:'Adaeze O.', note:'April total GEN-A' },
  { date:'2025-04-30', type:'consumption', gen:'GEN-B',  litres:200,  officer:'Adaeze O.', note:'April total GEN-B' },
  { date:'2025-04-30', type:'consumption', gen:'GEN-C',  litres:350,  officer:'Adaeze O.', note:'April total GEN-C' },
  { date:'2025-04-25', type:'supply',      gen:'TANK-1', litres:1200, officer:'Musa K.',   note:'Monthly supply' },
  { date:'2025-03-31', type:'consumption', gen:'GEN-A',  litres:650,  officer:'Adaeze O.', note:'March total GEN-A' },
  { date:'2025-03-31', type:'consumption', gen:'GEN-B',  litres:180,  officer:'Adaeze O.', note:'March total GEN-B' },
  { date:'2025-03-31', type:'consumption', gen:'GEN-C',  litres:320,  officer:'Adaeze O.', note:'March total GEN-C' },
  { date:'2025-03-10', type:'supply',      gen:'TANK-1', litres:1300, officer:'Musa K.',   note:'Forte Petroleum' },
  { date:'2025-02-28', type:'consumption', gen:'GEN-A',  litres:580,  officer:'Adaeze O.', note:'Feb total GEN-A' },
  { date:'2025-02-28', type:'consumption', gen:'GEN-B',  litres:160,  officer:'Adaeze O.', note:'Feb total GEN-B' },
  { date:'2025-02-28', type:'consumption', gen:'GEN-C',  litres:170,  officer:'Adaeze O.', note:'Feb total GEN-C' },
  { date:'2025-02-05', type:'supply',      gen:'TANK-1', litres:1000, officer:'Musa K.',   note:'Monthly supply' },
  { date:'2025-01-31', type:'consumption', gen:'GEN-A',  litres:520,  officer:'Adaeze O.', note:'Jan total GEN-A' },
  { date:'2025-01-31', type:'consumption', gen:'GEN-B',  litres:150,  officer:'Adaeze O.', note:'Jan total GEN-B' },
  { date:'2025-01-31', type:'consumption', gen:'GEN-C',  litres:150,  officer:'Adaeze O.', note:'Jan total GEN-C' },
  { date:'2025-01-10', type:'supply',      gen:'TANK-1', litres:950,  officer:'Musa K.',   note:'Forte Petroleum' },
];
