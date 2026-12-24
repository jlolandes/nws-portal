// Conexión y reglas del Club Flores & Espinas (la clave es pública: la base solo responde a las funciones permitidas)
const API='https://rzkduefpibyxonlfpwoq.supabase.co',KEY='sb_publishable_Usf9pnvyvSXy1PF6ZRHD0Q_E_L86Coz';
const $=i=>document.getElementById(i),E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],TIPO=['Cumpleaños','Aniversario','Otra fecha'];
const place=n=>n?(n-1)%10+1:0,promo=n=>{const p=place(n);return p===5?5:p===1&&n>1?10:0};
const clp=n=>'$'+Math.round(n).toLocaleString('es-CL');
const mem={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch{}}};
async function rpc(f,b={},tok){
  let r;try{r=await fetch(API+'/rest/v1/rpc/'+f,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json',...(tok?{Authorization:'Bearer '+tok}:{})},body:JSON.stringify(b)})}catch{throw Error('red')}
  const t=await r.text();let j=null;try{j=t?JSON.parse(t):null}catch{}
  if(!r.ok)throw Error(r.status===401||r.status===403?'permiso':'servidor');return j}
let tt;const toast=t=>{$('toast').textContent=t;$('toast').hidden=false;clearTimeout(tt);tt=setTimeout(()=>$('toast').hidden=true,4200)};
const falla=e=>e.message==='red'?'Sin conexión. Revisa tu internet e inténtalo otra vez.':'No se pudo completar. Inténtalo otra vez en un momento.';
const busy=async(b,f)=>{if(b.disabled)return;b.disabled=true;try{await f()}catch(e){toast(falla(e))}finally{if(b.isConnected)b.disabled=false}};
