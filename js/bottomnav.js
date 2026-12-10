(()=>{
const T={kaa:["Bas bet","Sabaqlar","Sazlaw","Profil"],ru:["Главная","Уроки","Настройки","Профиль"],uz:["Bosh sahifa","Darslar","Sozlamalar","Profil"],en:["Home","Lessons","Settings","Profile"]};
const items=[
 ["home",()=>go("home"),'<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>'],
 ["all",()=>go("all"),'<path d="M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zv14"/>'],
 ["set",()=>openPanel(),'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>'],
 ["acct",()=>go("acct"),'<circle cx="12" cy="8.5" r="3.6"/><path d="M4.8 20c.6-3.7 3.6-5.6 7.2-5.6s6.6 1.9 7.2 5.6"/>']];
const nav=document.createElement("nav");nav.id="bnav";
items.forEach(([k,fn,icon])=>{const b=document.createElement("button");b.dataset.k=k;b.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${icon}</svg><span></span>`;b.onclick=fn;nav.appendChild(b)});
document.body.appendChild(nav);
function update(){const v=view=="lesson"||view=="exam"?"all":view;[...nav.children].forEach((b,i)=>{b.classList.toggle("on",b.dataset.k==v);b.lastChild.textContent=(T[ST.lang]||T.kaa)[i]})}
new MutationObserver(update).observe(app,{childList:true});update();
})();
