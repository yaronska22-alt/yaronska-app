// Dibujo de la imagen para redes (va con redes.js)
function soKey(path,ratio){return path+'@'+ratio.toFixed(2)}
// foto recortada al hueco, con el encuadre que hayas elegido (o el automático)
function soPhoto(x,im,path,dx,dy,dw,dh,rad,idx){
  SO.slots[idx]={dx,dy,dw,dh,path,im,ratio:dw/dh};
  if(!im){x.fillStyle=SO.style==='yf'?'#E8C400':'#1E1B17';x.fillRect(dx,dy,dw,dh);x.fillStyle=SO.style==='yf'?'#000':'#6E6A63';x.font='500 30px Jost,Arial';x.textAlign='center';x.fillText('Sin foto',dx+dw/2,dy+dh/2);x.textAlign='left';return}
  const B=cropBox(im.width,im.height,SOA[soKey(path,dw/dh)]||{x:0.5,y:0.42,z:1},dw/dh);
  x.save();x.beginPath();if(rad&&x.roundRect)x.roundRect(dx,dy,dw,dh,rad);else x.rect(dx,dy,dw,dh);x.clip();x.drawImage(im,B.sx,B.sy,B.cw,B.ch,dx,dy,dw,dh);
  if(document.getElementById('soFace').checked){x.filter='blur(28px)';x.drawImage(im,B.sx,B.sy,B.cw,B.ch*0.2,dx,dy,dw,dh*0.2);x.filter='none';x.fillStyle='rgba(10,9,7,.2)';x.fillRect(dx,dy,dw,dh*0.2)}x.restore()}
function soSpaced(x,t,cx,y,sp){x.letterSpacing=sp+'px';const w=x.measureText(t).width;x.textAlign='center';x.fillText(t,cx+sp/2,y);x.letterSpacing='0px';x.textAlign='left';return w}
function soWrap(x,t,maxW){const words=String(t||'').split(/\s+/).filter(Boolean);const L=[];let cur='';words.forEach(w=>{const n=cur?cur+' '+w:w;if(x.measureText(n).width>maxW&&cur){L.push(cur);cur=w}else cur=n});if(cur)L.push(cur);return L}
function soPaint(){if(!SO)return;const cv=document.getElementById('soCv');if(!cv)return;const IA=SO.img[SO.a]||{},IB=SO.img[SO.b]||{};
  const W=1080,H=SO.fmt==='story'?1920:1350;cv.width=W;cv.height=H;const x=cv.getContext('2d');SO.slots=[];
  const kgOn=document.getElementById('soKg').checked,tOn=document.getElementById('soWk').checked;
  const pa=(IA._p||{})[SO.pose]||'a',pb=(IB._p||{})[SO.pose]||'b';
  if(SO.style==='yf')soPaintYF(x,W,H,IA[SO.pose],IB[SO.pose],pa,pb,kgOn,tOn);else soPaintDark(x,W,H,IA[SO.pose],IB[SO.pose],pa,pb,kgOn,tOn);
  const z=i=>{const s=SO.slots[i];return s&&s.im?((SOA[soKey(s.path,s.ratio)]||{}).z||1):1};const ra=document.getElementById('soZa'),rb=document.getElementById('soZb');if(ra)ra.value=z(0);if(rb)rb.value=z(1);
  document.getElementById('soMsg').textContent=(!IA[SO.pose]||!IB[SO.pose])?'Falta la foto '+SO.pose+' en alguna de las dos revisiones.':`Vista previa · ${SO.fmt==='story'?'historia':'publicación'} ${W}×${H} px`}
