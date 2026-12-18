// ---------- loop ----------
const HOLDS=SC.filter(s=>s.hold).map(s=>s.t0+s.d-1e-4);
function frame(now){
  requestAnimationFrame(frame);
  const dt=Math.min(.05,(now-lastNow)/1000||0);lastNow=now;
  if(!D)return;
  if(playing){const prev=T;T=Math.min(TOTAL,T+dt);
    for(const h of HOLDS){if(prev<h&&T>=h){T=h;playing=false;setHeld(true);setPlayIcon();break}}
    if(T>=TOTAL){T=TOTAL;playing=false;setHeld(true);setPlayIcon()}}
  if(!occS)occS={...occ};for(const k of ['l','t','r','b'])occS[k]+=(occ[k]-occS[k])*Math.min(1,dt*5);
  const fyT=occS.t+(H-occS.t-occS.b)/2,fxT=occS.l+(W-occS.l-occS.r)/2;
  if(FYs===null){FYs={x:fxT,y:fyT}}FYs.x+=(fxT-FYs.x)*Math.min(1,dt*6);FYs.y+=(fyT-FYs.y)*Math.min(1,dt*6);FX=FYs.x;FY=FYs.y;
  buildCams();
  let tc=camFor(T);
  if(free)cam=free;else if(blend){blend.t+=dt/.8;cam=blend.t>=1?tc:mixCam(blend.from,tc,easeIO(blend.t));if(blend.t>=1)blend=null}else cam=tc;
  const st=stateAt(T),{s}=sceneAt(T),z=cam.z;
  if(BASE_ON){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cv.width,cv.height);syncBase()}else{drawMap();drawLabels()}
  drawRoute(G.f1,G.f1P,st.legs.f1,st.show.f1,'air',st.draw);
  drawRoute(G.f2,G.f2P,st.legs.f2,st.show.f2,'air',st.draw);
  drawRoute(G.drvLV,G.drvLVP,st.legs.drvLV,st.show.drvLV,'car',st.draw);
  if(st.show.heli)drawRoute(G.heli,G.heliP,st.legs.heli,st.show.heli*ss(6,7,z),'heli');
  if(st.show.drvLA)drawRoute(G.drvLA,G.drvLAP,st.legs.drvLA,st.show.drvLA*ss(9.4,10.4,z),'car');
  if(st.show.drvBH)drawRoute(G.drvBH,G.drvBHP,st.legs.drvBH,st.show.drvBH*ss(9.4,10.4,z),'car');
  if(st.show.drvFW)drawRoute(G.drvFW,G.drvFWP,st.legs.drvFW,st.show.drvFW*ss(8.4,9.4,z),'car');
  const lz=ss(4,4.6,z);
  pinAirport('GRU',P.GRU,1,1);pinAirport('DFW',P.DFW,1,1);pinAirport('LAX',P.LAX,1,lz);pinAirport('LAS',P.LAS,1,lz);
  const hz=ss(9.4,10.4,z);
  for(const k of ['SHU','MAY','ARIA','DRO'])hotelPin(P[k],HT[k][2],st.hot[k]*hz);
  for(const k in SPOTS){const s2=SPOTS[k],a=st.spots[k]*ss(s2[3]-.4,s2[3]+.2,z)*(1-ss(s2[4]-.2,s2[4]+.4,z));spot(sp(k),s2[0],a,s2[5])}
  if(st.car){const q=project(st.car.x,st.car.y);drawCar(q.x,q.y,st.car.h,st.car.a)}
  if(st.heli){const q=project(st.heli.x,st.heli.y);drawHeli(q.x,q.y,st.heli.h,st.heli.a,now/1000)}
  if(st.plane){const q=project(st.plane.x,st.plane.y);drawPlane(q.x,q.y,st.plane.h,st.plane.alt,st.plane.a)}
  callout(st.callout);
  setCard(s.card);setClock(st.clock);setChips(s.ch);
  $('#prog i').style.width=(100*T/TOTAL)+'%';
}

// ---------- boot ----------
async function load(){
  const bar=$('#ldBar'),txt=$('#ldTxt');
  bar.style.width='30%';txt.textContent='Carregando o mapa…';
  BASE_ON=await initBase();
  if(BASE_ON){bar.style.width='90%';D={};buildTrip()}
  else{
  if(BASE){try{BASE.remove()}catch(e){}BASE=null}
  try{
    const r=await fetch('data.json');const len=+r.headers.get('content-length')||1012643;
    let txtData;
    if(r.body&&r.body.getReader){const rd=r.body.getReader();const parts=[];let got=0;
      for(;;){const {done,value}=await rd.read();if(done)break;parts.push(value);got+=value.length;const pc=Math.min(99,Math.round(100*got/Math.max(len,got)));bar.style.width=pc+'%';txt.textContent=`Preparando o mapa… ${pc}%`}
      const all=new Uint8Array(got);let o=0;for(const p of parts){all.set(p,o);o+=p.length}txtData=new TextDecoder().decode(all);
    }else txtData=await r.text();
    D=JSON.parse(txtData);
  }catch(e){txt.textContent='Não consegui carregar o mapa. Recarregue a página.';return}
  build();
  }
  resize();setCard('intro');bar.style.width='100%';txt.textContent='Mapa pronto';window.__ready=1;
  const go=$('#go');go.style.display='block';
  go.onclick=()=>{$('#start').classList.add('hide');started=true;T=0;playing=true;setPlayIcon()};
  const q=new URLSearchParams(location.search);
  if(q.has('t')){$('#start').classList.add('hide');started=true;T=+q.get('t');playing=q.has('play');if(!playing)setHeld(true);setPlayIcon()}
}
setPlayIcon();resize();requestAnimationFrame(frame);load();
