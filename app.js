(function(){
"use strict";
var CFG=window.PK_CONFIG||{};
var P='sg26';

/* ---------- 大会データ（タイムテーブル最終版より） ---------- */
var LT={"D1G": ["SUPERBUTTERFLY", "Rush Carina"], "U15": ["Feujon Jr.", "島ジェネシス", "ガンバNexus", "R-CONNECT", "Rush", "甲賀流忍者火影"], "J1": ["ガンバレクマサン", "6ネンズチビ", "SOUL MAX池田Jr", "S.H SUNS Jr", "三雲FIREジュニア"], "J2": ["ひだ闘球Monsters", "プラネット", "ガンバベアーズjr", "甲賀流忍者NARUTO", "レイクイーストファイヤーズSP"], "J3": ["島デビチビターズ", "わくわくソウル", "TRICK SQUARE ジュニア", "GOLDENWINGS　Jr", "滋賀Jr.キッズ", "BLUE SPIRITS Jr", "蒲生ファイターズジュニア"], "PF": ["DANSEI EAGLE", "6ネンズダディ", "ガンバベアーズパパ", "わいわいソウルパパ", "DEVILSWINGS", "甲賀流忍者パパ&ママ"], "M1": ["わいわいソウルママ", "ママデビ", "JO SEI EAGLE", "松井軍団", "ママSUNS", "Rush Mama"], "M2": ["6ネンズプリンセス", "マ・トリックス", "ひだマーマータン", "ガンバベアーズママ", "三雲FIREプリンセス", "甲賀流忍者SASUKEママ"], "LT": ["島デビちびチビターズ", "ガンバレクマサンB", "JOUSEI EAGLE りとる", "蒲生ファイターズリトル", "滋賀Jr.リトル", "BLUEリトル"], "OA": ["島デビルズ", "GOLDENWINGS", "TRICK SQUARE", "蒲生ファイターズ", "BLUE SPIRITS", "滋賀Jr.スポーツクラブ"], "OB": ["ガンバベアーズ", "SOUL MAX池田", "JOUSEI EAGLE", "6ネンズ98", "三雲FIREアタッカーズ", "S.H SUNS", "レイクイーストファイヤーズ", "甲賀流忍者SASUKE"], "TS": ["東軍監督", "西軍監督"]};
var PREF={"Rush Carina": "S", "SUPERBUTTERFLY": "G", "Feujon Jr.": "G", "島ジェネシス": "G", "ガンバNexus": "G", "Rush": "S", "R-CONNECT": "G", "甲賀流忍者火影": "S", "S.H SUNS Jr": "S", "ガンバレクマサン": "G", "三雲FIREジュニア": "S", "6ネンズチビ": "G", "SOUL MAX池田Jr": "G", "甲賀流忍者NARUTO": "S", "ひだ闘球Monsters": "G", "プラネット": "G", "わくわくソウル": "G", "レイクイーストファイヤーズSP": "S", "ガンバベアーズjr": "G", "滋賀Jr.キッズ": "S", "BLUE SPIRITS Jr": "S", "TRICK SQUARE ジュニア": "G", "蒲生ファイターズジュニア": "S", "島デビチビターズ": "G", "DANSEI EAGLE": "G", "甲賀流忍者パパ&ママ": "S", "6ネンズダディ": "G", "ガンバベアーズパパ": "G", "わいわいソウルパパ": "G", "DEVILSWINGS": "G", "ママSUNS": "S", "わいわいソウルママ": "G", "Rush Mama": "S", "ママデビ": "G", "JO SEI EAGLE": "G", "松井軍団": "G", "6ネンズプリンセス": "G", "マ・トリックス": "G", "三雲FIREプリンセス": "S", "ひだマーマータン": "G", "甲賀流忍者SASUKEママ": "S", "ガンバベアーズママ": "G", "島デビちびチビターズ": "G", "蒲生ファイターズリトル": "S", "ガンバレクマサンB": "G", "滋賀Jr.リトル": "S", "JOUSEI EAGLE りとる": "G", "BLUEリトル": "S", "蒲生ファイターズ": "S", "島デビルズ": "G", "BLUE SPIRITS": "S", "GOLDENWINGS": "G", "滋賀Jr.スポーツクラブ": "S", "TRICK SQUARE": "G", "三雲FIREアタッカーズ": "S", "ガンバベアーズ": "G", "S.H SUNS": "S", "SOUL MAX池田": "G", "レイクイーストファイヤーズ": "S", "JOUSEI EAGLE": "G", "甲賀流忍者SASUKE": "S", "6ネンズ98": "G", "東軍監督": "G", "西軍監督": "S", "GOLDENWINGS　Jr": "G"};
var MS=[["A1", "09:20", "OA", "蒲生ファイターズ", "島デビルズ"], ["B1", "09:20", "OB", "三雲FIREアタッカーズ", "ガンバベアーズ"], ["A2", "09:29", "OA", "BLUE SPIRITS", "GOLDENWINGS"], ["B2", "09:29", "OB", "S.H SUNS", "SOUL MAX池田"], ["A3", "09:38", "OA", "滋賀Jr.スポーツクラブ", "TRICK SQUARE"], ["B3", "09:38", "OB", "レイクイーストファイヤーズ", "JOUSEI EAGLE"], ["A4", "09:47", "J3", "島デビチビターズ", "わくわくソウル"], ["B4", "09:47", "OB", "甲賀流忍者SASUKE", "6ネンズ98"], ["A5", "09:56", "J2", "甲賀流忍者NARUTO", "ひだ闘球Monsters"], ["B5", "09:56", "LT", "島デビちびチビターズ", "蒲生ファイターズリトル"], ["A6", "10:05", "M1", "JO SEI EAGLE", "ママSUNS"], ["B6", "10:05", "J2", "レイクイーストファイヤーズSP", "プラネット"], ["A7", "10:14", "PF", "6ネンズダディ", "ガンバベアーズパパ"], ["B7", "10:14", "J1", "S.H SUNS Jr", "ガンバレクマサン"], ["A8", "10:23", "M2", "6ネンズプリンセス", "三雲FIREプリンセス"], ["B8", "10:23", "J3", "BLUE SPIRITS Jr", "TRICK SQUARE ジュニア"], ["A9", "10:32", "J3", "滋賀Jr.キッズ", "わくわくソウル"], ["B9", "10:32", "M2", "ひだマーマータン", "マ・トリックス"], ["A10", "10:41", "J1", "三雲FIREジュニア", "6ネンズチビ"], ["B10", "10:41", "M1", "Rush Mama", "ママデビ"], ["A11", "10:50", "LT", "ガンバレクマサンB", "滋賀Jr.リトル"], ["B11", "10:50", "M1", "JO SEI EAGLE", "松井軍団"], ["A12", "10:59", "M1", "わいわいソウルママ", "ママデビ"], ["B12", "10:59", "J2", "レイクイーストファイヤーズSP", "ガンバベアーズjr"], ["A13", "11:08", "LT", "JOUSEI EAGLE りとる", "BLUEリトル"], ["B13", "11:08", "U15", "ガンバNexus", "Rush"], ["A14", "11:17", "J1", "S.H SUNS Jr", "SOUL MAX池田Jr"], ["B14", "11:17", "U15", "R-CONNECT", "甲賀流忍者火影"], ["A15", "11:26", "J2", "甲賀流忍者NARUTO", "プラネット"], ["B15", "11:26", "PF", "わいわいソウルパパ", "甲賀流忍者パパ&ママ"], ["A16", "11:35", "D1G", "Rush Carina", "SUPERBUTTERFLY"], ["B16", "11:35", "PF", "6ネンズダディ", "DANSEI EAGLE"], ["A17", "11:44", "D1G", "Rush Carina", "SUPERBUTTERFLY"], ["B17", "11:44", "U15", "Feujon Jr.", "島ジェネシス"], ["A18", "11:53", "D1G", "Rush Carina", "SUPERBUTTERFLY"], ["A19", "12:37", "LT", "ガンバレクマサンB", "蒲生ファイターズリトル"], ["B18", "12:37", "LT", "島デビちびチビターズ", "滋賀Jr.リトル"], ["A20", "12:46", "M2", "三雲FIREプリンセス", "ガンバベアーズママ"], ["B19", "12:46", "U15", "Feujon Jr.", "ガンバNexus"], ["A21", "12:55", "J3", "滋賀Jr.キッズ", "TRICK SQUARE ジュニア"], ["B20", "12:55", "J3", "BLUE SPIRITS Jr", "GOLDENWINGS　Jr"], ["A22", "13:04", "OA", "滋賀Jr.スポーツクラブ", "GOLDENWINGS"], ["B21", "13:04", "J1", "6ネンズチビ", "ガンバレクマサン"], ["A23", "13:13", "OA", "BLUE SPIRITS", "島デビルズ"], ["B22", "13:13", "OB", "三雲FIREアタッカーズ", "SOUL MAX池田"], ["A24", "13:22", "OA", "蒲生ファイターズ", "TRICK SQUARE"], ["B23", "13:22", "OB", "甲賀流忍者SASUKE", "JOUSEI EAGLE"], ["A25", "13:31", "M2", "甲賀流忍者SASUKEママ", "マ・トリックス"], ["B24", "13:31", "OB", "S.H SUNS", "ガンバベアーズ"], ["A26", "13:40", "U15", "島ジェネシス", "R-CONNECT"], ["B25", "13:40", "OB", "レイクイーストファイヤーズ", "6ネンズ98"], ["A27", "13:49", "M1", "Rush Mama", "わいわいソウルママ"], ["B26", "13:49", "J3", "TRICK SQUARE ジュニア", "GOLDENWINGS　Jr"], ["A28", "13:58", "PF", "DANSEI EAGLE", "DEVILSWINGS"], ["B27", "13:58", "J1", "三雲FIREジュニア", "SOUL MAX池田Jr"], ["A29", "14:07", "PF", "ガンバベアーズパパ", "わいわいソウルパパ"], ["B28", "14:07", "J3", "蒲生ファイターズジュニア", "島デビチビターズ"], ["A30", "14:16", "J2", "プラネット", "ガンバベアーズjr"], ["B29", "14:16", "LT", "ガンバレクマサンB", "BLUEリトル"], ["A31", "14:25", "LT", "JOUSEI EAGLE りとる", "滋賀Jr.リトル"], ["B30", "14:25", "U15", "Feujon Jr.", "Rush"], ["A32", "14:34", "M2", "甲賀流忍者SASUKEママ", "ひだマーマータン"], ["B31", "14:34", "M2", "6ネンズプリンセス", "ガンバベアーズママ"], ["A33", "14:43", "U15", "ガンバNexus", "甲賀流忍者火影"], ["B32", "14:43", "J1", "6ネンズチビ", "SOUL MAX池田Jr"], ["A34", "14:52", "J3", "BLUE SPIRITS Jr", "島デビチビターズ"], ["B33", "14:52", "J3", "蒲生ファイターズジュニア", "わくわくソウル"], ["A35", "15:01", "J1", "S.H SUNS Jr", "6ネンズチビ"], ["B34", "15:01", "M1", "ママSUNS", "松井軍団"], ["A36", "15:10", "OA", "BLUE SPIRITS", "TRICK SQUARE"], ["B35", "15:10", "U15", "島ジェネシス", "甲賀流忍者火影"], ["A37", "15:19", "OA", "滋賀Jr.スポーツクラブ", "島デビルズ"], ["B36", "15:19", "OB", "レイクイーストファイヤーズ", "SOUL MAX池田"], ["A38", "15:28", "OA", "蒲生ファイターズ", "GOLDENWINGS"], ["B37", "15:28", "OB", "S.H SUNS", "JOUSEI EAGLE"], ["A39", "15:37", "J2", "レイクイーストファイヤーズSP", "ひだ闘球Monsters"], ["B38", "15:37", "OB", "甲賀流忍者SASUKE", "ガンバベアーズ"], ["A40", "15:46", "J2", "甲賀流忍者NARUTO", "ガンバベアーズjr"], ["B39", "15:46", "OB", "三雲FIREアタッカーズ", "6ネンズ98"], ["A41", "15:55", "LT", "島デビちびチビターズ", "BLUEリトル"], ["B40", "15:55", "LT", "JOUSEI EAGLE りとる", "蒲生ファイターズリトル"], ["A42", "16:04", "J1", "三雲FIREジュニア", "ガンバレクマサン"], ["B41", "16:04", "J3", "蒲生ファイターズジュニア", "GOLDENWINGS　Jr"], ["A43", "16:13", "J3", "滋賀Jr.キッズ", "島デビチビターズ"], ["B42", "16:13", "PF", "DEVILSWINGS", "甲賀流忍者パパ&ママ"], ["A44", "16:22", "U15", "R-CONNECT", "Rush"], ["B43", "16:22", "J2", "ガンバベアーズjr", "ひだ闘球Monsters"], ["A45", "16:31", "TS", "西軍監督", "東軍監督"], ["A46", "16:40", "TS", "東軍監督", "西軍監督"]];

// リーグ
var LG={
 OA:{nm:'オフィシャル OA',sh:'オフィシャル',cat:'OF'},OB:{nm:'オフィシャル OB',sh:'オフィシャル',cat:'OF'},
 U15:{nm:'U-15',sh:'U-15',cat:'U15'},D1G:{nm:'D1G（小学生女子）',sh:'D1G',cat:'D1G'},
 J1:{nm:'ジュニア①',sh:'ジュニア',cat:'JR'},J2:{nm:'ジュニア②',sh:'ジュニア',cat:'JR'},J3:{nm:'ジュニア③',sh:'ジュニア',cat:'JR'},
 PF:{nm:'パパ&ふれあい',sh:'パパ&ふれあい',cat:'PF'},M1:{nm:'ママ①',sh:'ママ',cat:'MM'},M2:{nm:'ママ②',sh:'ママ',cat:'MM'},
 LT:{nm:'リトル',sh:'リトル',cat:'LT'},
 TS:{nm:'大将戦（監督対決）',sh:'大将戦',cat:'TS'}};
var CAT=[['OF','オフィシャル',['OA','OB']],['U15','U-15',['U15']],['JR','ジュニア',['J1','J2','J3']],['MM','ママ',['M1','M2']],['PF','パパ&ふれあい',['PF']],['LT','リトル',['LT']],['D1G','D1G',['D1G']],['TS','大将戦',['TS']]];
var CATNM={};CAT.forEach(function(c){CATNM[c[0]]=c[1]});
var SIDE={G:{nm:'東軍',pf:'岐阜'},S:{nm:'西軍',pf:'滋賀'}};
var PM=MS.map(function(r){return {key:r[0],court:r[0][0],no:+r[0].slice(1),time:r[1],lg:r[2],cat:LG[r[2]].cat,a:r[3],b:r[4],same:PREF[r[3]]===PREF[r[4]]}});
var _sn=0;PM.forEach(function(m){if(m.lg==='D1G')m.setNo=++_sn});
var BYK={};PM.forEach(function(m){BYK[m.key]=m});
// D1Gは3セットマッチ（2セット先取）。第1セットの枠から3枠ぶん（第2・第3セット）同じコートを使う
var CONT={};(function(){var tl=[];PM.forEach(function(x){if(tl.indexOf(x.time)<0)tl.push(x.time)});tl.sort();PM.forEach(function(m){if(!m.sets)return;var ti=tl.indexOf(m.time);if(tl[ti+1])CONT[m.court+'|'+tl[ti+1]]={m:m,set:2};if(tl[ti+2])CONT[m.court+'|'+tl[ti+2]]={m:m,set:3}})})();
// 入力用の行（D1Gはセットごとに3行）
var EROWS=[],EK={};PM.forEach(function(m){if(!m.sets){EROWS.push(m);EK[m.key]=m;return}[1,2,3].forEach(function(i){var x={};for(var q in m)x[q]=m[q];x.key=m.key+'s'+i;x.set=i;x.parent=m;EROWS.push(x);EK[x.key]=x})});
var TIMES=[];PM.forEach(function(m){if(TIMES.indexOf(m.time)<0)TIMES.push(m.time)});
var TS_FIRST=(PM.filter(function(m){return m.lg==='TS'})[0]||{}).time;
var LUNCH_AFTER='11:53';

/* ---------- 状態 ---------- */
var state={scores:{},adj:{},hide:false}, sb=null, cred=null, loaded=false, online=false, loadError='', VIS=null, lastSync='';
function ss(k,v){try{if(v===undefined)return sessionStorage.getItem(k);if(v===null)sessionStorage.removeItem(k);else sessionStorage.setItem(k,v)}catch(e){return null}}
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){return null}}
try{cred=JSON.parse(ls('sg26-cred')||'null')}catch(e){cred=null}
var seatPick=null,tab=ss('sg-tab')||'top', filter=ls('sg-filter')||'', dview=ls('sg-div')||'', lview=ls('sg-ldiv')||'OF', efil=ss('sg-efil')||'all';
if(!CATNM[lview])lview='OF';
function isAdmin(){return !!cred}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function sc(k){var v=state.scores[k];return v&&typeof v.a==='number'&&typeof v.b==='number'?v:null}
function winA(v){if(!v)return null;return v.a>v.b?true:v.b>v.a?false:(v.w==='a'?true:v.w==='b'?false:null)}
function setRes(m){var sets=[1,2,3].map(function(i){return sc(m.key+'s'+i)}),wa=0,wb=0,t='';
  sets.forEach(function(v){if(!v)return;var w=winA(v);if(w===true)wa++;else if(w===false)wb++;if((v.t||'')>t)t=v.t||''});
  if(!sets[0])return null;return {a:wa,b:wb,sets:sets,done:wa>=2||wb>=2,t:t}}
