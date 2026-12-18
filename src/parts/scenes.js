// ---------- camera ----------
let C={};
function buildCams(){
  if(!G.f1)return;
  C.tripPts=[P.GRU,P.LAX,P.LAS,P.DFW,...G.f1.filter((_,i)=>i%15==0)];C.trip=fitCam(C.tripPts,34);
  C.gru={...P.GRU,z:8.2,b:0};C.laxW={...P.LAX,z:9.2,b:0};
  C.f1fit=fitCam(G.f1,34);
  C.drvLA=fitCam(G.drvLA,56);
  C.shu={...P.SHU,z:14.5,b:0};
  C.smAll=fitCam([P.SHU,sp('venice'),sp('malibu'),sp('cam'),sp('pier')],84);
  C.drvBH=fitCam(G.drvBH,56);
  C.may={...P.MAY,z:14.7,b:0};
  C.bhAll=fitCam([P.MAY,sp('sunset'),sp('weho'),sp('holly'),sp('rodeo')],84);
  C.lvFit=fitCam(G.drvLV,46);
  C.lvStart={...G.drvLV[0],z:12.3,b:0};
  C.aria={...P.ARIA,z:14.7,b:0};
  C.lvAll=fitCam([P.ARIA,sp('nout'),sp('sout')],84);
  C.heliFit=fitCam(G.heli,56);
  C.las={...P.LAS,z:10.2,b:0};C.dfwW={...P.DFW,z:10.6,b:0};
  C.f2fit=fitCam(G.f2,46);
  C.drvFW=fitCam(G.drvFW,56);
  C.fwAll=fitCam([P.DRO,W2(-97.3486,32.7960),sp('mule'),sp('cow'),sp('bbob')],90);
}

// ---------- timeline ----------
const T0={f1:735,drvLA:20,drvBH:16,drvLV:310,heli:210,f2:175,drvFW:35};
const SC=[
 {id:'intro',d:3.8,ch:0,card:'intro',hold:1},
 {id:'toGRU',d:2.6,ch:1,card:'f1'},
 {id:'f1',d:11,ch:1,card:'f1'},
 {id:'land',d:2.6,ch:2,card:'sm'},
 {id:'drvLA',d:4.6,ch:2,card:'sm'},
 {id:'sm',d:8,ch:2,card:'sm',hold:1},
 {id:'toBH',d:2.2,ch:3,card:'bh'},
 {id:'drvBH',d:4,ch:3,card:'bh'},
 {id:'bh',d:7,ch:3,card:'bh',hold:1},
 {id:'toLV',d:2.4,ch:4,card:'lvd'},
 {id:'drvLV',d:8.5,ch:4,card:'lvd'},
 {id:'lv',d:7,ch:4,card:'lv',hold:1},
 {id:'toHeli',d:2.2,ch:5,card:'gc'},
 {id:'heli',d:9.5,ch:5,card:'gc',hold:1},
 {id:'toLAS',d:2.4,ch:6,card:'f2'},
 {id:'f2',d:6.5,ch:6,card:'f2'},
 {id:'landD',d:2.4,ch:6,card:'fw'},
 {id:'drvFW',d:4.6,ch:6,card:'fw'},
 {id:'fw',d:6.5,ch:6,card:'fw',hold:1},
 {id:'toSum',d:3.6,ch:7,card:'sum'},
 {id:'sum',d:2.6,ch:7,card:'sum',hold:1}
];
let acc=0;SC.forEach(s=>{s.t0=acc;acc+=s.d});const TOTAL=acc;
const CHN=[["Início",'intro'],["Voo",'toGRU'],["Santa Monica",'land'],["Beverly Hills",'toBH'],["Las Vegas",'toLV'],["Grand Canyon",'toHeli'],["Texas",'toLAS'],["Resumo",'toSum']];
let T=0,playing=false,started=false,free=null,blend=null,lastNow=0,held=false;
function sceneAt(t){let i=SC.length-1;for(let k=0;k<SC.length;k++){if(t<SC[k].t0+SC[k].d){i=k;break}}const s=SC[i];return {s,i,p:clamp((t-s.t0)/s.d,0,1)}}
const S=id=>SC.find(s=>s.id===id);
function endCam(id){return camFor(S(id).t0+S(id).d-1e-6)}
function flightCam(path,fit,p,zA,zB){
  const f=easeS(p),pl=at(path,f);
  const out=ss(0,.26,p)*(1-ss(.74,1,p));
  const zMin=Math.min(fit.z-.15,Math.min(zA,zB)-.3);
  const zb=lerp(zA,zB,ss(.6,1,p));
  const z=lerp(zb,zMin,out);
  const o3=out*out*out;
  return {x:lerp(pl.x,fit.x,o3),y:lerp(pl.y,fit.y,o3),z,b:0};
}
function driveCam(path,fit,p,w){const car=at(path,easeS(p));const k=w*ss(.05,1,p);return {x:lerp(fit.x,car.x,k),y:lerp(fit.y,car.y,k),z:fit.z+.45*ss(.1,1,p),b:0}}
function twoStep(from,close,all,p){if(p<.34)return mixCam(from,close,easeIO(ss(0,.28,p)));return flyTo(close,all,easeIO(ss(.36,.94,p)))}
function camFor(t){
  const {s,p}=sceneAt(t);
  switch(s.id){
    case 'intro':return mixCam({...C.trip,z:C.trip.z-.45},C.trip,easeS(p));
    case 'toGRU':return flyTo(C.trip,C.gru,easeIO(p));
    case 'f1':return flightCam(G.f1P,C.f1fit,p,C.gru.z,C.laxW.z);
    case 'land':return flyTo(C.laxW,C.drvLA,easeIO(p));
    case 'drvLA':return driveCam(G.drvLAP,C.drvLA,p,.35);
    case 'sm':return twoStep(endCam('drvLA'),C.shu,C.smAll,p);
    case 'toBH':return flyTo(C.smAll,C.drvBH,easeIO(p));
    case 'drvBH':return driveCam(G.drvBHP,C.drvBH,p,.3);
    case 'bh':return twoStep(endCam('drvBH'),C.may,C.bhAll,p);
    case 'toLV':return flyTo(C.bhAll,C.lvStart,easeIO(p));
    case 'drvLV':return flightCam(G.drvLVP,C.lvFit,p,C.lvStart.z,12.4);
    case 'lv':return twoStep(endCam('drvLV'),C.aria,C.lvAll,p);
    case 'toHeli':return flyTo(C.lvAll,C.heliFit,easeIO(p));
    case 'heli':{const h=at(G.heliP,easeS(p));const w=.28*Math.sin(Math.PI*p);return {x:lerp(C.heliFit.x,h.x,w),y:lerp(C.heliFit.y,h.y,w),z:C.heliFit.z+.35*Math.sin(Math.PI*p),b:0}}
    case 'toLAS':return flyTo(C.heliFit,C.las,easeIO(p));
    case 'f2':return flightCam(G.f2P,C.f2fit,p,C.las.z,C.dfwW.z);
    case 'landD':return flyTo(C.dfwW,C.drvFW,easeIO(p));
    case 'drvFW':return driveCam(G.drvFWP,C.drvFW,p,.3);
    case 'fw':{const a=endCam('drvFW');if(p<.5)return flyTo(a,C.fwAll,easeIO(ss(0,.46,p)));return mixCam(C.fwAll,{...C.fwAll,z:C.fwAll.z+.15},easeS(ss(.5,1,p)))}
    case 'toSum':return flyTo({...C.fwAll,z:C.fwAll.z+.15},C.trip,easeIO(p));
    default:return mixCam(C.trip,{...C.trip,z:C.trip.z+.12},easeS(p));
  }
}

