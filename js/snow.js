/* Падающий снег. Выключается настройкой «уменьшить анимацию» на сайте или в системе. */
(function(){
  const c=document.createElement('canvas'),x=c.getContext('2d');
  c.id='snow';c.setAttribute('aria-hidden','true');document.body.appendChild(c);
  const calm=matchMedia('(prefers-reduced-motion: reduce)');
  let w,h,flakes=[],last=0;
  const make=y=>({x:Math.random()*w,y,r:1+Math.random()*2.6,v:20+Math.random()*40,p:Math.random()*6.28});
  function size(){
    const d=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;
    c.width=w*d;c.height=h*d;x.setTransform(d,0,0,d,0,0);
    flakes=Array.from({length:Math.min(110,Math.round(w/12))},()=>make(Math.random()*h));
  }
  function draw(t){
    const dt=Math.min((t-last)/1000,.05);last=t;
    x.clearRect(0,0,w,h);
    if(!calm.matches&&document.documentElement.dataset.motion!=='reduce'){
      x.fillStyle=document.documentElement.dataset.theme==='light'?'rgba(110,140,220,.6)':'rgba(255,255,255,.75)';
      for(const f of flakes){
        f.y+=f.v*dt;f.p+=dt;f.x+=Math.sin(f.p)*12*dt;
        if(f.y>h+5)Object.assign(f,make(-5));
        x.beginPath();x.arc(f.x,f.y,f.r,0,6.283);x.fill();
      }
    }
    requestAnimationFrame(draw);
  }
  addEventListener('resize',size);size();requestAnimationFrame(draw);
})();