function res(m){if(!m.sets)return sc(m.key);var f=setRes(m);return f&&f.done?{a:f.a,b:f.b,t:f.t}:null}
function set3Need(m){var s1=sc(m.key+'s1'),s2=sc(m.key+'s2');return !!(s1&&s2&&winA(s1)!==null&&winA(s2)!==null&&winA(s1)!==winA(s2))}
function chip(n){var p=PREF[n];return p?'<i class="sd '+p+'" title="'+SIDE[p].nm+'（'+SIDE[p].pf+'）">'+(p==='G'?'東':'西')+'</i>':''}

/* ---------- 計算 ---------- */
// 東西ポイント：勝ち1つ＝100pt、内野人数1人＝10pt（東西対抗の試合だけ）
var PT_WIN=100,PT_INN=10;
function fmt(n){return Number(n).toLocaleString('ja-JP')}
/* 本部決定：ママの部（M2）同点のため ガンバベアーズママ を優勝とする */
var HQ_ADJ={'M2|ガンバベアーズママ':1};
function compute(){
  var st={},h2h={},cnt={},fin={},war={G:{w:0,d:0,inn:0},S:{w:0,d:0,inn:0},n:0,done:0,total:0,cat:{}};
  CAT.forEach(function(c){war.cat[c[0]]={G:0,S:0,d:0,n:0,total:0,Gp:0,Sp:0}});war.lg={};Object.keys(LT).forEach(function(l){war.lg[l]={G:0,S:0,d:0,n:0,total:0,Gp:0,Sp:0}});
  Object.keys(LT).forEach(function(l){cnt[l]=0;fin[l]=0;LT[l].forEach(function(n){st[l+'|'+n]={n:n,l:l,p:0,w:0,l2:0,d:0,pts:0,inn:0,opp:0}})});
  PM.forEach(function(m){cnt[m.lg]++;var wc=war.cat[m.cat],wl=war.lg[m.lg];if(!m.same){war.total++;wc.total++;wl.total++}
    var v=res(m);if(!v)return;fin[m.lg]++;
    var a=st[m.lg+'|'+m.a],b=st[m.lg+'|'+m.b];a.p++;b.p++;a.inn+=v.a;a.opp+=v.b;b.inn+=v.b;b.opp+=v.a;
    if(v.a>v.b){a.w++;b.l2++}else if(v.b>v.a){b.w++;a.l2++}else{a.d++;b.d++}
    h2h[m.lg+'|'+m.a+'|'+m.b]=[v.a,v.b];h2h[m.lg+'|'+m.b+'|'+m.a]=[v.b,v.a];
    if(!m.same){war.done++;wc.n++;var pa=PREF[m.a],pb=PREF[m.b],mul=m.lg==='TS'?2:1;war[pa].inn+=v.a;war[pb].inn+=v.b;war[pa].px=(war[pa].px||0)+v.a*PT_INN*mul;war[pb].px=(war[pb].px||0)+v.b*PT_INN*mul;wc[pa+'p']+=v.a*PT_INN*mul;wc[pb+'p']+=v.b*PT_INN*mul;wl.n++;wl[pa+'p']+=v.a*PT_INN*mul;wl[pb+'p']+=v.b*PT_INN*mul;
      if(v.a===v.b){war.G.d++;war.S.d++;wc.d++;wl.d++}else{var wp=v.a>v.b?pa:pb;war[wp].w++;war[wp].px=(war[wp].px||0)+PT_WIN*mul;wc[wp]++;wc[wp+'p']+=PT_WIN*mul;wl[wp]++;wl[wp+'p']+=PT_WIN*mul}}});
  ['G','S'].forEach(function(k){war[k].pt=war[k].px||0});
  Object.keys(st).forEach(function(k){var r=st[k];r.pts=r.w*2+r.d});
  function hh(x,y){var r=h2h[x.l+'|'+x.n+'|'+y.n];return r&&r[0]!==r[1]?(r[0]>r[1]?-1:1):0}
  // 順位：①勝点 ②平均内野人数（内野人数の合計÷試合数）。それでも同じなら同率
  function avg(r){return r.p?r.inn/r.p:0}
  // 同点のとき本部判断で上にする（管理画面の調整＋本部決定）
  function aj(r){return (+state.adj[r.l+'|'+r.n]||0)+(+HQ_ADJ[r.l+'|'+r.n]||0)}
  function cmp(x,y){return (y.pts-x.pts)||(Math.round(avg(y)*1000)-Math.round(avg(x)*1000))}
  var lg={},done={};
  Object.keys(LT).forEach(function(l){
    var arr=LT[l].map(function(n){return st[l+'|'+n]});
    arr.sort(function(x,y){return cmp(x,y)||(aj(y)-aj(x))||(LT[l].indexOf(x.n)-LT[l].indexOf(y.n))});
    arr.forEach(function(r,i){r.avg=avg(r);r.rank=i>0&&!cmp(arr[i-1],r)&&aj(arr[i-1])===aj(r)?arr[i-1].rank:i+1;r.tied=r.p>0&&arr.some(function(o){return o!==r&&!cmp(o,r)&&aj(o)===aj(r)})});
    done[l]=cnt[l]>0&&fin[l]===cnt[l];lg[l]=arr});
  var played=0;PM.forEach(function(m){if(res(m))played++});
  return {lg:lg,done:done,h2h:h2h,war:war,played:played,cnt:cnt,fin:fin,cmp:cmp,aj:aj};
}

