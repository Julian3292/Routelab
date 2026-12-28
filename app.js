const $=s=>document.querySelector(s),F=(n,d=2)=>(+n).toFixed(d).replace('.',','),
T=m=>{m=Math.round(m);return Math.floor(m/60)+':'+String(m%60).padStart(2,'0')+' h'},
sleep=ms=>new Promise(r=>setTimeout(r,ms)),msg=t=>{$('#msg').textContent=t},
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
const map=L.map('map',{zoomControl:false}).setView([46.5,11.4],7),LG=L.layerGroup().addTo(map);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}).addTo(map);
map.on('click',e=>{const{lat,lng}=e.latlng;L.popup().setLatLng(e.latlng).setContent(`<button class="btn" onclick="setP(0,${lat},${lng})">Start hier</button> <button class="btn" onclick="setP(1,${lat},${lng})">Ziel hier</button>`).openOn(map)});
function setP(i,la,lo,nm){P[i]=[la,lo];if(MK[i])MK[i].setLatLng(P[i]);else{MK[i]=L.marker(P[i],{draggable:true,icon:L.divIcon({className:'pin',html:i?'🏁':'📍',iconSize:[30,30],iconAnchor:[15,28]})}).addTo(map);MK[i].on('dragend',e=>{const p=e.target.getLatLng();setP(i,p.lat,p.lng)})}
 $(i?'#q2':'#q1').value=nm||F(la,4)+', '+F(lo,4);if(!nm)rev(i,la,lo);map.closePopup();$('#sg').innerHTML='';
 if(P[0]&&P[1])plan();else map.setView(P[i],10)}
