const INTRO_SRC="assets/intro.mp4",POSTER_SRC="assets/poster.jpg",REQUIRE_LOGIN=true;
const G={
sub:["Akkauntıńız benen kiriń, 8 aylıq oqıwdı baslań","Войдите, чтобы начать 8-месячное обучение","Akkaunt bilan kiring va 8 oylik o'qishni boshlang","Sign in to start your 8-month course"],
gg:["Google menen dawam etiw","Продолжить с Google","Google bilan davom etish","Continue with Google"],
ap:["Apple menen dawam etiw","Продолжить с Apple","Apple bilan davom etish","Continue with Apple"],
fb:["Facebook penen dawam etiw","Продолжить с Facebook","Facebook bilan davom etish","Continue with Facebook"],
or:["yamasa","или","yoki","or"],
em:["Email menen kiriw","Войти по email","Email bilan kirish","Sign in with email"],
guest:["Login siz sınap kóriw","Попробовать без входа","Kirishsiz sinab ko'rish","Try without signing in"],
skip:["Ótkiziw","Пропустить","O'tkazish","Skip"],
notcfg:["Login ele sazlanbaǵan (README dı qarań). Sınap kóriw dı basıń.","Вход ещё не настроен (см. README). Нажмите «Попробовать».","Kirish hali sozlanmagan (README ga qarang). «Sinab ko'rish» ni bosing.","Sign-in isn't set up yet (see README). Tap «Try»."],
herot:["8 ayda IT dı nólden úyren","Изучи IT с нуля за 8 месяцев","8 oyda IT ni noldan o'rgan","Learn IT from zero in 8 months"],
tap:["Tıńlaw ushın basıń","Нажмите","Bosing","Tap"]};
const gt=k=>G[k][Math.max(0,LG.indexOf(ST.lang))];
const SV={gg:'<svg viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z"/><path fill="#FBBC05" d="M10.5 28.7c-.5-1.5-.8-3.1-.8-4.7s.3-3.2.8-4.7l-7.9-6.1C.9 16.4 0 20.1 0 24s.9 7.6 2.6 10.8l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.8 2.3-8.4 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/></svg>',
ap:'<svg viewBox="0 0 24 24" fill="#fff"><path d="M16.37 12.63c-.02-2.2 1.8-3.26 1.88-3.31-1.02-1.5-2.62-1.7-3.19-1.73-1.36-.14-2.65.8-3.34.8-.69 0-1.75-.78-2.88-.76-1.48.02-2.85.86-3.61 2.19-1.54 2.67-.39 6.62 1.1 8.79.73 1.06 1.6 2.25 2.74 2.21 1.1-.04 1.52-.71 2.85-.71s1.7.71 2.87.69c1.19-.02 1.94-1.08 2.66-2.15.84-1.23 1.19-2.42 1.2-2.48-.03-.01-2.3-.88-2.28-3.5zM14.2 6.18c.6-.73 1-1.75.89-2.76-.86.04-1.9.57-2.52 1.3-.55.64-1.04 1.67-.91 2.66.96.07 1.94-.49 2.54-1.2z"/></svg>',
fb:'<svg viewBox="0 0 24 24" fill="#fff"><path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9z"/></svg>',
em:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>'};
let introDone=false,gateOn=false;
function guestOk(){return !SB_URL||!REQUIRE_LOGIN}
function gateHtml(){return `<div class="gc"><img class="gl" src="assets/icon-192.png" alt=""><h1>MY IT ACADEMY</h1><p>${gt("sub")}</p>
<button class="gbtn gg" onclick="oauth('google')">${SV.gg}<span>${gt("gg")}</span></button>
<div class="gor">${gt("or")}</div>
<button class="gbtn em" onclick="gEmail()">${SV.em}<span>${gt("em")}</span></button>
<div id="gemail" style="display:none"><input id="gem" type="email" placeholder="Email" autocomplete="email"><input id="gpw" type="password" placeholder="${t("passPh")}" autocomplete="current-password"><div class="row" style="justify-content:center;margin-top:8px"><button class="p" onclick="gAuth('in')">${t("login")}</button><button onclick="gAuth('up')">${t("signup")}</button></div><p id="gmsg" class="s"></p></div>
${guestOk()?`<button class="gl2" onclick="enterGuest()">${gt("guest")}</button>`:""}</div>`}
function mkOverlay(id,html){let e=$(id);if(!e){document.body.insertAdjacentHTML("beforeend",html);e=$(id)}return e}
function showGate(){if(gateOn)return;gateOn=true;const g=mkOverlay("gate",'<div id="gate" class="hid"></div>');g.style.setProperty("--poster","url("+POSTER_SRC+")");g.innerHTML=gateHtml();g.classList.remove("out");document.documentElement.style.overflow="hidden";requestAnimationFrame(()=>requestAnimationFrame(()=>g.classList.remove("hid")))}
function closeOverlays(){gateOn=false;["gate","intro"].forEach(id=>{const e=$(id);if(e){e.classList.add("out");setTimeout(()=>e.remove(),900)}});document.documentElement.style.overflow=""}
function enterGuest(){try{sessionStorage.setItem("mia_g","1")}catch(e){}closeOverlays()}
function gEmail(){const e=$("gemail");e.style.display=e.style.display=="none"?"block":"none"}
async function oauth(p){if(!SB_URL||!sb){toast(gt("notcfg"));return}const{error}=await sb.auth.signInWithOAuth({provider:p,options:{redirectTo:location.origin+location.pathname}});if(error)toast(error.message)}
async function gAuth(m){if(!sb){toast(gt("notcfg"));return}const e=$("gem").value.trim(),p=$("gpw").value;const r=m=="in"?await sb.auth.signInWithPassword({email:e,password:p}):await sb.auth.signUp({email:e,password:p});if(r.error){$("gmsg").textContent=t("err")+r.error.message;return}if(!r.data.session){$("gmsg").textContent=t("verify");return}user=r.data.user;await pull();closeOverlays();render()}
async function afterIntro(){await Promise.race([window.sbReady||0,new Promise(r=>setTimeout(r,3500))]);let g=0;try{g=sessionStorage.getItem("mia_g")}catch(e){}if(user||g||(!SB_URL&&!REQUIRE_LOGIN)){closeOverlays();return}showGate()}
function endIntro(){if(introDone)return;introDone=true;try{sessionStorage.setItem("mia_i","1")}catch(e){}const v=$("iv");try{v&&v.pause()}catch(e){}["isk","isn","itap"].forEach(i=>{const b=$(i);b&&b.remove()});afterIntro()}
function toggleSnd(){const v=$("iv");v.muted=!v.muted;$("isn").textContent=v.muted?"🔇":"🔊"}
function startIntro(){let seen=0;try{seen=sessionStorage.getItem("mia_i")}catch(e){}if(seen||ST.motion||!INTRO_SRC){introDone=true;afterIntro();return}
const el=mkOverlay("intro",`<div id="intro"><video id="iv" muted playsinline preload="auto" poster="${POSTER_SRC}" src="${INTRO_SRC}"></video><button id="isk" class="ibtn" onclick="endIntro()">${gt("skip")} ›</button><button id="isn" class="ibtn sn" onclick="toggleSnd()" aria-label="sound">🔇</button></div>`);document.documentElement.style.overflow="hidden";
const v=$("iv");v.addEventListener("ended",endIntro);v.addEventListener("error",endIntro);
const p=v.play();if(p&&p.catch)p.catch(()=>{el.insertAdjacentHTML("beforeend",`<button id="itap" aria-label="${gt("tap")}">▶</button>`);$("itap").onclick=()=>{$("itap").remove();v.play().catch(endIntro)}});
setTimeout(endIntro,12000)}
const _r0=render;render=function(){_r0();try{if(view=="home"&&!app.querySelector(".hero"))app.insertAdjacentHTML("afterbegin",`<div class="hero"><img src="${POSTER_SRC}" alt="IT Academy"><div class="hc">${gt("herot")}</div></div>`)}catch(e){}};
ST.vp=PM[ST.vp]?ST.vp:"f1";