/* ---------- 部品 ---------- */
var ICON={
  flag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21V3"/><path d="M5 4h12l-2.5 4L17 12H5"/></svg>',
  sched:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="16" rx="3"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4M7.5 14h3M13.5 14h3M7.5 17.5h3"/></svg>',
  league:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M3 14.5h18M9 4v16"/></svg>',
  seat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M12 5v14M7 9h2v6H7zM15 9h2v6h-2z"/></svg>',
  info:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 12h7M9 16h7"/></svg>',
  money:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 8h10M7 12h4M7 16h4M15 12v5M13 14.5h4"/></svg>',
  entry:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>',
  sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>',
  moon:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 14.6A8.6 8.6 0 0 1 9.4 3.5a8.6 8.6 0 1 0 11.1 11.1z"/></svg>',
  share:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.3 10.8l7.4-4.3M8.3 13.2l7.4 4.3"/></svg>'
};
function daysLeft(){var now=new Date(),d=new Date(2026,11,6);var t=new Date(now.getFullYear(),now.getMonth(),now.getDate());return Math.round((d-t)/864e5)}
function countChip(){var n=daysLeft();if(n>0)return '<span class="count">決戦まで あと<b>'+n+'</b>日</span>';if(n===0)return '<span class="count">⚔️ 本日決戦！</span>';return '<span class="count">ご来場ありがとうございました</span>'}
function seg(id,cur,items){return '<div class="seg" role="group">'+items.map(function(it){return '<button type="button" data-seg="'+id+'" data-v="'+it[0]+'" aria-pressed="'+(cur===it[0])+'">'+it[1]+'</button>'}).join('')+'</div>'}
function teamOpts(ph){return '<option value="">'+(ph||'全チームを表示')+'</option>'+CAT.map(function(c){return '<optgroup label="'+c[1]+'">'+c[2].map(function(l){return LT[l].map(function(n){return '<option value="'+esc(n)+'"'+(filter===n?' selected':'')+'>'+esc(n)+'</option>'}).join('')}).join('')+'</optgroup>'}).join('')}
function catOpts(){return '<option value="">全部門</option>'+CAT.map(function(c){return '<option value="'+c[0]+'"'+(dview===c[0]?' selected':'')+'>'+c[1]+'</option>'}).join('')}

/* ---------- 東西 合戦 ---------- */
function warBar(w){var g=w.G.pt,s=w.S.pt,t=g+s,ps=t?s/t*100:50;
  function side(k,nm,pf){var x=w[k];return '<div class="war-side '+k+'"><span class="war-k">'+nm+'</span><b>'+fmt(x.pt)+'</b><em>pt</em><small>'+pf+'</small><span class="war-sub">'+x.w+'勝 ／ 内野 '+x.inn+'人</span></div>'}
  return '<div class="war">'+side('S','西軍','滋賀')+'<div class="war-vs">対</div>'+side('G','東軍','岐阜')+
   '<div class="war-bar'+(t?'':' z')+'" aria-label="西軍 '+s+'pt・東軍 '+g+'pt"><span class="s" style="width:'+ps.toFixed(1)+'%"></span><span class="g" style="width:'+(100-ps).toFixed(1)+'%"></span>'+(t?'<i style="left:'+ps.toFixed(1)+'%"></i>':'')+'</div>'+
   '<p class="war-n">勝ち1つ＝100pt・内野1人＝10pt（大将戦は2倍） ／ 東西対抗 '+w.done+' / '+w.total+' 試合終了'+(w.G.d?'・引き分け '+w.G.d:'')+'</p></div>'}
function hero(C){
  var w=C.war,lead=w.G.pt>w.S.pt?'G':w.S.pt>w.G.pt?'S':'',all=w.done===w.total&&w.total>0;
  return '<section class="cover"><div class="cv-img"><img src="img/cover.webp" srcset="img/cover-s.webp 600w, img/cover.webp 1055w" sizes="(max-width:760px) 100vw, 732px" alt="関ケ原合戦2026 天下分け目の一球。西軍 滋賀 × 東軍 岐阜" width="1055" height="1491"></div>'+
   '<div class="cv-meta"><span>令和8年12月6日（日）</span><span>池田町総合体育館</span></div>'+countChip()+'</section>'+
   '<section class="hero"><h2 class="hero-h"><span>東西対抗 戦況</span></h2>'+(hidden()?secretWar(w):warBar(w)+(state.hide?'<p class="hide-adm">🔒 いまは一般の画面では隠しています（管理者だけに表示）</p>':''))+(hidden()?'':
   (all&&lead?champBox('優勝',SIDE[lead].nm,SIDE[lead].pf+'県')+'<p class="victor-pt">'+fmt(w[lead].pt)+'pt 対 '+fmt(w[lead==='G'?'S':'G'].pt)+'pt</p>':lead&&w.done?'<p class="hero-lead">いま <b class="'+lead+'">'+SIDE[lead].nm+'</b> が '+fmt(Math.abs(w.G.pt-w.S.pt))+'pt リード</p>':!w.done?'<p class="hero-lead">天下分け目の一球、まもなく開戦。</p>':'<p class="hero-lead">両軍 互角！</p>'))+
   '</section>';
}
function hidden(){return state.hide&&!isAdmin()}
function secretWar(w){return '<div class="war secret"><div class="war-side S"><span class="war-k">西軍</span><b>？？？</b><em>pt</em><small>滋賀</small></div><div class="war-vs">対</div><div class="war-side G"><span class="war-k">東軍</span><b>？？？</b><em>pt</em><small>岐阜</small></div>'+
  '<div class="war-bar z"></div><p class="war-n">東西対抗 '+w.done+' / '+w.total+' 試合終了</p></div><p class="hero-lead">勝負の行方は… 閉会式で発表！</p>'}
function hideCard(){return '<div class="card pubcard'+(state.hide?' on':'')+'"><h2>'+(state.hide?'🔒 東西ポイントを隠しています':'👀 東西ポイントは公開中')+'</h2><p class="note">'+(state.hide?'一般の画面では、東軍・西軍のポイントと部門別の東西戦績が「？？？」になっています（試合ごとの結果と順位は見えます）。管理者の画面には本当の数字が出ています。':'後半、勝負の行方を閉会式まで伏せたいときに押してください。一般の画面で、東軍・西軍のポイントと部門別の東西戦績が隠れます。')+'</p>'+
  (state.hide?'<button type="button" class="btn primary big" data-hide="0">🎉 東西ポイントを公開する</button>':'<button type="button" class="btn big" data-hide="1">🔒 東西ポイントを隠す</button>')+'</div>'}
function champBox(label,name,pref,sub){var sp='';for(var i=0;i<10;i++)sp+='<i style="left:'+(5+i*9.5)+'%;top:'+(i%2?18:70)+'%;animation-delay:-'+(i*.31).toFixed(2)+'s"></i>';
  return '<div class="rc rc-row"><div class="rc-sp">'+sp+'</div><div class="rc-l"><span class="rc-crown">👑</span><small>'+label+'</small></div><div class="rc-r"><b>'+(name?esc(name):'未確定')+'</b>'+(pref?'<em>（'+esc(pref)+'）</em>':'')+(sub?'<span class="rc-sub">'+sub+'</span>':'')+'</div></div>'}
function champMulti(tops){var sp='';for(var i=0;i<10;i++)sp+='<i style="left:'+(5+i*9.5)+'%;top:'+(i%2?18:70)+'%;animation-delay:-'+(i*.31).toFixed(2)+'s"></i>';
  return '<div class="rc rc-row rc-multi"><div class="rc-sp">'+sp+'</div><div class="rc-l"><span class="rc-crown">👑</span><small>同率<br>優勝</small></div><div class="rc-m">'+tops.map(function(x){return '<div class="rc-mi"><b>'+esc(x.n)+'</b><em>（'+esc(SIDE[PREF[x.n]].pf)+'県）</em><span class="rc-sub">'+stat(x)+'</span></div>'}).join('')+'</div></div>'}
function catWar(C){
  if(hidden())return '<div class="card"><h2>部門別の東西戦績</h2><p class="note" style="font-size:14px;text-align:center;padding:12px 0">🔒 閉会式まで非公開です</p></div>';
  return '<div class="card"><h2>部門別の東西戦績</h2><div class="cw-h"><span></span><b class="S">西</b><span></span><b class="G">東</b><span></span></div><div class="cw">'+CAT.map(function(c){var x=C.war.cat[c[0]],t=x.Gp+x.Sp,ps=t?x.Sp/t*100:50;
    return '<div class="cw-r"><span class="cw-n">'+c[1]+'</span><b class="S">'+fmt(x.Sp)+'<small>'+x.S+'勝</small></b><div class="cw-bar'+(t?'':' z')+'"><span class="s" style="width:'+ps.toFixed(1)+'%"></span><span class="g" style="width:'+(100-ps).toFixed(1)+'%"></span></div><b class="G">'+fmt(x.Gp)+'<small>'+x.G+'勝</small></b><small>'+x.n+'/'+x.total+'</small></div>'}).join('')+'</div>'+
   '<p class="note">数字はポイント（勝ち1つ＝100pt、内野1人＝10pt）。岐阜同士・滋賀同士の試合は東西戦績に入りません。</p></div>';
}
/* 部門の優勝：部門内の全リーグを合わせて ①勝点 ②平均内野人数（同じなら同率／本部判断） */
/* 本部決定：ママ＝ガンバベアーズママ、ジュニア＝SOUL MAX池田Jr と 滋賀Jr.キッズ の同率優勝 */
var HQ_CHAMP={MM:['ガンバベアーズママ'],JR:['SOUL MAX池田Jr','滋賀Jr.キッズ']};
function divTop(C,c){var all=[];c[2].forEach(function(l){all=all.concat(C.lg[l])});all=all.filter(function(r){return r.p>0});
  all.sort(function(x,y){return C.cmp(x,y)||(C.aj(y)-C.aj(x))});var top=all[0]||null,done=c[2].every(function(l){return C.done[l]});
  var raw=top?all.filter(function(r){return !C.cmp(r,top)}):[];var tops=top?all.filter(function(r){return !C.cmp(r,top)&&C.aj(r)===C.aj(top)}):[];
  if(done&&HQ_CHAMP[c[0]]){var h=HQ_CHAMP[c[0]].map(function(n){return all.filter(function(r){return r.n===n})[0]}).filter(Boolean);if(h.length){top=h[0];tops=h}}
  return {top:top,tops:tops,raw:raw,done:done,hq:!!HQ_CHAMP[c[0]]}}
function stat(r){return '勝点 '+r.pts+'・平均内野 '+(r.p?(r.inn/r.p).toFixed(2):'0.00')}
function tieCard(C){var rows=CAT.map(function(c){var D=divTop(C,c);if(D.raw.length<2||D.hq)return '';
    var cur=D.tops.length===1?D.tops[0].n:'';
    return '<div class="tc-r"><b>'+c[1]+'</b><span class="note">'+(D.done?'全試合終了':'途中')+'・'+D.raw.length+'チームが同点（'+stat(D.raw[0])+'）</span><div class="tc-b">'+D.raw.map(function(r){var k=r.l+'|'+r.n;return '<button type="button" class="btn'+(cur===r.n?' primary':'')+'" data-champ="'+esc(c[0])+'" data-k="'+esc(k)+'">'+(cur===r.n?'✔ ':'')+esc(r.n)+' を優勝に</button>'}).join('')+'<button type="button" class="btn" data-champ="'+esc(c[0])+'" data-k="">同率優勝のまま</button></div></div>'}).join('');
  return '<div class="card tiecard"><h2>同点の部門の優勝決定</h2>'+(rows||'<p class="note">いま同点（勝点・平均内野人数が同じ）で並んでいる部門はありません。同点が出たら、ここで本部が決めた優勝チームを選べます。</p>')+'</div>'}
