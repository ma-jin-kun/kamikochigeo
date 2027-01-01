/* 図をつくる部品。数字はすべて data.js の出典にもとづく。模式図は「模式図」と明記する */
window.FIG = {};
(function(){
const big=()=>innerWidth<=640?1.35:1;
const S=(vb,body,label)=>{const q=big();if(q>1)body=body.replace(/font-size="([\d.]+)"/g,(m,v)=>`font-size="${(v*q).toFixed(1)}"`);return `<svg class="dg" viewBox="0 0 ${vb}" role="img" aria-label="${label}">${body}</svg>`};
const fig=(inner,cap)=>`<figure class="fig">${inner}<figcaption>${cap}</figcaption></figure>`;
const rnd=s=>()=>{s=Math.imul(s^s>>>15,2246822519)+1|0;return((s^s>>>13)>>>0)/4294967296};
FIG.wrap=fig;

/* 岩の3つのでき方 */
FIG.rock3=()=>{
  const r=rnd(7);let a='',b='',c='';
  const cols=['#f4f0ea','#dfd9d2','#f2d5cf','#e7e2da','#2c2b2b','#f7f4ef','#4a4642'];
  const pts=[];for(let y=0;y<6;y++)for(let x=0;x<7;x++)pts.push([x*26+r()*16-6,y*26+r()*16-6]);
  pts.forEach((p,i)=>{const k=5+Math.floor(r()*2),R=17+r()*6;let d='';for(let j=0;j<k;j++){const t=j/k*6.283+r()*.5;d+=(j?'L':'M')+(p[0]+R*Math.cos(t)).toFixed(0)+' '+(p[1]+R*Math.sin(t)).toFixed(0)}a+=`<path d="${d}Z" fill="${cols[Math.floor(r()*cols.length)]}" stroke="#b9b2a8" stroke-width=".8"/>`});
  for(let i=0;i<70;i++)b+=`<rect x="${(r()*160).toFixed(0)}" y="${(r()*150).toFixed(0)}" width="${(3+r()*5).toFixed(1)}" height="${(3+r()*4).toFixed(1)}" fill="#dde3dc"/>`;
  for(let i=0;i<9;i++)b+=`<ellipse cx="${(r()*160).toFixed(0)}" cy="${(8+i*17).toFixed(0)}" rx="${(14+r()*14).toFixed(0)}" ry="3" fill="#333b38"/>`;
  ['#d8c48f','#5d5a55','#cdb67c','#6b6760','#e0cf9f','#55524d','#cbb47b','#767068'].forEach((f,i)=>c+=`<path d="M0 ${i*20} Q40 ${i*20-5} 80 ${i*20} T160 ${i*20} V${i*20+21} H0Z" fill="${f}"/>`);
  const p=(x,id,g,bg,t1,t2,t3)=>`<clipPath id="${id}"><rect width="160" height="150" rx="6"/></clipPath><g transform="translate(${x} 30)"><g clip-path="url(#${id})"><rect width="160" height="150" fill="${bg}"/>${g}</g></g><text x="${x+80}" y="20" text-anchor="middle" font-size="15" font-weight="700">${t1}</text><text x="${x+80}" y="200" text-anchor="middle" font-size="14">${t2}</text><text x="${x+80}" y="219" text-anchor="middle" font-size="12.5" fill="#666d76" style="fill:#666d76">${t3}</text>`;
  return fig(S('540 226',p(8,'k1',a,'#eee','地下で','粒が粗い','滝谷の岩、花崗岩')+p(190,'k2',b,'#75817a','火山で','つぶれた黒い筋','穂高の溶結凝灰岩')+p(372,'k3',c,'#ddd','海の底で','しま模様','砂岩、泥岩'),'岩の3つのでき方'),'岩の表面の見え方（模式図）。まず、粒が見えるか、しまがあるかを確かめる。');
};
FIG.updown=()=>fig(S('540 250',`<rect width="540" height="250" fill="#e8f1f4"/><path d="M0 250V190L90 168 170 96 215 120 268 52 318 104 352 86 430 160 540 186V250Z" fill="#cfc6b6"/><path d="M0 250V232Q270 120 540 232V250Z" fill="var(--r-taki)"/>
 <path d="M90 168 150 40 260 6 360 26 430 160" fill="none" stroke="#8a8f95" stroke-width="2" stroke-dasharray="6 5"/>
 <g stroke="#a8480f" stroke-width="5" fill="none"><path d="M160 238v-34m-9 11 9-12 9 12M245 238v-50m-9 11 9-12 9 12M330 238v-44m-9 11 9-12 9 12"/></g>
 <g stroke="#0b5f66" stroke-width="4" fill="none"><path d="M196 50l-26 30m2-13-3 14 14-3M340 50l26 26m-14-2 15 3-3-15"/></g>
 <text x="532" y="30" font-size="15" text-anchor="end">雨・川・氷が削る</text><text x="532" y="236" font-size="15" font-weight="700" text-anchor="end">下から持ち上がる</text><text x="16" y="36" font-size="13">点線：削られて</text><text x="16" y="57" font-size="13">なくなった部分</text>`,'隆起と侵食の模式図'),'上の岩が削られると、地下深くの岩が地表に近づく（模式図）。');
FIG.clock=()=>{const st=[['固まった直後',0],['しばらく後',.35],['もっと後',.7]];return fig(S('540 210',st.map((s,i)=>{let g='';for(let k=0;k<20;k++){const on=(k*7%20)<s[1]*20;g+=`<circle cx="${(k%5)*24+32}" cy="${Math.floor(k/5)*24+28}" r="9" fill="${on?'#0f7f86':'#e9d9bd'}" stroke="#7c7466"/>`}return `<g transform="translate(${i*182+6} 20)"><rect width="160" height="128" rx="10" fill="#fff" stroke="#c9c0ae"/>${g}</g><text x="${i*182+86}" y="172" font-size="14.5" text-anchor="middle">${s[0]}</text>${i<2?`<path d="M${i*182+168} 84h16m-6-5 6 5-6 5" stroke="#1f2226" fill="none" stroke-width="1.6"/>`:''}`}).join('')+`<circle cx="120" cy="196" r="7" fill="#e9d9bd" stroke="#7c7466"/><text x="132" y="201" font-size="13">もとの元素</text><circle cx="270" cy="196" r="7" fill="#0f7f86"/><text x="282" y="201" font-size="13">変わった元素</text>`,'放射年代のしくみ'),'鉱物の中の元素が、決まった速さで入れ替わる。割合を数えれば、時間がわかる（模式図）。')};
FIG.scale=()=>`<div class="box scale">${[['11センチ','大正池ができた（約110年前）'],['4メートル','焼岳の丸い溶岩（約4000年前）'],['12.4メートル','谷がせき止められ、湖になった（約1万2400年前）'],['20〜30メートル','涸沢カールに氷河（約3万〜2万年前）'],['60メートル','氷河が横尾谷まで（約6万年前）'],['1.4キロ','滝谷の岩が固まり始めた（約140万年前）'],['1.76キロ','超巨大噴火（約176万年前）'],['59キロ','奥又白花崗岩ができた（約5900万年前）']].map(r=>`<div><b>${r[0]}</b><span>${r[1]}</span></div>`).join('')}<p class="small" style="margin:8px 0 0">1年＝1ミリに縮めた長さ。超巨大噴火は約1.8キロ先なのに、上高地の湖は12メートル先です。</p></div>`;
FIG.ash=()=>`<div class="box scale"><div><b>700km³</b><span>噴き出した火山灰の量。長野県の全体に均等に積むと、厚さ約50メートルになる。</span></div><div><b>3000km²</b><span>最初の噴火の火砕流が覆った広さ。東京都の面積の1.4倍ほど。</span></div><div><b>1500m以上</b><span>カルデラの中にたまった、固まった火山灰の厚さ。</span></div><p class="small" style="margin:8px 0 0">量、広さ、厚さは原山（2015）。長野県と東京都との比較は、このサイトで計算しました。</p></div>`;

/* 岩の年齢くらべ */
FIG.young=()=>{const X=v=>500-v*94;const rows=[['小烏岩体（山梨県）',4.4,4.4,'それまでの国内記録','#8d949b'],['イナムム岩体（ガダルカナル島）',2,2.5,'それまでの世界記録','#8d949b'],['滝谷花崗閃緑岩',1.36,1.67,'1992年に世界記録','#d9545d'],['黒部川花崗岩',.72,.84,'2013年の論文で、さらに若い','#0f7f86']];
 return fig(S('540 300',[0,1,2,3,4,5].map(v=>`<path d="M${X(v)} 20V252" stroke="#ddd5c6"/><text x="${X(v)}" y="272" font-size="13" text-anchor="middle">${v?v*100+'万':'今'}</text>`).join('')+`<text x="270" y="293" font-size="13" text-anchor="middle">何年前に固まったか</text>`+rows.map((r,i)=>{const y=46+i*56,x0=X(r[2]),x1=X(r[1]);return `<text x="30" y="${y-12}" font-size="14.5" font-weight="700" stroke="#fffdf9" stroke-width="5" paint-order="stroke">${r[0]}</text><text x="510" y="${y-12}" font-size="12.5" text-anchor="end" stroke="#fffdf9" stroke-width="5" paint-order="stroke">${r[3]}</text>`+(r[1]==r[2]?`<circle cx="${x0}" cy="${y+4}" r="7" fill="${r[4]}"/>`:`<rect x="${x0}" y="${y-3}" width="${x1-x0}" height="14" rx="7" fill="${r[4]}"/>`)}).join(''),'若い花崗岩の年齢くらべ'),'地表で見られる花崗岩のなかまの年齢。横に長いものは、報告された年代の幅。滝谷は約140万年前と約158万年前（誤差つき）をまとめて示した。')};

/* 氷河 */
FIG.ice2=()=>{const P=(f)=>`<path d="M0 30L40 34 62 62 92 90 150 96 196 102 250 150 300 176 356 198 420 216 540 226V250H0Z" fill="#cbb9a2"/>`;
 const sc=(y,t,ice,l,c)=>`<g transform="translate(0 ${y})"><rect width="540" height="250" fill="#e8f1f4"/>${ice}${P()}<text x="14" y="242" font-size="16" font-weight="700">${t}</text>${l}</g>`;
 return fig(S('540 516',sc(0,'約6万年前（横尾氷期）',`<path d="M40 34Q70 22 120 40 200 52 260 112 320 142 372 203L356 198 300 176 250 150 196 102 150 96 92 90 62 62Z" fill="#9fd2e8" stroke="#4d97b5"/>`,`<path d="M366 200q10-16 22 8z" fill="#8a7a66"/><text x="392" y="190" font-size="14">先端は約1700m</text><text x="150" y="36" font-size="14">谷を埋める長い氷河</text>`)+sc(262,'約3万〜2万年前（涸沢氷期）',`<path d="M40 34Q70 30 110 58 160 70 198 103L150 96 92 90 62 62Z" fill="#9fd2e8" stroke="#4d97b5"/>`,`<path d="M192 102q8-14 20 11z" fill="#8a7a66"/><text x="204" y="84" font-size="14">カールの中だけ</text><text x="6" y="24" font-size="13">稜線 約3100m</text><text x="106" y="128" font-size="13">涸沢 約2300m</text><text x="536" y="216" font-size="13" text-anchor="end">横尾 1620m</text>`),'2回の氷河の大きさ'),'涸沢から横尾谷までを横から見た模式図。茶色の小さな盛り上がりが、氷河の残した土手（モレーン）。')};
FIG.iceform=()=>fig(S('540 210',`<g><path d="M34 72Q96 70 152 90L120 142H62Z" fill="#9fd2e8"/><path d="M8 150L30 40Q48 140 92 138Q140 136 158 60L172 150Z" fill="#cbb9a2"/><text x="90" y="184" text-anchor="middle" font-size="15" font-weight="700">カール</text><text x="90" y="203" text-anchor="middle" font-size="12.5">スプーンでえぐった形</text></g>
 <g transform="translate(184 0)"><path d="M0 150V36Q16 128 50 134H122Q156 128 172 36V150Z" fill="#cbb9a2"/><path d="M66 36 86 128 106 36" fill="none" stroke="#6a7079" stroke-dasharray="5 4" stroke-width="2"/><text x="86" y="30" text-anchor="middle" font-size="12.5">点線：川のV字谷</text><text x="86" y="184" text-anchor="middle" font-size="15" font-weight="700">U字谷</text><text x="86" y="203" text-anchor="middle" font-size="12.5">底が広く、両側が急</text></g>
 <g transform="translate(366 0)"><path d="M0 150V90L172 128V150Z" fill="#cbb9a2"/><path d="M0 46Q70 56 106 116L0 92Z" fill="#9fd2e8"/><path d="M98 111Q116 74 140 121Z" fill="#8a7a66"/><g fill="#5f5446"><circle cx="113" cy="102" r="4"/><circle cx="122" cy="108" r="5"/><circle cx="118" cy="94" r="3"/></g><text x="86" y="184" text-anchor="middle" font-size="15" font-weight="700">モレーン</text><text x="86" y="203" text-anchor="middle" font-size="12.5">氷が残した土手</text></g>`,'カール、U字谷、モレーンの形'),'水色が氷、茶色が岩（模式図）。');

/* 羊背岩、西穂の岩の境目、二重山稜 */
FIG.sheep=()=>fig(S('540 190',`<rect width="540" height="190" fill="#e8f1f4"/><path d="M0 46H540V126L420 130 372 126 364 102 352 106 340 84 330 64 270 68 190 72 120 122 60 150 0 146Z" fill="#9fd2e8"/><path d="M0 146Q60 150 120 122 190 72 270 66 330 62 340 82L352 104 364 100 372 124 420 128 540 124V190H0Z" fill="#b9b0a0"/><g stroke="#5f5446" stroke-width="2.5"><path d="M150 110l34-22M176 104l36-21M206 88l34-12M232 84l34-9M196 104l28-15"/></g><path d="M30 76H190m-14-8 15 8-15 8" stroke="#0b5f66" stroke-width="4" fill="none"/><text x="30" y="36" font-size="15" font-weight="700">氷河の流れ →</text><text x="196" y="150" text-anchor="middle" font-size="14">上流側：丸くなめらか、すじが並ぶ</text><text x="530" y="176" text-anchor="end" font-size="14">下流側：角ばって、はがれた形</text>`,'羊背岩のでき方'),'羊背岩を横から見た模式図。氷が通った上流側だけが磨かれる。');
FIG.nishiho=()=>fig(S('540 230',`<rect width="540" height="230" fill="#e8f1f4"/><path d="M0 230V168Q60 150 104 146 150 128 196 126 240 124 286 104L320 92V230Z" fill="var(--r-taki)"/><path d="M276 109L320 92 372 70 396 44 412 50 440 36 470 20 540 26V230H236Z" fill="#8c9188"/><path d="M286 104L236 230" stroke="#1f2226" stroke-width="2.5" stroke-dasharray="7 5"/><path d="M0 164Q60 146 104 142 150 124 196 122 240 120 286 100L320 88 372 66 396 40 412 46 440 32" stroke="#fff" stroke-width="3" fill="none"/><text x="104" y="132" text-anchor="middle" font-size="14">西穂山荘</text><text x="204" y="110" text-anchor="middle" font-size="14">丸山</text><text x="412" y="30" text-anchor="middle" font-size="14">独標</text><text x="110" y="200" text-anchor="middle" font-size="15" font-weight="700">滝谷の岩（白っぽい）</text><text x="420" y="150" text-anchor="middle" font-size="15" font-weight="700" style="fill:#fff">火山灰の岩</text><text x="420" y="172" text-anchor="middle" font-size="15" font-weight="700" style="fill:#fff">（暗い灰色）</text>`,'西穂の稜線の断面'),'西穂の稜線を横から見た模式図。点線が岩の境目で、昔のカルデラの底にあたる。地下の傾きは省いて描いた。');
FIG.dbl=()=>{const one=(x,b,t)=>`<g transform="translate(${x} 0)"><rect width="260" height="180" fill="#e8f1f4"/>${b}<text x="130" y="204" text-anchor="middle" font-size="15" font-weight="700">${t}</text></g>`;return fig(S('540 212',one(0,'<path d="M0 180L96 52Q130 22 164 52L260 180Z" fill="#cfc77e"/><path d="M196 74v44m-8-11 8 12 8-12" stroke="#a8480f" stroke-width="4" fill="none"/><text x="212" y="90" font-size="13">重み</text>','ふつうの尾根')+one(280,'<path d="M0 180L96 52 112 40 134 74 150 76 172 60 196 84 260 180Z" fill="#cfc77e"/><path d="M112 40Q128 120 222 178M172 60Q184 120 246 170" stroke="#a8480f" stroke-width="2.5" stroke-dasharray="7 5" fill="none"/><path d="M134 75H150" stroke="#2c86a8" stroke-width="6"/><text x="142" y="26" text-anchor="middle" font-size="14">2本の尾根</text><text x="88" y="112" font-size="13">くぼみ</text><path d="M128 100L140 82" stroke="#1f2226"/>','片側がずれ落ちた尾根'),'二重山稜のでき方'),'二重山稜のでき方の模式図。山が自分の重みで谷の方へゆっくりずれ、間に細長いくぼみが残る。')};

/* 湖・決壊・大正池 */
FIG.flood=()=>{const one=(x,t,lake,ex)=>`<g transform="translate(${x} 0)"><rect width="260" height="190" fill="#e8f1f4"/>${lake}<path d="M0 190V60L26 96 60 150 150 150 176 ${ex?'138 190 140':'84 190 82'} 214 ${ex?150:130} 260 172V190Z" fill="#cbb9a2"/>${ex?'<path d="M168 30L204 190" stroke="#a8480f" stroke-width="3" stroke-dasharray="7 5"/><path d="M62 146H150Q182 132 214 147 238 154 258 168" stroke="#2f8fb0" stroke-width="6" fill="none"/><text x="212" y="34" text-anchor="middle" font-size="12.5">断層</text><text x="252" y="126" font-size="13" text-anchor="end" stroke="#fff" stroke-width="4" paint-order="stroke">長野県側へ</text>':'<text x="100" y="118" text-anchor="middle" font-size="15">古上高地湖</text><text x="190" y="66" text-anchor="middle" font-size="12.5">低い稜線</text>'}<text x="130" y="214" text-anchor="middle" font-size="15" font-weight="700">${t}</text></g>`;
 return fig(S('540 222',one(0,'湖があったころ','<path d="M20 88H176V150H40Z" fill="#9cc9dc"/>',0)+one(280,'出口が崩れて決壊','',1),'湖の決壊の仮説'),'有力な仮説を示した模式図。断層の地震で、低い稜線にあった出口が崩れたと考える。')};
FIG.silt=()=>fig(S('540 112',`<text x="8" y="36" font-size="14.5">使い始めたころ</text><rect x="160" y="18" width="285" height="28" fill="#3a93ad"/><text x="452" y="38" font-size="15" font-weight="700">71万m³</text><text x="8" y="90" font-size="14.5">1976年</text><rect x="160" y="72" width="32" height="28" fill="#3a93ad"/><text x="200" y="92" font-size="15" font-weight="700">8万m³</text>`,'大正池の容量の変化'),'大正池に貯められる水の量。1977年から、毎年およそ1.8万立方メートルの土砂を取り除くことを目標に、工事が続く（ダム水源地ネット）。');
FIG.notch=()=>fig(S('540 260',`<rect width="540" height="260" fill="#e8f1f4"/><path d="M0 120L40 92 78 50 108 72 150 28 196 70 236 62 276 96 306 104 318 128 300 260H0Z" fill="#b9b0a0"/><path d="M318 128L342 150 366 128 400 116 440 134 500 150 540 176V260H300Z" fill="var(--r-gran)"/><path d="M300 260L334 146" stroke="#a8480f" stroke-width="3" stroke-dasharray="7 5"/><path d="M0 260V226Q140 214 270 232T540 222V260Z" fill="#6d8a63"/><path d="M342 96v40m-7-10 7 11 7-11" stroke="#1f2226" stroke-width="2.4" fill="none"/><text x="342" y="88" text-anchor="middle" font-size="16" font-weight="700">ひょうたん池のコル</text><text x="150" y="20" text-anchor="middle" font-size="14">明神岳</text><text x="120" y="150" text-anchor="middle" font-size="15">火山灰の岩</text><text x="120" y="170" text-anchor="middle" font-size="13">（カルデラの中）</text><text x="436" y="180" text-anchor="middle" font-size="15">古い花崗岩</text><text x="436" y="200" text-anchor="middle" font-size="13">（カルデラの外）</text>`,'下白沢から見た稜線の模式図'),'下白沢の出合から見る稜線の模式図。実際の形は現地で確かめてください。点線がカルデラの縁。');
FIG.lakemap=()=>fig(MAP.svg({vb:[60,560,1050,872],lake:1,labels:[['大正池',169,1223,'e'],['河童橋',372,930,'e'],['明神',690,866,'n'],['徳沢',991,716,'e'],['六百山',512,1106,'s']]}),'水色が、標高1550メートルより低い所（約6.4平方キロメートル）。地図は今の地形。');
FIG.yakephoto=()=>`<figure class="fig"><div style="position:relative"><img src="img/yake.jpg" alt="大正池から見た焼岳">${[[16,38,1],[44,11,2],[76,36,3]].map(a=>`<span style="position:absolute;left:${a[0]}%;top:${a[1]}%;width:30px;height:30px;margin:-15px;border-radius:50%;background:#fff;border:2px solid #1f2226;text-align:center;line-height:26px;font-weight:700;font-family:var(--serif)">${a[2]}</span>`).join('')}</div><figcaption>①約4000年前の溶岩がつくった高まり ②約2300年前の溶岩ドーム ③火砕流がつくった裾野${window.photoCredit?photoCredit('yake'):''}</figcaption></figure>`;

/* ── 速さくらべ ── */
FIG.speed=()=>{const M=48,rows=[['ふつうの山の上限の目安','年2ミリ',0,2,'((yk1))',1],['世界の活発な山が削られる速さ','年2〜7ミリ',2,7,'((her))',1],['滝谷の岩（140万年の平均）','年約3ミリ',0,3,'((h15))',0],['穂高一帯の隆起','年5ミリ',0,5,'((yk1))',0],['北アルプスの若い花崗岩・控えめな仮定','年5〜10ミリ',5,10,'((s19))',0],['黒部川花崗岩','年7.5〜10.2ミリ',7.5,10.2,'((s26))',0],['北アルプスの若い花崗岩・大きめの仮定','年20〜40ミリ',20,40,'((s19))',0],['人の手の爪が伸びる速さ','年約42ミリ',0,42,'((nail))',1]];
 return `<figure class="fig"><div class="spd">${rows.map(r=>`<div class="row"><div>${r[0]} ${md(r[4])}</div><div class="tr"><span class="bar ${r[2]?'rg':''} ${r[5]?'ot':''}" style="left:${r[2]/M*100}%;width:${(r[3]-r[2])/M*100}%"></span><span class="v" style="${r[3]>30?`right:${100-r[2]/M*100}%;padding-right:7px;${r[2]?'':'right:auto;left:0;color:#fff;top:1px;line-height:24px'}`:`left:${r[3]/M*100}%`}">${r[1]}</span></div></div>`).join('')}</div><div class="ax"><div></div><div><span>0</span><span>8</span><span>16</span><span>24</span><span>32</span><span>40</span><span>48ミリ</span></div></div><figcaption>青緑が北アルプス、灰色がくらべる相手。途中から始まる帯は、見積もりの幅。測り方が違う数字を並べているので、大まかな比較として見てください。</figcaption></figure>
 <div class="mul"><b>時間を掛け算してみる</b><div class="btns" style="margin:8px 0"><span class="seg" id="mv">${[3,5,10].map(v=>`<button data-v="${v}" class="${v==3?'on':''}">年${v}ミリ</button>`).join('')}</span></div><label class="small" for="mt">時間</label><input type="range" id="mt" min="0" max="7" step="1" value="3"><output id="mo"></output><p class="small" style="margin:0">削られなかったとした場合の高さです。実際の山は、持ち上がりながら削られるので、この高さにはなりません。</p></div>`};
FIG.speedInit=root=>{const mv=root.querySelector('#mv'),mt=root.querySelector('#mt'),mo=root.querySelector('#mo');if(!mv)return;let v=3;const Y=[1,10,100,1000,1e4,1e5,1e6,1.4e6],N=['1年','10年','100年','1000年','1万年','10万年','100万年','140万年'];
 const cmp=m=>m<.02?'米粒くらい':m<.06?'指の関節1つ分くらい':m<.2?'手のひらの幅くらい':m<1.2?'ひざから腰の高さくらい':m<12?'家の1〜3階くらい':m<120?'ビルの10〜30階くらい':m<400?'東京タワー（333m）に近い':m<1200?'東京タワー（333m）を超える':m<3500?'穂高の標高（3190m）に近い':m<8800?'富士山（3776m）を超える':'エベレスト（8849m）を超える';
 const f=()=>{const m=v*Y[mt.value]/1000;mo.innerHTML=`${N[mt.value]}で <b>${m<1?(m*100).toLocaleString('ja',{maximumFractionDigits:1})+'センチ':m.toLocaleString('ja')+'メートル'}</b><br><span style="font-size:15px;font-family:var(--sans)">${cmp(m)}</span>`;mt.setAttribute('aria-valuetext',N[mt.value])};
 mv.onclick=e=>{const b=e.target.closest('button');if(!b)return;v=+b.dataset.v;mv.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x==b));f()};mt.oninput=f;f()};

