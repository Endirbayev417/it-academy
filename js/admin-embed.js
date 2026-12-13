/* Админ-панель внутри профиля (видна только админам; доступ защищён правилами Supabase) */
(()=>{
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const say=t=>{const m=$("msg");m.textContent=t;m.style.display="block";clearTimeout(say.t);say.t=setTimeout(()=>m.style.display="none",3500)};
let tab="stats",P=[],PR={},HW=[],SUB=[],TOTAL=76;
const ids=[];TT.forEach((a,m)=>a.forEach((_,i)=>ids.push(m+"-"+i)));TOTAL=ids.length;
const done=d=>Object.values((d&&d.st)||{}).filter(v=>v==2).length;
const ago=t=>{if(!t)return"—";const m=(Date.now()-new Date(t))/6e4;return m<60?Math.round(m)+" мин назад":m<1440?Math.round(m/60)+" ч назад":Math.round(m/1440)+" дн назад"};
let box;const $=id=>box.querySelector('[id="'+id+'"]');
async function mount(el){box=el;box.innerHTML='<div class="card"><b>⚙️ Админ-панель</b></div><div id="root"></div><div id="msg"></div>';await load();shell()}
async function load(){const [a,b,c,d]=await Promise.all([sb.from("students").select("*").order("created_at",{ascending:false}),sb.from("progress").select("user_id,data,updated_at"),sb.from("homework").select("*").order("created_at",{ascending:false}),sb.from("submissions").select("*").order("created_at",{ascending:false})]);
 P=a.data||[];PR={};(b.data||[]).forEach(x=>PR[x.user_id]=x);HW=c.data||[];SUB=d.data||[];[a,b,c,d].forEach(x=>{if(x.error)say(x.error.message)})}
function shell(){const T=[["stats","📊 Статистика"],["users","👥 Ученики"],["hw","📝 Домашние"],["les","✏️ Уроки"]];
 $("root").innerHTML='<nav>'+T.map(([k,n])=>`<button data-k="${k}" class="${k==tab?"on":""}">${n}</button>`).join("")+'</nav><div id="view"></div>';
 box.querySelectorAll("nav button").forEach(b=>b.onclick=()=>{tab=b.dataset.k;shell()});({stats,users,hw,les})[tab]()}
function stats(){const now=Date.now(),act=d=>P.filter(p=>PR[p.user_id]&&now-new Date(PR[p.user_id].updated_at)<d*864e5).length;
 const avg=P.length?Math.round(P.reduce((s,p)=>s+done((PR[p.user_id]||{}).data),0)/P.length/TOTAL*100):0,pend=SUB.filter(s=>s.status=="new").length;
 $("view").innerHTML=`<div class="grid">${[["Всего учеников",P.length],["Активны за 24 ч",act(1)],["Активны за 7 дней",act(7)],["Заблокировано",P.filter(p=>p.blocked).length],["Средний прогресс",avg+"%"],["ДЗ ждут проверки",pend]].map(([a,b])=>`<div class="card"><div class="big">${b}</div><div class="s">${a}</div></div>`).join("")}</div>`}
function users(){if(!$("q"))$("view").innerHTML='<div class="card"><input id="q" placeholder="Поиск по email" oninput="MA.rows()"><div class="tw"><table id="tbl"></table></div></div>';rows()}
function rows(){const q=$("q").value||"";
 const r=P.filter(p=>(p.email||"").toLowerCase().includes(q.toLowerCase())).map(p=>{const pr=PR[p.user_id],n=done(pr&&pr.data),pc=Math.round(n/TOTAL*100);
 return `<tr><td>${esc(p.email)}${p.blocked?' <span class="tag bl">блок</span>':""}${p.premium?' <span class="tag">premium</span>':""}</td><td><div class="bar"><i style="width:${pc}%"></i></div><span class="s">${n}/${TOTAL} · ${pc}%</span></td><td class="s">${pr&&pr.data&&pr.data.xp?pr.data.xp+" XP":"—"}</td><td class="s">${ago(pr&&pr.updated_at)}</td><td><button class="btn" onclick="MA.blk('${p.user_id}',${!p.blocked})">${p.blocked?"Разблок.":"Блок"}</button> <button class="btn d" onclick="MA.del('${p.user_id}','${esc(p.email)}')">Удалить</button></td></tr>`}).join("");
 $("tbl").innerHTML='<tr><th>Ученик</th><th>Прогресс</th><th>XP</th><th>Был</th><th></th></tr>'+(r||'<tr><td colspan=5 class="s">Пусто</td></tr>')}
async function blk(id,v){const {error}=await sb.from("students").update({blocked:v}).eq("user_id",id);if(error)return say(error.message);say(v?"Заблокирован":"Разблокирован");await load();users()}
async function del(id,em){if(!confirm("Удалить ученика "+em+" и весь его прогресс? Это нельзя отменить."))return;const {error}=await sb.rpc("admin_delete_user",{uid:id});if(error)return say(error.message);say("Удалён");await load();users()}
function hw(){const lessons=ids.map(i=>`<option value="${i}">${i.replace("-",".")} ${esc(TT[+i.split("-")[0]][+i.split("-")[1]])}</option>`).join("");
 const list=HW.map(h=>{const s=SUB.filter(x=>x.hw_id==h.id);return `<div class="card"><b>${esc(h.title)}</b> <span class="s">${h.lesson_id?"· урок "+h.lesson_id.replace("-","."):""} ${h.due?"· до "+h.due:""}</span><div class="s" style="white-space:pre-wrap;margin:6px 0">${esc(h.body)}</div><button class="btn d" onclick="MA.delHw('${h.id}')">Удалить задание</button><div style="margin-top:10px">${s.length?s.map(x=>`<div class="card" style="background:var(--c2)"><div class="s">${esc(x.email)} · ${ago(x.created_at)} · <span class="tag">${x.status=="new"?"ждёт":"проверено"}</span> ${x.grade!=null?"· оценка "+x.grade:""}</div><div style="white-space:pre-wrap;margin:6px 0">${esc(x.text)}</div><div class="row"><input id="g${x.id}" type="number" min="0" max="100" placeholder="Оценка 0-100" value="${x.grade??""}"><input id="c${x.id}" placeholder="Комментарий" value="${esc(x.comment||"")}"></div><button class="btn p" onclick="MA.grade('${x.id}')">Сохранить проверку</button></div>`).join(""):'<div class="s">Пока нет ответов</div>'}</div></div>`}).join("");
 $("view").innerHTML=`<div class="card"><b>Новое задание</b><input id="ht" placeholder="Название"><textarea id="hb" placeholder="Описание задания"></textarea><div class="row"><select id="hl"><option value="">Без привязки к уроку</option>${lessons}</select><input id="hd" type="date"></div><button class="btn p" onclick="MA.addHw()">Добавить задание</button></div>${list}`}
async function addHw(){const t=$("ht").value.trim();if(!t)return say("Введите название");const {error}=await sb.from("homework").insert({title:t,body:$("hb").value,lesson_id:$("hl").value||null,due:$("hd").value||null});if(error)return say(error.message);say("Добавлено");await load();hw()}
async function delHw(id){if(!confirm("Удалить задание и все ответы?"))return;const {error}=await sb.from("homework").delete().eq("id",id);if(error)return say(error.message);await load();hw()}
async function grade(id){const g=$("g"+id).value;const {error}=await sb.from("submissions").update({grade:g===""?null:+g,comment:$("c"+id).value,status:"checked"}).eq("id",id);if(error)return say(error.message);say("Сохранено");await load();hw()}
const F=[["t","Название"],["why","Зачем (why)"],["body","Текст урока"],["sum","Итог"],["ex","Пример"],["code","Код"]];
function les(){$("view").innerHTML=`<div class="card"><div class="row"><select id="ll" onchange="MA.lfill()"><option value="kaa">Каракалпакский (основной)</option><option value="ru">Русский</option><option value="uz">Узбекский</option><option value="en">English</option></select><select id="li" onchange="MA.lfill()">${ids.map(i=>`<option value="${i}">${i.replace("-",".")} ${esc(TT[+i.split("-")[0]][+i.split("-")[1]])}</option>`).join("")}</select></div>
 <div class="s">Пустое поле = оставить как в сайте. Для других языков пусто = текущий перевод.</div>${F.map(([k,n])=>`<label class="s">${n}</label>${k=="t"?`<input id="f_${k}">`:`<textarea id="f_${k}"></textarea>`}`).join("")}
 <div class="row"><button class="btn p" onclick="MA.lsave()">Сохранить</button><button class="btn d" onclick="MA.lreset()">Сбросить правки урока</button></div></div>`;lfill()}
let OV={};async function lfill(){const l=$("ll").value,i=$("li").value;if(!Object.keys(OV).length){const {data}=await sb.from("lesson_overrides").select("*");(data||[]).forEach(o=>OV[o.id]=o)}
 const o=(OV[l+":"+i]||{}).fields||{},[m,n]=i.split("-"),d=(typeof D!="undefined"&&D[i])||{},base={t:TT[+m][+n],why:d.why,body:d.body,sum:d.sum,ex:d.ex,code:d.code};
 F.forEach(([k])=>{$("f_"+k).value=o[k]!=null?o[k]:(l=="kaa"?(base[k]||""):"")})}
async function lsave(){const l=$("ll").value,i=$("li").value,f={};F.forEach(([k])=>{const v=$("f_"+k).value;if(v.trim())f[k]=v});
 const row={id:l+":"+i,lang:l,lesson_id:i,fields:f,updated_at:new Date().toISOString()};const {error}=await sb.from("lesson_overrides").upsert(row);if(error)return say(error.message);OV[row.id]=row;say("Сохранено. Ученики увидят после обновления страницы")}
async function lreset(){const l=$("ll").value,i=$("li").value;if(!confirm("Убрать правки этого урока?"))return;const {error}=await sb.from("lesson_overrides").delete().eq("id",l+":"+i);if(error)return say(error.message);delete OV[l+":"+i];lfill();say("Сброшено")}
window.MA={mount,rows,blk,del,delHw,addHw,grade,lsave,lreset,lfill};
})();
