(()=>{
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const cat=id=>CATS.find(c=>c.id===id)||{name:'Community',icon:'💬'};
const P=new URLSearchParams(location.search),pg=document.body.dataset.page;
const store={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
let th=store.get('kw_theme',matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
const applyTh=()=>document.documentElement.dataset.theme=th;applyTh();
$('#hdr').innerHTML='<div class="wrap nav"><a class="logo" href="index.html">📘 Knowledge</a><nav><a href="index.html">Home</a><a href="categories.html">Explore</a><a href="submit.html">Contribute</a><a href="about.html">About</a></nav><button id="tg" class="btn ghost" aria-label="Switch light or dark theme">Theme</button></div>';
$('#tg').onclick=()=>{th=th==='dark'?'light':'dark';store.set('kw_theme',th);applyTh()};
$('#ftr').innerHTML='<div class="wrap"><p><b>Knowledge</b>: Discover. Learn. Build.</p><p>'+CATS.map(c=>`<a href="categories.html?c=${c.id}">${c.name}</a>`).join(' | ')+'</p></div>';
const card=a=>`<a class="card" href="article.html?id=${a.id}"><span class="tag">${cat(a.c).icon} ${cat(a.c).name}</span><h3>${a.t}</h3><p>${a.s}</p></a>`;
if(pg==='home'){
$('#cats').innerHTML=CATS.map(c=>`<a class="card" href="categories.html?c=${c.id}"><span class="ico">${c.icon}</span><h3>${c.name}</h3><p>${c.tools.slice(0,3).join(', ')} and more</p></a>`).join('');
$('#feat').innerHTML=ARTS.filter(a=>a.f).map(card).join('');
$('#recent').innerHTML=[...ARTS].sort((a,b)=>b.d.localeCompare(a.d)).slice(0,3).map(card).join('');
let k=Math.floor(Math.random()*TIPS.length);const tip=()=>{$('#dyk').textContent=TIPS[k];k=(k+1)%TIPS.length};tip();$('#dykb').onclick=tip;
$('#goals').innerHTML=GOALS.map((g,i)=>`<button class="chip" data-i="${i}">${g.n}</button>`).join('');
const show=i=>{$$('#goals .chip').forEach((b,j)=>b.classList.toggle('on',i===j));$('#rec').innerHTML=GOALS[i].a.map(id=>card(ARTS.find(x=>x.id===id))).join('')};
$('#goals').onclick=e=>{const b=e.target.closest('.chip');if(b)show(+b.dataset.i)};show(0);
}
if(pg==='categories'){
const q=(P.get('q')||'').trim().toLowerCase(),c=P.get('c');
$('#q').value=P.get('q')||'';
$('#chips').innerHTML=`<a class="chip ${c?'':'on'}" href="categories.html">All</a>`+CATS.map(x=>`<a class="chip ${c===x.id?'on':''}" href="categories.html?c=${x.id}">${x.icon} ${x.name}</a>`).join('');
const r=ARTS.filter(a=>(!c||a.c===c)&&(!q||[a.t,a.s,a.w,a.tool,cat(a.c).name].join(' ').toLowerCase().includes(q)));
$('#ct').textContent=c?cat(c).name:q?'Results for "'+P.get('q')+'"':'All Knowledge';
$('#cnt').textContent=r.length+(r.length===1?' guide':' guides');
$('#list').innerHTML=r.map(card).join('')||'<p>No guides match yet. Try another word, or <a href="submit.html">write one</a>.</p>';
const soon=CATS.filter(x=>!c||x.id===c).flatMap(x=>x.tools.filter(t=>!ARTS.some(a=>a.tool===t)&&(!q||t.toLowerCase().includes(q))));
$('#soon').innerHTML=soon.length?'<h2>Coming soon</h2><div class="chips">'+soon.map(t=>`<span class="chip">${t}</span>`).join('')+'</div>':'';
}
if(pg==='article'&&$('#art')&&!$('#art h1')){
const a=ARTS.find(x=>x.id===P.get('id')),el=$('#art');
if(!a)el.innerHTML='<h1>Guide not found</h1><p><a href="categories.html">Browse all guides</a></p>';
else{document.title=a.t+' | Knowledge';
const L=(h,r)=>`<h2>${h}</h2><ul>${r.map(x=>`<li>${x}</li>`).join('')}</ul>`;
el.innerHTML=`<a class="tag" href="categories.html?c=${a.c}">${cat(a.c).icon} ${cat(a.c).name}</a><h1>${a.t}</h1><p class="lead">${a.s}</p><div class="banner" aria-hidden="true">${cat(a.c).icon}</div><h2>What is it?</h2><p>${a.w}</p><h2>Why should students use it?</h2><p>${a.y}</p><h2>When should you use it?</h2><p>${a.n}</p><h2>Getting started</h2><p>${a.i}</p><h2>Step-by-step guide</h2><ol>${a.st.map(x=>`<li>${x}</li>`).join('')}</ol>${L('Shortcuts and tips',a.tp)}${L('Common mistakes',a.m)}<p><a class="btn" href="${a.u}" target="_blank" rel="noopener">Visit the official website</a></p>`}}
if(pg==='submit'){
const f=$('#sf'),sel=$('#cat');sel.innerHTML=CATS.map(c=>`<option value="${c.id}">${c.name}</option>`).join('');
const draw=()=>{const s=store.get('kw_subs',[]);$('#subs').innerHTML=s.length?s.map((x,i)=>`<div class="card"><span class="tag">${esc(cat(x.c).name)}</span><h3>${esc(x.t)}</h3><small>by ${esc(x.n)}, ${esc(x.d)}</small><p>${esc(x.b).replace(/\n/g,'<br>')}</p><p><button class="btn ghost" data-i="${i}">Delete</button></p></div>`).join(''):'<p class="mu">No saved articles yet. Use the form above to add one.</p>'};
f.onsubmit=e=>{e.preventDefault();const s=store.get('kw_subs',[]);s.unshift({n:f.n.value.trim(),t:f.t.value.trim(),c:sel.value,b:f.b.value.trim(),d:new Date().toLocaleDateString()});store.set('kw_subs',s);f.reset();$('#ok').hidden=false;draw()};
$('#subs').onclick=e=>{const b=e.target.closest('button');if(!b)return;const s=store.get('kw_subs',[]);s.splice(+b.dataset.i,1);store.set('kw_subs',s);draw()};draw()}
})();
