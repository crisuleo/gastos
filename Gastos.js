// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: gray; icon-glyph: sf:wand.and.stars;
// Widget Gastos Nati y Cris
const PRJ="gastos-be8cb",KEY="AIzaSyDBYbyH50uhzOy2QmdMEsaoKtHCb_x67OE",COD="vqjjcymab4t5vqvk";
(async()=>{
 const url=`https://firestore.googleapis.com/v1/projects/${PRJ}/databases/(default)/documents/pareja/${COD}/movs?pageSize=300&key=${KEY}&mask.fieldPaths=monto&mask.fieldPaths=mon&mask.fieldPaths=fecha&mask.fieldPaths=pago&mask.fieldPaths=div&mask.fieldPaths=pct&mask.fieldPaths=tipo`;
 const w=new ListWidget();w.backgroundColor=new Color('#1c1916');w.setPadding(14,14,14,14);
 const add=(t,size,col,bold)=>{const x=w.addText(t);x.textColor=new Color(col);x.font=bold?Font.boldSystemFont(size):Font.systemFont(size);x.minimumScaleFactor=0.6;x.lineLimit=1;return x};
 const val=f=>!f?null:f.doubleValue!==undefined?f.doubleValue:f.integerValue!==undefined?Number(f.integerValue):f.stringValue!==undefined?f.stringValue:null;
 const fm=v=>'$ '+Math.round(v).toLocaleString('es-AR');
 try{
  let docs=[],tok='';
  do{const j=await new Request(url+(tok?'&pageToken='+tok:'')).loadJSON();if(j.error)throw new Error(j.error.message);docs=docs.concat(j.documents||[]);tok=j.nextPageToken||''}while(tok);
  const d=new Date(),mes=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');
  let tot=0,n=0,bal=0;
  for(const doc of docs){const f=doc.fields||{};if((val(f.mon)||'ARS')!=='ARS')continue;const m=val(f.monto)||0,pago=val(f.pago);
   if(val(f.tipo)==='pago'){bal+=pago==='Nati'?m:-m;continue}
   const dv=val(f.div),pc=val(f.pct),s=dv==='N'?1:dv==='C'?0:dv==='P'?(pc==null?50:pc)/100:.5;
   bal+=(pago==='Nati'?m:0)-m*s;
   if((val(f.fecha)||'').startsWith(mes)){tot+=m;n+=m*s}}
  const c=tot-n,pct=v=>tot?Math.round(v/tot*100):0;
  add('Gastos de '+d.toLocaleDateString('es-AR',{month:'long'}),12,'#bdb3a7');
  add(fm(tot),26,'#f6f1ea',true);w.addSpacer(6);
  add('Nati '+fm(n)+' · '+pct(n)+'%',14,'#ff8a66',true);
  add('Cris '+fm(c)+' · '+pct(c)+'%',14,'#8fb0ff',true);w.addSpacer(6);
  add(Math.abs(bal)<1?'Están a mano':bal>0?'Cris le debe '+fm(bal):'Nati le debe '+fm(-bal),12,'#f2b134');
 }catch(e){add('Gastos',14,'#f6f1ea',true);add('No pude conectar',12,'#ff8a66')}
 w.refreshAfterDate=new Date(Date.now()+900000);
 if(config.runsInWidget)Script.setWidget(w);else await w.presentMedium();
 Script.complete();
})();
