// ================= IMAGEN ANTES / DESPUÉS PARA REDES =================
// Dos estilos: «Yaronska» (fondo amarillo, la plantilla de Yaron) y «Oscuro» (el de antes).
// Dos formatos: historia 9:16 y publicación 4:5. Cada foto se puede mover (arrastrando en la vista previa) y acercar.
let SO=null;
const SOA_K='ys-crop-so';let SOA={};try{SOA=JSON.parse(localStorage.getItem(SOA_K)||'{}')}catch(e){}
const soaSave=()=>{try{localStorage.setItem(SOA_K,JSON.stringify(SOA))}catch(e){}};
const SO_TXT=[['nom','Nombre','Carlos'],['sub','Línea negra de arriba','EDAD: 54 AÑOS, COMERCIAL'],['frase','Cómo se sentía antes (sus palabras)','Sentía que con un trabajo tan sedentario y sin tiempo sería incapaz de conseguirlo'],['tit','Titular (barra negra)','Eliminó la panza y ahora presume de tableta'],['kgT','Peso','-13 KG'],['tT','Tiempo','4 MESES']];
function soWeeks(){return Math.max(1,Math.round((new Date(SO.b)-new Date(SO.a))/6048e5))}
function soDef(k){const A=S.checkins.find(c=>c.date===SO.a),B=S.checkins.find(c=>c.date===SO.b);
  if(k==='nom')return CLIENT.first||'';
  if(k==='sub'){const e=typeof ageOf==='function'?ageOf(FICHA.nac):null;const t=String(FICHA.trabajo||'').trim();return [e?`EDAD: ${e} AÑOS`:'',t.toUpperCase()].filter(Boolean).join(', ')}
  if(k==='kgT'){if(!(A&&B&&A.peso&&B.peso))return '';const d=B.peso-A.peso;return (d>0?'+':'-')+' '+nf(Math.abs(d),Math.abs(d)%1?1:0)+' KG'}
  if(k==='tT'){const w=soWeeks();return w<9?`${w} SEMANA${w>1?'S':''}`:`${Math.round(w/4.345)} MESES`}
  return ''}
