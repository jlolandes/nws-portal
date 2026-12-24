/* Tarjeta con voz · Flores & Espinas. Uso: feVoz.montar(elemento, alCambiar) */
(()=>{
const API='https://rzkduefpibyxonlfpwoq.supabase.co/rest/v1/rpc/',KEY='sb_publishable_Usf9pnvyvSXy1PF6ZRHD0Q_E_L86Coz',MAX=60,BASE='https://floresyespinas.cl/voz/';
const E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),mmss=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const mem={get(){try{return JSON.parse(localStorage.getItem('fe-voz'))}catch{return null}},set(v){try{v?localStorage.setItem('fe-voz',JSON.stringify(v)):localStorage.removeItem('fe-voz')}catch{}}};
async function rpc(f,b){let r;try{r=await fetch(API+f,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify(b)})}catch{throw Error('red')}if(!r.ok)throw Error('servidor');return r.json()}
const b64=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s)};
const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt());
const lame=()=>window.lamejs?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='/voz/lame.js';s.onload=ok;s.onerror=()=>no(Error('red'));document.head.append(s)});
/* Todo termina en MP3 mono: suena igual en iPhone y Android */
async function aMp3(blob){
  await lame();const C=window.AudioContext||window.webkitAudioContext,ctx=new C();let a;
  try{a=await new Promise((ok,no)=>{blob.arrayBuffer().then(x=>{const p=ctx.decodeAudioData(x,ok,no);if(p&&p.catch)p.catch(no)},no)})}catch{throw Error('formato')}finally{ctx.close&&ctx.close()}
  const R=22050,dur=Math.min(a.duration,MAX),n=Math.floor(dur*R);if(dur<1)throw Error('corto');
  const O=window.OfflineAudioContext||window.webkitOfflineAudioContext,o=new O(1,n,R),s=o.createBufferSource();s.buffer=a;s.connect(o.destination);s.start();
  const f=(await o.startRendering()).getChannelData(0);let pk=0;for(const v of f)pk=Math.max(pk,Math.abs(v));if(pk<.004)throw Error('silencio');
  const g=Math.min(8,.9/pk),p=new Int16Array(n);for(let i=0;i<n;i++)p[i]=f[i]*g*32767;
  const e=new lamejs.Mp3Encoder(1,R,48),L=[];for(let i=0;i<n;i+=1152)L.push(new Uint8Array(e.encodeBuffer(p.subarray(i,i+1152))));L.push(new Uint8Array(e.flush()));
  const u=new Uint8Array(L.reduce((t,x)=>t+x.length,0));let k=0;for(const x of L){u.set(x,k);k+=x.length}return{u,seg:Math.max(1,Math.round(dur))}}
const MSG={red:'Sin conexión. Revisa tu internet e inténtalo otra vez.',servidor:'No se pudo guardar. Inténtalo otra vez en un momento.',formato:'No pudimos leer ese audio. Graba el mensaje aquí o prueba con otro.',corto:'Quedó muy corto. Graba al menos un segundo.',silencio:'No se escucha nada. Acércate al micrófono y graba de nuevo.',espera:'Hay muchos mensajes en este momento. Prueba en un rato.',lleno:'No pudimos guardar tu mensaje. Escríbenos por WhatsApp y lo vemos.',largo:'El mensaje es muy largo. Hazlo más corto.',datos:'No se pudo guardar. Graba el mensaje otra vez.',
  mic:'No pudimos usar el micrófono. Dale permiso al navegador, o abre floresyespinas.cl en Safari o Chrome si estás dentro de Instagram.'};