function leaders(C){
  return '<div class="card"><h2>各部門の首位・優勝</h2><div class="ld">'+CAT.map(function(c){var D=divTop(C,c),r=D.top,on=!!r;
    if(D.done&&on){var tops=D.tops;return '<div class="ld-c"><span class="ld-l">'+c[1]+(tops.length>1?'（同率優勝）':'')+'</span>'+(tops.length>1?champMulti(tops):champBox('優勝',tops[0].n,SIDE[PREF[tops[0].n]].pf+'県',stat(tops[0])))+'</div>'}
    return '<div class="ld-r"><span class="ld-l">'+c[1]+'</span><span class="ld-t">'+(on?chip(r.n)+esc(r.n):'<span class="ph">試合前</span>')+'</span>'+(on?'<small>'+stat(r)+'</small>':'')+'</div>'}).join('')+'</div></div>';
}
function recent(){
  var a=PM.filter(function(m){return res(m)}).sort(function(x,y){var tx=res(x).t||'',ty=res(y).t||'';return tx<ty?1:tx>ty?-1:0}).slice(0,6);
  if(!a.length)return '';
  return '<div class="card"><h2>最新の結果</h2><div class="mlist">'+a.map(function(m){return matchHTML(m,false,true)}).join('')+'</div><button type="button" class="btn ghost" data-tab="sched">すべての試合を見る →</button></div>';
}
function ptHow(){return '<div class="card how"><h2>ポイントの計算方法</h2><div class="how-f"><span><b>勝ち1つ</b>＝100pt</span><i>＋</i><span><b>内野1人</b>＝10pt</span></div>'+
  '<ul class="rules"><li>岐阜と滋賀が対戦する試合（東西対抗）だけを数えます。岐阜同士・滋賀同士の試合は入りません。</li><li>勝った軍に100pt。さらに、試合終了時の内野人数1人につき10ptが、<b>勝ち負けに関係なく両軍に</b>入ります。</li><li>引き分けは勝ちの100ptはなく、内野人数のポイントだけが入ります。</li><li>D1Gは3セットそれぞれを1試合として数えます。</li><li><b>最後の大将戦（東軍監督×西軍監督・2試合）はポイント2倍</b>（勝ち200pt＋内野1人20pt）。</li><li>全試合のポイントの合計が多い軍が優勝です。</li></ul>'+
  '<div class="how-ex"><b>例</b>　西軍のチームが内野5人で勝ち、東軍のチームが内野2人で負けたとき<br>西軍：100＋5×10＝<b>150pt</b>　／　東軍：2×10＝<b>20pt</b></div></div>'}
function viewTop(C){return (isAdmin()?hideCard():'')+hero(C)+ptHow()+catWar(C)+leaders(C)+
  '<div class="card"><dl class="info"><dt>日時</dt><dd>令和8年12月6日（日）9:00〜</dd><dt>会場</dt><dd>池田町総合体育館（2面）</dd><dt>主催</dt><dd>岐阜県ドッジボール協会・滋賀県ドッジボール協会</dd></dl><button type="button" class="btn share-big" data-share>'+ICON.share+' このページをシェアする</button></div>'+recent()}

/* ---------- 試合進行 ---------- */
function rowHTML(name,s,w){return '<div class="row'+(w?' w':'')+(filter&&name===filter?' hl':'')+'"><span class="tn">'+chip(name)+esc(name)+'</span><span class="sc">'+(s==null?'–':s)+'</span></div>'}
function matchHTML(m,now,showTime){
  if(!m)return '<div class="match empty"></div>';
  var f=m.sets?setRes(m):null,v=m.sets?(f?{a:f.a,b:f.b}:null):sc(m.key),aw=m.sets&&!(f&&f.done)?null:winA(v),inv=(filter&&!(m.a===filter||m.b===filter))||(dview&&m.cat!==dview);
  return '<div class="match c'+m.court+(inv?' dim':'')+(now?' now':'')+'"><div class="tags"><span class="no">'+m.key+'</span><span class="dv '+m.cat+'">'+esc(LG[m.lg].sh)+(m.setNo?' 第'+m.setNo+'セット':'')+'</span>'+(showTime?'<span class="tt">'+m.time+'</span>':'')+(m.same?'<span class="same">同県</span>':'')+(now?'<span class="pill">次の試合</span>':'')+'</div>'+
   rowHTML(m.a,v?v.a:null,aw===true)+rowHTML(m.b,v?v.b:null,aw===false)+(!m.sets&&v&&v.a===v.b?'<div class="ref">引き分け</div>':'')+(m.sets?setLine(m,f):'')+'</div>';
}
function setLine(m,f){var h='<div class="setl"><em>3セットマッチ（2セット先取）'+(f&&!f.done?'・試合中':'')+'</em>';
  if(f)f.sets.forEach(function(x,i){if(!x)return;var w=winA(x);h+='<span>第'+(i+1)+'S '+x.a+'-'+x.b+(x.a===x.b&&x.w?'<i>V</i>':'')+'</span>'});return h+'</div>'}
function contHTML(c){var m=c.m,need=c.set===2||set3Need(m)||!!sc(m.key+'s3'),f=setRes(m),done2=f&&f.done&&!sc(m.key+'s3')&&c.set===3;
  return '<div class="match cont c'+m.court+((dview&&m.cat!==dview)||(filter&&m.a!==filter&&m.b!==filter)?' dim':'')+(done2?' off':'')+'"><div class="tags"><span class="dv '+m.cat+'">D1G</span><span class="tt">'+m.key+' の続き</span></div><div class="cont-b">第'+c.set+'セット'+(c.set===3?'<small>'+(done2?'2セット連取で決着・なし':'1-1になったときだけ')+'</small>':'')+'</div></div>'}
function nextKeys(){var n={};['A','B'].forEach(function(c){for(var i=0;i<PM.length;i++){var m=PM[i];if(m.court===c&&!res(m)){n[m.key]=1;break}}});return n}
function viewSched(C){
  var nx=nextKeys();
  var h='<div class="hd"><h2>試合進行表</h2><p class="note">'+C.played+' / '+PM.length+' 試合終了。1試合9分、2コートで進行します。数字は試合終了時の内野人数です。<i class="sd G">東</i>＝東軍（岐阜）、<i class="sd S">西</i>＝西軍（滋賀）。</p>'+
   '<div class="fil"><select id="div-filter" class="sel" aria-label="部門で絞り込む">'+catOpts()+'</select><select id="team-filter" class="sel" aria-label="チームで絞り込む">'+teamOpts()+'</select></div></div>';
  h+='<div class="courthead" aria-hidden="true"><span class="a">Aコート</span><span class="b">Bコート</span></div>';
  function show(list){if(!filter&&!dview)return true;return list.some(function(m){return m&&(!filter||m.a===filter||m.b===filter)&&(!dview||m.cat===dview)})}
  var any=false;
  TIMES.forEach(function(t){
    var A=PM.filter(function(m){return m.time===t&&m.court==='A'})[0]||null,B=PM.filter(function(m){return m.time===t&&m.court==='B'})[0]||null;
    if(A&&A.lg==='TS'&&A.time===TS_FIRST&&!filter&&(!dview||dview==='TS'))h+='<div class="break ts"><div>⚔️ 大将戦　東軍監督 × 西軍監督<small>2試合・東西ポイント2倍（勝ち200pt＋内野1人20pt）</small></div></div>';
    var cA=!A&&CONT['A|'+t],cB=!B&&CONT['B|'+t];
    if(show([A,B,cA&&cA.m,cB&&cB.m])){any=true;h+='<section class="slot"><div class="slot-h"><span class="time">'+t+'</span></div><div class="courts">'+(cA?contHTML(cA):matchHTML(A,A&&nx[A.key]))+(cB?contHTML(cB):matchHTML(B,B&&nx[B.key]))+'</div></section>'}
    if(t===LUNCH_AFTER&&!filter&&!dview)h+='<div class="break"><div>🍙 昼休憩 12:02〜12:37（35分）<small>幼児の部（東軍：ぷちとうぐん・6ネンズひよこ・JOUSEI KIDS）はお昼に行います</small></div></div>';
  });
  if(!any)h+='<p class="note" style="text-align:center;padding:24px 0">該当する試合がありません。</p>';
  h+='<div class="break"><div>🏆 閉会式・表彰<small>全試合終了後</small></div></div>';
  return h;
}

/* ---------- リーグ ---------- */
function adjBtn(l,n){var k=l+'|'+n,a=+state.adj[k]||0;return '<span class="adj"><button type="button" class="mini" data-adj="'+esc(k)+'" data-d="0.1">上にする</button>'+(a?'<button type="button" class="mini" data-adj="'+esc(k)+'" data-d="0">戻す</button>':'')+'</span>'}
var NUMS='①②③④⑤⑥⑦⑧';
function leagueCard(C,l){
  var arr=C.lg[l],ts=LT[l];
  var h='<div class="card"><h3>'+LG[l].nm+'<span class="cnt">'+ts.length+'チーム・'+C.fin[l]+'/'+C.cnt[l]+'試合</span>'+(C.done[l]?'<span class="done">確定</span>':'')+'</h3>'+(C.war.lg[l].total?ptBox(C.war.lg[l],LG[l].nm+' の東西ポイント'):'<p class="note sm" style="margin:0 0 8px">同県同士の対戦のみのため、東西ポイントはありません。</p>')+'<div class="tbl-wrap"><table class="st"><thead><tr><th>順位</th><th class="name">チーム</th><th>試</th><th>勝</th><th>分</th><th>負</th><th>勝点</th><th>内野<br>合計</th><th>相手<br>内野</th><th>平均<br>内野</th></tr></thead><tbody>'+
   arr.map(function(r){var on=r.p>0;return '<tr class="'+(C.done[l]&&r.rank===1?'top':'')+'"><td class="rk'+(on&&r.rank===1?' rk1':'')+'">'+(on?r.rank:'–')+'</td><td class="name">'+chip(r.n)+esc(r.n)+(r.tied?'<span class="tie">同率</span>':'')+'</td><td>'+r.p+'</td><td>'+r.w+'</td><td>'+r.d+'</td><td>'+r.l2+'</td><td><b>'+r.pts+'</b></td><td>'+r.inn+'</td><td>'+r.opp+'</td><td>'+(r.p?r.avg.toFixed(2):'–')+'</td></tr>'}).join('')+'</tbody></table></div>';
  if(l==='D1G')return h+'<div class="mlist" style="margin-top:12px">'+PM.filter(function(m){return m.lg==='D1G'}).map(function(m){return matchHTML(m,false,true)}).join('')+'</div><p class="note sm">D1Gは3セットを必ず行い、1セットごとに勝ち1つ（勝点2）として数えます。東西戦績にも1セット＝1勝で入ります。</p></div>';
  h+='<div class="tbl-wrap"><table class="mx"><thead><tr><th class="name">対戦</th>'+ts.map(function(_,i){return '<th>'+NUMS[i]+'</th>'}).join('')+'</tr></thead><tbody>'+
   ts.map(function(a,i){return '<tr><td class="name"><span class="nn">'+NUMS[i]+'</span>'+esc(a)+'</td>'+ts.map(function(b,j){if(i===j)return '<td class="diag"></td>';
     var mm=PM.filter(function(m){return m.lg===l&&((m.a===a&&m.b===b)||(m.a===b&&m.b===a))})[0];if(!mm)return '<td class="nog"></td>';
     var v=C.h2h[l+'|'+a+'|'+b];return v?'<td><span class="'+(v[0]>v[1]?'o':v[0]<v[1]?'x':'d')+'">'+(v[0]>v[1]?'〇':v[0]<v[1]?'×':'△')+'</span><small>'+v[0]+'-'+v[1]+'</small></td>':'<td><small class="mk">'+mm.key+'</small></td>'}).join('')+'</tr>'}).join('')+'</tbody></table></div>'+
   '<p class="note sm">表の空欄は対戦なし（同県同士の対戦は原則組んでいません）。数字の欄は試合番号です。</p></div>';
  return h;
}
function ptBox(x,title,big){
  if(hidden())return '<div class="ptb'+(big?' big':'')+'"><div class="ptb-h">'+title+'</div><p class="ptb-hide">🔒 東西ポイントは閉会式まで非公開です</p></div>';
  var t=x.Gp+x.Sp,ps=t?x.Sp/t*100:50;
  return '<div class="ptb'+(big?' big':'')+'"><div class="ptb-h">'+title+'<small>東西対抗 '+x.n+'/'+x.total+'試合</small></div><div class="ptb-r"><div class="ptb-s S"><span>西軍 滋賀</span><b>'+fmt(x.Sp)+'<em>pt</em></b><small>'+x.S+'勝</small></div><div class="ptb-s G"><span>東軍 岐阜</span><b>'+fmt(x.Gp)+'<em>pt</em></b><small>'+x.G+'勝</small></div></div>'+
   '<div class="cw-bar'+(t?'':' z')+'"><span class="s" style="width:'+ps.toFixed(1)+'%"></span><span class="g" style="width:'+(100-ps).toFixed(1)+'%"></span></div></div>'}
