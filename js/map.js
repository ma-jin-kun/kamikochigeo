/* 地図。試作では描き起こし図、GitHub 公開版では地理院タイルとシームレス地質図を使う */
window.LINK = {
  geonavi:(la,lo,n,y)=>`https://gbank.gsj.jp/geonavi/geonavi.php?lat=${la}&lon=${lo}&z=14&layers=507,511&pin=1&label=${encodeURIComponent(n)}`,
  yamap:(la,lo)=>`https://yamap.com/maps/65/trails?coord=${lo},${la}`,
  yamatime:(la,lo)=>`https://www.yamakei-online.com/yk_map/?latlon=${la},${lo}&zoom=15`,
  yamareco:(la,lo)=>`https://www.yamareco.com/modules/smp/ptmap.php?lat=${la}&lon=${lo}`,
  gsi:(la,lo)=>`https://maps.gsi.go.jp/#15/${la}/${lo}/&base=std&ls=std&disp=1`,
  gifu:'https://www.pref.gifu.lg.jp/kurashi/bosai/sangaku/11115/',
  compass:'https://www.mt-compass.com/nagano.php',
  jma:'https://www.data.jma.go.jp/vois/data/report/activity_info/310.html',
  m3:(box,az,c)=>`https://gbank.gsj.jp/seamless/mymap3d/2.1/map.html?box=${box||'36.215,137.58,36.335,137.73'}&z=13&terrainZ=13&rotation=0&azimuthC=${az}&elevC=33&height=2600&distanceC=12500`,
  wiki:t=>'https://ja.wikipedia.org/wiki/'+encodeURIComponent(t.replace(/ /g,'_')),
  commons:t=>'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(t.replace(/ /g,'_'))
};
window.LIVE = /\.github\.io$/.test(location.hostname);
window.MAP = (function(){
  const line=(a,c='')=>a.map((p,i)=>(i?'L':'M')+p[0]+' '+p[1]).join('')+c;
  const X0=3700366,Y0=1642519,N=4194304;
  const ll=p=>[Math.atan(Math.sinh(Math.PI*(1-2*(p[1]+Y0)/N)))*180/Math.PI,(p[0]+X0)/N*360-180];
  function svg(o){
    const [x,y,w,h]=o.vb,k=w/560*(innerWidth<=640?1.32:1); // k: 画面上の大きさをそろえる係数
    let s=`<svg viewBox="${o.vb.join(' ')}" role="img" aria-label="地図" class="dg"><image href="img/geomap.jpg" x="${GEO.img[0]}" y="${GEO.img[1]}" width="${GEO.img[2]}" height="${GEO.img[3]}" class="gm"/>`;
    s+=`<g fill="none" stroke="#2c86a8" stroke-linecap="round" stroke-linejoin="round">${GEO.river.map(r=>`<path d="${line(r)}" stroke-width="${7*k}"/>`).join('')}${GEO.side.map((r,i)=>`<path d="${line(r)}" stroke-width="${(i<2?2.6:4)*k}"/>`).join('')}</g><path d="${line(GEO.pond,'Z')}" fill="#2c86a8"/>`;
    s+=`<path class="lake" d="${line(GEO.lake,'Z')}" fill="#3aa0c8" fill-opacity=".55" stroke="#135f7d" stroke-width="${2*k}" ${o.lake?'':'style="display:none"'}/>`;
    const LC=['#0b7a4b','#1d3f9a','#b3122c'];
    if(o.all)s+=Object.keys(DATA.course).map(q=>`<path d="${line(GEO.routes[q])}" fill="none" stroke="#fff" stroke-width="${7*k}" stroke-linejoin="round"/><path d="${line(GEO.routes[q])}" fill="none" stroke="${LC[DATA.course[q].lv]}" stroke-width="${4*k}" stroke-linejoin="round"/>`).join('');
    if(o.route=='e')s+=`<path d="${line(GEO.routes.e2)}" fill="none" stroke="#fff" stroke-width="${7*k}"/><path d="${line(GEO.routes.e2)}" fill="none" stroke="#c4122f" stroke-width="${3.4*k}" stroke-dasharray="${8*k} ${5*k}"/>`;
    if(o.route)s+=`<path d="${line(GEO.routes[o.route])}" fill="none" stroke="#fff" stroke-width="${8*k}" stroke-linejoin="round"/><path d="${line(GEO.routes[o.route])}" fill="none" stroke="#c4122f" stroke-width="${4*k}" stroke-linejoin="round"/>`;
    const T=(t,px,py,a,cls)=>{const q=(a||'n').length>1,d=(q?19:12)*k,A={e:['start',d,5*k],w:['end',-d,5*k],n:['middle',0,-d],s:['middle',0,q?d*1.65:d*1.9]}[(a||'n')[0]];return `<text class="${cls||''}" x="${px+A[1]}" y="${py+A[2]}" text-anchor="${A[0]}" font-size="${15.5*k}" font-weight="700" stroke="#fff" stroke-width="${4*k}" paint-order="stroke" stroke-linejoin="round">${t}</text>`};
    GEO.peaks.forEach(p=>{if((o.pins||[]).some(i=>Math.hypot(GEO.spots[i][0]-p[1],GEO.spots[i][1]-p[2])<46*k))return;if(o.all&&/明神|六百|霞沢|屏風|南岳/.test(p[0]))return;if(p[1]>x+20*k&&p[1]<x+w-20*k&&p[2]>y+30*k&&p[2]<y+h-10*k&&!(o.labels||[]).some(l=>l[0]==p[0])&&!o.nopk)s+=`<path d="M${p[1]-7*k} ${p[2]+6*k}l${7*k} ${-12*k} ${7*k} ${12*k}z" fill="#1f2226" stroke="#fff" stroke-width="${1.5*k}"/>`+T(p[0],p[1],p[2]-2*k,p[1]>x+w*.84?'w':p[1]<x+w*.12?'e':'n')});
    (o.labels||[]).forEach(l=>s+=`<circle cx="${l[1]}" cy="${l[2]}" r="${5*k}" fill="#1f2226" stroke="#fff" stroke-width="${2*k}"/>`+T(...l));
    if(o.pins)s+=o.pins.map((id,i)=>{const q=GEO.spots[id],f=(o.po||{})[id],p=f?[q[0]+f[0]*k,q[1]+f[1]*k]:q;return `${f?`<path d="M${q[0]} ${q[1]}L${p[0]} ${p[1]}" stroke="#1f2226" stroke-width="${2*k}"/><circle cx="${q[0]}" cy="${q[1]}" r="${3.5*k}" fill="#1f2226" stroke="#fff" stroke-width="${1.2*k}"/>`:''}<g class="pin" data-s="${id}" tabindex="0" role="button" aria-label="${i+1} ${DATA.spot[id].n}"><circle cx="${p[0]}" cy="${p[1]}" r="${27*k}" style="fill:transparent;stroke:none"/><circle cx="${p[0]}" cy="${p[1]}" r="${14*k}" ${DATA.spot[id].approx?`stroke-dasharray="4 3"`:''}/><text x="${p[0]}" y="${p[1]}" font-size="${16*k}">${i+1}</text></g>${o.nm===0?"":T(DATA.spot[id].sn||DATA.spot[id].n,p[0],p[1],(DATA.spot[id].lp||"e")+"1")}`}).join('');
    if(o.all)s+=Object.entries(DATA.course).map(([q,c])=>{const r=GEO.routes[q],p=r[Math.floor(r.length*({a:.45,b:.35,c:.62,d:.55,e:.45,f:.3,g:.45,h:.3,i:.42}[q]))];return `<a href="#walk-${q}" aria-label="コース${c.n} ${c.t}"><circle cx="${p[0]}" cy="${p[1]}" r="${14*k}" fill="${LC[c.lv]}" stroke="#fff" stroke-width="${2.5*k}"/><text x="${p[0]}" y="${p[1]+5.6*k}" font-size="${16*k}" font-weight="700" text-anchor="middle" style="fill:#fff">${c.n}</text></a>`}).join('');
    const km=1000/7.705,L=w>1500?3:w>700?2:w>450?1:.5,bx=x+w-km*L-22*k,by=y+h-16*k;
    s+=`<g stroke="#1f2226" stroke-width="${2.5*k}"><rect x="${bx-8*k}" y="${by-26*k}" width="${km*L+16*k}" height="${36*k}" fill="#fff" fill-opacity=".85" stroke="none"/><path d="M${bx} ${by}h${km*L}m0 ${-5*k}v${10*k}M${bx} ${by-5*k}v${10*k}" fill="none"/></g><text x="${bx+km*L/2}" y="${by-9*k}" font-size="${13*k}" text-anchor="middle">${L}km</text>`;
    return s+'</svg>';
  }
  const js=u=>new Promise((r,j)=>{const e=document.createElement('script');e.src=u;e.onload=r;e.onerror=j;document.head.append(e)});
  let lf;
  function leaflet(){return lf=lf||(document.head.insertAdjacentHTML('beforeend','<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css">'),js('https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js'))}
  return {svg,ll,leaflet};
})();
