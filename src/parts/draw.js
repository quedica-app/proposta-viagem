function drawMap(){
  const c=ctxCur;
  c.setTransform(1,0,0,1,0,0);c.fillStyle=COL.water;c.fillRect(0,0,cv.width,cv.height);
  const v=viewBox(),z=cam.z;
  const detA=ss(4.6,5.3,z);
  const laA=hits(v,G.laB)?ss(10.4,11.2,z):0;
  const laFull=laA>=.999&&inside(v,G.laB);
  const detIn=G.det.find(d=>inside(v,d.b));
  if(!(detIn&&detA>=.999)&&!laFull){setT(G.world);drawLand(G.world,z>2.5)}
  for(const d of G.det){if(!hits(v,d.b)||detA<=0||laFull)continue;
    withAlpha(detA,cc=>{const L=d;setTc(cc,L);cc.save();cc.clip(rectPath(L,d.b));cc.fillStyle=COL.water;cc.fill(rectPath(L,d.b));
      cc.strokeStyle=COL.halo;cc.lineWidth=lw(L,z>9?4:2.6);cc.lineJoin='round';cc.stroke(L.p);cc.fillStyle=COL.land;cc.fill(L.p,'evenodd');cc.restore()});
  }
  if(laA>0){withAlpha(laA,cc=>{const L=G.la;setTc(cc,L);cc.save();const r=rectPath(L,G.laB);cc.clip(r);cc.fillStyle=COL.water;cc.fill(r);
      cc.strokeStyle=COL.halo;cc.lineWidth=lw(L,z>13?6:4);cc.lineJoin='round';cc.stroke(L.p);cc.fillStyle=COL.land;cc.fill(L.p,'nonzero');cc.restore()})}
  drawDesert(z);
  if(z<8.5){setT(G.lakes);ctx.fillStyle=COL.water;ctx.fill(G.lakes.p);}
  if(z>3.2&&z<9.5){setT(G.rivers);ctx.globalAlpha=ss(3.2,4.2,z)*(1-ss(8.5,9.5,z));ctx.strokeStyle=COL.river;ctx.lineWidth=lw(G.rivers,1);ctx.stroke(G.rivers.p);ctx.globalAlpha=1}
  drawExtras(z);
  if(z<10.5){const a=1-ss(9.5,10.5,z);setT(G.borders);ctx.globalAlpha=a;ctx.strokeStyle=COL.border;ctx.lineWidth=lw(G.borders,z<4?.8:1.1);ctx.stroke(G.borders.p);
    if(z>3.2){setT(G.states);ctx.globalAlpha=a*ss(3.2,4.4,z);ctx.strokeStyle=COL.state;ctx.setLineDash([lw(G.states,4),lw(G.states,3)]);ctx.lineWidth=lw(G.states,.9);ctx.stroke(G.states.p);ctx.setLineDash([])}
    ctx.globalAlpha=1}
  drawRoads(z);
}
const DES=[[-116.7,35.0,1.2],[-115.6,35.6,.9],[-114.5,36.0,.9],[-113.5,36.15,.7],[-116.4,34.0,.7]];
function drawDesert(z){const a=ss(5.2,6.2,z)*(1-ss(12.2,13.2,z));if(a<=0)return;const c=ctx;c.setTransform(DPR,0,0,DPR,0,0);
  for(const [lo,la,r] of DES){const p=project(mx(lo),my(la)),q=project(mx(lo+r),my(la));const R=Math.hypot(q.x-p.x,q.y-p.y);
    if(p.x+R<0||p.x-R>W||p.y+R<0||p.y-R>H)continue;
    const g=c.createRadialGradient(p.x,p.y,0,p.x,p.y,R);g.addColorStop(0,`rgba(229,190,132,${.38*a})`);g.addColorStop(.6,`rgba(229,190,132,${.2*a})`);g.addColorStop(1,'rgba(229,190,132,0)');c.fillStyle=g;c.fillRect(p.x-R,p.y-R,2*R,2*R)}}