async function rev(i,la,lo){try{const j=await(await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&zoom=14&accept-language=de&lat=${la}&lon=${lo}`)).json();if(j.display_name)$(i?'#q2':'#q1').value=j.display_name.split(',').slice(0,2).join(',')}catch(e){}}
async function geo(i){const q=$(i?'#q2':'#q1').value.trim();if(!q)return;msg('Suche …');
 try{GR=await(await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=5&accept-language=de&q='+encodeURIComponent(q))).json();msg('');
  $('#sg').innerHTML=GR.map((x,k)=>`<li onclick="pickG(${i},${k})">${x.display_name}</li>`).join('')||'<li>Nichts gefunden</li>'}catch(e){msg('Suche fehlgeschlagen')}}
function pickG(i,k){const x=GR[k];setP(i,+x.lat,+x.lon,x.display_name.split(',').slice(0,2).join(','))}
$('#q1').onkeydown=e=>e.key=='Enter'&&geo(0);$('#q2').onkeydown=e=>e.key=='Enter'&&geo(1);
$('#gps').onclick=()=>navigator.geolocation.getCurrentPosition(p=>setP(0,p.coords.latitude,p.coords.longitude,'Mein Standort'),e=>msg('Standort nicht verfügbar: '+e.message),{enableHighAccuracy:true,timeout:15000});
async function V(x){const b={locations:[{lat:P[0][0],lon:P[0][1]},{lat:P[1][0],lon:P[1][1]}],costing:'auto',units:'kilometers',language:'de-DE',directions_options:{units:'kilometers',language:'de-DE'}};
 if(x.length)b.exclude_locations=x.map(p=>({lat:+p[0].toFixed(5),lon:+p[1].toFixed(5)}));
 const j=await(await fetch('https://valhalla1.openstreetmap.de/route?json='+encodeURIComponent(JSON.stringify(b)))).json();
 if(!j.trip)throw new Error(j.error||'keine Route gefunden');
 const l=j.trip.legs[0];return{pts:dec(l.shape),man:l.maneuvers,km:j.trip.summary.length,min:j.trip.summary.time/60}}
const cn=c=>{try{return new Intl.DisplayNames(['de'],{type:'region'}).of(c)}catch(e){return c}},
fl=c=>/^[A-Z]{2}$/.test(c)?String.fromCodePoint(...[...c].map(x=>127397+x.charCodeAt())):'🌍',
nm=u=>u.k=='A13'?'A13 Brenner mit Europabrücke':u.k=='VG'?'Autobahn Österreich (Vignette)':(u.ty=='F'?'Fähre':u.ty=='T'?'Mautstraße ohne Autobahn':'Autobahn')+' '+(u.cc=='?'?(base&&base.busy?'(Land wird erkannt …)':'(Land nicht erkannt)'):cn(u.cc)),
CCH={};
function an(r){const U={};let hw=0;
 r.man.forEach(m=>{const f=m.ferry,t=m.toll&&!m.highway;if(!(m.highway||m.toll||f))return;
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
 r.U=N;return r}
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
async function plan(){msg('Route wird berechnet …');C=[];
 try{const r=an(await V([]));await el(r);r.busy=1;base=cur=r;off={};C=[{r,off:{}}];draw();fit();wx();
  msg('Länder und Gebühren werden geprüft …');await fixC(r);if(base!==r)return;r.busy=0;draw();msg('');extra(r)}
 catch(e){msg('Routing fehlgeschlagen: '+e.message)}}
async function extra(b){const U=Object.values(b.U),paid=U.filter(u=>pr(u,b).c!='free'),seen=new Set();
 for(const s of [paid,U]){const o={};s.forEach(u=>o[u.k]=1);const key=Object.keys(o).sort().join();if(!s.length||seen.has(key))continue;seen.add(key);
  await sleep(600);if(b!==base)return;
  try{const r=an(await V(ex(o)));await el(r);if(b!==base)return;await fixC(r);if(b!==base)return;C.push({r,off:o});draw()}catch(e){}}}
async function tg(k,use){if(base.busy)return;if(use)delete off[k];else off[k]=1;const b=base;msg('Route wird neu berechnet …');
 try{const r=an(await V(ex(off)));await el(r);if(b!==base)return;msg('Länder werden geprüft …');await fixC(r);if(b!==base)return;cur=r;draw();fit();msg(!use&&r.U[k]&&r.U[k].km>base.U[k].km*.6?'Keine Route ohne diese Strecke gefunden.':'')}
 catch(e){msg('Neuberechnung fehlgeschlagen: '+e.message)}}
function pickC(i){off={...C[i].off};cur=C[i].r;draw();fit()}
const fit=()=>map.fitBounds(L.polyline(cur.pts).getBounds(),{paddingTopLeft:[20,170],paddingBottomRight:[20,340]});
function brief(r,c){const H=[];
 if(WX.some(x=>x.t<=3))H.push('Temperaturen um den Gefrierpunkt: Glätte möglich, Winterausrüstung prüfen.');
 if(WX.some(x=>x.c>=71&&x.c<=77||x.c==85||x.c==86))H.push('Schneefall auf Teilen der Strecke.');
 if(WX.some(x=>x.c>=95))H.push('Gewitter möglich.');
 if(WX.some(x=>x.w>=50))H.push('Starker Wind, vor allem auf Brücken und Pässen.');
 if(r.top>1400)H.push(`Höchster Punkt ca. ${Math.round(r.top)} m: Kälte und Mehrverbrauch auf den Pässen.`);
 if(r.U.A13)H.push('A13 Brenner: Streckenmaut vorab online kaufen (Videomaut) oder an der Mautstelle Schönberg zahlen.');
 if(r.U.VG&&!vg)H.push('Österreich: digitale Vignette vor der Einfahrt kaufen.');
 if(c.unk)H.push(c.unk+' Abschnitt(e) mit unbekanntem Preis: Maut dort vor Ort oder beim Betreiber prüfen.');if(c.est)H.push(c.est+' Posten nur geschätzt, echte Preise können abweichen.');
 H.push(`Pausen: ${Math.floor(r.min/iv)} geplant (alle ${F(iv/60,1)} h).`);
 return `<b>Briefing: ${$('#q1').value.split(',')[0]} nach ${$('#q2').value.split(',')[0]}</b><p>${T(r.min)}, ${Math.round(r.km)} km, ${Math.round(r.up)} Höhenmeter bergauf, Maut ${F(c.toll)} €, Sprit ca. ${F(c.fc)} €.</p>`
 +(WX.length?`<p class="note">Wetter jetzt entlang der Strecke:</p><ul>${WX.map(x=>`<li>km ${x.km}: ${Math.round(x.t)} °C, ${W(x.c)}, Wind ${Math.round(x.w)} km/h</li>`).join('')}</ul>`:'')+`<ul>${H.map(h=>`<li>${h}</li>`).join('')}</ul>`}
function draw(){const r=cur,c=cost(r),dis=base.busy?'disabled':'',pre=c.unk?'mind. ':c.est?'ca. ':'';LG.clearLayers();
 r.man.forEach(m=>L.polyline(r.pts.slice(m.begin_shape_index,m.end_shape_index+1),{color:m.highway||m.toll?'#1b64c8':'#e0a000',weight:7,opacity:.92}).addTo(LG));
 $('#sm').innerHTML=[[T(r.min),'Zeit'],[Math.round(r.km)+' km','Strecke'],[pre+F(c.toll)+' €','Maut'],[pre+F(c.tot)+' €','mit Sprit']].map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join('');
 const M=[['Schnellste',x=>x.r.min],['Günstigste',x=>cost(x.r).cmp],['Sparsamste',x=>cost(x.r).l]];
 $('#modes').innerHTML=M.map(([n,f])=>{const b=C.reduce((a,x)=>f(x)<f(a)-1e-9?x:a),k=cost(b.r);return `<button class="mode${b.r===r?' on':''}" onclick="pickC(${C.indexOf(b)})"><b>${n}</b><span>${T(b.r.min)}</span><span>${k.unk?'mind. ':k.est?'ca. ':''}${F(k.tot)} €</span><span>${F(k.l,1)} l</span></button>`}).join('');
 const ks=[...new Set([...Object.keys(base.U),...Object.keys(r.U)])],BG={ok:'✔ geprüft',est:'≈ geschätzt',unk:'? unbekannt',free:'gratis'};
 $('#costs').innerHTML=ks.length?ks.map(k=>{const u=r.U[k]||base.U[k],used=!!r.U[k],x=used?c.p[k]:{p:0,c:'free',w:''};
  return `<div class="row"><input type="checkbox" ${dis} aria-label="${nm(u)}" ${off[k]?'':'checked'} onchange="tg('${k}',this.checked)"><div class="nm">${fl(u.cc)} ${nm(u)}<br><span class="note">${used?Math.round(u.km)+' km: '+x.w:'wird umfahren'}</span></div><div style="text-align:right"><b>${x.p==null?'?':F(x.p)+' €'}</b><br><span class="bd ${x.c}">${used?BG[x.c]:'umfahren'}</span></div></div>`}).join('')
  +`<div class="row"><div class="nm"><b>Maut und Vignette gesamt</b><br><span class="note">${c.unk||c.est?`Nicht alles ist sicher: ${c.est} geschätzt, ${c.unk} ohne Preis. Die Summe ist ${c.unk?'ein Mindestwert':'eine Schätzung'}.`:'Alle Posten geprüft.'}</span></div><b>${pre}${F(c.toll)} €</b></div>`
  +`<div class="row"><div class="nm"><b>Sprit: ${F(c.l,1)} l bei ${Math.round(r.up)} Höhenmetern</b></div><b>${F(c.fc)} €</b></div>`
  :'<p class="note">Laut Kartendaten gibt es auf dieser Route keine Autobahnen, Mautstraßen oder Fähren.</p>';
 $('#brief').innerHTML=brief(r,c);if($('#poi').checked&&!draw.p){draw.p=1;pois()}}
async function wx(){const f=[0,.25,.5,.75,1],s=f.map(x=>base.pts[Math.round(x*(base.pts.length-1))]);
 try{const j=await(await fetch('https://api.open-meteo.com/v1/forecast?current=temperature_2m,weather_code,wind_speed_10m&latitude='+s.map(p=>p[0].toFixed(3))+'&longitude='+s.map(p=>p[1].toFixed(3)))).json();
  WX=(Array.isArray(j)?j:[j]).map((x,i)=>({km:Math.round(base.km*f[i]),t:x.current.temperature_2m,c:x.current.weather_code,w:x.current.wind_speed_10m}))}catch(e){WX=[]}if(cur)draw()}
async function pois(){const out=[];$('#poil').innerHTML='<p class="note">Suche …</p>';
 for(const f of [.12,.37,.62,.87]){const p=cur.pts[Math.round(f*(cur.pts.length-1))];
  try{const j=await(await fetch(`https://de.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=geosearch&ggscoord=${p[0]}|${p[1]}&ggsradius=10000&ggslimit=2&prop=pageimages&piprop=thumbnail&pithumbsize=200`)).json();Object.values(j.query&&j.query.pages||{}).forEach(x=>out.push(x))}catch(e){}}
 $('#poil').innerHTML=out.map(x=>`<a class="poi" target="_blank" rel="noopener" href="https://de.wikipedia.org/wiki/${encodeURIComponent(x.title)}">${x.thumbnail?`<img src="${x.thumbnail.source}" alt="">`:''}<b>${x.title}</b></a>`).join('')||'<p class="note">Nichts gefunden.</p>'}
$('#poi').onchange=e=>{draw.p=0;e.target.checked?(cur&&pois()):$('#poil').innerHTML=''};
$('#cs').onchange=e=>{cons=+e.target.value||0;cur&&draw()};$('#pr').onchange=e=>{price=+e.target.value||0;cur&&draw()};
$('#fx').onchange=e=>{const d=e.target.value=='d';price=d?1.65:1.75;K=d?.0016:.0018;$('#pr').value=price;cur&&draw()};
$('#vg').onchange=e=>{vg=e.target.checked?1:0;cur&&draw()};
function gpx(){const st=Math.ceil(cur.pts.length/2500),s=cur.pts.filter((_,i)=>i%st==0),
 x=`<?xml version="1.0" encoding="UTF-8"?><gpx version="1.1" creator="RouteLab" xmlns="http://www.w3.org/2001/XMLSchema-instance"><trk><name>RouteLab</name><trkseg>${s.map(p=>`<trkpt lat="${p[0].toFixed(6)}" lon="${p[1].toFixed(6)}"/>`).join('')}</trkseg></trk></gpx>`,
 a=document.createElement('a');a.href=URL.createObjectURL(new Blob([x],{type:'application/gpx+xml'}));a.download='routelab.gpx';a.click()}
function gm(){const n=8,f=p=>p[0].toFixed(5)+','+p[1].toFixed(5),w=[];for(let i=1;i<=n;i++)w.push(cur.pts[Math.round(i*(cur.pts.length-1)/(n+1))]);
 window.open(`https://www.google.com/maps/dir/?api=1&travelmode=driving&origin=${f(P[0])}&destination=${f(P[1])}&waypoints=${encodeURIComponent(w.map(f).join('|'))}`,'_blank')}
$('#gx').onclick=()=>cur?gpx():msg('Erst eine Route berechnen.');$('#gg').onclick=()=>cur?gm():msg('Erst eine Route berechnen.');
let wid=0,me=null,spoken=-1;
function nav(){if(!cur)return msg('Erst eine Route berechnen.');
 if(wid){navigator.geolocation.clearWatch(wid);wid=0;$('#nv').textContent='Navigation starten';msg('');return}
 wid=navigator.geolocation.watchPosition(p=>{const q=[p.coords.latitude,p.coords.longitude];if(!me)me=L.circleMarker(q,{radius:9,color:'#fff',weight:3,fillColor:'#1b64c8',fillOpacity:1}).addTo(map);me.setLatLng(q);map.panTo(q);
  let b=0,bd=1e9;cur.pts.forEach((x,i)=>{const d=hav(q,x);if(d<bd){bd=d;b=i}});
  const m=cur.man.find(m=>m.begin_shape_index>b)||cur.man[cur.man.length-1];let d=0;for(let j=b;j<m.begin_shape_index&&j<cur.pts.length-1;j++)d+=hav(cur.pts[j],cur.pts[j+1]);
  msg(`${m.instruction} in ${d<1?Math.round(d*1000)+' m':F(d,1)+' km'}`);
  if(d<.5&&spoken!=m.begin_shape_index){spoken=m.begin_shape_index;try{speechSynthesis.speak(new SpeechSynthesisUtterance(m.instruction))}catch(e){}}},
  e=>msg('GPS: '+e.message),{enableHighAccuracy:true});$('#nv').textContent='Navigation beenden';$('#sheet').classList.add('min');fstart()}
$('#nv').onclick=nav;
let ft=0,nx=0;
const alarm=()=>{try{const a=new(window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator();o.connect(a.destination);o.frequency.value=880;o.start();setTimeout(()=>{o.stop();a.close()},900)}catch(e){}try{navigator.vibrate&&navigator.vibrate([300,150,300,150,300])}catch(e){}},
ovOpen=()=>{$('#ov').hidden=false;alarm()},
fstop=()=>{clearInterval(ft);ft=0;$('#cd').textContent='';$('#go').textContent='Pausen-Timer starten'},
tick=()=>{const s=Math.max(0,Math.round((nx-Date.now())/1000));if(!s){nx=Date.now()+iv*60000;ovOpen();return}$('#cd').textContent='Nächste Pause in '+Math.floor(s/3600)+':'+String(Math.floor(s/60)%60).padStart(2,'0')+':'+String(s%60).padStart(2,'0')},
fstart=()=>{if(ft||!$('#fon').checked)return;nx=Date.now()+iv*60000;ft=setInterval(tick,1000);tick();$('#go').textContent='Pausen-Timer beenden';try{navigator.wakeLock.request('screen').catch(()=>{})}catch(e){}};
$('#go').onclick=()=>ft?fstop():fstart();$('#fon').onchange=e=>{if(!e.target.checked&&ft)fstop()};
$('#fiv').onchange=e=>{iv=+e.target.value;cur&&draw()};$('#test').onclick=ovOpen;$('#ok').onclick=()=>{$('#ov').hidden=true};
document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>{document.querySelectorAll('#tabs button,.pg').forEach(x=>x.classList.remove('on'));b.classList.add('on');$('#p'+b.dataset.p).classList.add('on')});
$('#grab').onclick=()=>$('#sheet').classList.toggle('min');
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