/* ── 段階つまみの共通部品 ── */
function stager(el,o){
  const n=o.st.length,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;let raf=0;
  el.innerHTML=`<div class="stage"><div class="sv">${o.svg}<div class="ctrl"><button class="play" aria-label="再生">▶</button><input type="range" min="0" max="${n-1}" step="0.01" value="${o.start||0}" aria-label="時代を動かす"></div></div><div class="sd2"><div class="ticks">${o.st.map((s,i)=>`<button data-i="${i}">${s.b}</button>`).join('')}</div><div class="now"><div><h3></h3><p></p></div>${o.meter?'<div class="meter"></div>':''}</div>${o.lg||''}</div></div>`;
  const R=el.querySelector('input'),P=el.querySelector('.play'),T=[...el.querySelectorAll('.ticks button')],H=el.querySelector('h3'),D=el.querySelector('.now p'),M=el.querySelector('.meter');let last=-1;
  const set=t=>{t=Math.max(0,Math.min(n-1,t));R.value=t;const i=Math.round(t);if(i!=last){last=i;H.textContent=o.st[i].t;D.innerHTML=md(o.st[i].d);T.forEach((b,k)=>b.classList.toggle('on',k==i));R.setAttribute('aria-valuetext',o.st[i].t)}o.draw(t,el);if(M)M.innerHTML=o.meter(t)};
  const stop=()=>{cancelAnimationFrame(raf);raf=0;P.textContent='▶';P.setAttribute('aria-label','再生')};
  const go=(to,cb)=>{if(reduce){set(to);cb&&cb();return}const a=+R.value,t0=performance.now(),du=Math.max(350,Math.abs(to-a)*1300);const f=now=>{if(!el.isConnected)return;const k=Math.min(1,(now-t0)/du);set(a+(to-a)*(k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2));if(k<1)raf=requestAnimationFrame(f);else{raf=0;cb&&cb()}};raf=requestAnimationFrame(f)};
  P.onclick=()=>{if(raf||P.textContent=='❚❚'){stop();clearTimeout(P.t);return}let i=Math.round(+R.value);if(i>=n-1){set(0);i=0}P.textContent='❚❚';P.setAttribute('aria-label','止める');const nx=()=>{if(P.textContent!='❚❚'||!el.isConnected)return;if(i>=n-1){stop();return}i++;go(i,()=>{raf=0;P.t=setTimeout(nx,reduce?2200:1500)})};nx()};
  R.oninput=()=>{stop();clearTimeout(P.t);set(+R.value)};
  T.forEach(b=>b.onclick=()=>{stop();clearTimeout(P.t);go(+b.dataset.i)});
  set(o.start||0);
}
const lerp=(a,b,k)=>a+(b-a)*k;
const mix=(arr,t)=>{const i=Math.min(arr.length-2,Math.floor(t)),k=t-i;return Array.isArray(arr[0])?arr[i].map((v,j)=>lerp(v,arr[i+1][j],k)):lerp(arr[i],arr[i+1],k)};
const hex=(a,b,k)=>'rgb('+[0,1,2].map(i=>Math.round(lerp(parseInt(a.substr(1+i*2,2),16),parseInt(b.substr(1+i*2,2),16),k))).join()+')';

