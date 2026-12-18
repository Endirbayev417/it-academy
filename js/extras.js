/* Правки уроков от админа, блокировка, карточка «Үй тапсырма / Админ» на главной */
(async()=>{
const TX={kaa:["📝 Úy tapsırması","⚙️ Admin panel"],ru:["📝 Домашние задания","⚙️ Админ-панель"],uz:["📝 Uy vazifalari","⚙️ Admin panel"],en:["📝 Homework","⚙️ Admin panel"]};
let adm=false;
const TG_BOT="itacademysbot"; // ← впишите сюда имя бота без @, например "MyItAcademy_bot"
const TGT={kaa:{h:"Telegram xabarlandırıwları",d:"Bahalar hám jańalıqlar Telegramǵa keledi.",b:"Telegramdı jalǵaw",code:"Botqa usı kodtı jiberiń:",open:"Botti ashıw",on:"✅ Telegram jalǵanǵan",re:"Jańa kod"},
ru:{h:"Уведомления в Telegram",d:"Оценки за домашние и новости академии будут приходить в Telegram.",b:"Подключить Telegram",code:"Отправьте боту этот код:",open:"Открыть бота",on:"✅ Telegram подключён",re:"Новый код"},
uz:{h:"Telegram bildirishnomalari",d:"Baholar va yangiliklar Telegramga keladi.",b:"Telegramni ulash",code:"Botga shu kodni yuboring:",open:"Botni ochish",on:"✅ Telegram ulangan",re:"Yangi kod"},
en:{h:"Telegram notifications",d:"Homework grades and academy news will arrive in Telegram.",b:"Connect Telegram",code:"Send this code to the bot:",open:"Open the bot",on:"✅ Telegram connected",re:"New code"}};
let tgBusy=false;
async function tgCard(){if(view!="acct"||!user||document.getElementById("tgbox")||tgBusy||typeof sb=="undefined"||!sb)return;tgBusy=true;
 const x=TGT[ST.lang]||TGT.kaa;let row=null;try{const r=await sb.from("tg_links").select("code,chat_id").eq("user_id",user.id).maybeSingle();row=r.data}catch(e){}
 if(view!="acct"||document.getElementById("tgbox")){tgBusy=false;return}
 const a=document.getElementById("adm");const html='<div id="tgbox" class="card"></div>';a?a.insertAdjacentHTML("beforebegin",html):app.insertAdjacentHTML("beforeend",html);
 const box=document.getElementById("tgbox");tgBusy=false;
 const paint=r=>{const linked=r&&r.chat_id,code=r&&r.code;
  box.innerHTML=`<b>${x.h}</b><p class="s" style="margin:6px 0 10px">${x.d}</p>`+(linked?`<div>${x.on}</div>`:code?`<div>${x.code}</div><div style="font-size:26px;font-weight:800;letter-spacing:3px;margin:6px 0;color:var(--a)">${code}</div>${TG_BOT?`<a href="https://t.me/${TG_BOT.replace(/^@/,"")}?start=${code}" target="_blank" rel="noopener" style="color:var(--a)">${x.open} ↗</a>`:""}`:"")+(linked?"":`<div style="margin-top:10px"><button class="p" id="tgbtn">${code?x.re:x.b}</button></div>`);
  const bt=document.getElementById("tgbtn");if(bt)bt.onclick=async()=>{const c=Array.from(crypto.getRandomValues(new Uint8Array(8)),n=>"ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[n%32]).join("");
   const {error}=await sb.from("tg_links").upsert({user_id:user.id,code:c},{onConflict:"user_id"});if(!error)paint({code:c,chat_id:null})};
  clearInterval(box._poll);
  if(code&&!linked)box._poll=setInterval(async()=>{if(!document.body.contains(box)){clearInterval(box._poll);return}
   try{const r=await sb.from("tg_links").select("code,chat_id").eq("user_id",user.id).maybeSingle();if(r.data&&r.data.chat_id){clearInterval(box._poll);paint(r.data)}}catch(e){}},3000)};
 paint(row)}
const card=()=>{tgCard();if(view=="acct"&&adm&&window.MA&&!document.getElementById("adm")){app.insertAdjacentHTML("beforeend",'<div id="adm"></div>');MA.mount(document.getElementById("adm"));return}if(view!="home"||document.getElementById("xcard"))return;const x=TX[ST.lang]||TX.kaa;app.insertAdjacentHTML("beforeend",`<div id="xcard" class="card" style="display:flex;gap:10px;flex-wrap:wrap"><a href="homework.html" style="flex:1;min-width:140px;text-align:center;padding:10px;border:1px solid var(--b);border-radius:14px;color:inherit;text-decoration:none">${x[0]}</a></div>`)};
new MutationObserver(card).observe(app,{childList:true});card();
try{await window.sbReady}catch(e){}
if(typeof sb=="undefined"||!sb)return;
try{const {data}=await sb.from("lesson_overrides").select("*");let n=0;(data||[]).forEach(o=>{const f=o.fields||{};if(o.lang=="kaa"){const l=L.find(y=>y.id==o.lesson_id);if(l){Object.assign(l,f);n++}}else if(typeof TRX!="undefined"&&TRX[o.lang]){TRX[o.lang][o.lesson_id]=Object.assign(TRX[o.lang][o.lesson_id]||{},f);n++}});if(n)render()}catch(e){}
if(user){try{const {data}=await sb.from("students").select("blocked").eq("user_id",user.id).maybeSingle();if(data&&data.blocked){await logout();alert("Akkaunt bloklang\u0131 / Аккаунт заблокирован");return}}catch(e){}
try{const r=await sb.rpc("is_admin");adm=r.data===true;document.getElementById("xcard")?.remove();card();if(view=="acct")card()}catch(e){}}
})();
