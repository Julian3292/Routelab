const $=s=>document.querySelector(s),F=(n,d=2)=>(+n).toFixed(d).replace('.',','),
T=m=>{m=Math.round(m);return Math.floor(m/60)+':'+String(m%60).padStart(2,'0')+' h'},
sleep=ms=>new Promise(r=>setTimeout(r,ms)),msg=t=>{$('#msg').textContent=t;const n=$('#nto');n.textContent=t;n.hidden=!t},
Y27=Date.now()>=Date.UTC(2027,0,1),VG=Y27?[9.8,13]:[9.6,12.8],RT={FR:.1,ES:.1,PT:.09,HR:.08},FREE=['DE','NL','LU'],VGN=['SI','CZ','SK','HU','BG','RO','LI'],
FL={IT:'🇮🇹',AT:'🇦🇹',DE:'🇩🇪','?':'🌍'},
NM={IT:'Autobahn Italien (ca. 0,076 € pro km)',A13:'A13 Brenner mit Europabrücke',VG:'Autobahn Österreich (Vignette)',DE:'Autobahn Deutschland',XX:'Weitere Länder (nicht erfasst)'},
G={AT:[[9.55,47.5],[9.53,47.05],[10.1,46.85],[10.5,46.85],[11.1,46.93],[11.505,46.998],[12.2,47.08],[12.4,46.74],[12.95,46.6],[13.7,46.52],[14.55,46.4],[15,46.65],[15.55,46.65],[16.1,46.85],[16.5,47],[16.5,47.7],[17.1,48],[16.9,48.6],[15,48.99],[14,48.6],[13.5,48.55],[13.45,48.45],[12.95,47.95],[13,47.8],[12.9,47.62],[12.47,47.66],[12.18,47.6],[11.7,47.55],[11.26,47.41],[10.75,47.55],[10.2,47.3],[9.7,47.55]],
IT:[[6.6,44.1],[6.6,45.1],[7.1,45.9],[7.9,45.9],[8.4,46.45],[8.85,46],[9.3,46.5],[10.1,46.25],[10.5,46.85],[11.1,46.93],[11.505,46.998],[12.2,47.08],[12.4,46.74],[12.95,46.6],[13.7,46.52],[13.65,45.8],[13.9,45.6],[12.4,44.2],[12.5,42],[9.8,42],[9.8,44.2],[8.5,44.4],[7.5,43.8],[6.9,44.4]],
DE:[[6,51],[6.4,50.3],[6.4,49.8],[6.1,49.5],[7,49.1],[8.2,48.9],[7.6,48],[7.55,47.58],[8.6,47.65],[9.7,47.55],[10.2,47.3],[10.75,47.55],[11.26,47.41],[11.7,47.55],[12.18,47.6],[12.47,47.66],[12.9,47.62],[13,47.8],[12.95,47.95],[13.45,48.45],[13.8,48.75],[12.8,49.3],[12.4,50.2],[13.5,50.7],[14.7,50.9],[14.7,52],[14.3,52.8],[14.2,53.9],[11,54.4],[9.9,54.8],[8.6,54.9],[8.4,53.6],[7.2,53.3],[7.2,52.2],[6.8,52],[6,51.8]]};
let P=[null,null],MK=[null,null],base,cur,C=[],off={},WX=[],GR=[],cons=6.5,price=1.65,K=.0016,vg=0,iv=120;
const inP=(la,lo,g)=>{let c=0;for(let i=0,j=g.length-1;i<g.length;j=i++){const[xi,yi]=g[i],[xj,yj]=g[j];if((yi>la)!=(yj>la)&&lo<(xj-xi)*(la-yi)/(yj-yi)+xi)c^=1}return c},
CC=p=>inP(p[0],p[1],G.AT)?'AT':inP(p[0],p[1],G.IT)?'IT':inP(p[0],p[1],G.DE)?'DE':'?',
hav=(a,b)=>{const r=Math.PI/180;return 6371*Math.hypot((b[1]-a[1])*r*Math.cos((a[0]+b[0])*r/2),(b[0]-a[0])*r)},
a13=p=>p[0]>46.99&&p[0]<47.215&&p[1]>11.36&&p[1]<11.53,
W=c=>c<1?'klar':c<4?'wolkig':c<50?'Nebel':c<60?'Niesel':c<70?'Regen':c<80?'Schnee':c<90?'Schauer':'Gewitter';
function dec(s){let i=0,la=0,lo=0;const o=[];while(i<s.length){let b,sh=0,r=0;do{b=s.charCodeAt(i++)-63;r|=(b&31)<<sh;sh+=5}while(b>=32);la+=r&1?~(r>>1):r>>1;sh=0;r=0;do{b=s.charCodeAt(i++)-63;r|=(b&31)<<sh;sh+=5}while(b>=32);lo+=r&1?~(r>>1):r>>1;o.push([la/1e6,lo/1e6])}return o}
async function V(x,f){f=f||P[0];const b={locations:[{lat:f[0],lon:f[1]},{lat:P[1][0],lon:P[1][1]}],costing:'auto',units:'kilometers',language:'de-DE',directions_options:{units:'kilometers',language:'de-DE'}};
 if(x.length)b.exclude_locations=x.map(p=>({lat:+p[0].toFixed(5),lon:+p[1].toFixed(5)}));
 const j=await(await fetch('https://valhalla1.openstreetmap.de/route?json='+encodeURIComponent(JSON.stringify(b)))).json();
 if(!j.trip)throw new Error(j.error||'keine Route gefunden');
 const l=j.trip.legs[0];return{pts:dec(l.shape),man:l.maneuvers,km:j.trip.summary.length,min:j.trip.summary.time/60}}