function viewLeague(C){
  var c=CAT.filter(function(x){return x[0]===lview})[0]||CAT[0];
  var h='<div class="hd"><h2>リーグ順位</h2>'+seg('lview',c[0],CAT.map(function(x){return [x[0],x[1]]}))+
   '<p class="note">勝ち2点・引き分け1点・負け0点。①勝点が多い順 ②勝点が同じときは平均内野人数（各試合終了時の内野人数の合計÷試合数）が多い順 で順位を決めます。それでも同じときは同率（1位なら同率優勝）です。</p></div>';
  h+=ptBox(C.war.cat[c[0]],c[1]+' 部門の東西ポイント',true);
  c[2].forEach(function(l){h+=leagueCard(C,l)});
  return h;
}

var YOJI=['ぷちとうぐん','6ネンズひよこ','JOUSEI KIDS'];
/* ---------- 座席表（大会本部発表の座席表より） ---------- */
// [表示名, x, y, w, h, 種類, 検索キー]  座標は座席表PDFの位置（左上 95,170 / 幅1005×高595）
var SEATS=[
 ['滋賀Jr.スポーツクラブ',190,175,90,58,'t','滋賀Jr'],['滋賀県リトルチーム',280,175,90,58,'o','SL'],['BLUE SPIRITS',370,175,90,58,'t','BLUE'],['蒲生ファイターズ',460,175,90,58,'t','蒲生'],['滋賀県リトルチーム',550,175,91,58,'o','SL'],
 ['レイクイーストファイヤーズ',641,175,90,58,'t','レイクイースト'],['甲賀流忍者SASUKE',731,175,91,58,'t','甲賀流忍者SASUKE'],['S.H.SUNS',822,175,90,58,'t','S.H'],['三雲FIREアタッカーズ',912,175,90,58,'t','三雲'],
 ['甲賀流忍者火影',100,263,90,58,'t','甲賀流忍者火影'],['Rush',100,321,90,58,'t','Rush'],['Feujon Jr.',100,379,90,58,'t','Feujon'],['島ジェネシス',100,437,90,59,'t','島ジェネシス'],['ガンバNexus',100,496,90,58,'t','ガンバNexus'],['R-CONNECT',100,554,90,58,'t','R-CONNECT'],['ガンバベアーズ',100,612,90,59,'t','ガンバベアーズ'],
 ['岐阜県リトル・幼児チーム',190,700,90,58,'o','GL'],['SOUL MAX池田',280,700,90,58,'t','SOUL MAX'],['JOUSEI EAGLE',370,700,90,58,'t','JOUSEI'],['プラネット',460,700,90,58,'t','プラネット'],['島デビルズ',550,700,91,58,'t','島デビ'],
 ['TRICK SQUARE',641,700,90,58,'t','TRICK'],['GOLDENWINGS',731,700,91,58,'t','GOLDENWINGS'],['ひだ闘球Monsters',822,700,90,58,'t','ひだ'],['6ネンズ98',912,700,90,58,'t','6ネンズ']];
var SEAT_MARK=[['退場口',282,236,89,26],['退場口',282,671,89,28],['本部',521,671,180,28],['入場口',191,409,30,86,'v'],['ステージ',1062,263,31,408,'v'],['オフィシャル',551,379,30,117,'v'],['オフィシャル',641,379,30,117,'v']];
function seatOf(n){if(!n)return null;var lg=null;Object.keys(LT).forEach(function(l){if(LT[l].indexOf(n)>=0)lg=l});
  if(lg==='LT')return PREF[n]==='S'?'SL':'GL';
  var best=null;SEATS.forEach(function(x){if(x[5]==='t'&&n.indexOf(x[6])===0&&(!best||x[6].length>best.length))best=x[6]});return best}
function seatSide(x){return x[2]<240?'上段（退場口・Bコートの奥側）':x[2]>690?'下段（本部側）':'左側（入場口側）'}
function viewSeat(){
  var key=filter?seatOf(filter):seatPick;
  function pc(v,o,w){return ((v-o)/w*100).toFixed(2)+'%'}
  function box(x,cls){return 'left:'+pc(x[1],95,1005)+';top:'+pc(x[2],170,595)+';width:'+pc(x[3]+95,95,1005)+';height:'+pc(x[4]+170,170,595)}
  var h='<div class="hd"><h2>会場の座席表</h2><p class="note">応援席は1列目です。譲り合ってご使用ください。</p>'+
   '<select id="team-filter" class="sel" aria-label="チームの席を探す">'+teamOpts('チームを選ぶと席が光ります')+'</select></div>';
  if(filter){var nm=key?SEATS.filter(function(x){return x[6]===key})[0][0]:'';
    h+='<div class="seat-ans'+(key?'':' none')+'">'+(key?'<b>'+esc(filter)+'</b> の席は<br><span>'+esc(nm)+'</span> の場所です'+(key==='SL'||key==='GL'?'':'<small>'+seatSide(SEATS.filter(function(x){return x[6]===key})[0])+'</small>'):'<b>'+esc(filter)+'</b> は、同じクラブのオフィシャルチームの席をご利用ください。<small>座席表に名前がないため、チームの方にご確認ください。</small>')+'</div>'}
  if(!filter&&seatPick){var sn=SEATS.filter(function(x){return x[6]===seatPick})[0][0],who=[];Object.keys(LT).forEach(function(l){if(l==='TS')return;LT[l].forEach(function(n){if(seatOf(n)===seatPick)who.push(n)})});if(seatPick==='GL')YOJI.forEach(function(n){who.push(n+'（幼児）')});
    h+='<div class="seat-ans"><span>'+esc(sn)+'</span> の場所を使うチーム<div class="seat-who">'+who.map(function(n){return '<em>'+esc(n)+'</em>'}).join('')+'</div></div>'}
  h+='<div class="seatmap" role="img" aria-label="池田町総合体育館の座席表"><div class="sm-in">'+
   '<div class="sm-court" style="'+box(['',250,293,241,348])+'"><i style="'+'left:24.9%;top:16.7%;width:49.8%;height:66.7%'+'"></i><i class="mid" style="left:24.9%;top:50%;width:49.8%;height:0"></i><b>B</b></div>'+
   '<div class="sm-court" style="'+box(['',731,293,241,348])+'"><i style="left:24.9%;top:16.7%;width:49.8%;height:66.7%"></i><i class="mid" style="left:24.9%;top:50%;width:49.8%;height:0"></i><b>A</b></div>'+
   '<div class="sm-line" style="left:'+pc(611,95,1005)+';top:'+pc(233,170,595)+';height:'+((700-233)/595*100).toFixed(2)+'%"></div>'+
   SEAT_MARK.map(function(x){return '<div class="sm-mark'+(x[5]?' v':'')+'" style="'+box(x)+'"><span>'+x[0]+'</span></div>'}).join('')+
   SEATS.map(function(x){return '<button type="button" class="sm-seat '+x[5]+(key&&x[6]===key?' on':'')+'" data-seat="'+esc(x[6])+'" style="'+box(x)+'"><span>'+esc(x[0])+'</span></button>'}).join('')+
   '</div></div>';
  h+='<p class="note sm">※参加チームが多いため、ジュニア・D1G・パパ・ママの部は、オフィシャルのチームと同じ場所をご利用ください。リトルは各県のリトルチームの場所（オレンジ）、幼児は岐阜県リトル・幼児チームの場所です。</p>';
  function grp(title,f){return '<h3 class="tb-h">'+title+'</h3><div class="seat-list">'+SEATS.filter(function(x,i){return f(x)&&SEATS.findIndex(function(y){return y[6]===x[6]})===i}).map(function(x){return '<button type="button" class="sl-i '+x[5]+(key&&x[6]===key?' on':'')+'" data-seat="'+esc(x[6])+'">'+esc(x[0])+'</button>'}).join('')+'</div>'}
  h+='<div class="card">'+grp('上段（退場口・奥側）',function(x){return x[2]<240})+grp('左側（入場口側）',function(x){return x[2]>240&&x[2]<690})+grp('下段（本部側）',function(x){return x[2]>690})+'</div>';
  return h;
}

/* ---------- 要項 ---------- */
var FEE={OF:3000,JR:3000,LT:3000,U15:3000,PF:2000,MM:2000,D1G:0};
function viewInfo(){
  function ul(a){return '<ul class="rules">'+a.map(function(t){return '<li>'+t+'</li>'}).join('')+'</ul>'}
  var nT=0;Object.keys(LT).forEach(function(l){if(l!=='TS')nT+=LT[l].length});
  return '<div class="card"><h2>大会要項</h2><dl class="info">'+
   '<dt>大会名</dt><dd>関ケ原合戦2026</dd><dt>日時</dt><dd>令和8年12月6日（日）9:00〜17:00（試合終了予定）</dd>'+
   '<dt>会場</dt><dd>池田町総合体育館<br>岐阜県揖斐郡池田町小寺722-1<br><a href="https://www.google.com/maps/search/?api=1&query=%E6%B1%A0%E7%94%B0%E7%94%BA%E7%B7%8F%E5%90%88%E4%BD%93%E8%82%B2%E9%A4%A8" target="_blank" rel="noopener">Googleマップで開く ↗</a></dd>'+
   '<dt>主催</dt><dd>岐阜県ドッジボール協会<br>滋賀県ドッジボール協会</dd><dt>協力</dt><dd>株式会社河合寿司</dd>'+
   '<dt>参加費</dt><dd>'+['OF','JR','LT','U15','PF','MM'].map(function(k){return CATNM[k]+'　'+FEE[k].toLocaleString('ja-JP')+'円'}).join('<br>')+'<small class="dd-n">D1G・幼児は無料です。</small></dd><dt>表彰</dt><dd>優勝県、各部門の上位チーム</dd>'+
   '<dt>事務局</dt><dd>岐阜県ドッジボール協会<br>〒501-0104 岐阜市寺田615-8</dd></dl></div>'+
  '<div class="card"><h2>競技方法</h2>'+ul(['<b>西軍（滋賀県）×東軍（岐阜県）</b>の東西対抗戦。天下分け目の一球です。','日本ドッジボール協会公式ルールに準じて行います（ジュニアは10mコートも使用）。','各部門ともリーグ戦。勝ち2点・引き分け1点・負け0点。①勝点 ②平均内野人数（内野人数の合計÷試合数）の順で順位を決め、それでも同じときは同率優勝とします。','同じ県のチーム同士は、原則として対戦しません（チーム数の都合で一部あり）。','東西対抗のポイントで優勝県を決めます。勝ち1つ＝100pt、試合終了時の内野1人＝10ptで、両軍のポイントを合計します（引き分けは内野人数のポイントだけ）。','最後に<b>大将戦（東軍監督×西軍監督）</b>を2試合行います。大将戦の東西ポイントは2倍です。','D1G（小学生女子）は午前の最後にAコートで3セットを必ず行い、1セットごとに勝ち1つとして数えます（3セット取れば、その軍に3勝）。','幼児の部（ぷちとうぐん・6ネンズひよこ・JOUSEI KIDS）は昼休みに行います。'])+'</div>'+
  '<div class="card"><h2>部門とリーグ</h2><div class="dvt">'+CAT.map(function(c){var n=0,m=0;c[2].forEach(function(l){n+=LT[l].length;m+=PM.filter(function(x){return x.lg===l}).length});
    return '<div class="dvt-r"><span class="dv '+c[0]+'">'+c[1]+'</span><span>'+n+'チーム・'+m+'試合'+(c[2].length>1?'<small>'+c[2].map(function(l){return LG[l].nm+' '+LT[l].length+'チーム'}).join('／')+'</small>':'')+'</span><b class="fee">'+(FEE[c[0]]?FEE[c[0]].toLocaleString('ja-JP')+'円':'無料')+'</b></div>'}).join('')+
   '<div class="dvt-r"><span class="dv YJ">幼児</span><span>3チーム（東軍）<small>ぷちとうぐん・6ネンズひよこ・JOUSEI KIDS／昼休みに実施（対戦表には含みません）</small></span><b class="fee">無料</b></div></div><p class="note sm">右の金額は1チームあたりの参加費です。</p></div>'+
  '<div class="card"><h2>注意事項</h2>'+ul(['必ず責任者（成人）の引率のもとで行動してください。','競技中のけがは、主催者で応急処置までを行います。','会場でのボール練習はできません。','応援でのメガホン・ペットボトルの使用は禁止です。','ゴミは各自でお持ち帰りください。'])+'</div>'+
  '<div class="card"><h2>参加チーム（'+nT+'チーム＋幼児）</h2><select id="team-filter2" class="sel" aria-label="チームの試合を探す">'+teamOpts('チームを選ぶと試合が見られます')+'</select>'+
   '<p class="note sm" style="margin-top:6px">チーム名を押すと、そのチームの試合が下に出ます。</p>'+
   CAT.map(function(c){return '<h3 class="tb-h">'+c[1]+'</h3>'+c[2].map(function(l){var W=LT[l].filter(function(n){return PREF[n]==='S'}),E=LT[l].filter(function(n){return PREF[n]==='G'});
     function col(k,arr){return '<div class="tg-s '+k+'"><b class="tg-k">'+(k==='S'?'西軍 滋賀':'東軍 岐阜')+'<small>'+arr.length+'</small></b>'+arr.map(function(n){return '<button type="button" class="tg-t'+(filter===n?' hl':'')+'" data-team="'+esc(n)+'">'+esc(n)+'</button>'}).join('')+'</div>'}
     return (c[2].length>1?'<p class="tb-s">'+LG[l].nm+'</p>':'')+'<div class="tg">'+col('S',W)+col('G',E)+'</div>'}).join('')}).join('')+
   '<h3 class="tb-h">幼児（昼休みに実施）</h3><div class="tg"><div class="tg-s S"><b class="tg-k">西軍 滋賀</b></div><div class="tg-s G"><b class="tg-k">東軍 岐阜<small>'+YOJI.length+'</small></b>'+YOJI.map(function(n){return '<span class="tg-t">'+n+'</span>'}).join('')+'</div></div>'+
   (filter?teamGames():'')+'</div>';
}
function teamGames(){var a=PM.filter(function(m){return m.a===filter||m.b===filter});if(!a.length)return '';
  return '<h3 class="tb-h" id="team-games">'+esc(filter)+' の試合</h3><div class="mlist">'+a.map(function(m){return matchHTML(m,false,true)}).join('')+'</div>'}