function pathS(c,pts,close){c.beginPath();pts.forEach((q,i)=>{const p=project(q.x,q.y);i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y)});if(close)c.closePath()}
function drawExtras(z){
  const a=ss(6.4,7.4,z);if(a<=0)return;const c=ctx;c.setTransform(DPR,0,0,DPR,0,0);c.lineJoin='round';c.lineCap='round';
  c.globalAlpha=a*.5;c.fillStyle='#DC946A';pathS(c,G.canyon,true);c.fill();
  c.globalAlpha=a*.45;c.fillStyle='#B95A35';pathS(c,G.canyon2,true);c.fill();
  c.globalAlpha=a;c.fillStyle=COL.water;pathS(c,G.mead,true);c.fill();c.strokeStyle=COL.halo;c.lineWidth=1.4;c.stroke();
  const rw=clamp(1.2+(z-9)*.7,1.2,5);
  for(const r of G.rivers2){c.strokeStyle=COL.river;c.lineWidth=rw;pathS(c,r);c.stroke()}
  c.globalAlpha=1;
}
function drawRoads(z){
  const a=ss(8.2,9.2,z);if(a<=0)return;const c=ctx;c.setTransform(DPR,0,0,DPR,0,0);c.lineJoin='round';c.lineCap='round';
  const fw=clamp(1.3+(z-9)*1.05,1.3,9),sw=clamp(.8+(z-11)*1.25,.8,9),lw2=clamp(2+(z-14)*2.4,2,10);
  const sa=a*ss(10.6,11.6,z),la=ss(14,14.8,z);
  const pass=(k,al,w,cas,fill)=>{if(al<=0)return;c.globalAlpha=al;for(const r of G.roads){if(r.k!==k)continue;c.strokeStyle=cas;c.lineWidth=w+1.8;pathS(c,r.p);c.stroke()}
    for(const r of G.roads){if(r.k!==k)continue;c.strokeStyle=fill;c.lineWidth=w;pathS(c,r.p);c.stroke()}};
  pass('loc',la,lw2,'rgba(185,176,165,.55)','#FFFFFF');
  pass('st',sa,sw,'rgba(185,176,165,.6)','#FFFFFF');
  pass('fwy',a,fw,'rgba(212,170,92,.75)','#FCE3A0');
  c.globalAlpha=1;
}
function spot(pt,text,a,side,t){
  if(a<=0)return;const p=project(pt.x,pt.y),c=ctx;c.setTransform(DPR,0,0,DPR,0,0);
  if(p.x<-200||p.x>W+200||p.y<-60||p.y>H+60)return;
  const pop=a<1?1+.3*Math.sin(a*Math.PI):1;c.globalAlpha=Math.min(1,a*1.3);
  c.save();c.translate(p.x,p.y);c.scale(pop,pop);
  c.beginPath();c.arc(0,0,7.5,0,7);c.fillStyle='#fff';c.shadowColor='rgba(0,0,0,.28)';c.shadowBlur=6;c.fill();c.shadowColor='transparent';
  c.beginPath();c.arc(0,0,5,0,7);c.fillStyle='#16324F';c.fill();
  c.font=`600 12px ${FONT}`;c.textBaseline='middle';const w=c.measureText(text).width+18;const x=side==='l'?-12-w:side==='u'?-w/2:12,y0=side==='u'?-38:-12;
  c.beginPath();c.roundRect?c.roundRect(x,y0,w,24,12):c.rect(x,y0,w,24);c.fillStyle='rgba(255,255,255,.96)';c.shadowColor='rgba(22,50,79,.2)';c.shadowBlur=10;c.fill();c.shadowColor='transparent';
  c.fillStyle='#16324F';c.textAlign='left';c.fillText(text,x+9,y0+12.5);c.restore();c.globalAlpha=1;
}
function hotelPin(pt,name,a){
  if(a<=0)return;pinBig(pt,'H',a,'hotel');
  const na=a*ss(12.2,13,cam.z);if(na<=0)return;
  const p=project(pt.x,pt.y),c=ctx;c.setTransform(DPR,0,0,DPR,0,0);c.globalAlpha=na;
  c.font=`700 12.5px ${FONT}`;const w=c.measureText(name).width+20;const x=p.x-w/2,y=p.y+8;
  c.beginPath();c.roundRect?c.roundRect(x,y,w,25,12.5):c.rect(x,y,w,25);c.fillStyle='#E8743B';c.shadowColor='rgba(232,116,59,.4)';c.shadowBlur=10;c.fill();c.shadowColor='transparent';
  c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(name,p.x,y+13);c.globalAlpha=1;
}
function drawHeli(x,y,h,a,t){
  if(a<=0)return;const c=ctx;c.setTransform(DPR,0,0,DPR,0,0);c.globalAlpha=a;
  const s=1.15;
  c.save();c.translate(x+10,y+14);c.rotate(h+Math.PI/2-cam.b*RAD);c.scale(s,s);
  c.fillStyle='rgba(20,35,55,.2)';c.beginPath();c.ellipse(0,-2,8,13,0,0,7);c.fill();c.fillRect(-1.5,8,3,22);c.restore();
  c.save();c.translate(x,y);c.rotate(h+Math.PI/2-cam.b*RAD);c.scale(s,s);
  c.strokeStyle='#6B7785';c.lineWidth=1.6;c.beginPath();c.moveTo(-9,-12);c.lineTo(-9,8);c.moveTo(9,-12);c.lineTo(9,8);c.stroke();
  c.fillStyle='#16324F';c.fillRect(-1.6,6,3.2,24);
  c.beginPath();c.ellipse(0,-3,7.5,13,0,0,7);c.fillStyle='#1F4A73';c.shadowColor='rgba(0,0,0,.3)';c.shadowBlur=5;c.fill();c.shadowColor='transparent';
  c.beginPath();c.ellipse(0,-9,5.4,6,0,0,7);c.fillStyle='#9CC3E4';c.fill();
  c.fillStyle='#E8743B';c.fillRect(-1.6,24,3.2,4);
  c.strokeStyle='#16324F';c.lineWidth=1.6;c.beginPath();c.moveTo(-5,30);c.lineTo(5,30);c.stroke();
  c.beginPath();c.arc(0,-3,27,0,7);c.fillStyle='rgba(22,50,79,.08)';c.fill();
  const ang=t*22;c.strokeStyle='rgba(22,50,79,.55)';c.lineWidth=2.2;c.lineCap='round';
  for(let i=0;i<2;i++){const q=ang+i*Math.PI/2;c.beginPath();c.moveTo(Math.cos(q)*27,-3+Math.sin(q)*27);c.lineTo(-Math.cos(q)*27,-3-Math.sin(q)*27);c.stroke()}
  c.beginPath();c.arc(0,-3,2.4,0,7);c.fillStyle='#0E2236';c.fill();
  c.restore();c.globalAlpha=1;
}