// Plantilla Yaronska: fondo amarillo, nombre grande, fotos con marco negro, frase, titular y peso | tiempo
function soPaintYF(x,W,H,ia,ib,pa,pb,kgOn,tOn){const st=SO.fmt==='story';const Y='#FFD60A',K='#000';
  x.fillStyle=Y;x.fillRect(0,0,W,H);x.fillStyle=K;x.textBaseline='alphabetic';
  const top=st?150:0,phH=st?1000:742;
  // nombre con rayas a los lados
  const nom=soT('nom');x.font='500 150px Jost,Arial';const nw=x.measureText(nom).width;x.textAlign='center';x.fillText(nom,W/2,top+130);x.textAlign='left';
  x.lineWidth=4;x.strokeStyle=K;const ly=top+90;x.beginPath();x.moveTo(192,ly);x.lineTo(Math.max(200,W/2-nw/2-22),ly);x.moveTo(Math.min(W-200,W/2+nw/2+22),ly);x.lineTo(W-192,ly);x.stroke();
  // línea negra (edad, trabajo)
  const sub=soT('sub');let y=top+155;if(sub){x.font='400 36px Jost,Arial';x.letterSpacing='1px';const sw=Math.max(610,x.measureText(sub).width+80);x.letterSpacing='0px';x.fillRect((W-sw)/2,y,sw,47);x.fillStyle=Y;soSpaced(x,sub,W/2,y+36,1);x.fillStyle=K}
  // fotos
  y=top+212;const pw=st?470:380,gap=14,px=(W-pw*2-gap)/2,lab=64;
  [[ia,pa,px,'ANTES'],[ib,pb,px+pw+gap,'DESPUÉS']].forEach(([im,p,dx,t],i)=>{x.fillStyle=K;x.fillRect(dx-4,y-4,pw+8,phH+lab+8);soPhoto(x,im,p,dx,y,pw,phH,0,i);x.fillStyle=K;x.fillRect(dx-4,y+phH,pw+8,lab+4);x.fillStyle=Y;x.font='400 30px Jost,Arial';soSpaced(x,t,dx+pw/2,y+phH+44,3)});
  y+=phH+lab+48;
  // frase (2 líneas como mucho)
  const fr=soT('frase');if(fr){x.fillStyle=K;x.font='400 36px Jost,Arial';x.letterSpacing='2px';const L=soWrap(x,fr,800).slice(0,st?3:2);x.letterSpacing='0px';L.forEach((l,i)=>soSpaced(x,l,W/2,y+i*47,2));y+=L.length*47}
  // titular en barra negra
  const tit=soT('tit');if(tit){x.font='400 38px Jost,Arial';x.letterSpacing='2px';const tw=Math.min(W-60,x.measureText(tit).width+40);x.letterSpacing='0px';x.fillStyle=K;x.fillRect((W-tw)/2,y-4,tw,57);x.fillStyle=Y;soSpaced(x,tit,W/2,y+38,2);y+=57}
  // peso | tiempo
  const parts=[kgOn?soT('kgT'):'',tOn?soT('tT'):''].filter(Boolean);
  if(parts.length){y+=24;x.font='900 80px Jost,Arial';const ws=parts.map(p=>x.measureText(p).width);const tot=ws.reduce((a,b)=>a+b,0)+(parts.length>1?60:0);const bw=Math.max(588,tot+90),bx=(W-bw)/2,bh=102;
    x.lineWidth=3;x.strokeStyle=K;x.strokeRect(bx,y,bw,bh);x.fillStyle=K;let cx=(W-tot)/2;
    parts.forEach((p,i)=>{x.fillText(p,cx,y+82);cx+=ws[i];if(i<parts.length-1){x.fillRect(cx+28,y+18,4,70);cx+=60}})}}
// Estilo oscuro (el de antes)
function soPaintDark(x,W,H,ia,ib,pa,pb,kgOn,tOn){const st=SO.fmt==='story';const D='Jost,Arial';
  x.fillStyle='#0A0907';x.fillRect(0,0,W,H);const top=st?150:90;x.textBaseline='alphabetic';
  x.font=`800 44px ${D}`;const w1=x.measureText('YARONSKA').width,w2=x.measureText('_FIT').width;x.fillStyle='#fff';x.fillText('YARONSKA',(W-w1-w2)/2,top);x.fillStyle='#FFD60A';x.fillText('_FIT',(W-w1-w2)/2+w1,top);
  x.font=`800 30px ${D}`;x.fillStyle='#A8A49C';x.textAlign='center';x.fillText(document.getElementById('soName').checked?(CLIENT.name||'').toUpperCase():'TRANSFORMACIÓN REAL',W/2,top+52);x.textAlign='left';
  const pad=40,gap=20,py=top+90,ph=H-py-(st?380:300),pw=(W-pad*2-gap)/2;
  soPhoto(x,ia,pa,pad,py,pw,ph,24,0);soPhoto(x,ib,pb,pad+pw+gap,py,pw,ph,24,1);
  const lab=(t,cx,col)=>{x.font=`800 30px ${D}`;const tw=x.measureText(t).width+40;x.fillStyle=col;x.beginPath();const lx=cx-tw/2,ly=py+ph-70;x.roundRect?x.roundRect(lx,ly,tw,50,25):x.rect(lx,ly,tw,50);x.fill();x.fillStyle='#0A0907';x.textAlign='center';x.fillText(t,cx,ly+36);x.textAlign='left'};
  lab('ANTES',pad+pw/2,'#ffffff');lab('DESPUÉS',pad+pw+gap+pw/2,'#FFD60A');
  const facts=[];const kg=soT('kgT');if(kgOn&&kg)facts.push([kg,'PESO']);if(tOn)facts.push([soT('tT'),'TIEMPO']);
  const fy=py+ph+(st?120:95);if(facts.length){const cw=W/facts.length;facts.forEach(([v,l],i)=>{const cx=cw*i+cw/2;x.textAlign='center';x.font=`800 76px ${D}`;x.fillStyle='#FFD60A';x.fillText(v,cx,fy);x.font=`700 24px ${D}`;x.fillStyle='#A8A49C';x.fillText(l,cx,fy+40)});x.textAlign='left'}
  x.fillStyle='#FFD60A';x.fillRect(0,H-12,W,12);x.textAlign='center';x.font=`700 28px ${D}`;x.fillStyle='#fff';x.fillText('@Yaronska_Fit · Método Anti-Esfuerzo',W/2,H-(st?110:50));x.textAlign='left'}
