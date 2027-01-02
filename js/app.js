(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const TM={};DATA.terms.forEach(t=>TM[t[0]]={id:t[0],n:t[1],y:t[2],lv:t[3],d:t[4],w:t[5]});
const RF={};DATA.refs.forEach(g=>g.l.forEach(r=>RF[r.id]=r));
const CH={};DATA.ch.forEach(c=>CH[c.id]=c);

/* 文章の記号を部品に変える */
window.md=s=>String(s)
  .replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')
  .replace(/\[\[(\w+)(?:\|(.+?))?\]\]/g,(m,i,l)=>{const t=TM[i];if(!t){console.error('用語なし',i);return l||i}return `<span class="term ${t.lv=='a'?'adv':''}" role="button" tabindex="0" data-t="${i}">${l||t.n}</span>`})
  .replace(/\(\((\w+)\)\)/g,(m,i)=>{const r=RF[i];if(!r){console.error('文献なし',i);return ''}return `<a class="cite" href="#ref-${i}">${r.k}</a>`})
  .replace(/\{\{(\w+)\}\}/g,(m,i)=>{if(!DATA.deb[i])console.error('議論なし',i);return `<button class="deb" data-d="${i}">まだ議論中</button>`});
window.photoCredit=k=>{const p=DATA.ph[k],c=DATA.cc[p[2]];return `<span class="cr">写真：<a href="${LINK.commons(p[0])}">${esc(p[1])}</a>${c?`（<a href="${c[1]}">${c[0]}</a>、切り抜き・縮小）`:'（国土画像情報、切り抜き・縮小）'}</span>`};
const photo=(k,cap)=>`<figure class="fig"><img src="img/${k}.jpg" alt="${esc(cap||DATA.ph[k][3])}" loading="lazy"><figcaption>${cap||DATA.ph[k][3]}${photoCredit(k)}</figcaption></figure>`;
const figure=f=>!f?'':f.startsWith('photo:')?photo(f.slice(6)):FIG[f]();

/* ── 画面 ── */
const P={};
P.top=()=>`<div class="hero"><div><h1>上高地 <em>大地のなりたち</em></h1><p class="st">大噴火、隆起、消えた湖</p>
 <p class="lead">穂高の岩壁は、火山灰が固まったもの。平らな上高地は、消えた湖の底。足もとにある岩や地形から、この山と谷がどうできたのかをたどる、登山者のための地質案内です。地質を習ったことがなくても読めます。</p>
 <figure class="ph"><img src="img/kappa.jpg" alt="${DATA.ph.kappa[3]}"><figcaption>${DATA.ph.kappa[3]}${photoCredit('kappa')}</figcaption></figure></div>
 <nav class="order" aria-label="おすすめの順番"><h2 style="margin:16px 0 2px;font-size:20px">おすすめの順番</h2>
 ${[['story','物語を読む','地質の基本から今の焼岳まで、全6章。断面図のつまみを動かして、山の動きを見る。'],['walk','歩くコースを選ぶ','散策2本と登山7本。どこに立ち、どちらを見ればよいかがわかる。'],['find','見たいものから探す','溶岩、氷河、湧き水、断層など。気になるものから場所を引く。'],['model','3Dの地質図を眺める','山の形に、岩の種類を重ねた地図。山のどちら側にどの岩があるかが一目でわかる。'],['terms','用語集で確かめる',`${DATA.terms.length}語。言葉に迷ったら、ここへ。`]].map((o,i)=>`<a href="#${o[0]}"><i>${i+1}</i><div><b>${o[1]}</b><span>${o[2]}</span></div></a>`).join('')}<section class="box" style="margin-top:5px"><h2>使い方</h2><ul><li><span class="term" role="button" tabindex="0" data-t="yoketsu">点線の言葉</span>を押すと、解説が出ます。紫の点線は発展の用語です。</li><li>「もっと詳しく」を開くと、論文に近い内容が読めます。</li><li><button class="deb" data-d="young">まだ議論中</button>は、研究者の意見が分かれている所です。押すと、別の見方がわかります。</li><li><a class="cite" href="#ref-h15">原山 2015</a>のような印は、もとの文献です。</li></ul></section></nav></div>
 <section class="box" style="margin-top:20px"><h2>主な6つの岩</h2><div class="rocks">${Object.values(DATA.rocks).map(r=>`<div class="rock"><i style="background:${r.c}"></i><div><b>${r.n}</b>${r.d}</div></div>`).join('')}</div></section>
 <section class="box" style="margin-top:18px"><h2>歩く前に</h2><p style="margin:0">上高地は、国立公園の特別保護地区であり、国の特別名勝・特別天然記念物です。<b>石は採らず、遊歩道から外れずに</b>観察してください。このサイトの地点は、地形と岩を見るための案内です。通行止めや橋の様子、火山の警戒レベルは、歩く前に各ページの公式リンクで確かめてください。</p></section>`;

P.story=()=>`<div class="pg-h"><h1>物語</h1><span class="sub">全6章。1章から順に読むと、いちばんわかりやすい</span></div>
 <div class="cards">${DATA.ch.map(c=>`<a class="card" href="#${c.id}"><img src="img/${c.img}.jpg" alt="" loading="lazy"><div class="in"><span class="wh">第${c.n}章　${c.w}</span><b>${c.t}</b><p>${c.sum}</p></div></a>`).join('')}</div>`;

P.ch=id=>{const c=CH[id],pv=DATA.ch[c.n-2],nx=DATA.ch[c.n];
 return `<nav class="chs" aria-label="章">${DATA.ch.map(x=>`<a href="#${x.id}" class="${x==c?'on':''}"><i>${x.n}</i>${x.t}</a>`).join('')}</nav>
 <div class="pg-h"><h1>${c.t}</h1><span class="when">${c.w}</span></div><p class="lead">${md(c.lead)}</p>
 ${c.secs.map(s=>{const tx=`<div class="tx">${s.p.map(p=>`<p>${md(p)}</p>`).join('')}${s.more?`<details class="more"><summary>もっと詳しく</summary><div>${md(s.more)}</div></details>`:''}${s.link?`<div class="btns see">${s.link.map(l=>`<a class="btn" href="${l[1]}">${l[0]} ↗</a>`).join('')}</div>`:''}${s.see?`<div class="btns see"><span class="small">見られる場所</span>${s.see.map(i=>`<a class="btn" href="#spot-${i}">${DATA.spot[i].n}</a>`).join('')}</div>`:''}</div>`;
  const big=s.sec!==undefined||s.valley!==undefined,f=s.sec!==undefined?`<div data-sec="${s.sec}"></div>`:s.valley!==undefined?`<div data-val="${s.valley}"></div>`:figure(s.fig);
  return `<section class="sec ${s.full||big?'full':''}"><h2>${s.h}</h2>${tx}<div class="fg">${f}</div></section>`}).join('')}
 <div class="pn">${pv?`<a class="btn" href="#${pv.id}">← ${pv.t}</a>`:'<span></span>'}${nx?`<a class="btn pri" href="#${nx.id}">${nx.t} →</a>`:'<a class="btn pri" href="#walk">歩くコースへ →</a>'}</div>`};
P.chInit=r=>{$$('[data-sec]',r).forEach(e=>FIG.section(e,+e.dataset.sec));$$('[data-val]',r).forEach(e=>FIG.valley(e,+e.dataset.val));FIG.speedInit(r)};

/* 凡例。実地図は地質図を半透明で重ねるので、色もそれに合わせる */
const lgc=(k,live)=>{const l=DATA.leg[k];return live?`rgb(${l.r.map(v=>Math.round((v+255)/2*.92))})`:l.c};
const lgs=(ks,live)=>`<div class="lg">${ks.map(k=>`<span><i style="background:${lgc(k,live)}"></i>${DATA.leg[k].n}</span>`).join('')}</div>`;
const LC=['#0b7a4b','#1d3f9a','#b3122c'];
P.walk=()=>`<div class="pg-h"><h1>歩く</h1><span class="sub">地質を見ながら歩く、${Object.keys(DATA.course).length}つのコース</span></div>
 <div class="wk all"><div class="mp"><div class="mapbox">${MAP.svg({vb:[-500,-600,2060,2220],all:1,labels:[['新穂高',-371,395,'s'],['大正池',169,1223,'e'],['河童橋',381,934,'s'],['徳沢',991,716,'e'],['横尾',1092,290,'e']]})}</div>
  <div class="lg">${DATA.lv.map((n,i)=>`<span><i style="background:${LC[i]}"></i>${n}</span>`).join('')}</div><p class="small" style="margin:4px 0 0">地図の丸い文字を押しても、コースが開きます。</p>
  <section class="lgd" aria-label="地質の凡例"><h2>地質の凡例<span>地図の色と、岩の種類</span></h2>${DATA.legg.map((g,i)=>`<h3>${g}</h3><ul>${Object.entries(DATA.leg).filter(([k,l])=>l.g==i).map(([k,l])=>`<li><i style="background:${l.c}"></i><div><b>${l.n}</b><span>${l.d}</span></div></li>`).join('')}</ul>`).join('')}
  <p class="small">種類と年代の区分は${md('((geo))')}、年代の数字は${md('((h15))')}などによります。ごく狭い範囲にだけ出る岩（それぞれ地図の0.2%未満）は省きました。山の影を重ねているので、同じ岩でも場所によって濃さが変わります。地図は${md('((geo)) ((gsi))')}を加工して作成。</p></section></div>
 <div class="ls">${DATA.lv.map((n,i)=>`<h2 class="h2" style="margin-top:${i?22:0}px">${n}</h2>${Object.entries(DATA.course).filter(([k,c])=>c.lv==i).map(([k,c])=>`<a class="card cs" href="#walk-${k}"><i style="background:${LC[i]}">${c.n}</i><div class="in"><span class="wh">${c.s}　見る場所 ${c.spots.length}か所</span><b>${c.t}</b><p>${c.d}</p><p style="margin-top:6px">${c.spots.map(s=>`<span class="tagc">${DATA.spot[s].n}</span>`).join(' ')}</p></div></a>`).join('')}`).join('')}</div></div>`;

const spotCard=(id,i,k)=>{const s=DATA.spot[id],[la,lo]=s.ll,n=s.n,sh=Object.entries(DATA.course).filter(([q,c])=>q!=k&&c.spots.includes(id)).map(([q,c])=>c.n);
 return `<article class="spot" id="sp-${id}" data-s="${id}"><button data-go="${id}"><i>${i+1}</i><span><b>${n}</b><span>${md(s.see)}</span></span></button><div class="bd">
 ${s.img?`<img src="img/${s.img}.jpg" alt="${esc(s.cap||DATA.ph[s.img][3])}" loading="lazy"><div class="small" style="margin-top:4px">${s.cap||DATA.ph[s.img][3]}${photoCredit(s.img)}</div>`:''}${s.fig?`<div style="margin-top:${s.img?12:0}px">${FIG[s.fig]()}</div>`:''}
 <dl><div><dt>立つ場所と見る方向</dt><dd>${md(s.st)}</dd></div><div><dt>見分けるコツ</dt><dd>${md(s.tip)}</dd></div><div><dt>なぜそうなったか</dt><dd>${md(s.why)}${s.deb?md(`{{${s.deb}}}`):''} ${s.src.split(',').map(x=>md(`((${x}))`)).join('')}</dd></div></dl>
 ${s.cau?`<div class="caut">${md(s.cau)}</div>`:''}
 <div class="lnk"><a class="btn" href="${LINK.geonavi(la,lo,n)}">地質図で見る ↗</a><button class="btn" data-menu aria-expanded="false">登山地図で見る ▾</button><a class="btn" href="#${s.ch}">物語：第${CH[s.ch].n}章</a>
 <div class="menu" hidden>${[['YAMAP',LINK.yamap],['ヤマタイム',LINK.yamatime],['ヤマレコ',LINK.yamareco],['地理院地図',LINK.gsi]].map(l=>`<a class="btn" href="${l[1](la,lo)}">${l[0]} ↗</a>`).join('')}</div></div>
 <p class="small" style="margin:10px 0 0">${s.h?`標高 約${s.h}m　`:''}${s.approx?'位置は、おおよそです。':`緯度${la.toFixed(4)} 経度${lo.toFixed(4)}`}${sh.length?`　コース${sh.join('、')}と共通`:''}</p></div></article>`};
P.course=k=>{const c=DATA.course[k];
 return `<nav class="tags ct" aria-label="コース">${Object.entries(DATA.course).map(([q,x])=>`<a class="btn ${q==k?'on':''}" href="#walk-${q}">${x.n}　${x.sh}</a>`).join('')}</nav>
 <div class="pg-h"><h1 class="ka">${c.t.replace(/〜/g,"〜<wbr>")}</h1><span class="when">${c.s}</span></div><p class="lead" style="margin-bottom:10px">${c.d}</p>
 <div class="pre"><b>歩く前に</b><a class="btn" href="${c.yamap}">${c.yl||'YAMAPのモデルコース'} ↗</a>${c.lv&&(!c.gifu||k=='h')?`<a class="btn" href="${LINK.compass}">登山届（長野県） ↗</a>`:''}${c.gifu?`<a class="btn" href="${LINK.gifu}">登山届（岐阜県） ↗</a>`:''}<a class="btn" href="${LINK.jma}">焼岳の警戒レベル（気象庁） ↗</a><span class="small">石は採らず、歩道から観察してください。通行止めの情報は変わるため、載せていません。</span></div>
 ${c.con?`<div class="pre"><b>つながるコース</b><a class="btn" href="#walk-${c.con[0]}">${DATA.course[c.con[0]].n}　${DATA.course[c.con[0]].t}</a><span class="small">${c.con[1]}</span></div>`:''}
 <div class="wk"><div class="mp"><div class="mapbox" id="mb">${MAP.svg({vb:c.vb,route:k,pins:c.spots,labels:c.lb,po:c.po})}</div>
  <div class="maptools"><button class="btn" id="tl" aria-pressed="false">昔の湖を重ねる</button><button class="btn" id="tg" aria-pressed="false">岩の色を消す</button></div>
  ${lgs(c.g,LIVE)}
  <p class="small" style="margin:6px 0 0">赤い線がコース、番号が見る場所、点線の丸はおおよその位置。${LIVE?'太い黒の線は断層、細い線は岩の境目。':''}この地図のおもな岩を並べました。<a href="#walk">すべての凡例</a>。${md('((geo)) ((gsi))')}を加工して作成。</p></div>
 <div class="ls">${c.spots.map((id,i)=>spotCard(id,i,k)).join('')}
  <p class="small">「地質図で見る」で開く5万分の1地質図は、1990年と1991年の発行です。岩の場所を知るのに便利ですが、滝谷の岩などの年代は古い説のままです。年代はこのサイトの解説を見てください。</p></div></div>`};
P.courseInit=(r,k,sel)=>{const c=DATA.course[k],mb=$('#mb',r);let map,mk={},lk,ov,pick0;
 const pick=(id,sc)=>{$$('.spot',r).forEach(e=>e.classList.toggle('on',e.dataset.s==id));$$('.pin',r).forEach(e=>e.classList.toggle('on',e.dataset.s==id));
  const sv=$('svg',mb);if(sv&&!map){const p=GEO.spots[id],[x,y,w,h]=c.vb,z=k=='c'?.62:.72,nw=w*z,nh=h*z;anim(sv,[Math.max(x,Math.min(x+w-nw,p[0]-nw/2)),Math.max(y,Math.min(y+h-nh,p[1]-nh/2)),nw,nh]);$('#tr',r).hidden=false}
  if(map)map.flyTo(DATA.spot[id].ll,15,{duration:.7});
  if(sc)$('#sp-'+id).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'})};
 const anim=(sv,to)=>{const a=sv.getAttribute('viewBox').split(' ').map(Number),t0=performance.now(),d=matchMedia('(prefers-reduced-motion:reduce)').matches?1:420;const f=n=>{const q=Math.min(1,(n-t0)/d),e=1-Math.pow(1-q,3);sv.setAttribute('viewBox',a.map((v,i)=>(v+(to[i]-v)*e).toFixed(1)).join(' '));if(q<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
 $('.maptools',r).insertAdjacentHTML('beforeend','<button class="btn" id="tr" hidden>全体に戻す</button>');
 $('#tr',r).onclick=e=>{if(map)map.fitBounds(ll(GEO.routes[k]));else anim($('svg',mb),c.vb);e.target.hidden=!map;$$('.on',r).forEach(x=>x.matches('.spot,.pin')&&x.classList.remove('on'))};
 r.onclick=e=>{const p=e.target.closest('.pin');if(p)return pick(p.dataset.s,1);const g=e.target.closest('[data-go]');if(g)return pick(g.dataset.go);const m=e.target.closest('[data-menu]');if(m){const u=$('.menu',m.parentNode);u.hidden=!u.hidden;m.setAttribute('aria-expanded',!u.hidden)}};
 r.onkeydown=e=>{const p=e.target.closest&&e.target.closest('.pin');if(p&&(e.key=='Enter'||e.key==' ')){e.preventDefault();pick(p.dataset.s,1)}};
 const tog=(b,f)=>b.onclick=()=>{const on=b.classList.toggle('on');b.setAttribute('aria-pressed',on);f(on)};
 const ll=a=>a.map(MAP.ll);{const t=$('.ct',r),o=$('.ct .on',r);t.scrollLeft=o.offsetLeft-t.offsetLeft-40}
 tog($('#tl',r),on=>{if(map){on?lk.addTo(map).bringToBack():lk.remove()}else $('.lake',mb).style.display=on?'':'none'});
 tog($('#tg',r),on=>{if(map){ov.setOpacity(on?0:.5)}else $('.gm',mb).style.filter=on?'grayscale(1) brightness(1.25) contrast(.8)':''});
 if(LIVE)MAP.leaflet().then(()=>{if(!mb.isConnected)return;mb.innerHTML='<div class="lf"></div>';map=L.map(mb.firstChild,{scrollWheelZoom:false});map.attributionControl.setPrefix('<a href="https://leafletjs.com/">Leaflet</a>');
  L.tileLayer('https://cyberjapandata.gsi.go.jp/xyz/std/{z}/{x}/{y}.png',{maxZoom:17,attribution:'<a href="https://maps.gsi.go.jp/development/ichiran.html">地理院タイル</a>'}).addTo(map);
  ov=L.tileLayer('https://gbank.gsj.jp/seamless/v2/api/1.2/tiles/{z}/{y}/{x}.png?layer=glf',{maxZoom:17,maxNativeZoom:13,opacity:.5,attribution:'<a href="https://gbank.gsj.jp/seamless/">産総研 シームレス地質図V2</a>'}).addTo(map);
  lk=L.polygon(ll(GEO.lake),{color:'#135f7d',weight:1.5,fillColor:'#3aa0c8',fillOpacity:.5});
  L.polyline(ll(GEO.routes[k]),{color:'#c4122f',weight:4}).addTo(map);if(k=='e')L.polyline(ll(GEO.routes.e2),{color:'#c4122f',weight:3.5,dashArray:'8 6'}).addTo(map);
  c.spots.forEach((id,i)=>{const f=(c.po||{})[id]||[0,0];L.marker(DATA.spot[id].ll,{title:DATA.spot[id].n,icon:L.divIcon({className:'',iconSize:[32,32],iconAnchor:[16-f[0],16-f[1]],html:`<svg width="32" height="32" class="pin" data-s="${id}" style="overflow:visible">${f[0]?`<path d="M16 16L${16-f[0]} ${16-f[1]}" stroke="#1f2226" stroke-width="2"/><rect x="${13-f[0]}" y="${13-f[1]}" width="6" height="6" rx="3" fill="#1f2226"/>`:''}<circle cx="16" cy="16" r="14"/><text x="16" y="17" font-size="16">${i+1}</text></svg>`})}).addTo(map)});
  map.fitBounds(ll(GEO.routes[k]),{padding:[14,14]});$('#tr',r).hidden=false;if($('#tl').classList.contains('on'))lk.addTo(map).bringToBack();if(sel)map.setView(DATA.spot[sel].ll,15)}).catch(()=>{});
 if(sel)setTimeout(()=>pick(sel,1),60)};

P.find=t=>{t=DATA.tag[t]?t:'';const L=Object.entries(DATA.spot).filter(([k,s])=>!t||s.tag.includes(t)),no=k=>{const c=DATA.course[DATA.spot[k].c];return c.n+(c.spots.indexOf(k)+1)};
 return `<div class="pg-h"><h1>見たいものから探す</h1><span class="sub">${L.length}か所</span></div>
 <div class="tags"><a class="btn ${t?'':'on'}" href="#find">すべて</a>${Object.entries(DATA.tag).map(([k,n])=>`<a class="btn ${k==t?'on':''}" href="#find-${k}">${n}</a>`).join('')}</div>
 ${Object.entries(DATA.course).map(([q,c])=>{const g=L.filter(([k,s])=>s.c==q);return g.length?`<h2 class="h2">${c.n}　${c.t}<span class="small" style="margin-left:10px;font-family:var(--sans);font-weight:400">${DATA.lv[c.lv]}</span></h2><div class="cards">${g.map(([k,s])=>`<a class="card" href="#spot-${k}">${s.img?`<img src="img/${s.img}.jpg" alt="" loading="lazy">`:''}<div class="in"><span class="wh">${no(k)}　${DATA.course[s.c].t}</span><b>${s.n}</b><p>${s.see}</p><p style="margin-top:8px">${s.tag.map(x=>`<span class="tagc">${DATA.tag[x]}</span>`).join(' ')}</p></div></a>`).join('')}</div>`:''}).join('')}`};

const V=[['s','南から','上高地の上空から、北の穂高を見る。赤い滝谷の岩が西側に、淡い色の火山灰の岩が稜線に並ぶ。',200],['w','西から','岐阜県側から見る。赤い滝谷の岩が、広い範囲に顔を出している。',270],['e','東から','長野県側の常念岳の方から見る。手前の黄色が海の地層、谷の奥が火山灰の岩。',90]];
P.model=()=>`<div class="pg-h"><h1>3Dの地質図</h1><span class="sub">山の形に、岩の種類を重ねた地図</span></div>
 <p class="lead">同じ穂高でも、西と東で岩が違います。向きを切り替えて見くらべてください。山全体が東へ傾いたために、西側では地下の深い所の岩まで見えています。</p>
 <div class="views">${V.map((v,i)=>`<button class="btn ${i?'':'on'}" data-v="${i}">${v[1]}</button>`).join('')}<a class="btn pri" id="m3a" href="#">自分で回してみる ↗</a></div>
 <figure class="fig m3"><div id="m3"></div><figcaption id="m3c"></figcaption></figure>
 ${lgs(['taki','tuff','dyke','yake','sed','fan','ter','gran','sea','mix','cht','kasa','kasl'])}
 <p class="small">画像は、産総研地質調査総合センター「20万分の1日本シームレス地質図V2」の3D表示（MyMap3D）から作成。「自分で回してみる」を押すと、同じ3D地図が産総研のサイトで開きます。表示まで数秒かかります。ここにない色は、<a href="#walk">歩くページの凡例</a>で確かめられます。</p>`;
P.modelInit=r=>{const go=i=>{const v=V[i];$$('[data-v]',r).forEach((b,k)=>b.classList.toggle('on',k==i));$('#m3a',r).href=LINK.m3('',v[3]);
  $('#m3',r).innerHTML=LIVE?`<iframe src="${LINK.m3('',v[3])}" title="3Dの地質図" loading="lazy"></iframe>`:`<img src="img/v_${v[0]}.jpg" alt="${v[1]}見た3D地質図">`;$('#m3c',r).textContent=v[2]};
 r.onclick=e=>{const b=e.target.closest('[data-v]');if(b)go(+b.dataset.v)};go(0)};

P.terms=()=>`<div class="pg-h"><h1>用語集</h1><span class="sub">${DATA.terms.length}語</span></div>
 <div class="tools"><input type="search" id="tq" placeholder="言葉で探す" aria-label="言葉で探す"><span class="seg" id="tl2"><button data-l="" class="on">すべて</button><button data-l="b">基本</button><button data-l="a">発展</button></span></div><div class="terms" id="tls"></div>`;
P.termsInit=r=>{let l='';const q=$('#tq',r),f=()=>{const k=q.value.trim();const a=DATA.terms.filter(t=>(!l||t[3]==l)&&(!k||(t[1]+t[2]+t[4]).includes(k))).sort((x,y)=>x[2].localeCompare(y[2],'ja'));$('#tls',r).innerHTML=a.map(t=>`<article class="tcard"><h3>${t[1]}<span class="yo">${t[2]}</span></h3><span class="badge ${t[3]}">${t[3]=='b'?'基本':'発展'}</span><p>${t[4]}</p>${t[5]?`<a class="btn" href="${LINK.wiki(t[5])}">W　ウィキペディアで読む ↗</a>`:''}</article>`).join('')||'<p>見つかりませんでした。ひらがなや短い言葉で試してください。</p>'};
 q.oninput=f;$('#tl2',r).onclick=e=>{const b=e.target.closest('button');if(!b)return;l=b.dataset.l;$$('#tl2 button',r).forEach(x=>x.classList.toggle('on',x==b));f()};f()};

P.refs=()=>`<div class="pg-h"><h1>参考文献</h1></div><p class="lead">まず読むなら一般向けの本から。論文は、無料で読めるものにその旨を書きました。「全文を確認」と書いていないものは、要旨や一部だけを読んで引用しています。</p>
 ${DATA.refs.map(g=>`<h2 class="h2">${g.g}</h2><div class="reflist">${g.l.map(x=>{const u=x.doi?'https://doi.org/'+x.doi:x.u;return `<article class="ref" id="rf-${x.id}"><b>${x.t}</b><p>${x.a}</p><p>${x.n}</p><p class="btns" style="margin-top:8px">${u?`<a class="btn" href="${u}">開く ↗</a>`:''}${x.u2?`<a class="btn" href="${x.u2[1]}">${x.u2[0]} ↗</a>`:''}<span class="small">確認した範囲：${x.r}</span></p></article>`}).join('')}</div>`).join('')}
 <h2 class="h2">写真</h2><p class="small">写真は、自由に使えるライセンスで公開されているものを、切り抜きや縮小をして使いました。</p><ul class="small">${Object.values(DATA.ph).map(p=>{const c=DATA.cc[p[2]];return `<li><a href="${LINK.commons(p[0])}">${esc(p[0])}</a>　${esc(p[1])}　${c?`<a href="${c[1]}">${c[0]}</a>`:'国土画像情報'}</li>`}).join('')}</ul>
 <h2 class="h2">図と地図</h2><p class="small">断面図と説明図は、このサイトのために描き起こしました。地図と3D地質図は、産総研地質調査総合センター「20万分の1日本シームレス地質図V2」と国土地理院「地理院タイル」を加工して作成しました。</p>`;

/* ── 解説の小窓 ── */
const dlg=$('#dlg'),box=$('.dlg',dlg);
const show=h=>{box.innerHTML=`<button class="x" aria-label="閉じる">✕</button>`+h;if(!dlg.open)dlg.showModal();box.scrollTop=0};
const used=id=>{const k='[['+id,a=[];DATA.ch.forEach(c=>JSON.stringify(c).includes(k)&&a.push(`<a class="btn" href="#${c.id}">第${c.n}章</a>`));Object.entries(DATA.spot).forEach(([i,s])=>JSON.stringify(s).includes(k)&&a.push(`<a class="btn" href="#spot-${i}">${s.n}</a>`));return a};
const term=id=>{const t=TM[id],u=used(id);show(`<span class="badge ${t.lv}">${t.lv=='b'?'基本':'発展'}</span><h2>${t.n}</h2><p class="small">${t.y}</p><p>${t.d}</p>${u.length?`<div class="btns" style="margin-bottom:10px"><span class="small">この用語が出てくる所</span>${u.join('')}</div>`:''}<div class="btns">${t.w?`<a class="btn" href="${LINK.wiki(t.w)}">W　ウィキペディアで読む ↗</a>`:''}<a class="btn" href="#terms">用語集で見る</a></div>`)};
const deb=id=>{const d=DATA.deb[id];show(`<span class="deb" style="margin:0">まだ議論中</span><h2>${d.t}</h2>${md(d.h)}`)};
document.addEventListener('click',e=>{const t=e.target.closest('[data-t]');if(t)return term(t.dataset.t);const d=e.target.closest('[data-d]');if(d)return deb(d.dataset.d);if(e.target==dlg||e.target.closest('.dlg .x')||(e.target.closest('#dlg a[href^="#"]')))dlg.close()});

document.addEventListener('keydown',e=>{const t=e.target.closest&&e.target.closest('.term');if(t&&(e.key=='Enter'||e.key==' ')){e.preventDefault();term(t.dataset.t)}});

/* ── 行き先の切り替え ── */
const NAV=[['top','トップ'],['story','物語'],['walk','歩く'],['find','見たいものから探す'],['model','3D地質図'],['terms','用語集'],['refs','参考文献']];
$('#nav').innerHTML=NAV.map(n=>`<a href="#${n[0]}">${n[1]}</a>`).join('');
function route(){
  const h=decodeURIComponent(location.hash.slice(1))||'top',m=$('#app');let tab='top',title='';
  const r=document.createElement('div');r.className='pg';let init;
  const [a,b]=h.split(/-(.*)/);
  if(CH[h]){tab='story';r.innerHTML=P.ch(h);init=()=>P.chInit(r);title=CH[h].t}
  else if(a=='spot'&&DATA.spot[b]){tab='walk';const k=DATA.spot[b].c;r.innerHTML=P.course(k);init=()=>P.courseInit(r,k,b);title=DATA.spot[b].n}
  else if(a=='walk'&&DATA.course[b]){tab='walk';r.innerHTML=P.course(b);init=()=>P.courseInit(r,b);title=DATA.course[b].t}
  else if(a=='find'){tab='find';r.innerHTML=P.find(b);title='見たいものから探す'}
  else if(a=='ref'&&RF[b]){tab='refs';r.innerHTML=P.refs();init=()=>{const e=$('#rf-'+b);e.classList.add('hit');e.scrollIntoView({block:'center'})};title='参考文献'}
  else {const k=P[h]&&NAV.some(n=>n[0]==h)?h:'top';tab=k;r.innerHTML=P[k]();init=P[k+'Init']&&(()=>P[k+'Init'](r));title=k=='top'?'':NAV.find(n=>n[0]==k)[1]}
  m.replaceChildren(r);scrollTo(0,0);init&&init();
  $$('#nav a').forEach(x=>{const on=x.getAttribute('href')=='#'+tab;x.classList.toggle('on',on);on?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current');if(on)$('#nav').scrollLeft=x.offsetLeft-$('#nav').offsetLeft-50});
  document.title=(title?title+' | ':'')+'上高地 大地のなりたち';
}
addEventListener('hashchange',route);route();
})();