const cn=c=>{try{return new Intl.DisplayNames(['de'],{type:'region'}).of(c)}catch(e){return c}},
fl=c=>/^[A-Z]{2}$/.test(c)?`<img class="fg" alt="${c}" src="https://flagcdn.com/${c.toLowerCase()}.svg" onerror="this.outerHTML='${c}'">`:'🌍',
nm=u=>u.k=='A13'?'A13 Brenner mit Europabrücke':u.k=='VG'?'Autobahn Österreich (Vignette)':(u.ty=='F'?'Fähre':u.ty=='T'?'Mautstraße ohne Autobahn':'Autobahn')+' '+(u.cc=='?'?(base&&base.busy?'(Land wird erkannt …)':'(Land nicht erkannt)'):cn(u.cc)),
CCH={};
function an(r){const U={};let hw=0;
 r.man.forEach((m,mi)=>{const f=m.ferry,t=m.toll&&!m.highway&&!((r.man[mi-1]&&r.man[mi-1].highway)||(r.man[mi+1]&&r.man[mi+1].highway));if(!(m.highway||m.toll||f))return;
  for(let j=m.begin_shape_index;j<m.end_shape_index;j++){const a=r.pts[j],d=hav(a,r.pts[j+1]),c=CC(a),cell=c=='?'?'?'+Math.floor(a[0]*2)+'_'+Math.floor(a[1]*2):c,
   k=f?'F:'+cell:t?'T:'+cell:c=='AT'?(a13(a)?'A13':'VG'):c=='IT'?'IT':'H:'+cell,
   u=U[k]||(U[k]={k,cc:c,ty:f?'F':t?'T':'H',km:0,tk:0,idx:[],b:[90,-90,180,-180]}),b=u.b;
   u.km+=d;if(m.toll)u.tk+=d;u.idx.push(j);b[0]=Math.min(b[0],a[0]);b[1]=Math.max(b[1],a[0]);b[2]=Math.min(b[2],a[1]);b[3]=Math.max(b[3],a[1]);if(m.highway)hw+=d}});
 r.U=U;r.hw=hw;return r}