// texto: si lo has escrito tú se guarda en su ficha; si no, se calcula
function soT(k){const t=(FICHA.redesTxt||{})[k];return t!=null&&t!==''?t:soDef(k)}
function soSetT(k,v){FICHA.redesTxt=Object.assign({},FICHA.redesTxt||{},{[k]:v});clearTimeout(soSetT.t);soSetT.t=setTimeout(save,600);soPaint()}
function soChip(grp,k,l,on){return `<button type="button" class="chip ${on?'on':''}" data-k="${k}" onclick="soPick('${grp}','${k}')">${l}</button>`}
function soPick(grp,k){SO[grp]=k;document.querySelectorAll('#so_'+grp+' .chip').forEach(c=>c.classList.toggle('on',c.dataset.k===k));if(grp==='style')soForm();soPaint()}
function soForm(){const yf=SO.style==='yf';const el=document.getElementById('soTxt');if(el)el.hidden=!yf;const n=document.getElementById('soNameRow');if(n)n.hidden=yf}
function openSocial(){const pcs=rpPhotoCks();if(pcs.length<2){toast('Hacen falta al menos 2 revisiones con fotos');return}
  SO={a:pcs[0].date,b:pcs[pcs.length-1].date,pose:'frontal',fmt:'story',style:'yf',img:{},slots:[]};
  const opt=v=>pcs.map(c=>`<option value="${c.date}" ${c.date===v?'selected':''}>${new Date(c.date+'T12:00').toLocaleDateString('es-ES',{day:'numeric',month:'short',year:'numeric'})}${c.peso?' · '+nf(c.peso)+' kg':''}</option>`).join('');
  const sw=(id,l,on)=>`<label class="prow"><span>${l}</span><input class="sw" type="checkbox" id="${id}" ${on?'checked':''} onchange="soPaint()"></label>`;
  const sh=document.getElementById('sheet');
  sh.innerHTML=`<div class="sheet-in sosheet" role="dialog" aria-label="Imagen para redes"><div class="sheet-b"><div class="row" style="justify-content:space-between"><h2>📲 Antes / después para redes</h2><button class="btn ghost sm" type="button" onclick="closeSheet()">Cerrar</button></div>
    <div class="sogrid"><div class="soform">
      <div class="field"><label>Estilo</label><div class="chips" id="so_style">${soChip('style','yf','🟨 Yaronska (amarillo)',1)}${soChip('style','dark','⬛ Oscuro',0)}</div></div>
      <div class="field"><label>Formato</label><div class="chips" id="so_fmt">${soChip('fmt','story','Historia 9:16',1)}${soChip('fmt','post','Publicación 4:5',0)}</div></div>
      <div class="fgrid"><div class="field"><label for="soA">Antes</label><select id="soA" onchange="soDraw(1)">${opt(SO.a)}</select></div><div class="field"><label for="soB">Después</label><select id="soB" onchange="soDraw(1)">${opt(SO.b)}</select></div></div>
      <div class="field"><label>Foto</label><div class="chips" id="so_pose">${soChip('pose','frontal','Frontal',1)}${soChip('pose','lateral','Lateral',0)}${soChip('pose','espalda','Espalda',0)}</div></div>
      <div id="soTxt" class="sotxt"><p class="small muted" style="margin:0">Textos de la imagen. Lo que dejes vacío se calcula solo (peso, tiempo, edad). Usa sus palabras: no te inventes nada.</p>${SO_TXT.map(([k,l,ph])=>`<div class="field"><label for="soT_${k}">${l}</label>${k==='frase'?`<textarea id="soT_${k}" rows="2"`:`<input id="soT_${k}"`} placeholder="${esc(soDef(k)||'Ej: '+ph)}" oninput="soSetT('${k}',this.value)">${k==='frase'?esc((FICHA.redesTxt||{})[k]||'')+'</textarea>':''}</div>`).join('')}</div>
      ${sw('soKg','Mostrar el cambio de peso',true)}${sw('soWk','Mostrar el tiempo',true)}<div id="soNameRow">${sw('soName','Mostrar su nombre',false)}</div>${sw('soFace','Tapar la cara (difumina la parte de arriba)',false)}
      <label class="prow" style="border-color:var(--y)"><span>Tengo su permiso por escrito para publicarlo<small>Sin su consentimiento expreso no se puede publicar</small></span><input class="sw" type="checkbox" id="soOk" ${FICHA.redesOk?'checked':''} onchange="FICHA.redesOk=this.checked;save();soBtns()"></label>
      <div class="row"><button class="btn" type="button" id="soDl" onclick="soSave()">⬇️ Descargar imagen</button><button class="btn ghost" type="button" id="soSh" onclick="soShare()" ${navigator.canShare?'':'hidden'}>Compartir</button></div>
    </div><div class="soprev"><canvas id="soCv"></canvas><small class="muted" id="soMsg">Cargando fotos…</small>
      <div class="soadj"><b>Ajustar fotos</b><small class="muted">Arrastra cada foto en la vista previa para moverla. Con la barra la acercas.</small>
      <label>Antes <input type="range" id="soZa" min="1" max="3" step="0.02" value="1" oninput="soZoom(0,this.value)"></label><label>Después <input type="range" id="soZb" min="1" max="3" step="0.02" value="1" oninput="soZoom(1,this.value)"></label>
      <button class="btn ghost sm" type="button" onclick="soAdjReset()">↺ Encuadre automático</button></div></div></div></div></div>`;
  SO_TXT.forEach(([k])=>{if(k==='frase')return;const i=document.getElementById('soT_'+k);if(i)i.value=(FICHA.redesTxt||{})[k]||''});
  sh.hidden=false;sh.onclick=e=>{if(e.target===sh)closeSheet()};soForm();soBtns();soDrag();soDraw(1)}
function soBtns(){const ok=document.getElementById('soOk').checked;['soDl','soSh'].forEach(id=>{const b=document.getElementById(id);if(b)b.disabled=!ok})}
async function soLoad(date){if(SO.img[date])return SO.img[date];const c=S.checkins.find(x=>x.date===date);const P=await rpPhotos(c);const out={_p:P._p||{}};
  await Promise.all(Object.entries(P).filter(([k])=>k[0]!=='_').map(([k,src])=>new Promise(r=>{const im=new Image();im.onload=()=>{out[k]=im;r()};im.onerror=r;im.src=src})));SO.img[date]=out;return out}
async function soDraw(reload){if(!SO)return;const g=id=>document.getElementById(id);SO.a=g('soA').value;SO.b=g('soB').value;
  if(reload)g('soMsg').textContent='Cargando fotos…';
  try{await Promise.all(['400 40px Jost','500 40px Jost','800 40px Jost','900 40px Jost'].map(f=>document.fonts.load(f)))}catch(e){}
  await Promise.all([soLoad(SO.a),soLoad(SO.b)]);
  // placeholders de los campos que dependen de las fechas
  SO_TXT.forEach(([k])=>{const i=g('soT_'+k);if(i&&soDef(k))i.placeholder=soDef(k)});
  soPaint()}
