/* 1년 자동 진행: node tests/balance.js */
const fs=require('fs'),path=require('path'),vm=require('vm');
for(const f of ['data','sim','more','neighbors','outside','success','duel','holiday','rival'])vm.runInThisContext(fs.readFileSync(path.join(__dirname,'../js/'+f+'.js'),'utf8'),f);
const N=+process.argv[2]||200, rnd=a=>a[Math.floor(Math.random()*a.length)];
const kid=['dau','son'],dr=(id,alt)=>{const d=G.S.dream[id];return d.open&&!d.done?'dream':alt};
const pol={
 방치:{plan:()=>null,talk:null,ev:()=>0},
 성과:{plan:()=>({week:{dad:'over',mom:'over',dau:'acad',son:'acad'},end:{dad:'extra',mom:'side',dau:'acad',son:'acad'}}),talk:'good4u',ev:()=>0,up:1},
 다정:{plan:m=>({week:{dad:m%2?dr('dad','home'):'over',mom:m%2?'home':dr('mom','over'),dau:m%2?dr('dau','lib'):'lib',son:'play'},end:{dad:'trip',mom:'trip',dau:'trip',son:'trip'}}),talk:'mix',ev:()=>1},
 섞기:{plan:m=>({week:{dad:'over',mom:dr('mom','over'),dau:'acad',son:'play'},end:{dad:'extra',mom:dr('mom','side'),dau:'acad',son:'home'}}),talk:'mix',ev:()=>1},
 균형:{plan:m=>({week:{dad:m%3?'over':dr('dad','home'),mom:m%3?'over':dr('mom','home'),dau:m%3?'acad':dr('dau','lib'),son:m%2?'acad':'play'},end:{dad:dr('dad','home'),mom:dr('mom','side'),dau:dr('dau','acad'),son:'home'}}),talk:'mix',ev:m=>m%2}};