/* ── 断面図1：穂高の東西断面 ── */
const E="124 129 129 130 130 126 122 120 121 126 130 137 137 139 145 152 157 162 167 167 163 158 156 164 175 183 193 200 208 209 208 216 213 207 203 205 220 229 231 224 229 235 244 257 266 274 286 291 293 297 305 315 318 307 291 280 271 261 253 247 244 247 257 263 267 263 257 251 247 245 243 235 223 216 201 199 191 190 186 181 171 164 162 161 160 161 163 167 172 177 179 182 181 187 191 193 199 205 210 217 225 232 240 247 254 261 266 260 254 248 243 239 232 224 217 219 217 218 220 224 226".split(' ').map(v=>v/100);
FIG.section=(el,start)=>{
  const K=42,W=640,Ht=470,X=x=>x*K,Z=z=>(5.6-z)*K,N=E.length,DX=15.25/(N-1);
  const flat=E.map((e,i)=>{const x=i*DX;return 1.0+.12*Math.sin(x*1.7)+(x>10?.5*Math.min(1,(x-10)/3):0)});
  const cald=flat.map((f,i)=>{const x=i*DX;return x>2.6&&x<8.3?.85:f+.06});
  const s2=E.map((e,i)=>{const x=i*DX;return 1.25+.1*Math.sin(x*2.1)+(x>9?.45*Math.min(1,(x-9)/4):0)});
  const s3=E.map((e,i)=>s2[i]*.5+e*.5+.15*Math.sin(i*.9));
  const s4=E.map((e,i)=>e+.05);
  const surf=[flat,cald,s2,s3,s4,E],pz=[-2,-2,-2,.2,2.3,2.35],ph=[0,0,0,11,20,20],fill=[0,1,1,1,1,1],body=[0,0,1,1,1,1],heat=[1,1,1,.55,.1,0],ice=[0,0,0,0,1,0],cham=[1,.45,0,0,0,0],plume=[0,1,0,0,0,0],flt=[0,0,0,1,.55,.55],gh=[0,0,0,1,1,1],foot=[0,0,0,1,1,1];
  const k=K,shape=`<rect x="${3.44*k}" y="${-7*k}" width="${2.36*k}" height="${16*k}" fill="var(--r-gran)"/><rect x="${5.8*k}" y="${-7*k}" width="${12*k}" height="${16*k}" fill="var(--r-sea)"/><g class="bed" stroke="#b3a83a" stroke-width="1.2">${Array.from({length:16},(_,i)=>`<path d="M${(5.9+i*.62)*k} ${-7*k}l${1.5*k} ${16*k}"/>`).join('')}</g><path class="fil" d="M${-2.6*k} 0H${3.44*k}V${-4.2*k}H${-2.6*k}Z" fill="var(--r-tuff)"/><g class="fil" stroke="#a89c88" stroke-width="1" stroke-dasharray="9 7">${[.5,1,1.5,2,2.5,3,3.5].map(v=>`<path d="M${-2.6*k} ${-v*k}H${3.44*k}"/>`).join('')}</g><path class="bod" d="M${-2*k} 0H${2.5*k}V${2.4*k}Q${2.4*k} ${3.5*k} ${1.2*k} ${3.5*k}H${-.8*k}Q${-2*k} ${3.5*k} ${-2*k} ${2.4*k}Z"/>`;
  const svg=`<svg class="dg sx" viewBox="0 0 ${W} ${Ht}" role="img" aria-label="穂高連峰を東西に切った断面の移り変わり"><defs><clipPath id="sxc"><path/></clipPath><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d6e8ef"/><stop offset="1" stop-color="#f4f6f2"/></linearGradient></defs>
   <rect width="${W}" height="${Ht}" fill="url(#sky)"/>
   <g class="plm"><path d="M215 192Q196 120 160 82 96 78 110 44 130 8 196 22 232 -6 280 20 340 8 352 44 360 84 288 82 258 120 246 192Z" fill="#a9a39c"/><path d="M222 192Q214 140 200 108M240 192Q244 140 262 104" stroke="#8a847d" stroke-width="5" fill="none"/></g>
   <g class="gho" opacity=".2"><g class="blk">${shape}</g></g>
   <g clip-path="url(#sxc)"><rect width="${W}" height="${Ht}" fill="var(--r-old)"/><g class="blk">${shape}</g><ellipse class="chm" cx="${5.2*K}" cy="${Z(-3.9)}" rx="${2.7*K}" ry="${1.05*K}" fill="var(--r-mag)"/><path class="fot" d="M${X(0)} ${Z(5)}H${X(1.6)}L${X(1.6)} ${Z(1.7)}L${X(8.2)} ${Z(-6)}H0Z" fill="var(--r-old)"/></g>
   <path class="flt" d="M${X(1.6)} ${Z(1.75)}L${X(7.9)} ${Z(-5.6)}" stroke="#a8480f" stroke-width="3" stroke-dasharray="9 6" fill="none"/>
   <path class="ice" fill="#a9daee" stroke="#4d97b5"/><path class="srf" fill="none" stroke="#3a3f46" stroke-width="2"/>
   <g class="mk"><circle r="8" fill="#fff" stroke="#1f2226" stroke-width="2.5"/><circle r="3" fill="#1f2226"/></g>
   <g class="lb l0"><text x="${5.2*K}" y="${Z(-3.8)}" text-anchor="middle" class="w">マグマ</text></g>
   <g class="lb l1"><text x="366" y="42">噴煙と火山灰</text><text x="${5.45*K}" y="${Z(-.5)}" text-anchor="middle">カルデラを埋めた火山灰</text></g>
   <g class="lb l2"><text x="${5.25*K}" y="${Z(-4)}" text-anchor="middle">滝谷の岩が固まる</text></g>
   <g class="lb l3"><text x="14" y="${Z(-4.9)}">割れ目に沿って、ずり上がる</text>${['#fff" stroke-width="11','#a8480f" stroke-width="5'].map(c=>`<path d="M${X(7.3)} ${Z(-3.7)}L${X(5.75)} ${Z(-1.9)}m-1 18 1-18 17 4" stroke="${c}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</g>
   <g class="lb l4"><text x="${6.9*K}" y="${Z(4.1)}" text-anchor="middle">氷河</text></g>
   <g class="lb l5"><text x="${6.5*K}" y="${Z(3.75)}" text-anchor="middle">奥穂高岳</text><text x="${10.6*K}" y="${Z(2.35)}" text-anchor="middle">梓川</text></g>
   <text x="10" y="24">西（岐阜県）</text><text x="${W-10}" y="24" text-anchor="end">東（長野県）</text>
   <g transform="translate(${W-62} ${Ht-22})"><path d="M0 0h${K}M0 -6v12M${K} -6v12" stroke="#1f2226" stroke-width="2"/><text x="${K/2}" y="-10" text-anchor="middle">1km</text></g></svg>`;
  const at=(s,x)=>{const i=Math.min(N-2,Math.max(0,Math.floor(x/DX))),q=x/DX-i;return lerp(s[i],s[i+1],q)};
  let dep=0,zz=0;
  const draw=(t,r)=>{const q=c=>r.querySelector(c),s=mix(surf,t),p=mix(pz,t),f=mix(ph,t),a=f*Math.PI/180;
    let d='';s.forEach((z,i)=>d+=(i?'L':'M')+X(i*DX).toFixed(1)+' '+Z(z).toFixed(1));
    q('.srf').setAttribute('d',d);q('#sxc path').setAttribute('d',d+`V${Ht}H0Z`);
    r.querySelectorAll('.blk').forEach(g=>g.setAttribute('transform',`translate(${X(5)} ${Z(p)}) rotate(${f})`));
    r.querySelectorAll('.fil').forEach(g=>g.style.opacity=mix(fill,t));
    r.querySelectorAll('.bod').forEach(g=>{g.style.opacity=mix(body,t);g.setAttribute('fill',hex('#ec7c83','#ff7a2f',mix(heat,t)))});
    q('.gho').style.opacity=mix(gh,t)*.2;q('.chm').style.opacity=mix(cham,t);q('.plm').style.opacity=mix(plume,t);q('.fot').style.opacity=mix(foot,t);q('.flt').style.opacity=mix(flt,t);
    const io=mix(ice,t);let id='M'+X(50*DX)+' '+Z(s[50]);for(let i=50;i<=65;i++)id+='L'+X(i*DX).toFixed(1)+' '+Z(s[i]).toFixed(1);q('.ice').setAttribute('d',id+`Q${X(57.5*DX)} ${Z(s[65]+.16)} ${X(50*DX)} ${Z(s[50])}Z`);q('.ice').style.opacity=io;
    const u=-.914,v=-.705,mx=5+u*Math.cos(a)+v*Math.sin(a),mz=p-u*Math.sin(a)+v*Math.cos(a),mk=q('.mk');mk.setAttribute('transform',`translate(${X(mx)} ${Z(mz)})`);mk.style.opacity=mix(body,t);
    dep=Math.max(0,at(s,mx)-mz);zz=t;
    for(let i=0;i<6;i++)q('.l'+i).style.opacity=Math.max(0,1-Math.abs(t-i)*2.2)};
  stager(el,{svg,start,draw,meter:t=>t<1.6?'<span>滝谷の岩は</span><b>まだない</b>':dep<.25?'<span>目印の石 ◉</span><b>地表に出た</b>':`<span>目印の石 ◉ の深さ</span><b>約${dep.toFixed(1)}km</b>`,
   lg:`<div class="lg">${[['var(--r-tuff)','溶結凝灰岩（火山灰の岩）'],['var(--r-taki)','滝谷花崗閃緑岩'],['var(--r-gran)','奥又白花崗岩'],['var(--r-sea)','海でたまった地層'],['var(--r-old)','さらに古い岩など']].map(x=>`<span><i style="background:${x[0]}"></i>${x[1]}</span>`).join('')}</div><p class="small" style="margin:6px 0 0">縦と横は同じ縮尺。今の地形と地表の岩の並びは実際のデータ（奥穂高岳を通る線）、地下と過去のようすは論文をもとにした模式図です。うすい色は、削られてなくなった部分。((h15)) ((geo))</p>`.replace(/\(\(.*?\)\)/g,m=>md(m)),
   st:[{b:'噴火の前',t:'約180万年前：噴火の前',d:'まだ高い山はない。地下に、大きなマグマだまりがある。土台は、古い花崗岩と海の地層。'},
    {b:'超巨大噴火',t:'約176万年前：超巨大噴火とカルデラ',d:'2回の破局的な噴火。大地が落ち込み、できたくぼ地を火山灰が厚く埋めた。'},
    {b:'滝谷の岩',t:'約140万年前：地下で滝谷の岩が固まる',d:'残ったマグマが火山灰の下に入り込み、地下約4キロで固まり始めた。熱は、上の火山灰の岩の性質も変えた。'},
    {b:'急な上昇',t:'約130万〜80万年前から：傾きながら上昇',d:'東西から押され、東側の大地が割れ目に沿ってずり上がる。同時に、上の岩がどんどん削られていく。'},
    {b:'氷河',t:'約6万年前と約3万〜2万年前：氷河が削る',d:'高くなった山に氷河ができ、稜線を鋭く、谷を広く削った。氷の厚さは模式的に描いた。'},
    {b:'今',t:'今：滝谷の岩が地表に',d:'東へ約20度傾いた山。西側の岐阜県側には地下の岩が、稜線から東には火山灰の岩が現れている。'}]});
};

/* ── 断面図2：上高地の谷 ── */
FIG.valley=(el,start)=>{
  const W=640,Ht=430,X=x=>(x+4)*32.5,Z=z=>(1780-z)*.64;
  const xs=[-4,-3,-2,-1,-.3,0,1,2,3.7,5,7,8.5,10,12,14,15.7];
  const bed=[1080,1110,1140,1170,1190,1200,1240,1278,1338,1385,1455,1505,1550,1590,1622,1648];
  const now=[1700,1660,1600,1530,1497,1493,1495,1498,1506,1513,1527,1545,1564,1592,1622,1648];
  const d1=[1700,1680,1640,1580,1300,1200,1240,1278,1338,1385,1455,1505,1550,1590,1622,1648];
  const d2=[1700,1680,1640,1590,1420,1385,1395,1405,1425,1440,1480,1515,1552,1590,1622,1648];
  const d3=[1700,1670,1625,1540,1400,1380,1392,1404,1425,1440,1478,1512,1550,1590,1622,1648];
  const d4=[1700,1665,1610,1530,1440,1434,1440,1446,1460,1472,1498,1525,1555,1590,1622,1648];
  const top=[bed,d1,d2,d3,d4,now],dam=[0,1,1,1,1,1],lv=[1195,1550,1550,1383,1462,1502],lo=[0,1,1,0,1,1],lava=[0,0,0,0,1,1],core=[0,0,0,0,0,1],left=[1,0,0,0,0,0],rgt=[0,0,0,1,1,1];
  const ln=a=>a.map((z,i)=>(i?'L':'M')+X(xs[i]).toFixed(1)+' '+Z(z).toFixed(1)).join('');
  const svg=`<svg class="dg sx" viewBox="0 0 ${W} ${Ht}" role="img" aria-label="上高地の谷を川に沿って切った断面の移り変わり"><defs><clipPath id="vxc"><path/></clipPath></defs><rect width="${W}" height="${Ht}" fill="#e8f1f4"/>
   <path class="lk" fill="#8fc3d9"/><path class="sd" fill="var(--r-sed)"/><path class="s2" fill="#b7cfc2"/><path class="s3" fill="#dccfa6"/>
   <path class="dm" clip-path="url(#vxc)" d="M${X(-4)} ${Z(1760)}L${X(-2)} ${Z(1660)} ${X(-1)} ${Z(1595)}L${X(-.3)} ${Z(1305)} ${X(0)} ${Z(1200)}L${X(-4)} ${Z(1080)}Z" fill="var(--r-yake)"/><path class="lv" clip-path="url(#vxc)" d="M${X(-2.2)} ${Z(1640)}Q${X(-.8)} ${Z(1600)} ${X(-.1)} ${Z(1470)}L${X(.1)} ${Z(1432)}L${X(-1)} ${Z(1440)}Z" fill="#9c4f2b"/>
   <path d="${ln(bed)}V${Ht}H0Z" fill="#a39a8c"/><path class="sf" fill="none" stroke="#3a3f46" stroke-width="2"/>
   <g class="co"><path d="M${X(.25)} ${Z(1494)}V${Z(1195)}" stroke="#1f2226" stroke-width="6"/><path d="M${X(.25)} ${Z(1494)}V${Z(1195)}" stroke="#ffd24a" stroke-width="2.5"/><path d="M${X(.25)+4} ${Z(1260)}H${X(2.6)}" stroke="#1f2226"/><text x="${X(2.7)}" y="${Z(1252)}">300mのボーリング</text></g>
   <g class="lf"><path d="M${X(2.4)} ${Z(1330)}Q${X(0)} ${Z(1240)} ${X(-2.4)} ${Z(1165)}m12 -8-15 9 16 7" stroke="#2f8fb0" stroke-width="5" fill="none"/><text x="${X(-3.8)}" y="${Z(1260)}">岐阜県側へ</text></g>
   <g class="lb l1"><text x="${X(4)}" y="${Z(1468)}" text-anchor="middle">古上高地湖（水面 約1550m）</text><text x="${X(-3.8)}" y="${Z(1750)}">火山がふさぐ</text></g>
   <g class="lb l2"><text x="${X(2.6)}" y="${Z(1478)}" text-anchor="middle">湖</text><text x="${X(3.4)}" y="${Z(1356)}" text-anchor="middle">たまった土砂</text></g>
   <g class="lb l3"><text x="${X(.6)}" y="${Z(1470)}">水が抜け、湖が消えた</text></g>
   <g class="lb l4"><text x="${X(-3.8)}" y="${Z(1748)}">下堀沢溶岩がふさぐ</text></g>
   <g class="lb l5"><text x="${X(-3.8)}" y="${Z(1750)}">焼岳</text></g>
   <g class="pl">${[['大正池',0.9,1502],['河童橋',3.7,1506],['明神',7,1527],['徳沢',10,1564],['横尾',14,1622]].map(p=>`<path data-x="${p[1]}" stroke="#6a7079" stroke-dasharray="3 4"/><text x="${X(p[1])}" y="${Z(1700)}" text-anchor="middle">${p[0]}</text>`).join('')}</g>
   <text x="${W-10}" y="${Ht-12}" text-anchor="end" class="w">上流 →</text></svg>`;
  const draw=(t,r)=>{const q=c=>r.querySelector(c),s=mix(top,t),l=mix(lv,t);
   const between=(a,b)=>ln(a)+b.map((z,i)=>[X(xs[i]),Z(z)]).reverse().map(p=>'L'+p[0].toFixed(1)+' '+p[1].toFixed(1)).join('')+'Z';
   const mn=(a,b)=>a.map((v,i)=>Math.min(v,b[i]));
   q('.sd').setAttribute('d',between(mn(s,d3.map((z,i)=>t<2.5?9999:z)),bed));
   const s2=mn(s,d4);q('.s2').setAttribute('d',t>3?between(s2,mn(s2,d3)):'');q('.s3').setAttribute('d',t>4?between(s,mn(s,d4)):'');
   q('.lk').setAttribute('d',`M${X(-1.4)} ${Z(l)}H${X(15.7)}V${Z(1000)}H${X(-1.4)}Z`);q('.lk').style.opacity=mix(lo,t);
   q('.dm').style.opacity=Math.min(1,mix(dam,t)*1.6);q('.lv').style.opacity=mix(lava,t);q('.co').style.opacity=mix(core,t);q('.lf').style.opacity=Math.max(0,1-t*2);r.querySelectorAll('.pl path').forEach(e=>{const x=+e.dataset.x;let i=0;while(xs[i+1]<x)i++;const z=lerp(s[i],s[i+1],(x-xs[i])/(xs[i+1]-xs[i]));e.setAttribute('d',`M${X(x)} ${Z(1690)}V${Z(Math.max(z,mix(lo,t)>.4?l:0)+6)}`)});q('.sf').setAttribute('d',ln(s));q('#vxc path').setAttribute('d',ln(s)+`V${Ht}H0Z`);
   for(let i=1;i<6;i++)q('.l'+i).style.opacity=Math.max(0,1-Math.abs(t-i)*2.2);q('.l1').style.opacity=Math.max(0,1-Math.abs(t-1)*2.2)};
  stager(el,{svg,start,draw,lg:`<div class="lg">${[['#8fc3d9','湖の水'],['var(--r-sed)','1回目のせき止めの土砂'],['#b7cfc2','2回目の土砂'],['#dccfa6','3回目の土砂'],['var(--r-yake)','火山がふさいだ所'],['#a39a8c','もとの岩盤']].map(x=>`<span><i style="background:${x[0]}"></i>${x[1]}</span>`).join('')}</div><p class="small" style="margin:6px 0 0">川に沿って切った模式図。高さを約20倍に強調しています。深さと年代は大正池のそばのボーリングの結果、上流側の昔の谷底は想像です。${md('((h15))')}</p>`,
   st:[{b:'深い谷',t:'約1万2400年前まで：深い谷',d:'谷底は、今より約300メートルも低い。川は西の岐阜県側へ流れていた。'},
    {b:'湖の誕生',t:'約1万2400年前：火山が谷をふさぐ',d:'焼岳のなかまの火山が噴火し、川をせき止めた。水がたまって大きな湖になり、川は長野県側へ流れるようになった。'},
    {b:'埋まる湖',t:'5000年以上：湖に土砂がたまる',d:'上流から運ばれた砂や泥が、湖の底を埋めていく。約7300年前の火山灰も、この中に挟まっている。'},
    {b:'消えた湖',t:'約7000〜4000年前：湖が消える',d:'湖の水が抜け、上流の石が松本盆地まで届くようになった。原因は{{flood}}。'},
    {b:'2回目',t:'約4000年前：焼岳の溶岩が、またふさぐ',d:'下堀沢溶岩が川をせき止めたと推定される。土砂は、1回目より速くたまった。'},
    {b:'今',t:'1915年から今：大正池と平らな谷',d:'厚さ約300メートルの砂や泥の上に、平らな上高地が広がる。大正池は、いちばん新しいせき止め湖。'}]});
};
})();