const CSS=`.fv{border:1.5px solid #cfd6b8;border-radius:16px;background:#fff;color:#262e1c;padding:16px;display:grid;gap:12px;font:16px/1.45 Karla,system-ui,sans-serif}.fv p{margin:0}.fv small{font-size:14px;color:#59624c}
.fv button,.fv .fvb{font:700 16px/1.2 Karla,system-ui,sans-serif;min-height:48px;padding:0 20px;border-radius:99px;border:1.5px solid #4d0a16;background:none;color:#4d0a16;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:9px;text-decoration:none}
.fv button.on{background:#4d0a16;color:#fff}.fv button:disabled{opacity:.5;cursor:default}.fv .fvl{border:0;padding:0;min-height:44px;text-decoration:underline;font-weight:400}.fv .fva{display:flex;gap:6px 16px;flex-wrap:wrap;align-items:center}
.fv audio{width:100%}.fv label{display:block;font-weight:700}.fv label input{display:block;box-sizing:border-box;width:100%;min-height:46px;margin-top:4px;padding:9px 13px;border:1.5px solid #aeb893;border-radius:12px;background:#fff;font:16px Karla,system-ui,sans-serif;color:inherit}
.fv .fvg{display:grid;grid-template-columns:1fr 1fr;gap:10px}.fv .fvt{display:flex;align-items:center;gap:12px;font-weight:700;font-variant-numeric:tabular-nums}.fv .fvt i{width:13px;height:13px;border-radius:50%;background:#b3122c;flex:none;transform:scale(calc(1 + var(--v,0)*1.6))}.fv .fvt u{flex:1;height:5px;border-radius:9px;background:#eadfda;overflow:hidden}.fv .fvt u::before{content:'';display:block;height:100%;width:var(--p,0%);background:#4d0a16}
.fv .fve{background:#4d0a16;color:#fff;border-radius:12px;padding:10px 14px}.fv [hidden]{display:none!important}`;
const MIC='<svg width="18" height="20" viewBox="0 0 18 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="6" y="1.500" width="6" height="10.500" rx="3"/><path d="M2 9.500a7 7 0 0 0 14 0M9 16.500v2.500"/></svg>'.replaceAll('.500','.5');
function montar(el,cambio=()=>{}){
  if(!document.getElementById('fv-css')){const s=document.createElement('style');s.id='fv-css';s.textContent=CSS;document.head.append(s)}
  let rec=null,mp3=null,url='',err='',de='',para='',ocupado=false,vivo=0;const q=s=>el.querySelector(s);
  const limpia=()=>{if(url)URL.revokeObjectURL(url);url='';mp3=null};
  const fallo=e=>{err=MSG[e.message]||MSG.servidor;pinta()};
  const estado=()=>{api.pendiente=!!(mp3||rec||ocupado);cambio(mem.get())};
  function pinta(){
    const g=mem.get(),E1=err?`<p class="fve" role="alert">${err}</p>`:'';
    if(rec)el.innerHTML=`<div class="fv"><div class="fvt" id="fvt"><i></i><span id="fvs">0:00</span><u></u><span>1:00</span></div><button type="button" class="on" data-a="fin">Terminar</button></div>`;
    else if(ocupado)el.innerHTML='<div class="fv"><p role="status">Preparando tu mensaje…</p></div>';
    else if(mp3)el.innerHTML=`<div class="fv">${E1}<audio controls src="${url}"></audio><div class="fvg"><label>De<input id="fvde" maxlength="30" value="${E(de)}" placeholder="Tu nombre"></label><label>Para<input id="fvpa" maxlength="30" value="${E(para)}" placeholder="Quien lo recibe"></label></div><div class="fva"><button type="button" class="on" data-a="ok">Usar este mensaje</button><button type="button" class="fvl" data-a="otra">Grabar de nuevo</button></div><small>Al guardarlo aceptas que tengamos tu audio y esos nombres por un año. Lo escucha quien tenga el código de la tarjeta.</small></div>`;
    else if(g)el.innerHTML=`<div class="fv">${E1}<p><b>Tu voz va con el ramo.</b> Ponemos en la tarjeta un código para escucharla.</p><div class="fva"><a class="fvb" target="_blank" rel="noopener" href="/voz/#${g.c}">Escuchar cómo queda</a><button type="button" class="fvl" data-a="quitar">Quitar el mensaje</button></div></div>`;
    else el.innerHTML=`<div class="fv">${E1}<p>Graba hasta un minuto. Quien recibe el regalo escanea la tarjeta y te escucha. Es gratis.</p><div class="fva"><button type="button" class="on" data-a="grabar">${MIC}Grabar mi mensaje</button><button type="button" class="fvl" data-a="subir">Subir un audio</button><input type="file" id="fvf" accept="audio/*,.m4a,.mp3,.ogg,.opus,.wav" hidden></div></div>`;
    if(q('#fvde')){q('#fvde').oninput=e=>de=e.target.value;q('#fvpa').oninput=e=>para=e.target.value;el.querySelectorAll('.fvg input').forEach(i=>i.onkeydown=e=>{if(e.key==='Enter')e.preventDefault()})}
    if(q('#fvf'))q('#fvf').onchange=e=>{const f=e.target.files[0];if(f)procesa(f)};estado()}
  async function procesa(b){ocupado=true;err='';pinta();try{if(b.size>4e7)throw Error('largo');limpia();mp3=await aMp3(b);url=URL.createObjectURL(new Blob([mp3.u],{type:'audio/mpeg'}));ocupado=false;pinta()}catch(e){ocupado=false;mp3=null;fallo(e)}}
  async function graba(){
    err='';let st;try{if(!window.MediaRecorder)throw 0;st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}})}catch{return fallo(Error('mic'))}
    const L=[],m=new MediaRecorder(st),t0=Date.now(),id=++vivo;rec=m;lame().catch(()=>{});
    let an=null,ctx=null;try{const C=window.AudioContext||window.webkitAudioContext;ctx=new C();an=ctx.createAnalyser();an.fftSize=256;ctx.createMediaStreamSource(st).connect(an)}catch{}
    m.ondataavailable=e=>e.data.size&&L.push(e.data);m.onstop=()=>{st.getTracks().forEach(t=>t.stop());ctx&&ctx.close();rec=null;if(el.isConnected)procesa(new Blob(L,{type:m.mimeType||'audio/mp4'}))};
    m.start(1000);pinta();const d=an&&new Uint8Array(an.fftSize);
    const tic=()=>{if(rec!==m||id!==vivo)return;const s=(Date.now()-t0)/1e3;if(!el.isConnected||s>=MAX){m.stop();return}const b=q('#fvt');if(b){let v=0;if(an){an.getByteTimeDomainData(d);for(const x of d)v=Math.max(v,Math.abs(x-128)/128)}b.style.setProperty('--v',v.toFixed(2));b.style.setProperty('--p',s/MAX*100+'%');q('#fvs').textContent=mmss(s)}setTimeout(tic,90)};tic()}
  el.onclick=async e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
    if(a==='grabar'){b.disabled=true;graba()}else if(a==='fin'&&rec)rec.stop();else if(a==='subir')q('#fvf').click();else if(a==='otra'){limpia();err='';pinta()}
    else if(a==='quitar'){const g=mem.get();b.disabled=true;try{if(g)await rpc('voz_borrar',{p_code:g.c,p_key:g.k});mem.set(null);err='';pinta()}catch(x){fallo(x)}}
    else if(a==='ok'){b.disabled=true;b.textContent='Guardando…';try{const r=await rpc('voz_guardar',{p_audio:b64(mp3.u),p_seg:mp3.seg,p_de:de,p_para:para});if(r.error)throw Error(r.error);mem.set(r);limpia();err='';pinta()}catch(x){fallo(x)}}};
  pinta();return api}
const api=window.feVoz={montar,rpc,bytes,E,mmss,pendiente:false,guardado:()=>mem.get(),olvidar:()=>mem.set(null),tarjeta:c=>BASE+'tarjeta.html#'+c,oir:c=>BASE+'#'+c};
})();
