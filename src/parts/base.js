
// ---------- real base map (MapLibre + OpenFreeMap) ----------
let BASE=null,BASE_ON=false;
const QS=new URLSearchParams(location.search);
const STYLE_URL=QS.get('style')||'https://tiles.openfreemap.org/styles/liberty';
function tidyStyle(){try{for(const l of BASE.getStyle().layers){if(/poi|aeroway_runway_label|housenumber/.test(l.id))BASE.setLayoutProperty(l.id,'visibility','none')}}catch(e){}}
function initBase(){
  if(QS.has('own')||typeof maplibregl==='undefined')return Promise.resolve(false);
  return new Promise(res=>{let done=false;const fin=v=>{if(!done){done=true;clearTimeout(to);res(v)}};const to=setTimeout(()=>fin(false),12000);
    try{BASE=new maplibregl.Map({container:'base',style:STYLE_URL,interactive:false,attributionControl:false,minZoom:-2,maxZoom:19,fadeDuration:0,center:[-100,32],zoom:2});
      BASE.on('load',()=>{tidyStyle();fin(true)});BASE.on('error',e=>{if(!BASE.loaded()&&e&&e.error&&/style/i.test(String(e.error.message||'')))fin(false)})}
    catch(e){fin(false)}});
}
let lastSync='';
function syncBase(){
  if(!BASE_ON)return;
  const c=unproject(W/2,H/2),lon=c.x*360-180,lat=Math.atan(Math.sinh(Math.PI*(1-2*c.y)))/RAD;
  const key=lon.toFixed(7)+lat.toFixed(7)+cam.z.toFixed(4)+cam.b.toFixed(3)+W+'x'+H;
  if(key===lastSync)return;lastSync=key;
  BASE.jumpTo({center:[lon,lat],zoom:cam.z-1,bearing:cam.b});
  try{BASE.redraw()}catch(e){}
}