/* ---------- 管理者 ---------- */
function viewLogin(){
  return '<div class="card"><h2>管理者ログイン</h2><p class="note">本部で結果を入力する方だけが使います。</p><form id="login"><div class="field"><label for="lid">ID</label><input id="lid" type="text" autocomplete="username" required></div><div class="field"><label for="lpw">パスワード</label><input id="lpw" type="password" autocomplete="current-password" required></div><button class="btn primary" type="submit">ログイン</button></form></div>';
}
var MOBILE=!!(window.matchMedia&&matchMedia('(pointer:coarse)').matches), drafts={}, MAXN=20;
function cellVal(m,s){var d=drafts[m.key];if(d&&d[s]!==undefined)return d[s];var v=sc(m.key);return v&&v[s]!=null?String(v[s]):''}
function rowState(m){var d=drafts[m.key],v=sc(m.key);if(d&&(d.a!==undefined||d.b!==undefined||d.w!==undefined)){var a=cellVal(m,'a'),b=cellVal(m,'b');if(!v||String(v.a)!==a||String(v.b)!==b||(a===b&&cellVal(m,'w')!==String(v.w||'')))return 'dirty'}return v?'saved':'empty'}
function rowOff(m){return m.set===3&&!set3Need(m.parent)&&!sc(m.key)}
function viewEntry(C){
  var n=C.played;
  var list=EROWS.filter(function(m){return efil==='todo'?!sc(m.key)&&!rowOff(m)&&!(m.parent&&res(m.parent)):efil==='am'?m.time<'12:30':efil==='pm'?m.time>'12:30':true});
  var h='<div class="card"><h2>結果の入力</h2><div class="progress" aria-label="入力済み '+n+' / '+PM.length+'"><b style="width:'+(n/PM.length*100).toFixed(1)+'%"></b></div>'+
   '<p class="note">入力済み '+n+' / '+PM.length+' 試合。数字は試合終了時の内野人数です。D1Gは第1〜第3セットを1試合ずつ入力します。'+(MOBILE?'<b>数字を2つ打つと自動で保存</b>され、次の試合に進みます。':'テンキーで <b>左の数字 → 右の数字 → Enter</b> で保存し、次の試合に進みます（2〜9と0は自動で右の欄へ移ります。10以上は「1」に続けてもう1桁）。↑↓キーで試合を移動できます。')+'</p>'+
   seg('efil',efil,[['all','すべて'],['am','午前'],['pm','午後'],['todo','未入力だけ']])+'</div>';
  function tbl(sub){
    var h='<div class="etbl-wrap"><table class="etbl"><colgroup><col class="cno"><col><col class="cin"><col class="cdash"><col class="cin"><col><col class="cop"></colgroup><thead><tr><th class="c-no">試合</th><th class="c-tm r">チーム（左）</th><th class="c-in" colspan="3">内野人数</th><th class="c-tm">チーム（右）</th><th class="c-op"></th></tr></thead><tbody>';
    var lastT='';
    sub.forEach(function(m){var st=rowState(m),k=m.key,off=rowOff(m),dis=off?' disabled':'',tie=m.set&&cellVal(m,'a')!==''&&cellVal(m,'a')===cellVal(m,'b'),wv=cellVal(m,'w');
      if(lastT<=LUNCH_AFTER&&m.time>LUNCH_AFTER&&lastT)h+='<tr class="sec"><td colspan="7">昼休憩</td></tr>';lastT=m.time;
      h+='<tr class="er '+st+' c'+m.court+'" data-row="'+k+'"><td class="c-no"><b>'+(m.set?m.parent.key:k)+'</b><small>'+(m.set?'第'+m.set+'セット':m.time)+'</small><span class="dv '+m.cat+'">'+esc(LG[m.lg].sh)+(m.setNo?' 第'+m.setNo+'S':'')+'</span></td>'+
       '<td class="c-tm r">'+esc(m.a)+(m.set?'<span class="vw'+(tie?' on':'')+'"><button type="button" class="mini'+(wv==='a'?' sel':'')+'" data-vw="'+k+'" data-v="a"'+(tie?'':' disabled')+'>V勝ち</button></span>':'')+'</td>'+
       '<td class="c-in"><input class="num" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="2" autocomplete="off" id="in-'+k+'-a" data-k="'+k+'" data-s="a" value="'+cellVal(m,'a')+'"'+dis+' aria-label="'+esc(m.a)+'の内野人数"></td><td class="c-dash">−</td>'+
       '<td class="c-in"><input class="num" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="2" autocomplete="off" id="in-'+k+'-b" data-k="'+k+'" data-s="b" value="'+cellVal(m,'b')+'"'+dis+' aria-label="'+esc(m.b)+'の内野人数"></td>'+
       '<td class="c-tm">'+esc(m.b)+(m.set?'<span class="vw'+(tie?' on':'')+'"><button type="button" class="mini'+(wv==='b'?' sel':'')+'" data-vw="'+k+'" data-v="b"'+(tie?'':' disabled')+'>V勝ち</button></span>':'')+(off?'<small class="offn">1-1のときだけ入力</small>':'')+'</td>'+
       '<td class="c-op"><button type="button" class="sv" data-save="'+k+'" tabindex="-1"'+dis+'>'+(st==='saved'?'保存済み':'保存')+'</button>'+(sc(k)?'<button type="button" class="del" data-del="'+k+'" tabindex="-1" aria-label="この試合の結果を消す">消す</button>':'')+'</td></tr>'});
    return h+'</tbody></table></div>'}
  if(MOBILE)h+=tbl(list);
  else h+='<div class="e2col">'+['A','B'].map(function(c){return '<section class="e2c c'+c+'"><h3 class="e2h">'+c+'コート</h3>'+tbl(list.filter(function(m){return m.court===c}))+'</section>'}).join('')+'</div>';
  return h;
}
function erows(k){var cur=document.querySelector('tr.er[data-row="'+k+'"]'),tb=cur&&cur.closest('table')||document;return [].slice.call(tb.querySelectorAll('tr.er'))}
function focusNext(k){var rows=erows(k),i=-1;rows.forEach(function(r,j){if(r.getAttribute('data-row')===k)i=j});
  for(var j=i+1;j<rows.length;j++){var inp=rows[j].querySelector('input.num');if(inp){inp.focus();inp.select();var r=inp.getBoundingClientRect();if(r.top<120||r.bottom>window.innerHeight-120)inp.scrollIntoView({block:'center'});return}}}
function saveRow(k,goNext){
  if(busy)return;var m=EK[k];if(!m||rowOff(m))return;
  var as=cellVal(m,'a'),bs=cellVal(m,'b');
  if(!/^\d{1,2}$/.test(as)||!/^\d{1,2}$/.test(bs)){toast('数字を2つとも入れてください');return}
  var a=+as,b=+bs;if(a>MAXN||b>MAXN){toast('0〜'+MAXN+'の数字を入れてください');return}
  var w=null;if(m.set&&a===b){w=cellVal(m,'w');if(w!=='a'&&w!=='b'){toast('同点です。Vポイントで勝ったチームの「V勝ち」を押してください');markRow(k);return}}
  once(rpc(P+'_save_result',{p_key:k,p_a:a,p_b:b,p_w:w}).then(function(r){if(r.error)throw r.error;state.scores[k]={a:a,b:b,w:w,t:new Date().toISOString()};delete drafts[k];render();
    toast('保存しました：'+m.a+' '+a+' - '+b+' '+m.b);if(goNext)focusNext(k)}).catch(werr));
}

/* ---------- 大会収支（管理者だけ） ---------- */
var BUD=null,budT=null,budSaved=true;
function budDefault(){var o=[];for(var i=0;i<10;i++)o.push({nm:'',v:''});return {feeA:2000,feeJ:3000,venue:30000,ballO:{n:'',p:''},ballS:{n:'',p:''},tape:'',bento:'',equip:'',other:o,inc:[{nm:'',v:''},{nm:'',v:''},{nm:'',v:''}]}}
function budMerge(d){var b=budDefault();if(d&&typeof d==='object'){for(var k in b){if(d[k]!==undefined&&d[k]!==null)b[k]=d[k]}while(b.other.length<10)b.other.push({nm:'',v:''});while(b.inc.length<3)b.inc.push({nm:'',v:''})}return b}
function loadBudget(){if(!sb||!isAdmin())return;rpc(P+'_get_budget',{}).then(function(r){if(r.error)throw r.error;BUD=budMerge(r.data);if(tab==='money')render()}).catch(function(e){console.error(e);if(!BUD){BUD=budDefault();try{var x=JSON.parse(ls('sg26-budget')||'null');if(x)BUD=budMerge(x)}catch(_){}}if(tab==='money')render()})}
function yen(n){return Math.round(n).toLocaleString('ja-JP')+'円'}
function num(v){v=String(v==null?'':v).replace(/[０-９]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-65248)}).replace(/[^\d.\-]/g,'');return +v||0}
var ADULT_L=['M1','M2','PF'],JUN_L=['OA','OB','U15','J1','J2','J3','LT'];
function teamsIn(ls_){var n=0;ls_.forEach(function(l){n+=LT[l].length});return n}
function budCalc(b){var nA=teamsIn(ADULT_L),nJ=teamsIn(JUN_L),fA=nA*num(b.feeA),fJ=nJ*num(b.feeJ),incO=0;b.inc.forEach(function(x){incO+=num(x.v)});
  var bO=num(b.ballO.n)*num(b.ballO.p),bS=num(b.ballS.n)*num(b.ballS.p),oth=0;b.other.forEach(function(x){oth+=num(x.v)});
  var inc=fA+fJ+incO,exp=num(b.venue)+bO+bS+num(b.tape)+num(b.bento)+num(b.equip)+oth;
  return {nA:nA,nJ:nJ,fA:fA,fJ:fJ,incO:incO,bO:bO,bS:bS,ball:bO+bS,oth:oth,inc:inc,exp:exp,bal:inc-exp}}
