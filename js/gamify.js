/* Streak + XP. Data lives in S (S.xp, S.sk, S.xa), so it is saved locally and synced to Supabase with the rest of the progress. */
const GMT={
xp:["Upay","Очки опыта","Tajriba ballari","XP"],
lvl:["Dáreje","Уровень","Daraja","Level"],
streak:["Qatarına kún","Дней подряд","Kun ketma-ket","Day streak"],
best:["Eń jaqsı","Рекорд","Rekord","Best"],
toNext:["keyingi dárejege","до следующего уровня","keyingi darajagacha","to next level"],
today:["Búgin oqıw kerek!","Позанимайтесь сегодня, чтобы продолжить серию!","Seriyani davom ettirish uchun bugun o'qing!","Study today to keep your streak!"],
safe:["Búgin seriya saqlandı ✓","Серия на сегодня сохранена ✓","Bugungi seriya saqlandi ✓","Today's streak is safe ✓"],
up:["Jańa dárejege shıqtıńız:","Новый уровень:","Yangi daraja:","Level up:"],
st:["kún qatarı menen!","дней подряд!","kun ketma-ket!","day streak!"]};
const gmT=k=>GMT[k][Math.max(0,LG.indexOf(ST.lang))];
const gmDay=o=>new Date(Date.now()-(o||0)*864e5).toLocaleDateString("sv");
const gmLvl=xp=>Math.floor(Math.sqrt((xp||0)/40))+1;
const gmNeed=l=>40*l*l; /* XP needed to finish level l */
/* current streak as shown to the user: 0 if the last active day is older than yesterday */
function gmStreak(){const k=S.sk||{c:0,b:0,l:null};return{c:(k.l===gmDay()||k.l===gmDay(1))?k.c:0,b:k.b||0,done:k.l===gmDay()}}
/* add XP once per key (or only the improvement when "max" is given) */
function gmAdd(key,pts,max){S.xa=S.xa||{};S.xp=S.xp||0;const prev=S.xa[key]||0;const next=max?Math.max(prev,pts):(prev?prev:pts);const d=next-prev;if(d<=0)return 0;const l0=gmLvl(S.xp);S.xa[key]=next;S.xp+=d;const l1=gmLvl(S.xp);if(l1>l0)setTimeout(()=>toast("🎉 "+gmT("up")+" "+l1),400);return d}
/* mark today as an active day */
function gmTouch(){S.sk=S.sk||{c:0,b:0,l:null};const t0=gmDay();if(S.sk.l===t0)return;S.sk.c=S.sk.l===gmDay(1)?S.sk.c+1:1;S.sk.b=Math.max(S.sk.b||0,S.sk.c);S.sk.l=t0;if(S.sk.c>1)setTimeout(()=>toast("🔥 "+S.sk.c+" "+gmT("st")),300)}
/* hooks called from app.js (they change S, the caller saves) */
function gmQuiz(id,right,total,pct){gmTouch();gmAdd("q"+id,right*5,true);if(pct>=60)gmAdd("l"+id,20)}
function gmExam(m,pct){gmTouch();gmAdd("e"+m,Math.round(pct/2),true);if(pct>=70)gmAdd("em"+m,50)}
function gmTick(){const s=S.day[gmDay()]||0;if(s>=60)gmTouch();if(ST.goal&&s>=ST.goal*60)gmAdd("g"+gmDay(),10)}
function gmCard(){const xp=S.xp||0,l=gmLvl(xp),lo=l>1?gmNeed(l-1):0,hi=gmNeed(l),p=Math.round((xp-lo)/(hi-lo)*100),k=gmStreak();
return `<div class="grid gm"><div class="card"><div class="s">🔥 ${gmT("streak")}</div><div class="n">${k.c}</div><div class="s">${k.done?gmT("safe"):gmT("today")} · ${gmT("best")}: ${k.b}</div></div><div class="card"><div class="s">⭐ ${gmT("lvl")} ${l}</div><div class="n">${xp} ${gmT("xp")}</div><div class="bar"><i style="width:${p}%"></i></div><div class="s" style="margin-top:6px">${hi-xp} ${gmT("xp")} ${gmT("toNext")}</div></div></div>`}
