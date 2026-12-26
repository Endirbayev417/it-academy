/* Падающий снег. Выключается настройкой «уменьшить анимацию» на сайте или в системе. */
(function(){
  const c=document.createElement('canvas'),x=c.getContext('2d');
  c.id='snow';c.setAttribute('aria-hidden','true');document.body.appendChild(c);
  const calm=matchMedia('(prefers-reduced-motion: reduce)');
  let w,h,flakes=[],last=0;
  const make=y=>({x:Math.random()*w,y,r:1+Math.random()*2.6,v:20+Math.random()*40,p:Math.random()*6.28,star:Math.random()<.5,s:4+Math.random()*4});
  /* снежинка с шестью лучами */
  function star(f){
    const s=f.s;x.save();x.translate(f.x,f.y);x.rotate(f.p*.4);x.beginPath();
    for(let i=0;i<6;i++){
      x.moveTo(0,0);x.lineTo(0,-s);
      x.moveTo(-s*.3,-s*.85);x.lineTo(0,-s*.55);x.lineTo(s*.3,-s*.85);
      x.rotate(Math.PI/3);
    }
    x.stroke();x.restore();
  }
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
      x.strokeStyle=document.documentElement.dataset.theme==='light'?'rgba(90,125,215,.75)':'rgba(170,200,255,.85)';
      x.lineWidth=1.2;x.lineCap='round';
      for(const f of flakes){
        f.y+=f.v*dt;f.p+=dt;f.x+=Math.sin(f.p)*12*dt;
        if(f.y>h+10)Object.assign(f,make(-10));
        if(f.star)star(f);else{x.beginPath();x.arc(f.x,f.y,f.r,0,6.283);x.fill()}
      }
    }
    requestAnimationFrame(draw);
  }
  addEventListener('resize',size);size();requestAnimationFrame(draw);
})();