function bIn(path,val,ph,wide){return '<input class="bud'+(wide?' w':'')+'" type="text" '+(wide?'':'inputmode="numeric" ')+'data-b="'+path+'" value="'+esc(val==null?'':val)+'" placeholder="'+(ph||'0')+'" autocomplete="off">'}
function viewMoney(){
  if(!BUD){loadBudget();return '<div class="card"><h2>大会収支</h2><p class="note">読み込み中です…</p></div>'}
  var b=BUD,c=budCalc(b);
  var h='<div class="card money"><h2>大会収支</h2><p class="note">数字を入れると自動で計算・保存されます（管理者だけが見られます）。<span id="bud-st" class="bud-st">'+(budSaved?'保存済み':'保存中…')+'</span></p>'+
   '<div class="bud-sum"><div><small>収入</small><b id="bs-inc">'+yen(c.inc)+'</b></div><div><small>支出</small><b id="bs-exp">'+yen(c.exp)+'</b></div><div class="bal'+(c.bal<0?' neg':'')+'" id="bs-balw"><small>差し引き</small><b id="bs-bal">'+(c.bal<0?'▲':'')+yen(Math.abs(c.bal))+'</b></div></div></div>';
  h+='<div class="card money"><h3>収入</h3><table class="bt"><tbody>'+
   '<tr class="cr"><th>参加費（大人）<small>ママ・パパ&ふれあい '+c.nA+'チーム</small></th><td class="calc">'+c.nA+' × '+bIn('feeA',b.feeA)+' 円</td><td class="r" id="bc-fA">'+yen(c.fA)+'</td></tr>'+
   '<tr class="cr"><th>参加費（中学生以下）<small>オフィシャル・U-15・ジュニア・リトル '+c.nJ+'チーム</small></th><td class="calc">'+c.nJ+' × '+bIn('feeJ',b.feeJ)+' 円</td><td class="r" id="bc-fJ">'+yen(c.fJ)+'</td></tr>'+
   '<tr class="mute"><th>D1G・幼児<small>D1G '+LT.D1G.length+'チーム・幼児 '+YOJI.length+'チーム</small></th><td class="calc">参加費なし</td><td class="r">0円</td></tr>'+
   b.inc.map(function(x,i){return '<tr><th colspan="2">'+bIn('inc.'+i+'.nm',x.nm,'その他の収入（例：協賛金）',true)+'</th><td class="r">'+bIn('inc.'+i+'.v',x.v)+'</td></tr>'}).join('')+
   '<tr class="tot"><th>収入 合計</th><td></td><td class="r" id="bt-inc">'+yen(c.inc)+'</td></tr></tbody></table></div>';
  h+='<div class="card money"><h3>支出</h3><table class="bt"><tbody>'+
   '<tr><th>会場費</th><td></td><td class="r">'+bIn('venue',b.venue)+'</td></tr>'+
   '<tr class="cr"><th>オフィシャル球</th><td class="calc">'+bIn('ballO.n',b.ballO.n)+' 球 × '+bIn('ballO.p',b.ballO.p)+' 円</td><td class="r" id="bc-bO">'+yen(c.bO)+'</td></tr>'+
   '<tr class="cr"><th>シニアボール</th><td class="calc">'+bIn('ballS.n',b.ballS.n)+' 球 × '+bIn('ballS.p',b.ballS.p)+' 円</td><td class="r" id="bc-bS">'+yen(c.bS)+'</td></tr>'+
   '<tr class="sub"><th>ボール代 小計</th><td></td><td class="r" id="bc-ball">'+yen(c.ball)+'</td></tr>'+
   '<tr><th>テープ代</th><td></td><td class="r">'+bIn('tape',b.tape)+'</td></tr>'+
   '<tr><th>弁当代</th><td></td><td class="r">'+bIn('bento',b.bento)+'</td></tr>'+
   '<tr><th>備品代</th><td></td><td class="r">'+bIn('equip',b.equip)+'</td></tr>'+
   b.other.map(function(x,i){return '<tr><th colspan="2">'+bIn('other.'+i+'.nm',x.nm,'その他'+(i+1)+'（項目名）',true)+'</th><td class="r">'+bIn('other.'+i+'.v',x.v)+'</td></tr>'}).join('')+
   '<tr class="tot"><th>支出 合計</th><td></td><td class="r" id="bt-exp">'+yen(c.exp)+'</td></tr></tbody></table></div>';
  h+='<div class="card money"><h3>差し引き</h3><table class="bt"><tbody><tr><th>収入 合計</th><td></td><td class="r" id="bt-inc2">'+yen(c.inc)+'</td></tr><tr><th>支出 合計</th><td></td><td class="r" id="bt-exp2">'+yen(c.exp)+'</td></tr><tr class="tot"><th>差し引き（収入−支出）</th><td></td><td class="r" id="bt-bal">'+(c.bal<0?'▲':'')+yen(Math.abs(c.bal))+'</td></tr></tbody></table>'+
   '<button type="button" class="btn ghost" data-budreset>入力をすべて消す</button></div>';
  return h;
}
function budSet(path,v){var ps=path.split('.'),o=BUD;for(var i=0;i<ps.length-1;i++)o=o[ps[i]];o[ps[ps.length-1]]=v}
function budUpd(){var c=budCalc(BUD);function t(id,v){var e=document.getElementById(id);if(e)e.textContent=v}
  var bal=(c.bal<0?'▲':'')+yen(Math.abs(c.bal));
  t('bs-inc',yen(c.inc));t('bs-exp',yen(c.exp));t('bs-bal',bal);t('bc-fA',yen(c.fA));t('bc-fJ',yen(c.fJ));t('bc-bO',yen(c.bO));t('bc-bS',yen(c.bS));t('bc-ball',yen(c.ball));
  t('bt-inc',yen(c.inc));t('bt-exp',yen(c.exp));t('bt-inc2',yen(c.inc));t('bt-exp2',yen(c.exp));t('bt-bal',bal);
  var w=document.getElementById('bs-balw');if(w)w.classList.toggle('neg',c.bal<0)}
function budSave(){budSaved=false;var st=document.getElementById('bud-st');if(st)st.textContent='保存中…';try{ls('sg26-budget',JSON.stringify(BUD))}catch(e){}
  clearTimeout(budT);budT=setTimeout(function(){rpc(P+'_save_budget',{p_budget:BUD}).then(function(r){if(r.error)throw r.error;budSaved=true;var s2=document.getElementById('bud-st');if(s2)s2.textContent='保存済み'}).catch(function(e){console.error(e);var s3=document.getElementById('bud-st');if(s3)s3.textContent='この端末にだけ保存（通信できませんでした）'})},700)}
document.addEventListener('input',function(e){var t=e.target;if(!t.classList||!t.classList.contains('bud')||!BUD)return;var path=t.getAttribute('data-b'),v=t.value;
  if(!t.classList.contains('w')){var nv=v.replace(/[０-９]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-65248)}).replace(/[^\d]/g,'');if(nv!==v)t.value=nv;v=nv}
  budSet(path,v);budUpd();budSave()});

/* ---------- シェア ---------- */
var TITLE='関ケ原合戦2026 速報',SHARE_TXT='関ケ原合戦2026（12/6・池田町総合体育館）の速報ページです';
function pageUrl(){return location.origin+location.pathname}
function openShare(){
  var u=pageUrl();
  if(navigator.share&&MOBILE){navigator.share({title:TITLE,text:SHARE_TXT,url:u}).catch(function(){});return}
  closeShare();var el=document.createElement('div');el.className='sh-layer';
  el.innerHTML='<div class="sh-box" role="dialog" aria-label="このページをシェア"><button type="button" class="sh-x" data-shclose aria-label="閉じる">✕</button><h2>このページをシェア</h2><p>チームの保護者・応援の方にも送ってください。</p>'+
   '<div class="sh-qr" id="sh-qr"></div><div class="sh-url">'+esc(u)+'</div>'+
   '<div class="sh-acts"><a class="sh-line" href="https://line.me/R/share?text='+encodeURIComponent(SHARE_TXT+'\n'+u)+'" target="_blank" rel="noopener">LINEで送る</a><button type="button" class="sh-copy" data-copy>リンクをコピー</button></div></div>';
  document.body.appendChild(el);
  try{if(window.qrcode){var q=qrcode(0,'M');q.addData(u);q.make();document.getElementById('sh-qr').innerHTML=q.createSvgTag({cellSize:5,margin:2,scalable:true})}}catch(e){}
}
function closeShare(){var o=document.querySelector('.sh-layer');if(o)o.remove()}
function copyUrl(){var u=pageUrl();function ok(){toast('リンクをコピーしました')}
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(u).then(ok,fb)}else fb();
  function fb(){var t=document.createElement('textarea');t.value=u;document.body.appendChild(t);t.select();try{document.execCommand('copy');ok()}catch(e){toast(u)}t.remove()}}

/* ---------- 画面 ---------- */
var toastT=null;
function toast(t){var el=document.querySelector('.toast');if(!el){el=document.createElement('div');el.className='toast';el.setAttribute('role','status');document.body.appendChild(el)}el.textContent=t;el.hidden=false;clearTimeout(toastT);toastT=setTimeout(function(){el.hidden=true},2600)}
function render(){
  var C;try{C=compute()}catch(e){console.error(e);return}
  if(tab==='entry'&&!isAdmin())tab='login';
  var th=document.documentElement.getAttribute('data-theme');
  var body=tab==='sched'?viewSched(C):tab==='league'?viewLeague(C):tab==='seat'?viewSeat():tab==='info'?viewInfo():tab==='entry'?hideCard()+tieCard(C)+viewEntry(C):tab==='money'&&isAdmin()?viewMoney():tab==='login'?viewLogin():viewTop(C);
  var tabs=[['top','合戦',ICON.flag],['sched','試合',ICON.sched],['league','順位',ICON.league],['seat','座席',ICON.seat],['info','要項',ICON.info]];
  if(isAdmin()){tabs.push(['entry','入力',ICON.entry]);tabs.push(['money','収支',ICON.money])}
  var y=window.scrollY,ae=document.activeElement,aid=ae&&ae.id&&/^in-/.test(ae.id)?ae.id:null,sel0=aid&&ae.selectionStart!=null?[ae.selectionStart,ae.selectionEnd]:null;
  document.body.classList.toggle('wide',tab==='entry');
  document.getElementById('app').innerHTML=
   '<header class="top"><div class="wrap"><div class="logo"><div class="hd-ttl">関ケ原合戦<span class="yr">2026</span></div><div class="meta"><span class="live'+(online?' on':'')+'"></span>'+(online?'LIVE 速報中':'速報ページ')+(VIS?'<span class="visits" title="アクセス数">👀 <b>'+Number(VIS.total).toLocaleString('ja-JP')+'</b>（今日 '+Number(VIS.today).toLocaleString('ja-JP')+'）</span>':'')+'</div></div>'+
   '<button type="button" class="sharebtn" data-share aria-label="このページをシェア">'+ICON.share+'<span>シェア</span></button><div class="themesw" role="group" aria-label="表示モード"><button type="button" data-th="light" aria-label="ライトモード" aria-pressed="'+(th!=='dark')+'">'+ICON.sun+'</button><button type="button" data-th="dark" aria-label="ダークモード" aria-pressed="'+(th==='dark')+'">'+ICON.moon+'</button></div></div></header>'+
   (isAdmin()?'<div class="adminbar"><div class="wrap"><span>管理者としてログイン中</span><button type="button" id="logout">ログアウト</button></div></div>':'')+
   '<main><div class="wrap">'+(loadError?'<div class="alert">'+esc(loadError)+'</div>':'')+body+'</div></main>'+
   '<footer><div class="wrap">'+(isAdmin()?'':'<button type="button" class="linkbtn" data-tab="login">管理者ログイン</button>')+'<span class="credit">主催：岐阜県ドッジボール協会・滋賀県ドッジボール協会</span></div></footer>'+
   '<nav class="bottomnav" aria-label="メニュー"><div class="in">'+tabs.map(function(t){return '<button type="button" data-tab="'+t[0]+'"'+(tab===t[0]?' aria-current="page"':'')+'>'+t[2]+'<span>'+t[1]+'</span></button>'}).join('')+'</div></nav>';
  window.scrollTo(0,y);
  try{var hd=document.querySelector('header.top');if(hd)document.documentElement.style.setProperty('--hh',hd.offsetHeight+'px')}catch(e){}
  if(aid){var ne=document.getElementById(aid);if(ne){ne.focus({preventScroll:true});if(sel0&&ne.setSelectionRange)try{ne.setSelectionRange(sel0[0],sel0[1])}catch(x){}}}
}

