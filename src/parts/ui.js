let clockOn=false,ckKind=null;
function setClock(ck){
  const el=$('#clock');
  if(!ck){if(clockOn){el.classList.remove('on');clockOn=false}return}
  if(!clockOn){el.classList.add('on');clockOn=true}
  if(ckKind!==ck.k){$('#ckIcon').innerHTML=ICON[ck.k];ckKind=ck.k}
  $('#ckLabel').textContent=ck.label;
  const m=Math.round(ck.e);$('#ckBig').innerHTML=m>=60?`${Math.floor(m/60)}h<small>${String(m%60).padStart(2,'0')}</small>`:`${m}<small>min</small>`;
  $('#ckWhere').textContent=ck.where;$('#ckBar').style.width=(100*ck.e/ck.tot)+'%';
  $('#ckSub').textContent=ck.sub;$('#ckSpeed').textContent='×'+fmtInt(Math.round(ck.speed/10)*10);
}
// chips
const chipsEl=$('#chips');
CHN.forEach(([t,id],i)=>{const b=document.createElement('button');b.className='chip';b.textContent=t;b.onclick=()=>jump(S(id).t0);chipsEl.appendChild(b)});
let lastCh=-1;
function setChips(ch){if(ch===lastCh)return;lastCh=ch;[...chipsEl.children].forEach((b,i)=>{b.classList.toggle('on',i===ch);if(i===ch&&started)b.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'})})}
const PLAY='<svg viewBox="0 0 24 24" fill="#fff"><path d="M8 5.5v13a1 1 0 0 0 1.5.9l10.2-6.5a1 1 0 0 0 0-1.7L9.5 4.6A1 1 0 0 0 8 5.5z"/></svg>',PAUSE='<svg viewBox="0 0 24 24" fill="#fff"><rect x="6" y="5" width="4.2" height="14" rx="1.2"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.2"/></svg>',AGAIN='<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.3-5.6"/><path d="M4 4v4.5h4.5"/></svg>';
function setHeld(h){held=h;document.body.classList.toggle('held',h)}
function setPlayIcon(){$('#play').innerHTML=playing?PAUSE:(T>=TOTAL-.01?AGAIN:PLAY);$('#play').setAttribute('aria-label',playing?'Pausar':'Continuar')}
function play(){if(T>=TOTAL-.01){T=0}if(free){blend={from:{...cam},t:0}}free=null;setHeld(false);playing=true;setPlayIcon()}
function pause(){playing=false;setPlayIcon()}
function cont(){play()}
window.cont=cont;
$('#play').onclick=()=>playing?pause():play();
function jump(t){T=t;if(free)blend={from:{...cam},t:0};free=null;setHeld(false);playing=true;setPlayIcon()}
window.jump=jump;
function toast(s){const t=$('#toast');t.textContent=s;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),2600)}
window.toast=toast;
addEventListener('keydown',e=>{if(e.code==='Space'){e.preventDefault();playing?pause():play()}});
// ---------- pointer: pan / zoom when exploring ----------
const ptrs=new Map();let pinch=null;
function takeControl(){if(!free){free={...cam};pause()}}
cv.addEventListener('pointerdown',e=>{if(!started)return;cv.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});cv.classList.add('drag');
  if(ptrs.size===2){const [a,b]=[...ptrs.values()];pinch={d:Math.hypot(a.x-b.x,a.y-b.y),z:(free||cam).z}}});
cv.addEventListener('pointermove',e=>{if(!ptrs.has(e.pointerId))return;const prev=ptrs.get(e.pointerId);const cur={x:e.clientX,y:e.clientY};
  if(Math.hypot(cur.x-prev.x,cur.y-prev.y)<.5)return;takeControl();
  if(ptrs.size===1){const a=unproject(prev.x,prev.y,free),b=unproject(cur.x,cur.y,free);free.x+=a.x-b.x;free.y+=a.y-b.y}
  ptrs.set(e.pointerId,cur);
  if(ptrs.size===2&&pinch){const [a,b]=[...ptrs.values()];const d=Math.hypot(a.x-b.x,a.y-b.y);zoomAt((a.x+b.x)/2,(a.y+b.y)/2,pinch.z+Math.log2(d/pinch.d))}});
const up=e=>{ptrs.delete(e.pointerId);if(ptrs.size<2)pinch=null;if(!ptrs.size)cv.classList.remove('drag')};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
function zoomAt(sx,sy,z){const before=unproject(sx,sy,free);free.z=clamp(z,1.5,18.5);const after=unproject(sx,sy,free);free.x+=before.x-after.x;free.y+=before.y-after.y}
cv.addEventListener('wheel',e=>{if(!started)return;e.preventDefault();takeControl();zoomAt(e.clientX,e.clientY,free.z-e.deltaY*(e.ctrlKey?.012:.0025))},{passive:false});
cv.addEventListener('dblclick',e=>{if(!started)return;takeControl();zoomAt(e.clientX,e.clientY,free.z+1)});