const MIX={pc:['sit','praise'],cp:['dream','rub','joke'],ss:['walk','photo','thanks'],sib:['ramen','game','homework']};
for(const name in pol){if(process.argv[3]&&process.argv[3]!==name)continue;const P=pol[name],st={},faces=[],add=(k,v)=>(st[k]=(st[k]||0)+v/N);let maxT=0;
 for(let n=0;n<N;n++){const S=G.newGame();let guard=0;const om=[];const fl=[];
  while(S.phase!=='end'){ if(++guard>60000)throw Error('멈춤 '+S.phase+' '+S.month+' '+S.hour);
   if(S.queue.length){const q=S.queue[0];if(q.kind==='rival'){const w=name==='방치'?'cmp':name==='성과'?(q.m%2?'cmp':'keep'):name==='다정'?'ask':name==='균형'?(q.m%2?'ask':'keep'):rnd(['ask','cmp','keep']);G.chooseRival(G.rivalScene(q.m).c.findIndex(c=>c.kind===w));if(!S.queue[0].eff.length)add('효과 없음',1)}else if(q.kind==='out'){add('바깥 '+q.id,1);add('바깥',1);om.push(S.month);const n=G.outside(q.key)[1].c.length;G.chooseOut(name==='성과'?0:name==='다정'||name==='균형'?1:Math.floor(Math.random()*n));if(!S.queue[0].eff.length)add('효과 없음',1)}else if(q.kind==='dream'){add('꿈 열림 '+q.id,1);add('열린 달',S.month);G.chooseDream(name==='성과'?1:0)}else if(q.kind==='ext'){add('외부사건',1);G.chooseExt(name==='다정'||name==='균형'?1:name==='성과'?0:2)}else S.queue.shift();continue}
   if(S.phase==='event')G.chooseEvent(Math.min(P.ev(S.month),G.EVENTS[S.month].c.length-1));
   else if(S.phase==='holiday'){const H=S.hol;if(H.step==='seat'){if(name==='다정')G.holSwap(0,4);G.holBegin()}else if(H.step==='fight'){for(let i=0;i<5;i++)if(H.hand.length&&H.step==='fight')G.holPlay(Math.floor(Math.random()*H.hand.length));if(H.step==='fight')G.holEnd()}else{add('파국',H.bust?1:0);add('명절피해',Object.values(H.taken).reduce((a,b)=>a+b));G.holLeave()}}
   else if(S.phase==='duel'){const D=S.duel;if(D.step==='show')G.duelNext();else{if(!D.r){add('결전 '+D.kind+' 시작',D.s0);add('손패 '+D.kind,D.hand.length)}const g=D.hand.map(G.duelGain),b=g.indexOf(Math.max(...g,-99));const n=process.argv[4]==='grit'?-1:g[b]>G.duelGrit()?b:-1;if(n<0)add('이악물기',1);G.duelPlay(n);if(D.r===2)add('결전 '+D.kind+' 끝',D.s)}}
   else if(S.phase==='plan'){const p=P.plan(S.month);if(p)Object.assign(S.plan,p[G.isWeekend()?'end':'week']);if(P.up&&S.month===4){const a=G.face(),e=G.move(2);if(!e)fl.push([a])}G.startDay()}
   else if(S.phase==='day'){G.tick(.02);
     for(const i of G.IDS){const p=S.people[i];if(isNaN(p.stress+p.x+p.need.bond))throw Error('NaN '+i);if(p.x<0||p.y<0||p.x>13||p.y>9)throw Error('밖')}
     if(P.talk&&S.ap>0&&S.hour>17.5&&!S.queue.length&&Math.random()<.05){const mix=P.talk==='mix',a=rnd(mix?G.IDS:['dad','mom']),b=rnd((mix?G.IDS:kid).filter(i=>i!==a));if(!G.canTalk(a,b)){const e=G.startTalk(a,b,mix?rnd(MIX[G.pairType(a,b)]):P.talk);if(e)add('대화실패',1)}}}
   else if(S.phase==='settle'){if(S.settle.over)add('적자월',1);add('스트레스평균',Object.values(S.people).reduce((a,p)=>a+p.stress,0)/48);const g=S.glow,f=G.face();G.nextMonth();if(g)faces.push(G.face())}
  }
  JSON.stringify(S);const R=G.records();add('붕괴',S.breaks);add('옆집 앎',S.rival.know);add('옆집 추월',Object.keys(S.rival.over).length);add('각성',S.wakes);add('기억',S.mem.length);add('침묵',S.silent);add('현금',S.cash);add('대출',S.loan);add('서연서운',S.people.dau.hurt);add('성적',S.people.dau.grade);add('체면',G.face());add('승진',S.title==='부장'?1:0);add(S.result,1);for(const i of G.IDS){add('맨위 '+i,G.rungOf(i)===3?1:0);add('칸 '+i,G.rungOf(i));add('꿈 '+i,S.dream[i].done)}const T=G.tally();add('맨위 합',T.pub.length);add('꿈 합',T.own.length);add('하나라도',T.pub.length+T.own.length?1:0);add('승진점수',S.promo);add('정규직점수',S.career);add('병',S.illN||0);for(let i=1;i<om.length;i++){const g=om[i]-om[i-1];add('간격'+g,1)}if(new Set(S.outSeen).size!==S.outSeen.length)throw Error('이벤트 중복');if(S.later.length)throw Error('남은 후속');if(R.pub.length!==12||R.dreams.length!==4)throw 1}
 console.log(name,Object.fromEntries(Object.entries(st).map(([k,v])=>[k,+v.toFixed(2)])),'이사후체면',faces.length?Math.round(faces.reduce((a,b)=>a+b)/faces.length):'-')}
// 경로: 모든 행동 자리에 닿는지
const S=G.newGame();S.goods={massage:1,styler:1,bag:1,robot:1};for(const k in G.ACTS)for(const id of G.IDS){const s=G.ACTS[k].spots;for(const q of(Array.isArray(s)?s:s[id]||[]))if(!G.findPath(9,9,q[0],q[1]))console.log('경로 없음',k,id,q)}