async function cc1(p){const k=p[0].toFixed(1)+','+p[1].toFixed(1);if(CCH[k])return CCH[k];await sleep(1100);
 try{const j=await(await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&zoom=3&lat=${p[0]}&lon=${p[1]}`)).json();return CCH[k]=((j.address&&j.address.country_code)||'?').toUpperCase()}catch(e){return '?'}}
async function fixC(r){const N={},put=(u,k,c,f)=>{const t=N[k]||(N[k]={...u,k,cc:c,km:0,tk:0,idx:[]}),s=f.length/u.idx.length;t.km+=u.km*s;t.tk+=u.tk*s;t.idx.push(...f)};
 for(const k in r.U){const u=r.U[k];if(u.cc!='?'){put(u,k,u.cc,u.idx);continue}
  const c1=await cc1(r.pts[u.idx[0]]),c2=u.km>25?await cc1(r.pts[u.idx[u.idx.length-1]]):c1,h=u.idx.length>>1;
  c1==c2?put(u,u.ty+':'+c1,c1,u.idx):(put(u,u.ty+':'+c1,c1,u.idx.slice(0,h)),put(u,u.ty+':'+c2,c2,u.idx.slice(h)))}
 for(const k in N)if(N[k].km<.25)delete N[k];r.U=N;return r}
function pr(u,r){const k=u.k,cc=u.cc,km=u.tk||u.km;
 if(u.ty=='F')return{p:null,c:'unk',w:'Fähre, Preis nicht hinterlegt'};
 if(k=='A13')return{p:12.5,c:Y27?'est':'ok',w:Y27?'Streckenmaut Pkw, Tarif 2026 (2027 evtl. höher)':'Streckenmaut Pkw, Tarif 2026'};
 if(k=='VG')return{p:vg?0:r.min>600?VG[1]:VG[0],c:'ok',w:vg?'Vignette vorhanden':r.min>600?'10-Tages-Vignette':'1-Tages-Vignette'};
 if(u.ty=='T')return{p:null,c:'unk',w:'mautpflichtige Straße (Pass, Tunnel oder Brücke), Preis nicht hinterlegt'};
 if(cc=='IT'){const a=u.b[0]>45.95&&u.b[2]>10.9&&u.b[3]<11.6;return{p:km*.07592,c:a&&!Y27?'ok':'est',w:a?(Y27?'A22 Klasse A 0,0759 € pro km, Tarif 2026 (2027 evtl. höher)':'A22 Klasse A 0,0759 € pro km'):'Schätzwert: A22-Satz auf andere Autobahnen übertragen'}}
 if(RT[cc])return{p:km*RT[cc],c:'est',w:`Schätzwert Ø ${F(RT[cc])} € pro km, echter Preis kann abweichen`};
 if(cc=='CH')return{p:43,c:'est',w:'Jahresvignette 40 CHF, ca. 43 €'};
 if(FREE.includes(cc)&&!u.tk)return{p:0,c:'free',w:'keine Pkw-Maut'};
 if(VGN.includes(cc))return{p:null,c:'unk',w:'Vignettenpflicht, Preis nicht hinterlegt'};
 return{p:null,c:'unk',w:cc=='?'?'Land nicht erkannt, Preis unbekannt':'Autobahn oder Maut, Preis nicht hinterlegt'}}
async function el(r){if(r.up!=null)return;r.up=0;r.top=0;const n=Math.min(100,r.pts.length),s=[...Array(n)].map((_,i)=>r.pts[Math.round(i*(r.pts.length-1)/Math.max(1,n-1))]);
 try{const j=await(await fetch('https://api.open-meteo.com/v1/elevation?latitude='+s.map(p=>p[0].toFixed(4))+'&longitude='+s.map(p=>p[1].toFixed(4)))).json(),e=j.elevation;
  for(let i=1;i<e.length;i++)r.up+=Math.max(0,e[i]-e[i-1]);r.top=Math.max(...e)}catch(x){}}
function cost(r){const p={};let toll=0,est=0,unk=0;
 for(const k in r.U){const x=pr(r.U[k],r);p[k]=x;if(x.p!=null)toll+=x.p;if(x.c=='est')est++;if(x.c=='unk')unk++}
 const l=(r.hw*1.1+(r.km-r.hw)*.95)*cons/100+(r.up||0)*K,fc=l*price;return{p,toll,est,unk,l,fc,tot:toll+fc,cmp:toll+fc+unk*15}}
function ex(o){const pts=[],ks=Object.keys(o).filter(k=>base.U[k]),cap=Math.floor(48/Math.max(1,ks.length));
 ks.forEach(k=>{const u=base.U[k],n=Math.min(cap,Math.max(2,Math.ceil(u.km/1.5))),st=Math.max(1,Math.floor(u.idx.length/n));for(let i=0;i<u.idx.length;i+=st)pts.push(base.pts[u.idx[i]])});return pts}
const LS={get:k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let pref=LS.get('rl_pref')||{},ST=LS.get('rl_set')||{},rad=ST.rad||5,CATS=ST.cats||{natur:1,burg:1,kultur:1,frei:1,berg:0},tab=0,sh=1,PL=[],BR=[],POI=[],poiR=0,LD=0,MB=[],MPO=[],rq=0;
if(ST.cons)cons=ST.cons;if(ST.price)price=ST.price;if(ST.K)K=ST.K;if(ST.vg)vg=1;if(ST.iv)iv=ST.iv;
$('#cs').value=cons;$('#pr').value=price;$('#fx').value=ST.fx||'d';$('#vg').checked=!!vg;$('#fiv').value=iv;$('#rad').value=rad;$('#radv').textContent=rad+' km';
const save=()=>LS.set('rl_set',{cons,price,K,fx:$('#fx').value,vg,iv,rad,cats:CATS}),
WI=c=>c<1?'☀️':c<4?'⛅':c<50?'🌫️':c<60?'🌦️':c<70?'🌧️':c<80?'❄️':c<90?'🌦️':'⛈️',
cum=r=>{if(!r.cum){const a=[0];for(let i=1;i<r.pts.length;i++)a.push(a[i-1]+hav(r.pts[i-1],r.pts[i]));r.cum=a}return r.cum},
nr=(r,p)=>{let b=0,bd=1e9;for(let i=0;i<r.pts.length;i+=2){const d=hav(p,r.pts[i]);if(d<bd){bd=d;b=i}}return[b,bd]},
simp=(a,n)=>{const s=Math.max(1,Math.floor(a.length/n));return a.filter((_,i)=>i%s==0||i==a.length-1)},
poly=(a,n)=>simp(a,n).map(p=>p[0].toFixed(4)+','+p[1].toFixed(4)).join(','),
hm=t=>new Date(t).toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'}),
OVS=['https://overpass-api.de/api/interpreter','https://overpass.kumi.systems/api/interpreter'],
tl=u=>u.k=='A13'?'A13 Brenner (Europabrücke)':u.k=='VG'?'Autobahn mit Vignette':u.ty=='F'?'Fähre':u.ty=='T'?'Mautstraße (Pass, Tunnel, Brücke)':'Autobahn',
near=p=>{let b=null,bs=1e9;for(const c of PL){const d=hav(p,[c.lat,c.lon]),s=d-c.rk*1.5;if(d<6&&s<bs){bs=s;b=c}}return b&&b.n};
async function opass(q){for(const u of OVS){try{const j=await(await fetch(u+'?data='+encodeURIComponent(q))).json();if(j.elements)return j.elements}catch(e){}}return[]}
const DARK=matchMedia('(prefers-color-scheme: dark)').matches,EMPTY={type:'FeatureCollection',features:[]},
RS={version:8,sources:{o:{type:'raster',tiles:['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],tileSize:256,attribution:'© OpenStreetMap'}},layers:[{id:'o',type:'raster',source:'o'}]},
map=new maplibregl.Map({container:'map',style:'https://tiles.openfreemap.org/styles/'+(DARK?'dark':'liberty'),center:[11.4,46.5],zoom:6.5,maxPitch:75,attributionControl:{compact:true}}),
NV={on:0,follow:1,mute:0,sp:{}};
let fb=0;map.on('error',()=>{if(!fb&&!map.isStyleLoaded()){fb=1;map.setStyle(RS)}});
function lay(){if(map.getSource('rt'))return;map.addSource('rt',{type:'geojson',data:EMPTY});
 map.addLayer({id:'rtc',type:'line',source:'rt',layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':DARK?'#0b1220':'#ffffff','line-width':12}});
 map.addLayer({id:'rtl',type:'line',source:'rt',layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':['case',['get','h'],'#2f6df6','#f5a300'],'line-width':7}});
 if(cur)setRoute(cur)}
map.on('style.load',lay);
function setRoute(r){const s=map.getSource('rt');if(!s)return;s.setData({type:'FeatureCollection',features:r.man.map(m=>({type:'Feature',properties:{h:!!(m.highway||m.toll)},geometry:{type:'LineString',coordinates:r.pts.slice(m.begin_shape_index,m.end_shape_index+1).map(p=>[p[1],p[0]])}}))})}
const pinEl=i=>{const d=document.createElement('div');d.className='pin '+(i?'e':'s');return d},rmPop=()=>document.querySelectorAll('.maplibregl-popup').forEach(x=>x.remove());
map.on('click',e=>{if(NV.on)return;const{lat,lng}=e.lngLat;rmPop();new maplibregl.Popup({closeButton:false,offset:8}).setLngLat(e.lngLat).setHTML(`<div class="pp"><button onclick="setP(0,${lat},${lng})">Start hier</button><button onclick="setP(1,${lat},${lng})">Ziel hier</button></div>`).addTo(map)});
map.on('dragstart',()=>{if(NV.on&&NV.follow){NV.follow=0;$('#nc').hidden=false}});
function setP(i,la,lo,nm0){P[i]=[la,lo];if(MK[i])MK[i].setLngLat([lo,la]);else{MK[i]=new maplibregl.Marker({element:pinEl(i),draggable:true}).setLngLat([lo,la]).addTo(map);MK[i].on('dragend',()=>{const p=MK[i].getLngLat();setP(i,p.lat,p.lng)})}
 $(i?'#q2':'#q1').value=nm0||F(la,4)+', '+F(lo,4);if(!nm0)rev(i,la,lo);rmPop();$('#sg').innerHTML='';
 if(P[0]&&P[1])plan();else map.flyTo({center:[lo,la],zoom:10})}
async function rev(i,la,lo){try{const j=await(await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&zoom=14&accept-language=de&lat=${la}&lon=${lo}`)).json();if(j.display_name)$(i?'#q2':'#q1').value=j.display_name.split(',').slice(0,2).join(',')}catch(e){}}
async function geo(i){const q=$(i?'#q2':'#q1').value.trim();if(!q)return;msg('Suche …');
 try{GR=await(await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=5&accept-language=de&q='+encodeURIComponent(q))).json();msg('');
  $('#sg').innerHTML=GR.map((x,k)=>`<li onclick="pickG(${i},${k})">${x.display_name}</li>`).join('')||'<li>Nichts gefunden</li>'}catch(e){msg('Suche fehlgeschlagen')}}
function pickG(i,k){const x=GR[k];setP(i,+x.lat,+x.lon,x.display_name.split(',').slice(0,2).join(','))}
$('#q1').onkeydown=e=>e.key=='Enter'&&geo(0);$('#q2').onkeydown=e=>e.key=='Enter'&&geo(1);
$('#gps').onclick=()=>navigator.geolocation.getCurrentPosition(p=>setP(0,p.coords.latitude,p.coords.longitude,'Mein Standort'),e=>msg('Standort nicht verfügbar: '+e.message),{enableHighAccuracy:true,timeout:15000});
const fit=()=>{const b=new maplibregl.LngLatBounds();cur.pts.forEach(p=>b.extend([p[1],p[0]]));map.fitBounds(b,{padding:{top:190,bottom:Math.round(innerHeight*(sh?.5:.36)),left:36,right:36},duration:900,pitch:0,bearing:0})};
async function plan(){const id=++rq;msg('Route wird berechnet …');C=[];BR=[];PL=[];
 try{const r=an(await V([]));await el(r);if(id!=rq)return;r.busy=1;base=cur=r;off={};C=[{r,off:{}}];document.body.classList.add('has');draw();fit();
  msg('Länder und Gebühren werden geprüft …');info(r);await fixC(r);if(id!=rq)return;r.busy=0;
  off={};for(const k in pref)if(r.U[k])off[k]=1;
  await apply(id);if(id!=rq)return;if(Object.keys(off).length)fit();msg('');extra(r)}
 catch(e){msg('Routing fehlgeschlagen: '+e.message)}}
async function apply(id){if(!Object.keys(off).length)cur=base;else{msg('Deine Auswahl wird angewendet …');const b=base,r=await fixC(an(await V(ex(off))));await el(r);if(b!==base||(id&&id!=rq))return;cur=r;if(!C.some(x=>x.r===r))C.push({r,off:{...off}})}draw()}
async function extra(b){const U=Object.values(b.U),paid=U.filter(u=>pr(u,b).c!='free'),seen=new Set();
 for(const s of [paid,U]){const o={};s.forEach(u=>o[u.k]=1);const key=Object.keys(o).sort().join();if(!s.length||seen.has(key))continue;seen.add(key);
  await sleep(600);if(b!==base)return;
  try{const r=an(await V(ex(o)));await el(r);if(b!==base)return;await fixC(r);if(b!==base)return;C.push({r,off:o});draw()}catch(e){}}}
async function tg(ks,use){if(base.busy)return;ks=[].concat(ks);ks.forEach(k=>{if(use){delete off[k];delete pref[k]}else{off[k]=1;pref[k]=1}});LS.set('rl_pref',pref);msg('Route wird neu berechnet …');
 try{await apply();const u0=base.U[ks[0]];msg(!use&&u0&&cur.U[ks[0]]&&cur.U[ks[0]].km>u0.km*.6?'Keine Route ohne diese Strecke gefunden.':'')}catch(e){msg('Neuberechnung fehlgeschlagen: '+e.message)}}
function pickC(i){off={...C[i].off};for(const k in base.U){if(off[k])pref[k]=1;else delete pref[k]}LS.set('rl_pref',pref);cur=C[i].r;draw();fit()}
function brief(r,c){const H=[],w=BR.filter(x=>x.t!=null),L=cum(r)[r.pts.length-1]||1;
 if(w.some(x=>x.t<=3))H.push('Temperaturen um den Gefrierpunkt: Glätte möglich, Winterausrüstung prüfen.');
 if(w.some(x=>x.c>=71&&x.c<=77||x.c==85||x.c==86))H.push('Schneefall auf Teilen der Strecke.');
 if(w.some(x=>x.c>=95))H.push('Gewitter möglich.');
 if(w.some(x=>x.w>=50))H.push('Starker Wind, vor allem auf Brücken und Pässen.');
 if(r.top>1400)H.push(`Höchster Punkt ca. ${Math.round(r.top)} m: Kälte und Mehrverbrauch auf den Pässen.`);
 if(r.U.A13)H.push('A13 Brenner: Streckenmaut vorab online kaufen (Videomaut) oder an der Mautstelle Schönberg zahlen.');
 if(r.U.VG&&!vg)H.push('Österreich: digitale Vignette vor der Einfahrt kaufen.');
 if(c.unk)H.push(c.unk+' Abschnitt(e) mit unbekanntem Preis: Maut dort vor Ort oder beim Betreiber prüfen.');
 if(c.est)H.push(c.est+' Posten nur geschätzt, echte Preise können abweichen.');
 H.push(`Pausen: ${Math.floor(r.min/iv)} geplant (alle ${F(iv/60,1)} h).`);
 return `<h3>${$('#q1').value.split(',')[0]} nach ${$('#q2').value.split(',')[0]}</h3><p>${T(r.min)}, ${Math.round(r.km)} km, ${Math.round(r.up)} Höhenmeter bergauf. Maut ${c.unk?'mind. ':c.est?'ca. ':''}${F(c.toll)} €, Sprit ca. ${F(c.fc)} €.</p>`
 +(BR.length?`<h4>Unterwegs (tippen zeigt den Ort auf der Karte)</h4>`+BR.map((x,i)=>`<div class="wr" onclick="flyB(${i})"><span class="wi">${x.c==null?'📍':WI(x.c)}</span><div class="nm"><b>${x.n}</b><span class="note">km ${Math.round(x.km)}, ca. ${hm(Date.now()+r.min*6e4*x.km/L)} Uhr</span></div><div class="pr"><b>${x.t==null?'–':Math.round(x.t)+' °C'}</b><span class="note">${x.c==null?'':W(x.c)+', '+Math.round(x.w)+' km/h'}</span></div></div>`).join(''):'<p class="note">Orte und Wetter werden geladen …</p>')
 +`<h4>Hinweise</h4><ul>${H.map(h=>`<li>${h}</li>`).join('')}</ul>`}
function draw(){const r=cur,c=cost(r),dis=base.busy?'disabled':'',pre=c.unk?'mind. ':c.est?'ca. ':'',eur=n=>F(n)+' €';setRoute(r);
 if(draw.lc!==r){draw.lc=r;POI=[];poiR=0;rmPoi();$('#poil').innerHTML='';if(tab==2)loadPoi()}
 $('#sm').innerHTML=`<div class="tm">${T(r.min)}<small>${Math.round(r.km)} km, Ankunft ${hm(Date.now()+r.min*6e4)}</small></div><div class="kpi"><div><span>Maut</span><b>${pre}${eur(c.toll)}</b></div><div><span>Sprit</span><b>${eur(c.fc)}</b><small>${F(c.l,1)} l</small></div><div class="tot"><span>Gesamt</span><b>${pre}${eur(c.tot)}</b></div></div>`;
 const M=[['Schnellste',x=>x.r.min],['Günstigste',x=>cost(x.r).cmp],['Sparsamste',x=>cost(x.r).l]];
 $('#modes').innerHTML=M.map(([n,f])=>{const b=C.reduce((a,x)=>f(x)<f(a)-1e-9?x:a),k=cost(b.r);return `<button class="mode${b.r===r?' on':''}" onclick="pickC(${C.indexOf(b)})"><b>${n}</b><strong>${T(b.r.min)}</strong><span>Maut ${eur(k.toll)}</span><span>Sprit ${eur(k.fc)}</span><span class="t">Gesamt ${k.unk?'mind. ':k.est?'ca. ':''}${eur(k.tot)}</span></button>`}).join('');
 const BG={ok:'✔ geprüft',est:'≈ geschätzt',unk:'? unbekannt',free:'gratis'},ks=[...new Set([...Object.keys(base.U),...Object.keys(r.U)])],G2={},U0=k=>r.U[k]||base.U[k],pos=k=>U0(k).idx[0]/((r.U[k]?r:base).pts.length);
 ks.forEach(k=>(G2[U0(k).cc]=G2[U0(k).cc]||[]).push(k));
 const html=Object.keys(G2).sort((a,b)=>Math.min(...G2[a].map(pos))-Math.min(...G2[b].map(pos))).map(cc=>{const ka=G2[cc].sort((a,b)=>pos(a)-pos(b)),sum=ka.reduce((s,k)=>s+(r.U[k]&&c.p[k].p||0),0),allOn=ka.every(k=>!off[k]);
  return `<div class="grp"><div class="gh">${fl(cc)}<span class="nm">${cc=='?'?'Land nicht erkannt':cn(cc)}</span><b>${F(sum)} €</b><input type="checkbox" class="sw" ${dis} ${allOn?'checked':''} aria-label="Alle Gebühren ${cn(cc)}" onchange='tg(${JSON.stringify(ka)},this.checked)'></div>`
  +ka.map(k=>{const u=U0(k),used=!!r.U[k],x=used?c.p[k]:{p:0,c:'free',w:''},a=used&&near(r.pts[u.idx[0]]),z=used&&near(r.pts[u.idx[u.idx.length-1]]);
   return `<div class="row"><div class="nm"><b>${tl(u)}</b><span class="note">${used?(a&&z&&a!=z?a+' bis '+z+', ':'')+Math.round(u.km)+' km: '+x.w:'wird umfahren'}</span></div><div class="pr"><b>${x.p==null?'?':eur(x.p)}</b><span class="bd ${x.c}">${used?BG[x.c]:'umfahren'}</span></div><input type="checkbox" class="sw" ${dis} ${off[k]?'':'checked'} aria-label="${tl(u)}" onchange="tg('${k}',this.checked)"></div>`}).join('')+`</div>`}).join('');
 $('#costs').innerHTML=(html||'<p class="note">Laut Kartendaten gibt es auf dieser Route keine Autobahnen, Mautstraßen oder Fähren.</p>')
  +(ks.length?`<div class="sum"><div><b>Maut und Vignette</b><span class="note">${c.unk||c.est?`Nicht alles ist sicher: ${c.est} geschätzt, ${c.unk} ohne Preis. Die Summe ist ${c.unk?'ein Mindestwert':'eine Schätzung'}.`:'Alle Posten geprüft.'}</span></div><b>${pre}${eur(c.toll)}</b></div>`:'')
  +`<div class="sum"><div><b>Sprit</b><span class="note">${F(c.l,1)} l bei ${Math.round(r.up)} Höhenmetern bergauf</span></div><b>${eur(c.fc)}</b></div>`;
 $('#brief').innerHTML=brief(r,c)}
async function wx2(P2){try{const j=await(await fetch('https://api.open-meteo.com/v1/forecast?current=temperature_2m,weather_code,wind_speed_10m&latitude='+P2.map(p=>p.lat.toFixed(3))+'&longitude='+P2.map(p=>p.lon.toFixed(3)))).json();(Array.isArray(j)?j:[j]).forEach((x,i)=>Object.assign(P2[i],{t:x.current.temperature_2m,c:x.current.weather_code,w:x.current.wind_speed_10m}))}catch(e){}}
async function info(r){PL=[];BR=[];
 const els=await opass(`[out:json][timeout:25];node["place"~"^(city|town|village)$"]["name"](around:4000,${poly(r.pts,70)});out;`);if(r!==base)return;
 PL=els.map(e=>({n:e.tags['name:de']||e.tags.name,lat:e.lat,lon:e.lon,rk:{city:3,town:2,village:1}[e.tags.place],pop:+e.tags.population||0}));
 const L=cum(r)[r.pts.length-1]||1;PL.forEach(c=>{const[i,d]=nr(r,[c.lat,c.lon]);c.km=r.cum[i];c.d=d});
 const sc=c=>c.rk*1e6+Math.min(c.pop,999999)-c.d*5e3,use=new Set(),pts=[{n:$('#q1').value.split(',')[0],lat:r.pts[0][0],lon:r.pts[0][1],km:0}];
 for(let s=1;s<=5;s++){const a=L*(s/6-.08),b=L*(s/6+.08),cs=PL.filter(c=>c.km>a&&c.km<b&&!use.has(c.n)).sort((x,y)=>sc(y)-sc(x));if(cs.length){use.add(cs[0].n);pts.push({n:cs[0].n,lat:cs[0].lat,lon:cs[0].lon,km:cs[0].km})}}
 const z=r.pts[r.pts.length-1];pts.push({n:$('#q2').value.split(',')[0],lat:z[0],lon:z[1],km:L});
 await wx2(pts);if(r!==base)return;BR=pts;draw();if(tab==1)showBr()}
function rmBr(){MB.forEach(m=>m.remove());MB=[]}
function showBr(){rmBr();BR.forEach(x=>{const e=document.createElement('div');e.className='wxm';e.innerHTML=`<b>${x.n}</b><br>${x.c==null?'':WI(x.c)+' '}${x.t==null?'':Math.round(x.t)+'°'}`;MB.push(new maplibregl.Marker({element:e}).setLngLat([x.lon,x.lat]).addTo(map))})}
function flyB(i){map.flyTo({center:[BR[i].lon,BR[i].lat],zoom:11})}
const CATN={natur:'Natur',burg:'Burgen und Schlösser',kultur:'Kultur und Museen',frei:'Freizeit',berg:'Berge'},CATC={natur:'#16a34a',burg:'#b45309',kultur:'#7c3aed',frei:'#db2777',berg:'#475569'},
TLB={viewpoint:'Aussichtspunkt',waterfall:'Wasserfall',hot_spring:'Thermalquelle',cave_entrance:'Höhle',castle:'Burg',fort:'Festung',palace:'Schloss',ruins:'Ruine',manor:'Herrenhaus',museum:'Museum',attraction:'Sehenswürdigkeit',zoo:'Zoo',theme_park:'Freizeitpark',aquarium:'Aquarium',monument:'Denkmal',archaeological_site:'Ausgrabung',monastery:'Kloster',peak:'Gipfel'},
cat=t=>t.natural=='peak'?'berg':/^(waterfall|hot_spring|cave_entrance)$/.test(t.natural)||t.tourism=='viewpoint'?'natur':/^(castle|fort|palace|ruins|manor)$/.test(t.historic)?'burg':/^(zoo|theme_park|aquarium)$/.test(t.tourism)?'frei':'kultur',
sub=t=>TLB[t.historic]||TLB[t.tourism]||TLB[t.natural]||'Sehenswürdigkeit';
function chips(){$('#cats').innerHTML=Object.keys(CATN).map(k=>`<button class="chip${CATS[k]?' on':''}" onclick="CATS.${k}=CATS.${k}?0:1;save();chips();drawPoi()"><i style="background:${CATC[k]}"></i>${CATN[k]}</button>`).join('')}
async function loadPoi(){const r=cur;poiR=rad;LD=1;$('#poic').textContent='Sehenswürdigkeiten werden gesucht …';
 const A=`(around:${rad*1000},${poly(r.pts,80)})`,q=`[out:json][timeout:40];(nwr["tourism"~"^(attraction|viewpoint|museum|zoo|theme_park|aquarium)$"]["name"]["wikidata"]${A};nwr["historic"~"^(castle|fort|palace|ruins|manor|monastery|archaeological_site|monument)$"]["name"]["wikidata"]${A};nwr["natural"~"^(peak|waterfall|hot_spring|cave_entrance)$"]["name"]["wikidata"]${A};);out center tags 600;`,
 els=await opass(q);if(r!==cur)return;const seen=new Set();
 POI=els.map(e=>{const t=e.tags,la=e.lat!=null?e.lat:e.center&&e.center.lat,lo=e.lon!=null?e.lon:e.center&&e.center.lon;if(la==null)return null;const n=t['name:de']||t.name,key=n+Math.round(la*50)+Math.round(lo*50);if(seen.has(key))return null;seen.add(key);
  const[i,d]=nr(r,[la,lo]),f=/^File:/.test(t.wikimedia_commons||'')?t.wikimedia_commons:/^File:/.test(t.image||'')?t.image:'';
  return{n,lat:la,lon:lo,c:cat(t),s:sub(t),i,d,km:cum(r)[i],img:f?'https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(f.slice(5))+'?width=200':'',sc:(t.wikipedia?2:0)+(t.tourism=='attraction'?1:0)}}).filter(Boolean);
 LD=0;drawPoi()}
function rmPoi(){MPO.forEach(m=>m.remove());MPO=[]}
function drawPoi(){rmPoi();const L=POI.filter(p=>CATS[p.c]&&p.d<=rad).sort((a,b)=>b.sc-a.sc||a.d-b.d).slice(0,150).sort((a,b)=>a.i-b.i),gm0=p=>`https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lon}`;
 $('#poic').textContent=POI.length?`${L.length} Orte im Umkreis von ${rad} km um die Route`:'Keine bekannten Sehenswürdigkeiten gefunden. Vergrößere den Umkreis.';
 $('#poil').innerHTML=L.map(p=>`<div class="poi">${p.img?`<img src="${p.img}" alt="" loading="lazy" onerror="this.outerHTML='<i style=&quot;background:${CATC[p.c]}&quot;></i>'">`:`<i style="background:${CATC[p.c]}"></i>`}<div class="nm"><b>${p.n}</b><span class="note">${p.s}, km ${Math.round(p.km)}, ${F(p.d,1)} km abseits</span></div><a class="gmb" target="_blank" rel="noopener" href="${gm0(p)}">Karte</a></div>`).join('');
 L.forEach(p=>{const e=document.createElement('div');e.className='pd';e.style.background=CATC[p.c];MPO.push(new maplibregl.Marker({element:e}).setLngLat([p.lon,p.lat]).setPopup(new maplibregl.Popup({offset:10,closeButton:false}).setHTML(`<b>${p.n}</b><br>${p.s}<br><a target="_blank" rel="noopener" href="${gm0(p)}">In Google Maps öffnen</a>`)).addTo(map))})}
const hs=()=>[Math.min(260,innerHeight*.36),innerHeight*.56,innerHeight*.9];
function sheet(i){sh=Math.max(0,Math.min(2,i));const s=$('#sheet');s.dataset.s=sh;s.style.transition='height .25s ease';s.style.height=hs()[sh]+'px'}
let dr=null;const gr=$('#grab');
gr.addEventListener('pointerdown',e=>{dr={y:e.clientY,h:$('#sheet').offsetHeight,m:0};gr.setPointerCapture(e.pointerId);$('#sheet').style.transition='none'});
gr.addEventListener('pointermove',e=>{if(!dr)return;dr.m=Math.max(dr.m,Math.abs(e.clientY-dr.y));$('#sheet').style.height=Math.max(150,Math.min(innerHeight*.92,dr.h+dr.y-e.clientY))+'px'});
gr.addEventListener('pointerup',()=>{if(!dr)return;const h=$('#sheet').offsetHeight,H=hs();if(dr.m<6)sheet(sh==2?1:sh+1);else sheet(H.reduce((b,x,i)=>Math.abs(x-h)<Math.abs(H[b]-h)?i:b,0));dr=null});
function gotab(i){tab=i;document.querySelectorAll('#tabs button').forEach((b,k)=>b.classList.toggle('on',k==i));document.querySelectorAll('.pg').forEach((p,k)=>p.classList.toggle('on',k==i));
 if(i==1)showBr();else rmBr();if(i==2&&cur&&!POI.length&&!LD&&poiR!=rad)loadPoi();if(sh==0)sheet(1)}
document.querySelectorAll('#tabs button').forEach((b,i)=>b.onclick=()=>gotab(i));
const brg=(a,b)=>{const r=Math.PI/180,y=Math.sin((b[1]-a[1])*r)*Math.cos(b[0]*r),x=Math.cos(a[0]*r)*Math.sin(b[0]*r)-Math.sin(a[0]*r)*Math.cos(b[0]*r)*Math.cos((b[1]-a[1])*r);return(Math.atan2(y,x)/r+360)%360},
AR=t=>[14,15,16,19,21,24,38,3,6,13].includes(t)?'↰':[9,10,11,18,20,23,37,2,5,12].includes(t)?'↱':[26,27].includes(t)?'⟳':[4,5,6].includes(t)?'⚑':'↑',
say=t=>{if(NV.mute||!t)return;try{const u=new SpeechSynthesisUtterance(t);u.lang='de-DE';speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}},
dist=d=>d<1?Math.max(10,Math.round(d*100)*10)+' m':F(d,1)+' km';
function navGo(){if(!cur)return msg('Erst eine Route berechnen.');if(!navigator.geolocation)return msg('Kein GPS verfügbar.');
 NV.on=1;NV.follow=1;NV.b=null;NV.q=null;NV.hd=0;NV.sp={};NV.off=0;NV.ad=0;document.body.classList.add('nav');$('#nav').hidden=false;$('#nc').hidden=true;rmBr();rmPop();
 NV.mk=new maplibregl.Marker({element:Object.assign(document.createElement('div'),{className:'car'}),rotationAlignment:'map',pitchAlignment:'map'});
 NV.id=navigator.geolocation.watchPosition(onPos,e=>msg('GPS: '+e.message),{enableHighAccuracy:true,maximumAge:0,timeout:20000});
 $('#nd').textContent='GPS …';$('#ns').textContent='Standort wird gesucht';$('#ni').textContent='↑';fstart();say('Navigation gestartet.');map.easeTo({pitch:62,zoom:16,duration:800})}
function onPos(p){if(!NV.on)return;const c=p.coords,q=[c.latitude,c.longitude],sp=Math.max(0,(c.speed||0)*3.6),r=cur,cu=cum(r),n=r.pts.length;
 let hd=NV.hd||0;if(c.heading!=null&&!isNaN(c.heading)&&sp>=3)hd=c.heading;else if(NV.q&&hav(NV.q,q)>.008)hd=brg(NV.q,q);
 if(!NV.q||hav(NV.q,q)>.008)NV.q=q;NV.hd=hd;
 let b=0,bd=1e9,lo=NV.b==null?0:Math.max(0,NV.b-40),hi=NV.b==null?n:Math.min(n,NV.b+1500);
 for(let i=lo;i<hi;i++){const d=hav(q,r.pts[i]);if(d<bd){bd=d;b=i}}
 if(bd>.3&&NV.b!=null){bd=1e9;for(let i=0;i<n;i++){const d=hav(q,r.pts[i]);if(d<bd){bd=d;b=i}}}
 NV.b=b;if(bd>.09){if(++NV.off>=3&&!NV.rr){NV.rr=1;reroute(q).then(()=>NV.rr=0,()=>NV.rr=0)}}else NV.off=0;
 const m=r.man.find(x=>x.begin_shape_index>b)||r.man[r.man.length-1],d=Math.max(0,cu[Math.min(m.begin_shape_index,n-1)]-cu[b]),rem=Math.max(0,cu[n-1]-cu[b]),rm=r.min*rem/(cu[n-1]||1);
 $('#ni').textContent=AR(m.type);$('#nd').textContent=dist(d);$('#ns').textContent=m.instruction||'';
 $('#ne').textContent=hm(Date.now()+rm*6e4);$('#nr').textContent=Math.round(rem)+' km, '+T(rm);$('#nv2').textContent=Math.round(sp);
 const key=m.begin_shape_index;
 if(d<.45&&!NV.sp[key+'b']){NV.sp[key+'b']=1;say(m.verbal_pre_transition_instruction||m.instruction)}
 else if(d<1.3&&d>.6&&!NV.sp[key+'a']){NV.sp[key+'a']=1;say(m.verbal_transition_alert_instruction||'In '+dist(d)+' '+m.instruction)}
 if(!NV.ad){NV.ad=1;NV.mk.setLngLat([q[1],q[0]]).addTo(map)}NV.mk.setLngLat([q[1],q[0]]).setRotation(hd);
 if(NV.follow)map.easeTo({center:[q[1],q[0]],bearing:hd,pitch:62,zoom:sp<25?17.3:sp<60?16.6:sp<100?15.8:15.2,duration:900,easing:x=>x,padding:{top:Math.round(innerHeight*.36),bottom:0,left:0,right:0}});
 if(rem<.05&&b>n-25){navEnd();say('Sie haben Ihr Ziel erreicht.');msg('Ziel erreicht')}}
async function reroute(q){msg('Neue Route wird berechnet …');say('Route wird neu berechnet.');const r=await fixC(an(await V(ex(off),q)));await el(r);cur=r;cum(r);NV.b=null;NV.sp={};setRoute(r);msg('')}
function navEnd(){NV.on=0;try{navigator.geolocation.clearWatch(NV.id)}catch(e){}if(NV.mk)NV.mk.remove();document.body.classList.remove('nav');$('#nav').hidden=true;map.easeTo({pitch:0,bearing:0,duration:700});fstop();msg('');draw();fit()}
$('#cta').onclick=navGo;$('#nx').onclick=navEnd;$('#nc').onclick=()=>{NV.follow=1;$('#nc').hidden=true};$('#nm').onclick=()=>{NV.mute=!NV.mute;$('#nm').textContent=NV.mute?'🔇':'🔊'};
function gpx(){const st=Math.ceil(cur.pts.length/2500),s=cur.pts.filter((_,i)=>i%st==0),
 x=`<?xml version="1.0" encoding="UTF-8"?><gpx version="1.1" creator="RouteLab" xmlns="http://www.topografix.com/GPX/1/1"><trk><name>RouteLab</name><trkseg>${s.map(p=>`<trkpt lat="${p[0].toFixed(6)}" lon="${p[1].toFixed(6)}"/>`).join('')}</trkseg></trk></gpx>`,
 a=document.createElement('a');a.href=URL.createObjectURL(new Blob([x],{type:'application/gpx+xml'}));a.download='routelab.gpx';a.click()}
function gm(){const n=8,f=p=>p[0].toFixed(5)+','+p[1].toFixed(5),w=[];for(let i=1;i<=n;i++)w.push(cur.pts[Math.round(i*(cur.pts.length-1)/(n+1))]);
 window.open(`https://www.google.com/maps/dir/?api=1&travelmode=driving&origin=${f(P[0])}&destination=${f(P[1])}&waypoints=${encodeURIComponent(w.map(f).join('|'))}`,'_blank')}
$('#gx').onclick=()=>cur?gpx():msg('Erst eine Route berechnen.');$('#gg').onclick=()=>cur?gm():msg('Erst eine Route berechnen.');
$('#cs').onchange=e=>{cons=+e.target.value||0;save();cur&&draw()};$('#pr').onchange=e=>{price=+e.target.value||0;save();cur&&draw()};
$('#fx').onchange=e=>{const d=e.target.value=='d';price=d?1.65:1.75;K=d?.0016:.0018;$('#pr').value=price;save();cur&&draw()};
$('#vg').onchange=e=>{vg=e.target.checked?1:0;save();cur&&draw()};
$('#rad').oninput=e=>{$('#radv').textContent=e.target.value+' km'};
$('#rad').onchange=e=>{rad=+e.target.value;save();if(cur){if(!POI.length||rad>poiR)loadPoi();else drawPoi()}};
let ft=0,nx=0;
const alarm=()=>{try{const a=new(window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator();o.connect(a.destination);o.frequency.value=880;o.start();setTimeout(()=>{o.stop();a.close()},900)}catch(e){}try{navigator.vibrate&&navigator.vibrate([300,150,300,150,300])}catch(e){}},
ovOpen=()=>{$('#ov').hidden=false;alarm()},
fstop=()=>{clearInterval(ft);ft=0;$('#cd').textContent='';$('#go').textContent='Pausen-Timer starten'},
tick=()=>{const s=Math.max(0,Math.round((nx-Date.now())/1000));if(!s){nx=Date.now()+iv*60000;ovOpen();return}$('#cd').textContent='Nächste Pause in '+Math.floor(s/3600)+':'+String(Math.floor(s/60)%60).padStart(2,'0')+':'+String(s%60).padStart(2,'0')},
fstart=()=>{if(ft||!$('#fon').checked)return;nx=Date.now()+iv*60000;ft=setInterval(tick,1000);tick();$('#go').textContent='Pausen-Timer beenden';try{navigator.wakeLock.request('screen').catch(()=>{})}catch(e){}};
$('#go').onclick=()=>ft?fstop():fstart();$('#fon').onchange=e=>{if(!e.target.checked&&ft)fstop()};
$('#fiv').onchange=e=>{iv=+e.target.value;save();cur&&draw()};$('#test').onclick=ovOpen;$('#ok').onclick=()=>{$('#ov').hidden=true};
chips();sheet(1);if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