/* ---------- 通信 ---------- */
function stamp(){var d=new Date();lastSync=d.getHours()+':'+String(d.getMinutes()).padStart(2,'0')}
function loadAll(){if(!sb)return Promise.resolve(false);
  return Promise.all([sb.from(P+'_results').select('key,a,b,w,updated_at'),rpc(P+'_data',{})]).then(function(r){
    if(r[0].error)throw r[0].error;var s={};(r[0].data||[]).forEach(function(x){s[x.key]={a:x.a,b:x.b,w:x.w||null,t:x.updated_at}});state.scores=s;
    var d=r[1]&&!r[1].error&&r[1].data||{};state.adj=d.adj||{};var wasHide=state.hide;state.hide=!!d.hide;if(loaded&&wasHide!==state.hide&&!isAdmin())toast(state.hide?'東西ポイントは閉会式まで非公開になりました':'東西ポイントを公開しました！');
    if(isAdmin()&&!BUD)loadBudget();
    loaded=true;loadError='';stamp();if(tab!=='login')render();return true;
  }).catch(function(e){console.error(e);loadError=loaded?'':'結果の読み込みに失敗しました。電波の良い場所でページを開き直してください。';render();return false});
}
var tmr=null;function later(){clearTimeout(tmr);tmr=setTimeout(loadAll,400)}
function subscribe(){try{sb.channel(P+'-live').on('postgres_changes',{event:'*',schema:'public',table:P+'_results'},later).subscribe(function(s){online=s==='SUBSCRIBED';render()})}catch(e){}}
function rpc(fn,a){var o={p_id:cred&&cred.id,p_pw:cred&&cred.pw};for(var k in a)o[k]=a[k];return sb.rpc(fn,o)}
var busy=false;function once(p){busy=true;return p.then(function(){busy=false},function(){busy=false})}
function werr(e){console.error(e);toast('保存できませんでした。電波を確認してもう一度押してください')}

/* ---------- 操作 ---------- */
document.addEventListener('click',function(e){
  var t=e.target.closest('[data-th]');if(t){var v=t.getAttribute('data-th');document.documentElement.setAttribute('data-theme',v);ls('sg-theme',v);render();return}
  t=e.target.closest('[data-tab]');if(t){tab=t.getAttribute('data-tab');ss('sg-tab',tab==='login'?'top':tab);render();window.scrollTo(0,0);if(tab==='entry')focusFirst();return}
  t=e.target.closest('[data-seat]');if(t){var sk=t.getAttribute('data-seat');seatPick=seatPick===sk&&!filter?null:sk;filter='';ls('sg-filter','');render();return}
  t=e.target.closest('[data-team]');if(t){var tn=t.getAttribute('data-team');filter=filter===tn?'':tn;ls('sg-filter',filter);render();if(filter){var g=document.getElementById('team-games');if(g)g.scrollIntoView({behavior:'smooth',block:'start'})}return}
  t=e.target.closest('[data-seg]');if(t){var k=t.getAttribute('data-seg'),v2=t.getAttribute('data-v');if(k==='lview'){lview=v2;ls('sg-ldiv',v2)}if(k==='efil'){efil=v2;ss('sg-efil',v2);render();focusFirst();return}render();return}
  if(e.target.closest('#logout')){BUD=null;cred=null;ls('sg26-cred',null);tab='top';render();toast('ログアウトしました');return}
  if(e.target.closest('[data-share]')){openShare();return}
  if(e.target.closest('[data-shclose]')||e.target.classList.contains('sh-layer')){closeShare();return}
  if(e.target.closest('[data-copy]')){copyUrl();return}
  if(!isAdmin()||busy)return;
  if(e.target.closest('[data-budreset]')){if(!window.confirm('収支の入力をすべて消して、最初の状態に戻します。よろしいですか？'))return;BUD=budDefault();render();budSave();toast('収支の入力を消しました');return}
  t=e.target.closest('[data-hide]');if(t){var hv=t.getAttribute('data-hide')==='1';if(!window.confirm(hv?'一般の画面で東西ポイントを隠します。よろしいですか？':'東西ポイントを一般に公開します。よろしいですか？'))return;once(rpc(P+'_set_hide',{p_hide:hv}).then(function(r){if(r.error)throw r.error;state.hide=hv;render();toast(hv?'東西ポイントを隠しました':'東西ポイントを公開しました')}).catch(werr));return}
  t=e.target.closest('[data-vw]');if(t){var vk=t.getAttribute('data-vw');drafts[vk]=drafts[vk]||{};drafts[vk].w=t.getAttribute('data-v');render();return}
  t=e.target.closest('[data-save]');if(t){saveRow(t.getAttribute('data-save'),true);return}
  t=e.target.closest('[data-del]');if(t){var dk=t.getAttribute('data-del'),dm=EK[dk];if(!window.confirm((dm.set?dm.parent.key+' 第'+dm.set+'セット':dk)+' '+dm.a+' × '+dm.b+' の結果を消しますか？'))return;once(rpc(P+'_delete_result',{p_key:dk}).then(function(r){if(r.error)throw r.error;delete state.scores[dk];delete drafts[dk];render();toast('結果を消しました')}).catch(werr));return}
  t=e.target.closest('[data-champ]');if(t){var cc=t.getAttribute('data-champ'),ck=t.getAttribute('data-k'),cat=CAT.filter(function(x){return x[0]===cc})[0],adj2={};for(var q2 in state.adj)adj2[q2]=state.adj[q2];
    Object.keys(adj2).forEach(function(k){if(cat[2].indexOf(k.split('|')[0])>=0)delete adj2[k]});if(ck)adj2[ck]=1;
    once(rpc(P+'_save_adj',{p_adj:adj2}).then(function(r){if(r.error)throw r.error;state.adj=adj2;render();toast(ck?cat[1]+'の優勝を「'+ck.split('|')[1]+'」にしました':cat[1]+'は同率優勝にしました')}).catch(werr));return}
  t=e.target.closest('[data-adj]');if(t){var code=t.getAttribute('data-adj'),adj={};for(var q in state.adj)adj[q]=state.adj[q];var dd=+t.getAttribute('data-d');if(dd)adj[code]=(+adj[code]||0)+dd;else delete adj[code];
    once(rpc(P+'_save_adj',{p_adj:adj}).then(function(r){if(r.error)throw r.error;state.adj=adj;render();toast('順位を調整しました')}).catch(werr));return}
});
document.addEventListener('change',function(e){
  if(e.target.id==='team-filter'||e.target.id==='team-filter2'){filter=e.target.value;ls('sg-filter',filter);render();return}
  if(e.target.id==='div-filter'){dview=e.target.value;ls('sg-div',dview);render();return}
});
function markRow(k){var tr=document.querySelector('tr[data-row="'+k+'"]');var m=EK[k];if(!tr||!m)return;var st=rowState(m);tr.classList.remove('saved','dirty','empty');tr.classList.add(st);var b=tr.querySelector('.sv');if(b)b.textContent=st==='saved'?'保存済み':'保存';
  if(m.set){var tie=cellVal(m,'a')!==''&&cellVal(m,'a')===cellVal(m,'b');[].forEach.call(tr.querySelectorAll('[data-vw]'),function(x){x.disabled=!tie;x.parentNode.classList.toggle('on',tie)})}}
document.addEventListener('input',function(e){var t=e.target;if(!t.classList||!t.classList.contains('num'))return;var v=t.value.replace(/[０-９]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-65248)}).replace(/\D/g,'').slice(0,2);if(v!==t.value)t.value=v;var k=t.getAttribute('data-k'),sd=t.getAttribute('data-s');drafts[k]=drafts[k]||{};drafts[k][sd]=v;markRow(k);
  var full=v!==''&&(v.length===2||v==='0'||(+v)*10>MAXN);if(!full)return;
  if(sd==='a'){var nb=document.getElementById('in-'+k+'-b');if(nb){nb.focus();nb.select()}return}
  if(MOBILE){var m1=EK[k];if(m1.set&&cellVal(m1,'a')===cellVal(m1,'b')){render();toast('同点です。「V勝ち」を押してから保存してください');return}if(cellVal(m1,'a')===''){var na=document.getElementById('in-'+k+'-a');if(na)na.focus();return}focusNext(k);saveRow(k,false)}});
document.addEventListener('keydown',function(e){var t=e.target;if(e.isComposing||!t.getAttribute||!t.getAttribute('data-k'))return;var k=t.getAttribute('data-k'),sd=t.getAttribute('data-s');
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();moveRow(k,sd,e.key==='ArrowDown'?1:-1);return}
  if(e.key!=='Enter')return;e.preventDefault();
  if(sd==='a'){var nb=document.getElementById('in-'+k+'-b');if(nb){nb.focus();nb.select()}return}
  var m=EK[k];if(cellVal(m,'a')===''){var na=document.getElementById('in-'+k+'-a');if(na)na.focus();return}if(cellVal(m,'b')==='')return;
  saveRow(k,true)});
function moveRow(k,sd,d){var rows=erows(k),i=-1;rows.forEach(function(r,j){if(r.getAttribute('data-row')===k)i=j});
  for(var j=i+d;j>=0&&j<rows.length;j+=d){var inp=rows[j].querySelector('input.num[data-s="'+sd+'"]');if(inp){inp.focus();inp.select();inp.scrollIntoView({block:'nearest'});return}}}
function focusFirst(){if(MOBILE)return;var rows=document.querySelectorAll('tr.er.empty,tr.er.dirty');for(var i=0;i<rows.length;i++){var inp=rows[i].querySelector('input.num');if(inp){inp.focus();inp.select();inp.scrollIntoView({block:'center'});return}}}
document.addEventListener('focusin',function(e){if(e.target.classList&&e.target.classList.contains('num'))e.target.select()});
document.addEventListener('submit',function(e){
  if(e.target.id!=='login')return;e.preventDefault();
  var id=document.getElementById('lid').value.trim(),pw=document.getElementById('lpw').value;
  if(!sb){toast('接続の準備ができていません');return}
  sb.rpc(P+'_login',{p_id:id,p_pw:pw}).then(function(r){
    if(r.error||!r.data){toast('IDかパスワードが違います');return}
    cred={id:id,pw:pw};ls('sg26-cred',JSON.stringify(cred));tab='entry';ss('sg-tab','entry');render();loadAll();window.scrollTo(0,0);focusFirst();toast('ログインしました');
  },function(){toast('ログインできませんでした。電波を確認してください')});
});

/* ---------- 起動 ---------- */
render();if(tab==='entry')setTimeout(focusFirst,50);
if(!CFG.SUPABASE_URL||!window.supabase){loadError='接続の準備ができていません。';render()}
else{
  sb=window.supabase.createClient(CFG.SUPABASE_URL,CFG.SUPABASE_ANON_KEY,{auth:{persistSession:false}});
  var fresh=!ss('sg-visited');sb.rpc(P+'_hit',{p_inc:fresh}).then(function(r){if(r&&!r.error&&r.data){if(fresh)ss('sg-visited','1');VIS=r.data;render()}},function(){});
  loadAll();subscribe();
  document.addEventListener('visibilitychange',function(){if(!document.hidden)loadAll()});
  setInterval(function(){if(!document.hidden)loadAll()},30000);
}
})();