// ---- mover y acercar cada foto
function soAdj(s){const k=soKey(s.path,s.ratio);SOA[k]=Object.assign({x:0.5,y:0.42,z:1},SOA[k]);return SOA[k]}
function soFix(s){const a=SOA[soKey(s.path,s.ratio)];const B=cropBox(s.im.width,s.im.height,a,s.ratio);a.x=(B.sx+B.cw/2)/s.im.width;a.y=(B.sy+B.ch/2)/s.im.height}
function soZoom(i,v){const s=SO&&SO.slots[i];if(!s||!s.im)return;soAdj(s).z=+v;soFix(s);soPaint();soaSave()}
function soAdjReset(){(SO.slots||[]).forEach(s=>{if(s)delete SOA[soKey(s.path,s.ratio)]});soaSave();soPaint()}
function soDrag(){const cv=document.getElementById('soCv');let d=null;
  const at=e=>{const r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)*cv.width/r.width,y:(e.clientY-r.top)*cv.height/r.height,k:cv.width/r.width}};
  cv.onpointerdown=e=>{const p=at(e);const i=SO.slots.findIndex(s=>s&&s.im&&p.x>=s.dx&&p.x<=s.dx+s.dw&&p.y>=s.dy&&p.y<=s.dy+s.dh);if(i<0)return;cv.setPointerCapture(e.pointerId);const s=SO.slots[i];d={s,cx:e.clientX,cy:e.clientY,a0:Object.assign({},soAdj(s)),k:p.k};e.preventDefault()};
  cv.onpointermove=e=>{if(!d)return;const s=d.s,w=s.im.width,h=s.im.height;const B=cropBox(w,h,d.a0,s.ratio);const f=B.cw/s.dw*d.k;
    SOA[soKey(s.path,s.ratio)]=Object.assign({},d.a0,{x:(d.a0.x*w-(e.clientX-d.cx)*f)/w,y:(d.a0.y*h-(e.clientY-d.cy)*f)/h});soFix(s);soPaint()};
  cv.onpointerup=cv.onpointercancel=()=>{if(d){d=null;soaSave()}};
  cv.onwheel=e=>{const p=at(e);const i=SO.slots.findIndex(s=>s&&s.im&&p.x>=s.dx&&p.x<=s.dx+s.dw&&p.y>=s.dy&&p.y<=s.dy+s.dh);if(i<0)return;e.preventDefault();const a=soAdj(SO.slots[i]);a.z=Math.min(3,Math.max(1,a.z*(e.deltaY<0?1.06:1/1.06)));soFix(SO.slots[i]);soPaint();soaSave()}}
function soBlob(){return new Promise(r=>document.getElementById('soCv').toBlob(r,'image/jpeg',0.92))}
const soName=()=>`antes-despues-${(CLIENT.first||'cliente').toLowerCase()}-${SO.b}-${SO.fmt==='story'?'historia':'post'}.jpg`;
async function soSave(){if(!document.getElementById('soOk').checked){toast('Marca que tienes su permiso');return}const b=await soBlob();const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=soName();document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000)}
async function soShare(){const b=await soBlob();const f=new File([b],soName(),{type:'image/jpeg'});try{if(navigator.canShare&&navigator.canShare({files:[f]}))await navigator.share({files:[f],title:'Antes y después'});else soSave()}catch(e){}}
