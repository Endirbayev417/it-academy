/* Правки уроков от админа, блокировка, карточка «Үй тапсырма / Админ» на главной */
(async()=>{
const TX={kaa:["📝 Úy tapsırması","⚙️ Admin panel"],ru:["📝 Домашние задания","⚙️ Админ-панель"],uz:["📝 Uy vazifalari","⚙️ Admin panel"],en:["📝 Homework","⚙️ Admin panel"]};
let adm=false;
const card=()=>{if(view=="acct"&&adm&&window.MA&&!document.getElementById("adm")){app.insertAdjacentHTML("beforeend",'<div id="adm"></div>');MA.mount(document.getElementById("adm"));return}if(view!="home"||document.getElementById("xcard"))return;const x=TX[ST.lang]||TX.kaa;app.insertAdjacentHTML("beforeend",`<div id="xcard" class="card" style="display:flex;gap:10px;flex-wrap:wrap"><a href="homework.html" style="flex:1;min-width:140px;text-align:center;padding:10px;border:1px solid var(--b);border-radius:14px;color:inherit;text-decoration:none">${x[0]}</a></div>`)};
new MutationObserver(card).observe(app,{childList:true});card();
try{await window.sbReady}catch(e){}
if(typeof sb=="undefined"||!sb)return;
try{const {data}=await sb.from("lesson_overrides").select("*");let n=0;(data||[]).forEach(o=>{const f=o.fields||{};if(o.lang=="kaa"){const l=L.find(y=>y.id==o.lesson_id);if(l){Object.assign(l,f);n++}}else if(typeof TRX!="undefined"&&TRX[o.lang]){TRX[o.lang][o.lesson_id]=Object.assign(TRX[o.lang][o.lesson_id]||{},f);n++}});if(n)render()}catch(e){}
if(user){try{const {data}=await sb.from("students").select("blocked").eq("user_id",user.id).maybeSingle();if(data&&data.blocked){await logout();alert("Akkaunt bloklang\u0131 / Аккаунт заблокирован");return}}catch(e){}
try{const r=await sb.rpc("is_admin");adm=r.data===true;document.getElementById("xcard")?.remove();card();if(view=="acct")card()}catch(e){}}
})();
