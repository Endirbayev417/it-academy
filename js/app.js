const L=[];TT.forEach((a,m)=>a.forEach((tt,i)=>{const id=m+"-"+i,d=D[id]||{};L.push({id,m,i,t:tt,why:d.why||"",body:d.body||"",ex:d.ex||"",kw:d.kw||[],sum:d.sum||"",q:(d.q||[]).concat(X[id]||[]).concat(X3[id]||[]).concat(X4[id]||[]).concat(X5[id]||[]).map(SH),more:d.more||X2[id]||"",task:d.task||"",code:d.code,codeEx:d.codeEx||[]})}));
const ti=(x,l)=>{l=l||ST.lang;return l=="kaa"?x.t:((TTX[l]&&TTX[l][x.m]&&TTX[l][x.m][x.i])||x.t)};
const whyOf=(x,l)=>x.why||tl("fillWhy",l||ST.lang).replace("{m}",MM(x.m,l||ST.lang));
const bodyOf=(x,l)=>x.body||tl("fillBody",l||ST.lang);
const dk=()=>new Date().toLocaleDateString("sv");
const ACC={blue:[["#58a6ff","#1f6feb"],["#0969da","#0969da"]],green:[["#3fb950","#238636"],["#1a7f37","#1a7f37"]],purple:[["#a371f7","#8957e5"],["#8250df","#8250df"]],orange:[["#f0883e","#d1620d"],["#bc4c00","#bc4c00"]],pink:[["#f778ba","#c9348a"],["#bf3989","#bf3989"]]};
let S={st:{},sc:{},time:0,last:null,qs:{},day:{},fav:{}};
try{Object.assign(S,JSON.parse(localStorage.getItem("mia")||"{}"))}catch(e){}
S.day=S.day||{};S.fav=S.fav||{};
const save=()=>{try{localStorage.setItem("mia",JSON.stringify(S))}catch(e){}push()};
const $=id=>document.getElementById(id),app=$("app"),esc=s=>String(s).replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
let view="home",cur=null,filter="",stFilter="all";
function applySet(){const r=document.documentElement,rs=r.style;let th=ST.theme;if(th=="auto")th=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";r.dataset.theme=th;r.lang=ST.lang;
const c=(ACC[ST.accent]||ACC.blue)[th=="light"?1:0];rs.setProperty("--a",c[0]);rs.setProperty("--ab",c[1]);rs.setProperty("--fs",ST.fs+"px");rs.setProperty("--lh",ST.lh);rs.setProperty("--w",ST.w+"px");
r.dataset.motion=ST.motion?"reduce":"";r.dataset.sticky=ST.sticky?"1":"0";document.querySelector('meta[name="theme-color"]').content=th=="light"?"#ffffff":"#0d1117";if(typeof chrome==="function"&&$("hb-th"))chrome()}
function chrome(){
  $("hb-all").textContent=t("all");
  [["hb-acct","acct"],["hb-set","set"]].forEach(([i,k])=>{$(i).setAttribute("aria-label",t(k));$(i).title=t(k)});
  const thBtn=$("hb-th");
  if(thBtn){
    const curTh=document.documentElement.dataset.theme||"dark";
    thBtn.textContent=curTh==="light"?"🌙":"☀️";
    thBtn.setAttribute("aria-label",t("uxTheme"));
    thBtn.title=t("uxTheme");
  }
  const topBtn=$("ux-top");
  if(topBtn){topBtn.setAttribute("aria-label",t("uxTop"));topBtn.title=t("uxTop");}
}
function cycleTheme(){
  const curTh=document.documentElement.dataset.theme||"dark";
  ST.theme=curTh==="light"?"dark":"light";
  saveSet();applySet();chrome();
  if(document.body.classList.contains("po"))renderPanel();
}
function toggleFav(id){
  S.fav=S.fav||{};
  if(S.fav[id])delete S.fav[id];else S.fav[id]=1;
  save();
  toast(S.fav[id]?t("uxFavSaved"):t("uxFavAdd"));
  render();
}
function copyLessonCode(btn){
  const el=$("src");if(!el)return;
  const txt=el.innerText;
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(txt).then(()=>toast(t("uxCopied"))).catch(()=>fallbackCopy(txt));
  }else fallbackCopy(txt);
}
function fallbackCopy(txt){
  const ta=document.createElement("textarea");ta.value=txt;document.body.appendChild(ta);ta.select();
  try{document.execCommand("copy");toast(t("uxCopied"))}catch(e){}
  ta.remove();
}
function resetLessonCode(){
  const x=LX(L.find(y=>y.id==cur));
  if(x&&x.code&&$("src")){$("src").textContent=x.code;toast(t("uxResetCode"));}
}
try{matchMedia("(prefers-color-scheme: light)").addEventListener("change",()=>{if(ST.theme=="auto")applySet()})}catch(e){}
function go(v,id){stopA();view=v;cur=id||null;render();scrollTo(0,0)}
const st=id=>S.st[id]||0;
function mp(m){const l=L.filter(x=>x.m==m);return Math.round(l.filter(x=>st(x.id)==2).length/l.length*100)}
const mn=i=>t("monthN").replace("{n}",i+1)+": "+MM(i,ST.lang);
function row(x){const fv=S.fav&&S.fav[x.id]?'<span class="les-star" title="★">★</span>':'';return `<div class="les" onclick="go('lesson','${x.id}')"><span>${x.id.replace("-",".")} ${esc(ti(x))}</span><span class="les-r">${fv}<span class="tag st${st(x.id)}">${t("st"+st(x.id))}</span></span></div>`}
const I={play:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.6c0 .8.9 1.3 1.6.9l10.6-6.8c.6-.4.6-1.3 0-1.7L9.6 4.3C8.9 3.9 8 4.4 8 5.2z"/></svg>',pause:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="4.5" width="4.2" height="15" rx="1.4"/><rect x="13.8" y="4.5" width="4.2" height="15" rx="1.4"/></svg>',stop:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="5.5" y="5.5" width="13" height="13" rx="2.6"/></svg>'};
const ln=p=>'<svg class="ic ln" viewBox="0 0 24 24" aria-hidden="true">'+p+'</svg>';
Object.assign(I,{why:ln('<path d="M9.5 17.5h5M10.5 20.5h3"/><path d="M12 3.5a6 6 0 0 0-3.5 10.9c.7.6 1 1.3 1 2.1h5c0-.8.3-1.5 1-2.1A6 6 0 0 0 12 3.5z"/>'),
body:ln('<path d="M12 6.5C10.3 5.2 8 4.7 4.5 5v12.8c3.5-.3 5.8.2 7.5 1.5 1.7-1.3 4-1.8 7.5-1.5V5c-3.5-.3-5.8.2-7.5 1.5z"/><path d="M12 6.5v12.8"/>'),
ex:ln('<path d="M4 11l8-6.5 8 6.5"/><path d="M6 10v9.5h12V10"/><path d="M10 19.5v-5h4v5"/>'),
code:ln('<path d="M8.5 7.5L4 12l4.5 4.5M15.5 7.5L20 12l-4.5 4.5M13.5 5.5l-3 13"/>'),
key:ln('<circle cx="8" cy="15" r="3.8"/><path d="M10.7 12.3l8.8-8.8M16 7l2.5 2.5M13.5 9.5l2 2"/>'),
ok:ln('<circle cx="12" cy="12" r="8.5"/><path d="M8 12.3l2.8 2.8 5.4-5.6"/>'),
task:ln('<path d="M4.5 19.5l.8-4L16 4.8a1.9 1.9 0 0 1 2.7 0l.5.5a1.9 1.9 0 0 1 0 2.7L8.5 18.7z"/><path d="M14 7l3 3"/>'),
test:ln('<rect x="5" y="4.5" width="14" height="16" rx="2.5"/><path d="M9.5 4.5v-1h5v1M8.5 12.5l2.2 2.2 4.3-4.5"/>'),
note:ln('<path d="M6 3.5h9l3.5 3.5v13.5H6z"/><path d="M14.5 3.5V7.5h4M9 12h6M9 15.5h6"/>'),
stat:ln('<path d="M5 20v-8M12 20V5M19 20v-5"/>'),
left:ln('<path d="M19 12H5M11 6l-6 6 6 6"/>'),right:ln('<path d="M5 12h14M13 6l6 6-6 6"/>'),
check:ln('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),cross:ln('<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>'),
retry:ln('<path d="M4.5 12a7.5 7.5 0 1 0 2.3-5.4"/><path d="M4.5 4.5V9H9"/>')});
const sec=(k,i,t,h)=>`<section class="sec sec-${k}"><h3><span>${i}</span>${t}</h3>${h}</section>`;
Object.assign(I,{gear:ln('<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>'),
dl:ln('<path d="M12 4v10M7.500 10l4.500 4.500 4.500-4.500M5 19h14"/>'),ul:ln('<path d="M12 15V5M7.500 9L12 4.500 16.500 9M5 19h14"/>'),
trash:ln('<path d="M5 7h14M10 7V4.500h4V7M7 7l.8 12.500h8.400L17 7M10.500 11v5M13.500 11v5"/>')});
function fmt(s){const b=p=>ST.bold?p.replace(/^((?:[^—:.<]{1,60}:\s+)?)([^—:.<]{1,40}?) — /,"$1<b>$2</b> — "):p,sp=q=>q.split(/(?<=[.!?])\s+(?=[A-ZА-ЯЁÁÍÓÚŃǴŞÇ0-9])/);
return esc(s).split(/\s+(?=\d\)\s)/).map(p=>{const m=p.match(/^(\d)\)\s*([\s\S]*)$/);if(m){const a=sp(m[2]);return '<div class="it"><i>'+m[1]+'</i><span>'+b(a[0])+'</span></div>'+a.slice(1).map(q=>'<p>'+b(q)+'</p>').join("")}return sp(p).map(q=>'<p>'+b(q)+'</p>').join("")}).join("")}
function render(){
if(view=="home"){const done=L.filter(x=>st(x.id)==2),nx=L.find(x=>st(x.id)!=2),last=L.find(x=>x.id==S.last),sc=Object.values(S.sc),avg=sc.length?Math.round(sc.reduce((a,b)=>a+b,0)/sc.length):0,td=Math.floor((S.day[dk()]||0)/60),gp=ST.goal?Math.min(100,td/ST.goal*100):0;
app.innerHTML=`<h2>${t("welcome")}</h2><div class="card"><div class="s">${t("overall")}</div><div class="n">${Math.round(done.length/L.length*100)}%</div><div class="bar"><i style="width:${done.length/L.length*100}%"></i></div></div>
${gmCard()}
${ST.goal?`<div class="card"><div class="row" style="justify-content:space-between"><span class="s">${t("today")}</span><span class="s ${td>=ST.goal?'fbk g':''}">${td>=ST.goal?I.ok:''}${Math.min(td,ST.goal)} / ${ST.goal} ${t("min")}</span></div><div class="bar" style="margin-top:8px"><i style="width:${gp}%"></i></div></div>`:""}
<div class="grid"><div class="card"><div class="n">${done.length}/${L.length}</div><div class="s">${t("done")}</div></div><div class="card"><div class="n">${avg}%</div><div class="s">${t("avg")}</div></div><div class="card"><div class="n">${Math.round(S.time/60)} ${t("min")}</div><div class="s">${t("time")}</div></div><div class="card"><div class="n">${L.filter(x=>st(x.id)==3).length}</div><div class="s">${t("redo")}</div></div></div>
<div class="row" style="margin-top:12px">${last?`<button class="p" onclick="go('lesson','${last.id}')">${I.play}${t("cont")}: ${esc(ti(last))}</button>`:""}${nx?`<button onclick="go('lesson','${nx.id}')">${t("next")}: ${esc(ti(nx))}</button>`:""}</div>
${Object.keys(S.fav||{}).length?`<h3>★ ${t("uxFav")} (${Object.keys(S.fav).length})</h3><div class="card">${L.filter(x=>S.fav[x.id]).map(row).join("")}</div>`:""}
<h3>${t("path")}</h3>${M.map((n,i)=>`<div class="card" onclick="stFilter='all';filter='';go('all');" style="cursor:pointer"><div class="row" style="justify-content:space-between"><b>${mn(i)}</b><span class="s">${mp(i)}%</span></div><div class="bar"><i style="width:${mp(i)}%"></i></div></div>`).join("")}`}
else if(view=="all"){
  const f=filter.toLowerCase();
  const favCount=Object.keys(S.fav||{}).length;
  const chips=[
    ["all",t("uxAllF")],
    ["fav",`★ ${t("uxFav")} (${favCount})`],
    ["0",t("st0")],
    ["1",t("st1")],
    ["2",t("st2")],
    ["3",t("st3")]
  ];
  const cards=M.map((n,i)=>{
    const l=L.filter(x=>{
      const matchText=!f||ti(x).toLowerCase().includes(f)||x.t.toLowerCase().includes(f)||x.id.replace("-",".").includes(f);
      const matchSt=stFilter==="all"?true:(stFilter==="fav"?!!(S.fav&&S.fav[x.id]):String(st(x.id))===stFilter);
      return x.m==i&&matchText&&matchSt;
    });
    return l.length?`<div class="card"><b>${mn(i)}</b> <span class="s">${mp(i)}%${S.ex&&S.ex[i]!=null?" · 📝 "+S.ex[i]+"%":""}</span> <button onclick="go('exam','${i}')">📝 ${pt("exam")}</button>${l.map(row).join("")}</div>`:"";
  }).join("");
  app.innerHTML=`<div class="ux-search-wrap"><input id="q" placeholder="${t("search")}" value="${esc(filter)}" oninput="filter=this.value;render();const el=$('q');if(el){el.focus();el.setSelectionRange(el.value.length,el.value.length)}">${filter?`<button class="ux-clear" onclick="filter='';render();$('q')?.focus()" aria-label="${t("uxClear")}" title="${t("uxClear")}">✕</button>`:""}</div>
  <div class="ux-filters">${chips.map(([k,lb])=>`<button class="ux-chip ${stFilter===k?'on':''}" onclick="stFilter='${k}';render()">${lb}</button>`).join("")}</div>
  ${cards||`<div class="card s">${t("uxNoRes")}</div>`}`;
}
else if(view=="acct")acct();else if(view=="exam")examStart();else lesson()}
function lesson(){const x=LX(L.find(y=>y.id==cur));S.last=x.id;if(!st(x.id))S.st[x.id]=1;save();
const code=x.code?`<section class="sec sec-code"><h3><span>${I.code}</span>${t("sCode")}</h3><pre id="src" contenteditable="true">${esc(x.code)}</pre><div class="ux-code-bar">${x.m==1||x.id=="5-0"?'<button class="p" onclick="runPy()">'+I.play+t("run")+'</button>':""}<button onclick="copyLessonCode(this)">📋 ${t("uxCopy")}</button><button onclick="resetLessonCode()">↺ ${t("uxResetCode")}</button></div>${x.m==1||x.id=="5-0"?'<pre id="out"></pre>':""}<ol>${x.codeEx.map(c=>`<li>${esc(c)}</li>`).join("")}</ol></section>`:"";
app.innerHTML=`<div class="s">${MM(x.m,ST.lang)}</div><div class="row" style="justify-content:space-between;align-items:flex-start"><h2 style="margin-bottom:4px">${esc(ti(x))}</h2><button class="ux-fav-btn ${S.fav&&S.fav[x.id]?'on':''}" onclick="toggleFav('${x.id}')">${S.fav&&S.fav[x.id]?'★ '+t('uxFavSaved'):'☆ '+t('uxFavAdd')}</button></div>${isTr(x)?"":'<p class="s">'+t("notTr")+'</p>'}
<div class="card player"><div class="row"><button class="p" onclick="speak()">${I.play}${t("listen")}</button><button onclick="speechSynthesis.paused?speechSynthesis.resume():speechSynthesis.pause()">${I.pause}${t("pause")}</button><button class="sq" onclick="stopA()" aria-label="${t("stop")}" title="${t("stop")}">${I.stop}</button><select id="rate" onchange="ST.rate=+this.value;saveSet()">${RATES.map(r=>`<option value="${r}"${r==ST.rate?" selected":""}>${r}x</option>`).join("")}</select><select id="vsel" aria-label="voice" onchange="ST.vp=this.value;saveSet();stopA()">${VPS.map(k=>`<option value="${k}"${k==(PM[ST.vp]?ST.vp:"f1")?" selected":""}>${vpl(k)}</option>`).join("")}</select></div></div>
${sec("why",I.why,t("sWhy"),fmt(whyOf(x)))}${sec("body",I.body,t("sBody"),fmt(bodyOf(x)))}${x.more?sec("more",I.body,t("sMore"),fmt(x.more)):""}${x.ex?sec("ex",I.ex,t("sEx"),fmt(x.ex)):""}${code}
${x.kw.length?sec("kw",I.key,t("sKw"),`<div class="kw">${x.kw.map(k=>`<span>${esc(k)}</span>`).join("")}</div>`):""}${x.sum?sec("sum",I.ok,t("sSum"),fmt(x.sum)):""}${x.task?sec("task",I.task,t("sTask"),fmt(x.task)):""}
${Qx(x).length?sec("test",I.test,t("sTest"),`<div id="quiz"></div>`):""}
<section class="sec sec-note"><h3><span>${I.note}</span>${t("sNote")}</h3><textarea id="qn" rows="3" class="ta" placeholder="${t("notePh")}" oninput="$('qnc').textContent=this.value.length+' chars'" onkeydown="if((event.ctrlKey||event.metaKey)&&event.key==='Enter'){S.qs['${x.id}']=this.value;save();toast(t('saved'))}">${esc(S.qs[x.id]||"")}</textarea><div class="ux-note-bar"><div class="row"><button class="p" onclick="S.qs['${x.id}']=$('qn').value;save();toast(t('saved'));this.innerHTML=I.check+t('saved')">${t("save")}</button><button onclick="$('qn').value='';S.qs['${x.id}']='';$('qnc').textContent='0 chars';save();toast(t('uxClear'))">${t("uxClear")}</button></div><span id="qnc" class="s">${(S.qs[x.id]||"").length} chars</span></div></section>
<section class="sec">${selfHtml(x)}</section>
<section class="sec" id="askSec"></section>
<section class="sec sec-status"><h3><span>${I.stat}</span>${t("sStat")}</h3><div class="row">${[0,1,2,3].map(i=>`<button class="${st(x.id)==i?'p':''}" onclick="S.st['${x.id}']=${i};save();lesson()">${t("st"+i)}</button>`).join("")}</div></section>
<div class="row nav"><button onclick="nav(-1)">${I.left}${t("prev")}</button><button class="p" onclick="nav(1)">${t("next")}${I.right}</button></div><div class="ux-kbd">${t("uxKbd")}</div>`;
if(Qx(x).length)quiz(x,0,0);loadAsk(x.id)}
function nav(d){const i=L.findIndex(y=>y.id==cur)+d;if(i>=0&&i<L.length)go('lesson',L[i].id)}
function quiz(x,i,sc){const z=$("quiz");if(i>=Qx(x).length){const p=Math.round(sc/Qx(x).length*100);S.sc[x.id]=p;gmQuiz(x.id,sc,Qx(x).length,p);S.st[x.id]=p>=60?2:3;save();z.innerHTML=`<div class="card"><div class="n">${p}%</div>${p>=60?'<span class="fbk g">'+I.ok+t("passed")+'</span>':'<span class="fbk r">'+I.retry+t("failed")+'</span>'}<br><button onclick="quiz(L.find(y=>y.id==cur),0,0)">${t("retake")}</button></div>`;return}
const q=Qx(x)[i];z.innerHTML=`<div class="card"><b>${i+1}/${Qx(x).length}. ${esc(q[0])}</b>${q[1].map((o,k)=>`<button class="opt" onclick="ans(${i},${k},${sc})">${esc(o)}</button>`).join("")}<div id="fb"></div></div>`}
function ans(i,k,sc){const x=L.find(y=>y.id==cur),q=Qx(x)[i],ok=k==q[2],b=document.querySelectorAll(".opt");b.forEach((e,j)=>{e.disabled=true;if(j==q[2])e.classList.add("ok");else if(j==k)e.classList.add("bad")});$("fb").innerHTML=`<p>${ok?'<b class="fbk g">'+I.ok+t("right")+'</b> ':'<b class="fbk r">'+I.cross+t("wrong")+'</b> '}${esc(q[3])}</p><button class="p" onclick="quiz(L.find(y=>y.id==cur),${i+1},${sc+(ok?1:0)})">${t("go")}</button>`}
const VP={kaa:["uz","tr"],uz:["uz","tr"],ru:["ru"],en:["en"]},VC={ru:"ru-RU",en:"en-US",uz:"uz-UZ",kaa:"tr-TR"};
const KT={tr:{"ǵ":"g","Ǵ":"G","ń":"n","Ń":"N","á":"e","Á":"E","ó":"ö","Ó":"Ö","ú":"ü","Ú":"Ü","sh":"ş","Sh":"Ş","ch":"ç","Ch":"Ç","j":"c","J":"C","w":"v","W":"V","x":"h","X":"H","q":"k","Q":"K"},uz:{"ǵ":"g'","Ǵ":"G'","ń":"n","Ń":"N","á":"a","Á":"A","ó":"o'","Ó":"O'","ú":"u","Ú":"U","ı":"i"}};
const kaaTo=(s,p)=>s.replace(/sh|Sh|ch|Ch|[ǵǴńŃáÁóÓúÚjJwWxXqQ]/g,c=>KT[p][c]!==undefined?KT[p][c]:c);
const FEM=/female|woman|zira|hazel|susan|samantha|victoria|karen|moira|tessa|fiona|svetlana|irina|katya|milena|alena|aria|jenny|emma|sonia|libby|ayse|emel|filiz|yelda|dilnoza|madina|nargiz|elena|ekaterina|anna|siri|zhenya/i,MAL=/(?<!fe)male|david|mark|daniel|alex|fred|oliver|george|ryan|guy|dmitry|pavel|yuri|maxim|tolga|ahmet|sardor|jorge|thomas|aaron|arthur|rishi/i;
const PM={f1:[1.25,1],f2:[1.4,.96],f3:[1.1,1.03],m1:[.8,1],m2:[.65,.96],m3:[.9,1.03]};
const VPN={f:["Qız","Женский","Qiz","Female"],m:["Bala","Мужской","Yigit","Male"]};
const VPS=["f1","f2","f3","m1","m2","m3"];
const vpl=k=>(k[0]=="f"?"👩 ":"👨 ")+VPN[k[0]][Math.max(0,LG.indexOf(ST.lang))]+" "+k[1];
function pickV(l){let vs=[];try{vs=speechSynthesis.getVoices()}catch(e){}const vp=PM[ST.vp]?ST.vp:"f1",g=vp[0],n=+vp[1];for(const p of VP[l]){const c=vs.filter(z=>(z.lang||"").toLowerCase().replace("_","-").startsWith(p));if(c.length){const G=c.filter(z=>g=="f"?FEM.test(z.name):MAL.test(z.name)&&!FEM.test(z.name));const sel=ST.voice&&c.find(z=>z.voiceURI==ST.voice);const v=sel||(G.length?G[(n-1)%G.length]:(c.find(z=>z.localService)||c[0]));const pm=PM[vp];const k=G.length&&!sel?.5:1;return{v,p,pitch:1+(pm[0]-1)*k,rate:pm[1]}}}const pm=PM[vp];return{v:null,p:VP[l][VP[l].length-1],pitch:pm[0],rate:pm[1]}}
const SYM={kaa:"teń",ru:"равно",uz:"teng",en:"equals"};
function say(txt,l){if(!window.speechSynthesis)return alert(t("noaudio"));l=l||"kaa";speechSynthesis.cancel();const{v,p,pitch,rate}=pickV(l);if(l=="kaa")txt=kaaTo(txt,p);txt=txt.replace(/(\d)\)/g,"$1.").replace(/[«»`*#_]/g,"").replace(/[—–]/g,", ").replace(/\//g," ").replace(/=/g," "+SYM[l]+" ").replace(/→/g,"").replace(/\s+/g," ").replace(/([.!?])\s*\./g,"$1");const parts=txt.match(/[^.!?]+[.!?]*/g)||[txt],ch=[];let buf="";parts.forEach(s=>{if((buf+s).length>160){if(buf)ch.push(buf);buf=s}else buf+=s});if(buf)ch.push(buf);ch.forEach(c=>{const u=new SpeechSynthesisUtterance(c.trim());u.rate=Math.max(.5,Math.min(2,ST.rate*.95*rate));u.pitch=pitch;if(v){u.voice=v;u.lang=v.lang}else u.lang=VC[l]||"tr-TR";speechSynthesis.speak(u)})}
function speak(){const x=LX(L.find(y=>y.id==cur)),l=isTr(x)?ST.lang:"kaa";say([ti(x,l),whyOf(x),bodyOf(x),x.ex,x.more].filter(Boolean).join(". "),l)}
async function runPy(){const o=$("out");o.textContent=t("loading");try{if(!window.pyo){await new Promise((r,j)=>{const s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/pyodide@0.26.4/pyodide.js";s.onload=r;s.onerror=j;document.head.appendChild(s)});window.pyo=await loadPyodide()}let tx="";pyo.setStdout({batched:m=>tx+=m+"\n"});await pyo.runPythonAsync($("src").innerText);o.textContent=tx||t("noout")}catch(e){o.textContent=t("err")+e.message}}
function stopA(){try{speechSynthesis.cancel()}catch(e){}}
setInterval(()=>{if(view=="lesson"&&!document.hidden){S.time+=10;S.day[dk()]=(S.day[dk()]||0)+10;gmTick();save()}},10000);
/* ---------- settings panel ---------- */
const RATES=[0.8,1,1.3,1.6,2];
function toast(m){const e=$("toast");e.textContent=m;e.classList.add("on");clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove("on"),2200)}
function setv(k,v){ST[k]=typeof DEF[k]=="number"?+v:v;saveSet();applySet();if(k=="lang")chrome();if(k=="rate"&&$("rate"))$("rate").value=String(ST.rate);if({lang:1,bold:1,goal:1}[k])render();renderPanel()}
function tog(k){setv(k,!ST[k])}
function openPanel(){renderPanel();document.body.classList.add("po");$("panel").setAttribute("aria-hidden","false");setTimeout(()=>{const c=$("pclose");c&&c.focus()},50)}
function closePanel(){document.body.classList.remove("po");$("panel").setAttribute("aria-hidden","true")}
addEventListener("keydown",e=>{
  if(e.key=="Escape")closePanel();
  const tag=(e.target&&e.target.tagName)||"";
  const editing=tag==="INPUT"||tag==="TEXTAREA"||tag==="SELECT"||(e.target&&e.target.isContentEditable);
  if(!editing&&e.key==="/"){e.preventDefault();go("all");setTimeout(()=>$("q")?.focus(),30);}
  if(!editing&&view==="lesson"&&e.altKey&&e.key==="ArrowLeft"){e.preventDefault();nav(-1);}
  if(!editing&&view==="lesson"&&e.altKey&&e.key==="ArrowRight"){e.preventDefault();nav(1);}
});
addEventListener("scroll",()=>{const b=$("ux-top");if(b)b.classList.toggle("show",scrollY>320)},{passive:true});
try{speechSynthesis.onvoiceschanged=()=>{if(document.body.classList.contains("po"))renderPanel()}}catch(e){}
function renderPanel(){
const seg=(k,o)=>'<div class="seg" role="group">'+o.map(([v,l])=>`<button class="${ST[k]===v?"on":""}" data-v="${v}" onclick="setv('${k}',this.dataset.v)">${l}</button>`).join("")+'</div>';
const sw=(k,l)=>`<div class="lab"><span>${l}</span><button class="sw ${ST[k]?"on":""}" role="switch" aria-checked="${!!ST[k]}" aria-label="${l}" onclick="tog('${k}')"></button></div>`;
let vs=[];try{vs=speechSynthesis.getVoices().slice().sort((a,b)=>a.lang.localeCompare(b.lang)||a.name.localeCompare(b.name))}catch(e){}
$("panel").innerHTML=`<div class="ph"><h3 style="margin:0">${t("set")}</h3><button class="sq" id="pclose" onclick="closePanel()" aria-label="${t("close")}" title="${t("close")}">${I.cross}</button></div><div class="pb">
<div class="pg"><h4>${t("secLang")}</h4><div class="langs">${LG.map(l=>`<button class="lg ${ST.lang==l?"on":""}" onclick="setv('lang','${l}')"><span>${LN[l]}</span>${ST.lang==l?I.check:""}</button>`).join("")}</div><p class="s" style="margin:10px 0 0;line-height:1.5">${t("langHint")}</p></div>
<div class="pg"><h4>${t("secLook")}</h4>
<div class="lab"><span>${t("theme")}</span></div>${seg("theme",[["auto",t("tAuto")],["dark",t("tDark")],["light",t("tLight")]])}
<div class="lab" style="margin-top:16px"><span>${t("accent")}</span></div><div class="dots">${Object.keys(ACC).map(a=>`<button class="dot ${ST.accent==a?"on":""}" data-v="${a}" style="background:${ACC[a][0][0]}" aria-label="${a}" onclick="setv('accent',this.dataset.v)"></button>`).join("")}</div>
<div class="lab" style="margin-top:16px"><span>${t("font")}</span><b id="fsv">${ST.fs}px</b></div><input type="range" min="15" max="22" step="1" value="${ST.fs}" aria-label="${t("font")}" oninput="ST.fs=+this.value;saveSet();applySet();$('fsv').textContent=this.value+'px'">
<div class="lab" style="margin-top:12px"><span>${t("spacing")}</span></div>${seg("lh",[[1.55,t("spTight")],[1.75,t("spNorm")],[1.95,t("spLoose")]])}
<div class="lab" style="margin-top:16px"><span>${t("width")}</span></div>${seg("w",[[680,t("wN")],[760,t("wM")],[900,t("wW")]])}
<div class="pv">Aa — Kompyuter maǵlıwmat aladı, qayta isleydi hám saqlaydı.</div>
${sw("bold",t("bold"))}${sw("sticky",t("sticky"))}${sw("motion",t("motion"))}</div>
<div class="pg"><h4>${t("secAudio")}</h4><div class="lab"><span>${t("speed")}</span></div>${seg("rate",RATES.map(r=>[r,r+"x"]))}
<div class="lab" style="margin-top:16px"><span>${t("voice")}</span></div>${vs.length?`<select style="width:100%" onchange="setv('voice',this.value)" aria-label="${t("voice")}"><option value="">${t("vAuto")}</option>${vs.map(v=>`<option value="${esc(v.voiceURI)}"${ST.voice==v.voiceURI?" selected":""}>${esc(v.name)} (${esc(v.lang)})</option>`).join("")}</select>`:`<p class="s" style="margin:0">${t("vNone")}</p>`}
<div style="margin-top:12px"><button onclick="say('Sálem! Bul dawıstı tekseriw.')">${I.play}${t("vTest")}</button></div></div>
<div class="pg"><h4>${t("secLearn")}</h4><div class="lab"><span>${t("goal")}</span></div>${seg("goal",[[0,t("goalOff")],[10,"10"],[20,"20"],[30,"30"],[60,"60"]])}</div>
<div class="pg"><h4>${t("secData")}</h4><div class="col"><button onclick="exportData()">${I.dl}${t("export")}</button><button onclick="$('imp').click()">${I.ul}${t("import")}</button><input type="file" id="imp" accept=".json,application/json" hidden onchange="importData(this.files[0]);this.value=''"><button onclick="resetSet()">${I.retry}${t("resetS")}</button><button class="danger" onclick="resetProg()">${I.trash}${t("resetP")}</button></div></div>
</div>`}
function exportData(){const b=new Blob([JSON.stringify({app:"my-it-academy",v:1,progress:S,settings:ST},null,1)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="my-it-academy-"+dk()+".json";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1500);toast(t("exported"))}
function importData(f){if(!f)return;const r=new FileReader();r.onload=()=>{try{const o=JSON.parse(r.result);if(!o||o.app!="my-it-academy"||!o.progress||typeof o.progress!="object")throw 0;S=Object.assign({st:{},sc:{},time:0,last:null,qs:{},day:{}},o.progress);S.day=S.day||{};S.fav=S.fav||{};if(o.settings&&typeof o.settings=="object")ST=Object.assign({},DEF,o.settings);if(!TR[ST.lang])ST.lang="kaa";save();saveSet();applySet();chrome();render();renderPanel();toast(t("importOk"))}catch(e){toast(t("importErr"))}};r.readAsText(f)}
function resetProg(){if(!confirm(t("confirmReset")))return;S={st:{},sc:{},time:0,last:null,qs:{},day:{}};save();render();toast(t("resetDone"))}
function resetSet(){ST=Object.assign({},DEF);saveSet();applySet();chrome();render();renderPanel();toast(t("setDone"))}
const SB_URL="https://bnbqoyhpkucabmdsxguu.supabase.co",SB_KEY="sb_publishable_lmid3q1u0j2msLVaL1jedQ_juTEs4tp";
const ADMIN_EMAIL="",PREMIUM_CONTACT="";
let sb=null,user=null,tm,prem=false;
function push(){if(!sb||!user)return;clearTimeout(tm);tm=setTimeout(()=>sb.from("progress").upsert({user_id:user.id,data:S,updated_at:new Date().toISOString()}),1500)}
async function pull(){const {data}=await sb.from("progress").select("data").eq("user_id",user.id).maybeSingle();if(data&&data.data&&Object.keys(data.data).length){Object.assign(S,data.data);S.day=S.day||{}}else push();try{localStorage.setItem("mia",JSON.stringify(S))}catch(e){}await loadProf()}
async function initSB(){if(!SB_URL||!SB_KEY)return;try{await new Promise((r,j)=>{const s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js";s.onload=r;s.onerror=j;document.head.appendChild(s)});sb=supabase.createClient(SB_URL,SB_KEY);sb.auth.onAuthStateChange((ev,s)=>{if(ev=="SIGNED_IN"&&s&&s.user&&!user){user=s.user;pull().then(()=>{closeOverlays();render()})}if(ev=="SIGNED_OUT"){user=null;prem=false}});const {data}=await sb.auth.getSession();if(data.session){user=data.session.user;await pull();closeOverlays()}render()}catch(e){}}
function acct(){acct0();if(user&&ADMIN_EMAIL&&user.email==ADMIN_EMAIL)adminPanel()}
function acct0(){if(!SB_URL)app.innerHTML=`<div class="card">${t("nologin")}</div>`;else if(!sb)app.innerHTML=`<div class="card">${t("loading")}</div>`;else if(user)app.innerHTML=`<div class="card"><span class="fbk g">${I.ok}${esc(user.email)}</span><br><br><button onclick="logout()">${t("logout")}</button></div>`;else app.innerHTML=`<div class="card"><h3>${t("signin")}</h3><input id="em" type="email" placeholder="Email"><br><br><input id="pw" type="password" placeholder="${t("passPh")}"><br><br><div class="row"><button class="p" onclick="auth('in')">${t("login")}</button><button onclick="auth('up')">${t("signup")}</button></div><p id="msg" class="s"></p></div>`}
async function auth(m){const e=$("em").value.trim(),p=$("pw").value;const r=m=="in"?await sb.auth.signInWithPassword({email:e,password:p}):await sb.auth.signUp({email:e,password:p});if(r.error){$("msg").textContent=t("err")+r.error.message;return}if(!r.data.session){$("msg").textContent=t("verify");return}user=r.data.user;await pull();go("home")}
async function logout(){await sb.auth.signOut();user=null;prem=false;try{sessionStorage.removeItem("mia_g")}catch(e){}go("home");if(REQUIRE_LOGIN)showGate()}

const P={
h:["Ustazǵa soraw (Premium)","Вопрос учителю (Premium)","Ustozga savol (Premium)","Ask the teacher (Premium)"],
login:["Soraw jiberiw ushın aldın akkauntqa kiriń.","Войдите в аккаунт, чтобы задать вопрос.","Savol berish uchun akkauntga kiring.","Log in to ask a question."],
nop:["Bul Premium imkaniyatı. Premium alıw ushın baylanısıń: ","Это функция Premium. Для доступа свяжитесь: ","Bu Premium imkoniyati. Olish uchun bog'laning: ","This is a Premium feature. To get access, contact: "],
ph:["Túsinbegen jerińdi jaz...","Напишите, что непонятно...","Tushunmagan joyingizni yozing...","Write what you didn't understand..."],
send:["Jiberiw","Отправить","Yuborish","Send"],
wait:["Ustaz juwabı kútilip atır","Ожидает ответа учителя","Ustoz javobi kutilmoqda","Waiting for the teacher"],
ans:["Ustaz juwabı","Ответ учителя","Ustoz javobi","Teacher's answer"],
sent:["Jiberildi ✓","Отправлено ✓","Yuborildi ✓","Sent ✓"],
err:["Qátelik: ","Ошибка: ","Xato: ","Error: "]};
const pt=k=>P[k][Math.max(0,LG.indexOf(ST.lang))];
async function loadProf(){try{const {data}=await sb.from("profiles").select("premium").eq("user_id",user.id).maybeSingle();prem=!!(data&&data.premium)}catch(e){prem=false}}
async function loadAsk(id){const el=$("askSec");if(!el||!SB_URL)return;
const head=`<h3>${pt("h")}</h3>`;
if(!sb||!user){el.innerHTML=head+`<p>${pt("login")}</p><button onclick="go('acct')">👤</button>`;return}
if(!prem){el.innerHTML=head+`<p>${pt("nop")}${esc(PREMIUM_CONTACT||"-")}</p>`;return}
const {data}=await sb.from("questions").select("*").eq("user_id",user.id).eq("lesson_id",id).order("created_at");
const list=(data||[]).map(q=>`<div class="card"><b>${esc(q.text)}</b><br>${q.answer?`<span class="s">${pt("ans")}:</span> ${esc(q.answer)}`:`<span class="s">${pt("wait")}</span>`}</div>`).join("");
el.innerHTML=head+`<textarea id="aq" rows="3" class="ta" placeholder="${pt("ph")}"></textarea><button class="p" onclick="sendQ('${id}')">${pt("send")}</button><p id="am" class="s"></p>${list}`}
async function sendQ(id){const v=$("aq").value.trim();if(v.length<3)return;const {error}=await sb.from("questions").insert({user_id:user.id,email:user.email,lesson_id:id,text:v.slice(0,1000)});if(error){$("am").textContent=pt("err")+error.message;return}loadAsk(id)}
async function adminPanel(){const d=document.createElement("div");d.className="card";d.innerHTML="<h3>Ustaz paneli</h3><div class='row'><input id='pe' placeholder='Oqıwshı email' style='flex:1'><button onclick='setPrem(true)'>Premium qosıw</button><button onclick='setPrem(false)'>Alıw</button></div><p id='pm' class='s'></p><h3>Juwap kútip atırǵan sorawlar</h3><div id='ql'>...</div>";app.appendChild(d);await loadQs()}
async function loadQs(){const {data}=await sb.from("questions").select("*").is("answer",null).order("created_at");$("ql").innerHTML=(data||[]).map(q=>`<div class="card"><span class="s">${esc(q.email||"")} · ${esc(q.lesson_id)}</span><br><b>${esc(q.text)}</b><textarea id="a${q.id}" rows="3" class="ta" placeholder="Juwap..."></textarea><button class="p" onclick="reply(${q.id})">Juwap beriw</button></div>`).join("")||"<span class='s'>Jańa soraw joq</span>"}
async function reply(id){const v=$("a"+id).value.trim();if(!v)return;await sb.from("questions").update({answer:v,answered_at:new Date().toISOString()}).eq("id",id);loadQs()}
async function setPrem(on){const e=$("pe").value.trim().toLowerCase();if(!e)return;const {data,error}=await sb.from("profiles").update({premium:on}).eq("email",e).select();$("pm").textContent=error?error.message:(data&&data.length?(on?"Premium qosıldı ✓":"Premium alındı ✓"):"Bul email tabılmadı (oqıwshı aldın dizimnen ótsin)")}

Object.assign(P,{
exam:["Ay imtihanı","Экзамен месяца","Oy imtihoni","Month exam"],
pass:["Ájayıp! Ay boyınsha bilimińiz jaqsı 🎉","Отлично! Вы хорошо усвоили месяц 🎉","Ajoyib! Oy mavzulari yaxshi o'zlashtirildi 🎉","Great! You know this month well 🎉"],
retry:["Aylıq sabaqlardı qaytalap, qayta urınıń.","Повторите уроки месяца и попробуйте снова.","Oy darslarini takrorlab, qayta urinib ko'ring.","Review the month's lessons and try again."],
again:["Qayta tapsırıw","Пройти заново","Qayta topshirish","Retry"],
back:["Sabaqlarǵa qaytıw","К урокам","Darslarga qaytish","Back to lessons"]});
let EX=null;
function examStart(){const m=+cur;let qs=[];L.filter(x=>x.m==m).forEach(x=>Qx(x).forEach(q=>qs.push(SH(q))));qs=qs.sort(()=>Math.random()-.5).slice(0,10);EX={m,qs,i:0,sc:0};examShow()}
function examShow(){const e=EX;if(!e.qs.length){app.innerHTML='<div class="card">-</div>';return}
if(e.i>=e.qs.length){const p=Math.round(e.sc/e.qs.length*100);S.ex=S.ex||{};S.ex[e.m]=Math.max(S.ex[e.m]||0,p);gmExam(e.m,p);save();app.innerHTML=`<div class="card"><div class="n">${p}%</div><p>${e.sc}/${e.qs.length}</p><p>${p>=70?pt("pass"):pt("retry")}</p><div class="row"><button class="p" onclick="examStart()">${pt("again")}</button><button onclick="go('all')">${pt("back")}</button></div></div>`;return}
const q=e.qs[e.i];app.innerHTML=`<div class="s">${MM(e.m,ST.lang)} · ${e.i+1}/${e.qs.length}</div><div class="card"><b>${esc(q[0])}</b>${q[1].map((o,k)=>`<button class="opt" onclick="examAns(${k})">${esc(o)}</button>`).join("")}<div id="fb"></div></div>`}
function examAns(k){const e=EX,q=e.qs[e.i],ok=k==q[2];if(ok)e.sc++;document.querySelectorAll(".opt").forEach((b,j)=>{b.disabled=true;if(j==q[2])b.classList.add("ok");else if(j==k)b.classList.add("bad")});$("fb").innerHTML=`<p>${ok?"✅":"❌"} ${esc(q[3])}</p><button class="p" onclick="EX.i++;examShow()">${t("next")}</button>`}

Object.assign(P,{
sh:["Ózin-ózi tekseriw","Самопроверка","O'zini tekshirish","Self-check"],
stpl:["Men «%» di ápiwayı tilde túsindire alaman","Я могу объяснить простыми словами: «%»","«%» ni oddiy tilda tushuntira olaman","I can explain «%» in simple words"],
sdone:["Ájayıp! Tema boyınsha tayarsız. Endi testti tapsırıń ✅","Отлично! Вы готовы. Пройдите тест ✅","Ajoyib! Mavzu bo'yicha tayyorsiz. Testni topshiring ✅","Great! You're ready. Take the test ✅"]});
function selfHtml(x){const c=(S.chk&&S.chk[x.id])||[],ks=(x.kw||[]).slice(0,4);if(!ks.length)return"";return `<h3>${pt("sh")}</h3>`+ks.map((k,i)=>`<label style="display:block;margin:6px 0"><input type="checkbox" ${c[i]?"checked":""} onchange="selfSet('${x.id}',${i},this.checked)"> ${pt("stpl").replace("%",esc(k))}</label>`).join("")+`<p class="s" id="selfMsg">${selfMsg(x)}</p>`}
function selfMsg(x){const n=Math.min(4,(x.kw||[]).length),c=(S.chk&&S.chk[x.id])||[],k=c.filter(Boolean).length;return k>=n?pt("sdone"):k+"/"+n}
function selfSet(id,i,v){S.chk=S.chk||{};S.chk[id]=S.chk[id]||[];S.chk[id][i]=v;save();const x=L.find(y=>y.id==id);$("selfMsg").textContent=selfMsg(x)}