// ---------- state at time t ----------
function callFor(list,f){let best=null;for(const c of list){const d=f-c.f;const a=ss(-.16,-.04,d)*(1-ss(.06,.16,d));if(a>.01&&(!best||a>best.a))best={...c,a}}return best}
function stateAt(t){
  const {s,p}=sceneAt(t),id=s.id,idx=SC.indexOf(s);
  const I=x=>SC.indexOf(S(x)),past=x=>idx>I(x),from=x=>idx>=I(x);
  const prog=(x,fn)=>past(x)?1:id===x?(fn?fn(p):easeS(p)):0;
  const o={plane:null,car:null,heli:null,clock:null,callout:null,spots:{},hot:{},
    legs:{f1:prog('f1'),drvLA:prog('drvLA'),drvBH:prog('drvBH'),drvLV:prog('drvLV'),heli:prog('heli'),f2:prog('f2'),drvFW:prog('drvFW')},
    show:{f1:.35,f2:.35,drvLV:.35,drvLA:from('land')?1:0,drvBH:from('toBH')?1:0,heli:from('toHeli')?1:0,drvFW:from('landD')?1:0},draw:1};
  if(id==='intro'){o.draw=ss(.08,.9,p);o.show.f1=o.show.f2=o.show.drvLV=.35*ss(.1,.7,p)}
  for(const k in SPREV){const [sc,th]=SPREV[k];o.spots[k]=past(sc)?1:id===sc?ss(th,th+.08,p):0}
  o.hot.SHU=from('land')?(id==='land'?ss(.5,1,p):1):0;o.hot.MAY=from('toBH')?1:0;o.hot.ARIA=from('toLV')?1:0;o.hot.DRO=from('landD')?(id==='landD'?ss(.5,1,p):1):0;
  const end=a=>a[a.length-1];
  if(['intro','toGRU'].includes(id))o.plane={...P.GRU,h:headAt(G.f1P,0),alt:0,a:id==='intro'?ss(.5,1,p):1};
  if(id==='f1'){const f=easeS(p),q=at(G.f1P,f);o.plane={x:q.x,y:q.y,h:headAt(G.f1P,f),alt:Math.pow(Math.sin(Math.PI*f),.5),a:1};
    const lat=Math.atan(Math.sinh(Math.PI*(1-2*q.y)))/RAD,lon=q.x*360-180;
    const where=f<.03?'Decolando de Guarulhos':lon>-58?'Sobre o Brasil':lat<-10?'Sobre a Bolívia':lat<-3?'Sobre o Peru':lat<7?'Sobre o Oceano Pacífico':lat<16?'Sobre a América Central':lat<31?'Sobre o México':f<.97?'Chegando à Califórnia':'Pousando em Los Angeles';
    o.clock={k:'plane',label:'Voo para Los Angeles',e:f*T0.f1,tot:T0.f1,speed:T0.f1*60/s.d,where,sub:'voo direto · cerca de 12h'}}
  if(id==='land'){o.plane={...P.LAX,h:headAt(G.f1P,.99),alt:0,a:1-ss(.5,.9,p)};o.car={...G.drvLA[0],h:headAt(G.drvLAP,0),a:ss(.6,1,p)}}
  const drive=(key,path,label,where,calls)=>{const f=easeS(p),q=at(path,f);o.car={x:q.x,y:q.y,h:headAt(path,f),a:1};
    o.clock={k:'car',label,e:f*T0[key],tot:T0[key],speed:T0[key]*60/s.d,where:typeof where==='function'?where(f):where,sub:`cerca de ${fmtDur(T0[key])} · sem trânsito`};o.callout=callFor(calls,f)};
  const parked=(pts,path,a)=>{const q=end(pts);o.car={x:q.x,y:q.y,h:headAt(path,.999),a}};
  if(id==='drvLA')drive('drvLA',G.drvLAP,'Do aeroporto ao hotel','Chegando a Santa Monica',G.cLA);
  if(id==='sm')parked(G.drvLA,G.drvLAP,1-ss(0,.22,p));
  if(id==='toBH')o.car={...G.drvBH[0],h:headAt(G.drvBHP,0),a:ss(.4,.9,p)};
  if(id==='drvBH')drive('drvBH',G.drvBHP,'Santa Monica → Beverly Hills','Pela Santa Monica Boulevard',G.cBH);
  if(id==='bh')parked(G.drvBH,G.drvBHP,1-ss(0,.22,p));
  if(id==='toLV')o.car={...G.drvLV[0],h:headAt(G.drvLVP,0),a:ss(.3,.8,p)};
  if(id==='drvLV')drive('drvLV',G.drvLVP,'Los Angeles → Las Vegas',f=>f<.12?'Saindo de Los Angeles':f<.3?'Interstate 10 e Interstate 15':f<.86?'Cruzando o Deserto de Mojave':f<.94?'Entrando em Nevada':'Chegando à Strip',G.cLV);
  if(id==='lv')parked(G.drvLV,G.drvLVP,1-ss(0,.22,p));
  if(id==='toHeli')o.heli={...G.heli[0],h:headAt(G.heliP,0),a:ss(.3,.8,p)};
  if(id==='heli'){const f=easeS(p),q=at(G.heliP,f);o.heli={x:q.x,y:q.y,h:headAt(G.heliP,f),a:1};
    o.clock={k:'heli',label:'Grand Canyon de helicóptero',e:f*T0.heli,tot:T0.heli,speed:T0.heli*60/s.d,where:f<.18?'Saindo de Las Vegas':f<.3?'Sobre a Represa Hoover':f<.46?'Sobrevoando o Lago Mead':f<.6?'No Grand Canyon':f<.95?'Voltando para Las Vegas':'Pousando na Strip',sub:'passeio completo · tempo aproximado'};o.callout=callFor(G.cHeli,f)}
  if(id==='toLAS'){o.heli={...end(G.heli),h:headAt(G.heliP,.999),a:1-ss(0,.4,p)};o.plane={...P.LAS,h:headAt(G.f2P,0),alt:0,a:ss(.4,.9,p)}}
  if(id==='f2'){const f=easeS(p),q=at(G.f2P,f);o.plane={x:q.x,y:q.y,h:headAt(G.f2P,f),alt:Math.pow(Math.sin(Math.PI*f),.6),a:1};
    const lon=q.x*360-180;
    o.clock={k:'plane',label:'Voo para Dallas',e:f*T0.f2,tot:T0.f2,speed:T0.f2*60/s.d,where:f<.04?'Decolando de Las Vegas':lon<-109?'Sobre o Arizona':lon<-103?'Sobre o Novo México':f<.95?'Sobre o Texas':'Pousando em Dallas',sub:'voo direto · cerca de 3h'}}
  if(id==='landD'){o.plane={...P.DFW,h:headAt(G.f2P,.99),alt:0,a:1-ss(.5,.9,p)};o.car={...G.drvFW[0],h:headAt(G.drvFWP,0),a:ss(.6,1,p)}}
  if(id==='drvFW')drive('drvFW',G.drvFWP,'Dallas → Fort Worth','Rumo aos Stockyards',G.cFW);
  if(id==='fw')parked(G.drvFW,G.drvFWP,1-ss(0,.3,p));
  return o;
}
