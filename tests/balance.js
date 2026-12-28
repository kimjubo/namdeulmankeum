/* 1년 자동 진행: node tests/balance.js */
const fs=require('fs'),path=require('path'),vm=require('vm');
for(const f of ['data','sim','more','neighbors','outside','holiday'])vm.runInThisContext(fs.readFileSync(path.join(__dirname,'../js/'+f+'.js'),'utf8'),f);
const N=+process.argv[2]||200, rnd=a=>a[Math.floor(Math.random()*a.length)];
const pol={
 방치:{plan:()=>null,talk:null,ev:()=>0},
 성과:{plan:()=>({week:{dad:'over',mom:'over',dau:'acad',son:'acad'},end:{dad:'extra',mom:'side',dau:'acad',son:'acad'}}),talk:'good4u',ev:()=>0,up:1},
 다정:{plan:m=>({week:{dad:m%2?'home':'over',mom:'home',dau:m%2?'home':'lib',son:'play'},end:{dad:'trip',mom:'trip',dau:'trip',son:'trip'}}),talk:'sit',ev:()=>1}};
for(const name in pol){if(process.argv[3]&&process.argv[3]!==name)continue;const P=pol[name],st={},faces=[],add=(k,v)=>(st[k]=(st[k]||0)+v/N);let maxT=0;
 for(let n=0;n<N;n++){const S=G.newGame();let guard=0;const om=[];const fl=[];
  while(S.phase!=='end'){ if(++guard>60000)throw Error('멈춤 '+S.phase+' '+S.month+' '+S.hour);
   if(S.queue.length){const q=S.queue[0];if(q.kind==='out'){add('바깥 '+q.id,1);add('바깥',1);om.push(S.month);const n=G.outside(q.key)[1].c.length;G.chooseOut(name==='성과'?0:name==='다정'?1:Math.floor(Math.random()*n));if(!S.queue[0].eff.length)add('효과 없음',1)}else if(q.kind==='ext'){add('외부사건',1);G.chooseExt(name==='다정'?1:name==='성과'?0:2)}else S.queue.shift();continue}
   if(S.phase==='event')G.chooseEvent(Math.min(P.ev(),G.EVENTS[S.month].c.length-1));
   else if(S.phase==='holiday'){const H=S.hol;if(H.step==='seat'){if(name==='다정')G.holSwap(0,4);G.holBegin()}else if(H.step==='fight'){for(let i=0;i<5;i++)if(H.hand.length&&H.step==='fight')G.holPlay(Math.floor(Math.random()*H.hand.length));if(H.step==='fight')G.holEnd()}else{add('파국',H.bust?1:0);add('명절피해',Object.values(H.taken).reduce((a,b)=>a+b));G.holLeave()}}
   else if(S.phase==='plan'){const p=P.plan(S.month);if(p)Object.assign(S.plan,p[G.isWeekend()?'end':'week']);if(P.up&&S.month===4){const a=G.face(),e=G.move(2);if(!e)fl.push([a])}G.startDay()}
   else if(S.phase==='day'){G.tick(.02);
     for(const i of G.IDS){const p=S.people[i];if(isNaN(p.stress+p.x+p.need.bond))throw Error('NaN '+i);if(p.x<0||p.y<0||p.x>13||p.y>9)throw Error('밖')}
     if(P.talk&&S.ap>0&&S.hour>17.5&&!S.queue.length&&Math.random()<.05){const a=rnd(['dad','mom']),b=rnd(['dau','son']);if(!G.canTalk(a,b)){const e=G.startTalk(a,b,P.talk);if(e)add('대화실패',1)}}}
   else if(S.phase==='settle'){if(S.settle.over)add('적자월',1);add('스트레스평균',Object.values(S.people).reduce((a,p)=>a+p.stress,0)/48);const g=S.glow,f=G.face();G.nextMonth();if(g)faces.push(G.face())}
  }
  JSON.stringify(S);const R=G.records();add('붕괴',S.breaks);add('각성',S.wakes);add('기억',S.mem.length);add('침묵',S.silent);add('현금',S.cash);add('대출',S.loan);add('서연서운',S.people.dau.hurt);add('성적',S.people.dau.grade);add('체면',G.face());add('승진',S.title==='부장'?1:0);add(S.result,1);add('병',S.illN||0);for(let i=1;i<om.length;i++){const g=om[i]-om[i-1];add('간격'+g,1)}if(new Set(S.outSeen).size!==S.outSeen.length)throw Error('이벤트 중복');if(S.later.length)throw Error('남은 후속');if(R.pub.length!==9)throw 1}
 console.log(name,Object.fromEntries(Object.entries(st).map(([k,v])=>[k,+v.toFixed(2)])),'이사후체면',faces.length?Math.round(faces.reduce((a,b)=>a+b)/faces.length):'-')}
// 경로: 모든 행동 자리에 닿는지
const S=G.newGame();S.goods={massage:1,styler:1,bag:1,robot:1};for(const k in G.ACTS)for(const id of G.IDS){const s=G.ACTS[k].spots;for(const q of(Array.isArray(s)?s:s[id]||[]))if(!G.findPath(9,9,q[0],q[1]))console.log('경로 없음',k,id,q)}
