(() => {
  // Paste your own image here (a data: URL) to use it as the default background.
  // Leave empty to show the built-in silhouette.
  const DEFAULT_BG = true;

  const DEFAULT_BG_P = 'img/bg-default.jpg';
  const pickDefault=()=>DEFAULT_BG_P;
  let focusY=.5,focusX=.06;
  let curDef='';
  const ITEMS = [
    ['ABOUT ME','#16cffb',48,-7.5,'Who I am, what I care about and how I got here.'],
    ['MY PROJECTS','#7de6fd',20,-5.5,'A look at the things I’ve built and shipped.'],
    ['CONTACT INFO','#77fefc',0,-3.8,'Where to find me and the fastest way to get a reply.'],
    ['BLOG','#77fefc',-12,-2.2,'Articles, notes and behind-the-scenes write-ups.'],
    ['MY STYLE','#16cffb',-14,-0.6,'The look, feel and principles behind my work.'],
    ['PAYMENT','#7de6fd',-4,1.2,'Pricing, packages and accepted payment methods.'],
    ['WHAT CAN I DO?','#77fefc',12,2.6,'My skills and the kinds of jobs I can take on.'],
    ['REVIEWS','#16cffb',32,3.8,'What clients say, and a way to leave your own review.'],
    ['CALENDAR','#7de6fd',54,5.0,'View upcoming events, exams and the full moon countdown.'],
    ['SYSTEM','#77fefc',78,6.2,'Save data, adjust settings or return to the title screen.']
  ].map(([id,color,tx,rot,desc]) => ({id,color,tx,rot,desc}));
  // EDIT ME: replace the placeholder text below with your real details.
  const chips=a=>'<div class="chips">'+a.map(x=>'<span>'+x+'</span>').join('')+'</div>';
  const rows=a=>a.map(([k,v])=>'<div class="row"><b>'+k+'</b><span>'+v+'</span></div>').join('');
  const bars=a=>a.map(([k,n])=>'<div class="bar"><span>'+k+'</span><em><i style="--w:'+n+'%"></i></em></div>').join('');
  const card=(t,d,tag)=>'<div class="card"><b>'+t+'</b><small>'+tag+'</small><p>'+d+'</p></div>';
  const CONTENT={
    'ABOUT ME':'<p>Hi, I’m <b>Your Name</b>, a creative who loves turning rough ideas into polished, memorable work. Add a short story about yourself here.</p>'+chips(['Creative','Detail-obsessed','Fast learner','Team player']),
    'MY PROJECTS':card('Project One','A short description of what it is and what you did.','2025 // WEB')+card('Project Two','Another highlight with the result or impact it had.','2024 // APP')+card('Project Three','Something fun or experimental you’re proud of.','2024 // GAME'),
    'CONTACT INFO':rows([['EMAIL','you@example.com'],['DISCORD','yourname'],['GITHUB','github.com/yourname'],['LOCATION','Your City / Timezone'],['REPLY TIME','Usually within 24 hours']]),
    'MY STYLE':'<p>Bold, clean and a little theatrical. I like strong contrast, sharp type and motion with purpose.</p>'+chips(['Minimal','High contrast','Playful motion','Accessible']),
    'PAYMENT':rows([['BASIC','$50 // small tasks'],['STANDARD','$150 // full feature'],['PREMIUM','$400+ // complete project'],['METHODS','PayPal, bank transfer, crypto'],['TERMS','50% upfront, 50% on delivery']]),
    'WHAT CAN I DO?':bars([['Web design',90],['Front-end dev',85],['UI / UX',80],['Branding',70],['Animation',65]])
  };
  let lv=1;try{lv=(+localStorage.getItem('lv')||0)+1;localStorage.setItem('lv',lv)}catch(e){}
  const ACC=['#ff003c','#ff7a00','#ffc400','#00d98a','#a24bff','#ff3df0','#ff5e5e','#00b7ff','#ff003c'];
  const ARC=['0 — THE FOOL','I — THE MAGICIAN','II — THE PRIESTESS','III — THE EMPRESS','IV — THE EMPEROR','V — THE HIEROPHANT','VI — THE LOVERS','VII — THE CHARIOT','VIII — JUSTICE'];
  const cp=(k,v)=>`<button class='row copy' data-copy='${v}'><b>${k}</b><span>${v} ⧉</span></button>`;
  const pc=(t,d,tag,g)=>`<div class='card'><div class='thumb' style='background:${g}'></div><b>${t}</b><small>${tag}</small><p>${d}</p></div>`;
  const opt=(n,p)=>`<label class='opt'><input type='checkbox' data-p='${p}'>${n}<em>$${p}</em></label>`;
  Object.assign(CONTENT,{
    'MY PROJECTS':pc('Nobilis Legal','A multi-page website for a law firm in Georgia, with its own custom admin panel for managing site content. Built with HTML, CSS and JavaScript, using Supabase for the data and Netlify for hosting. <a href="https://nobilislegal.ge" target="_blank" rel="noopener" style="color:var(--c3)">nobilislegal.ge ↗</a>','WEB // SUPABASE','linear-gradient(120deg,#14372A,#2f7a5a)')+pc('Project Two','Another highlight with its result.','2024 // APP','linear-gradient(120deg,#ff003c,#7a0a5a)')+pc('Project Three','Something experimental you’re proud of.','2024 // GAME','linear-gradient(120deg,#0a3280,#77fefc)'),
    'CONTACT INFO':cp('EMAIL','you@example.com')+cp('DISCORD','yourname')+cp('GITHUB','github.com/yourname')+`<p style='margin:12px 0 0'><b>QUICK MESSAGE</b></p><input id='fn' placeholder='Your name'><textarea id='fm' placeholder='What do you need?'></textarea><a id='send' class='close' href='mailto:you@example.com'>SEND →</a>`,
    'PAYMENT':opt('Landing page',150)+opt('Multi-page site',350)+opt('Custom animation',120)+opt('Branding kit',200)+`<div class='total'>ESTIMATE <span id='tot'>$0</span></div>`+rows([['METHODS','PayPal, bank transfer, crypto'],['TERMS','50% upfront, 50% on delivery']]),
    'SOCIAL LINK':`<div class='card'><b>Client Name</b><small>RANK 10 ♥♥♥♥♥</small><p>“Fast, creative and a joy to work with.”</p></div><div class='card'><b>Another Client</b><small>RANK 8 ♥♥♥♥</small><p>“Delivered exactly what we imagined, then some.”</p></div>`,
    'CALENDAR':`<div class='slots'><span>MON</span><span>TUE</span><span class='full'>WED</span><span>THU</span><span class='full'>FRI</span><span>SAT</span><span class='full'>SUN</span></div><details><summary>How long does a project take?</summary><p>Most projects take 1–3 weeks.</p></details><details><summary>Do you offer revisions?</summary><p>Two rounds are included.</p></details><details><summary>Can you work with my team?</summary><p>Absolutely, I adapt to your tools.</p></details>`,
    'SYSTEM':`<div class='row'><b>THEME</b><button class='chipbtn' id='theme'>DAY / NIGHT</button></div><div class='row'><b>RÉSUMÉ</b><a class='chipbtn' href='resume.pdf' download>DOWNLOAD CV</a></div><div class='row'><b>STAFF</b><a class='chipbtn' href='#admin'>ADMIN LOGIN</a></div><div class='row'><b>VISITOR RANK</b><span>LV ${lv}</span></div>`
  });
  
  // ===== API LAYER (friend: set API.base to the real server; see the endpoint list) =====
  // Endpoints: GET /posts, GET /reviews, POST /reviews, POST /contact, POST /auth/login, POST /auth/logout,
  // GET|POST /admin/{posts|reviews|projects}, PUT|PATCH|DELETE /admin/{posts|reviews|projects}/:id
  // Errors: non-2xx with JSON {error:'message'}. 401 sends the admin back to the login screen.
  const API={base:'',token:null};
  const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
  function md(s){
    const t=esc(s).replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/\*([^*]+)\*/g,'<i>$1</i>').replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g,'<a href=\"$2\" target=\"_blank\" rel=\"noopener noreferrer\">$1</a>');
    return t.split(/\n{2,}/).map(b=>/^#{1,3} /.test(b)?'<h4>'+b.replace(/^#+ /,'')+'</h4>':/^- /m.test(b)?'<ul>'+b.split('\n').map(l=>'<li>'+l.replace(/^- /,'')+'</li>').join('')+'</ul>':'<p>'+b.replace(/\n/g,'<br>')+'</p>').join('');
  }
  const DB={posts:[{id:1,title:'Hello, world',slug:'hello-world',tags:['news'],date:'2026-12-01',status:'published',excerpt:'Welcome to the blog.',content:'Welcome to the **blog**.\n\n## What to expect\n\n- Case studies\n- Tutorials\n- Notes from the build'},{id:2,title:'How I built Nobilis Legal',slug:'nobilis-legal',tags:['web','supabase'],date:'2026-11-12',status:'published',excerpt:'A look at the stack behind a law firm website.',content:'HTML, CSS and JavaScript on the front, **Supabase** for data and **Netlify** for hosting.'}],
    reviews:[{id:1,name:'Client Name',role:'Law firm',rating:5,msg:'Fast, creative and a joy to work with.',status:'approved'},{id:2,name:'Another Client',role:'Startup',rating:4,msg:'Delivered exactly what we imagined.',status:'pending'}],projects:[]};
  async function mock(m,p,b){
    await new Promise(r=>setTimeout(r,350));
    if(p.startsWith('/admin')&&!API.token) throw new Error('Unauthorized');
    if(p==='/auth/login'){ if(b.password!=='demo') throw new Error('Invalid credentials'); API.token='demo'; return {ok:1} }
    if(p==='/posts') return DB.posts.filter(x=>x.status==='published');
    if(p==='/reviews'&&m==='GET') return DB.reviews.filter(x=>x.status==='approved');
    if(p==='/reviews'){ DB.reviews.push({id:Date.now(),status:'pending',...b}); return {ok:1} }
    if(p==='/contact'){ if(!b.message) throw new Error('Message required'); return {ok:1} }
    const [,,col,id]=p.split('/'), L=DB[col]; if(!L) throw new Error('Not found');
    if(m==='GET') return L;
    if(m==='POST'){ const o={id:Date.now(),slug:slug(b.title||'x'),date:new Date().toISOString().slice(0,10),...b}; L.push(o); return o }
    const i=L.findIndex(x=>x.id==id); if(i<0) throw new Error('Not found');
    if(m==='DELETE') L.splice(i,1); else Object.assign(L[i],b);
    return {ok:1};
  }
  async function api(m,p,b){
    if(!API.base) return mock(m,p,b);
    const r=await fetch(API.base+p,{method:m,credentials:'include',headers:Object.assign({'Content-Type':'application/json'},API.token?{Authorization:'Bearer '+API.token}:{}),body:b?JSON.stringify(b):undefined});
    const j=await r.json().catch(()=>({})); if(!r.ok) throw new Error(r.status===401?'Unauthorized':(j.error||'HTTP '+r.status)); return j;
  }
  const bad=e=>`<p class='st bad'>ERROR // ${esc(e.message)} <button class='chipbtn' data-retry='1'>RETRY</button></p>`;
  const EXTRA={admin:{id:'ADMIN',desc:'Staff area.'}};
  const RENDER={};
  const rt=p=>Math.max(1,Math.ceil(p.content.split(/\s+/).length/200));
  ACC.push('#00e0ff'); ARC.push('IX \u2014 THE HERMIT');

  RENDER['BLOG']=async el=>{
    let posts=[],tag='ALL';
    const draw=()=>{
      const tags=['ALL',...new Set(posts.flatMap(p=>p.tags||[]))];
      el.innerHTML=`<div class='chips'>${tags.map(t=>`<button class='chipbtn${t===tag?' on':''}' data-t='${esc(t)}'>${esc(t.toUpperCase())}</button>`).join('')}</div>`+(posts.filter(p=>tag==='ALL'||(p.tags||[]).includes(tag)).map(p=>`<div class='card post' data-s='${esc(p.slug)}'><b>${esc(p.title)}</b><small>${esc(p.date)} // ${rt(p)} MIN</small><p>${esc(p.excerpt||p.content.slice(0,110))}</p></div>`).join('')||`<p class='st'>NO POSTS YET</p>`);
    };
    const read=p=>{el.innerHTML=`<button class='chipbtn' data-b='1'>\u2190 ALL POSTS</button><h3 class='rd'>${esc(p.title)}</h3><small class='meta'>${esc(p.date)} // ${rt(p)} MIN READ // ${(p.tags||[]).map(esc).join(', ')}</small><div class='article'>${md(p.content)}</div>`};
    const load=async()=>{el.innerHTML=`<p class='st'>LOADING POSTS\u2026</p>`;try{posts=await api('GET','/posts');draw()}catch(e){el.innerHTML=bad(e)}};
    el.onclick=e=>{const t=e.target.closest('[data-t],[data-s],[data-b],[data-retry]');if(!t)return;
      if(t.dataset.retry) load(); else if(t.dataset.b) draw(); else if(t.dataset.t){tag=t.dataset.t;draw()} else read(posts.find(p=>p.slug===t.dataset.s))};
    load();
  };

  RENDER['REVIEWS']=async el=>{
    let list=[],mine=[],msg='';
    const stars=n=>'\u2605'.repeat(n)+'\u2606'.repeat(5-n);
    const draw=()=>{
      el.innerHTML=[...list,...mine].map(r=>`<div class='card${r.status==='pending'?'':' ok'}'><b>${esc(r.name)}</b><small>${r.status==='pending'?'PENDING REVIEW':'RANK '+stars(r.rating)}</small><p>\u201c${esc(r.msg)}\u201d <i>${esc(r.role||'')}</i></p></div>`).join('')+
      `<form class='f' id='rf'><b>LEAVE A REVIEW</b><input name='name' placeholder='Your name' required maxlength='60'><input name='role' placeholder='Role / company' maxlength='80'><select name='rating'><option value='5'>\u2605\u2605\u2605\u2605\u2605 Excellent</option><option value='4'>\u2605\u2605\u2605\u2605 Great</option><option value='3'>\u2605\u2605\u2605 Good</option><option value='2'>\u2605\u2605 Fair</option><option value='1'>\u2605 Poor</option></select><textarea name='msg' placeholder='Your review' required maxlength='600'></textarea><button class='close'>SUBMIT</button><p class='st ${msg.startsWith('ERROR')?'bad':'good'}'>${esc(msg)||'Reviews are checked before they appear publicly.'}</p></form>`;
    };
    const load=async()=>{el.innerHTML=`<p class='st'>LOADING REVIEWS\u2026</p>`;try{list=await api('GET','/reviews');draw()}catch(e){el.innerHTML=bad(e)}};
    el.onclick=e=>{if(e.target.closest('[data-retry]')) load()};
    el.onsubmit=async e=>{
      e.preventDefault(); const d=Object.fromEntries(new FormData(e.target)); d.rating=+d.rating;
      e.target.querySelector('button').disabled=true; e.target.querySelector('.st').textContent='SENDING\u2026';
      try{await api('POST','/reviews',d);mine.push({...d,status:'pending'});msg='Thank you! Your review is pending approval.';sfx('confirm')}catch(x){msg='ERROR // '+x.message}
      draw();
    };
    load();
  };

  RENDER['CONTACT INFO']=el=>{
    const form=()=>{el.innerHTML=cp('EMAIL','you@example.com')+cp('DISCORD','yourname')+cp('GITHUB','github.com/yourname')+
      `<form class='f' id='cf'><b>SEND A MESSAGE</b><input name='name' placeholder='Name' required maxlength='80'><input name='contact' placeholder='Email or handle' required maxlength='120'><select name='type'><option>Website</option><option>Web app</option><option>Design</option><option>Other</option></select><select name='budget'><option>Under $200</option><option>$200\u2013500</option><option>$500\u20131000</option><option>$1000+</option></select><textarea name='message' placeholder='Tell me about your project' required maxlength='2000'></textarea><button class='close'>SEND \u2192</button><p class='st' id='cm'></p></form>`;bindPanel()};
    el.onclick=e=>{if(e.target.closest('[data-again]')) form()};
    el.onsubmit=async e=>{
      e.preventDefault(); const b=e.target.querySelector('button'),m=$('cm'); b.disabled=true; m.className='st'; m.textContent='SENDING\u2026';
      try{await api('POST','/contact',Object.fromEntries(new FormData(e.target)));sfx('confirm');
        el.innerHTML=`<div class='card ok'><b>MESSAGE SENT</b><p>Thanks! I\u2019ll reply within 24 hours.</p></div><button class='chipbtn' data-again='1'>SEND ANOTHER</button>`}
      catch(x){b.disabled=false;m.className='st bad';m.innerHTML='ERROR // '+esc(x.message)+' \u2014 or email <a style=\"color:#fff\" href=\"mailto:you@example.com\">you@example.com</a>'}
    };
    form();
  };

  RENDER['ADMIN']=el=>{
    let tab='posts',L=[],edit=null;
    const login=m=>{el.innerHTML=`<p class='st'>STAFF ONLY${API.base?'':' // DEMO MODE: password \u201cdemo\u201d'}</p><form class='f' id='lf'><input name='email' type='email' placeholder='Email' required><input name='password' type='password' placeholder='Password' required><button class='close'>LOG IN</button><p class='st bad'>${esc(m||'')}</p></form>`};
    const FORMS={posts:`<input name='title' placeholder='Title' required><input name='tags' placeholder='tags, comma separated'><input name='excerpt' placeholder='Short excerpt'><textarea name='content' placeholder='Markdown content' required></textarea><select name='status'><option>published</option><option>draft</option></select>`,
      projects:`<input name='title' placeholder='Title' required><textarea name='desc' placeholder='Description'></textarea><input name='link' placeholder='https://\u2026'>`};
    const rowsOf=()=>L.map(x=>`<div class='row'><b>${esc(x.title||x.name)}</b><span>${esc(x.status||'')} ${tab==='reviews'?`<button class='chipbtn' data-st='approved' data-id='${x.id}'>APPROVE</button> <button class='chipbtn' data-st='hidden' data-id='${x.id}'>HIDE</button>`:`<button class='chipbtn' data-edit='${x.id}'>EDIT</button>`} <button class='chipbtn' data-del='${x.id}'>DELETE</button></span></div>${tab==='reviews'?`<p class='st'>\u201c${esc(x.msg)}\u201d</p>`:''}`).join('')||`<p class='st'>NOTHING HERE YET</p>`;
    const shell=async()=>{
      el.innerHTML=`<div class='chips'>${['posts','reviews','projects'].map(t=>`<button class='chipbtn${t===tab?' on':''}' data-tab='${t}'>${t.toUpperCase()}</button>`).join('')}<button class='chipbtn' data-out='1'>LOG OUT</button></div><div id='ab'><p class='st'>LOADING\u2026</p></div>`;
      try{L=await api('GET','/admin/'+tab);
        $('ab').innerHTML=(FORMS[tab]?`<form class='f' id='af'><b>${edit?'EDIT ENTRY':'NEW ENTRY'}</b>${FORMS[tab]}<button class='close'>SAVE</button><p class='st' id='am'></p></form>`:'')+rowsOf();
        if(edit){const x=L.find(y=>y.id==edit),f=$('af');if(x&&f)Object.keys(FORMS[tab]?{title:1,tags:1,excerpt:1,content:1,status:1,desc:1,link:1}:{}).forEach(k=>{if(f.elements[k])f.elements[k].value=Array.isArray(x[k])?x[k].join(', '):(x[k]||'')})}
      }catch(e){ if(e.message==='Unauthorized'){API.token=null;login('Please log in.')} else $('ab').innerHTML=bad(e) }
    };
    el.onclick=async e=>{
      const t=e.target.closest('button[data-tab],[data-out],[data-del],[data-st],[data-edit],[data-retry]'); if(!t) return;
      if(t.dataset.tab){tab=t.dataset.tab;edit=null;return shell()}
      if(t.dataset.retry) return shell();
      if(t.dataset.out){try{await api('POST','/auth/logout')}catch(x){} API.token=null;return login()}
      if(t.dataset.edit){edit=t.dataset.edit;return shell()}
      if(t.dataset.del){ if(!t.dataset.arm){t.dataset.arm=1;t.textContent='SURE?';return} try{await api('DELETE','/admin/'+tab+'/'+t.dataset.del)}catch(x){toast(x.message)} return shell() }
      if(t.dataset.st){try{await api('PATCH','/admin/reviews/'+t.dataset.id,{status:t.dataset.st})}catch(x){toast(x.message)} shell()}
    };
    el.onsubmit=async e=>{
      e.preventDefault(); const f=e.target;
      if(f.id==='lf'){ try{const r=await api('POST','/auth/login',Object.fromEntries(new FormData(f)));if(r&&r.token)API.token=r.token;shell()}catch(x){login(x.message)} return }
      const d=Object.fromEntries(new FormData(f)); if(d.tags!==undefined) d.tags=d.tags.split(',').map(s=>s.trim()).filter(Boolean);
      f.querySelector('button').disabled=true; $('am').textContent='SAVING\u2026';
      try{await api(edit?'PUT':'POST','/admin/'+tab+(edit?'/'+edit:''),d);edit=null;sfx('confirm');shell()}catch(x){ if(x.message==='Unauthorized'){API.token=null;login('Session expired.')} else {f.querySelector('button').disabled=false;$('am').className='st bad';$('am').textContent='ERROR // '+x.message} }
    };
    shell();
  };
  
  const TIMES = [['AFTER SCHOOL',false],['EVENING',false],['DARK HOUR',true]];

  const $ = id => document.getElementById(id);
  const stage=$('stage'), menu=$('menu'), cursor=$('cursor'), wm=$('wm'), tk=$('tk'), td=$('td'),
        hero=$('hero'), wipe=$('wipe'), bgCanvas=$('bg-canvas'), bgGif=$('bg-gif'), bgVideo=$('bg-video'),
        resetBtn=$('reset'), fileIn=$('file');
  let active=0, timeIdx=0, sound=true, open=false, audio=null, bgImg=null;

  function sfx(type){
    if(!sound) return;
    try{
      audio = audio || new (window.AudioContext||window.webkitAudioContext)();
      if(audio.state==='suspended') audio.resume();
      const t=audio.currentTime, o=audio.createOscillator(), g=audio.createGain();
      o.connect(g); g.connect(audio.destination);
      const P={move:['triangle',660,980,.045,.06,.06],confirm:['sine',523,1046,.14,.22,.09],back:['triangle',520,280,.09,.1,.07]}[type];
      o.type=P[0]; o.frequency.setValueAtTime(P[1],t); o.frequency.exponentialRampToValueAtTime(P[2],t+P[3]);
      g.gain.setValueAtTime(P[5],t); g.gain.exponentialRampToValueAtTime(.001,t+P[4]);
      o.start(t); o.stop(t+P[4]+.01);
    }catch(e){}
  }

  const els = ITEMS.map((it,i) => {
    const b=document.createElement('button');
    b.type='button'; b.className='item';
    b.style.cssText=`--c:${it.color};--tx:${it.tx}px;--rot:${it.rot}deg;--d:${i*45}ms`;
    b.innerHTML=`<span class="lbl" data-t="${it.id}">${it.id}</span>`;
    b.addEventListener('mouseenter',()=>{ if(!open) select(i) });
    b.addEventListener('focus',()=>{ if(!open) select(i) });
    b.addEventListener('click',()=>{ select(i,false); openPreview(i) });
    menu.appendChild(b); return b;
  });

  function place(){
    const el=els[active], it=ITEMS[active]; if(!el) return;
    const cs=getComputedStyle(document.documentElement);
    const txScale=parseFloat(cs.getPropertyValue('--tx-scale'))||1;
    const rotScale=parseFloat(cs.getPropertyValue('--rot-scale'))||1;
    const actShift=parseFloat(cs.getPropertyValue('--act-shift'))||0;
    const actScale=parseFloat(cs.getPropertyValue('--act-scale'))||1.12;
    const w=el.offsetWidth*actScale, h=el.offsetHeight*actScale;
    const x=el.offsetLeft+it.tx*txScale+actShift-(w-el.offsetWidth)/2, y=el.offsetTop-(h-el.offsetHeight)/2;
    cursor.style.width=w+'px'; cursor.style.height=h+'px';
    cursor.style.transform=`translate3d(${x}px,${y}px,0) rotate(${it.rot*rotScale}deg)`;
  }

  function select(i,audible=true){
    const prev=active; active=(i+ITEMS.length)%ITEMS.length;
    els.forEach((e,n)=>e.classList.toggle('active',n===active));
    const it=ITEMS[active];
    wm.textContent=it.id; tk.textContent='COMMAND // '+it.id; stage.style.setProperty('--red',ACC[active]);
    td.classList.add('swap');
    setTimeout(()=>{ td.textContent=it.desc; td.classList.remove('swap') },110);
    place();
    if(audible && prev!==active) sfx('move');
  }

  function openPreview(i){
    if(open) return; open=true;
    const it0=typeof i==='string'?EXTRA[i]:ITEMS[i]; $('pt').textContent=it0.id;
    $('pb').innerHTML=CONTENT[it0.id]||('<p>'+it0.desc+'</p>');
    document.querySelector('.tag').textContent=(typeof i==='string'?'RESTRICTED // STAFF':'ARCANA '+ARC[i]);
    const pn=document.querySelector('.panel');pn.classList.remove('glitch');void pn.offsetWidth;pn.classList.add('glitch');
    try{history.replaceState(null,'','#'+slug(it0.id))}catch(e){}
    bindPanel(); if(RENDER[it0.id]) RENDER[it0.id]($('pb'));
    wipe.classList.add('on'); wipe.setAttribute('aria-hidden','false'); sfx('confirm');
    setTimeout(()=>$('close').focus(),500);
  }
  function closePreview(){
    if(!open) return; open=false;
    wipe.classList.remove('on'); wipe.setAttribute('aria-hidden','true'); sfx('back');
    try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
    els[active].focus({preventScroll:true});
  }

  function replay(){
    closePreview();
    hero.classList.remove('entering'); void hero.offsetWidth; hero.classList.add('entering');
    els.forEach(e=>{ e.style.animation='none'; void e.offsetWidth; e.style.animation='' });
    sfx('confirm'); setTimeout(place,80);
  }

  $('replay').onclick=replay;
  $('sound').onclick=()=>{ sound=!sound; $('sound-l').textContent=sound?'♪ SOUND: ON':'♪ SOUND: OFF'; if(sound) sfx('move') };
  $('upload').onclick=()=>fileIn.click();
  $('close').onclick=closePreview;
  wipe.addEventListener('click',e=>{ if(e.target===wipe) closePreview() });
  const cycleTime=()=>{ timeIdx=(timeIdx+1)%TIMES.length; $('badge').textContent=TIMES[timeIdx][0]; stage.classList.toggle('dark-hour',TIMES[timeIdx][1]); sfx('move') };
  $('time').onclick=cycleTime;
  $('time').addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); cycleTime() } });

  addEventListener('keydown',e=>{
    if(e.key==='Escape'){ closePreview(); return }
    if(open) return;
    const k=e.key.toLowerCase();
    if(e.key==='ArrowDown'||k==='s'){ e.preventDefault(); select(active+1) }
    else if(e.key==='ArrowUp'||k==='w'){ e.preventDefault(); select(active-1) }
    else if(e.key==='Enter'||e.key===' '){
      if(document.activeElement && document.activeElement.closest('.hud-tl,.date')) return;
      e.preventDefault(); openPreview(active);
    }
    else if(k==='r') replay();
    else if(k==='m') $('sound').click();
  });
  addEventListener('resize',()=>{ resize(); place(); if(resetBtn.hidden&&DEFAULT_BG){const s=pickDefault(); if(s!==curDef){curDef=s;loadImage(s)}} });

  // ---------- Background handling ----------
  function showSilhouette(on){ hero.classList.toggle('hidden',!on) }
  function loadImage(src){
    const im=new Image(); focusY=(src===curDef)?.28:.5; focusX=(src===curDef)?.06:.28;
    im.onload=()=>{ bgImg=im; bgCanvas.style.display='block'; bgGif.classList.remove('active'); showSilhouette(false) };
    im.onerror=()=>{ bgImg=null; showSilhouette(true) };
    im.src=src;
  }
  function clearMedia(){
    bgImg=null; bgGif.classList.remove('active'); bgVideo.classList.remove('active'); bgVideo.pause(); bgVideo.removeAttribute('src');
  }
  function useDefault(){
    clearMedia(); resetBtn.hidden=true; fileIn.value='';
    if(DEFAULT_BG){ curDef=pickDefault(); loadImage(curDef) } else showSilhouette(true);
  }
  fileIn.addEventListener('change',e=>{
    const f=e.target.files&&e.target.files[0]; if(!f) return;
    const r=new FileReader();
    r.onload=()=>{
      clearMedia(); const src=r.result;
      if(f.type.startsWith('video/')){ bgCanvas.style.display='none'; bgVideo.src=src; bgVideo.classList.add('active'); bgVideo.play().catch(()=>{}); showSilhouette(false) }
      else if(f.type==='image/gif'){ bgCanvas.style.display='none'; bgGif.src=src; bgGif.classList.add('active'); showSilhouette(false) }
      else loadImage(src);
      resetBtn.hidden=false; sfx('confirm');
    };
    r.readAsDataURL(f);
  });
  resetBtn.onclick=()=>{ useDefault(); bgCanvas.style.display='block'; sfx('back') };

  // ---------- Canvas FX ----------
  const fx=$('fx-canvas'), fctx=fx.getContext('2d'), bctx=bgCanvas.getContext('2d');
  const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
  let W=0,H=0,bubbles=[],shards=[];
  const dpr=Math.min(devicePixelRatio||1,1.5);
  function resize(){
    W=innerWidth; H=innerHeight;
    [fx,bgCanvas].forEach(c=>{ c.width=W*dpr; c.height=H*dpr });
    fctx.setTransform(dpr,0,0,dpr,0,0);
    if(!bubbles.length) seed();
  }
  function seed(){
    for(let i=0;i<46;i++) bubbles.push({x:Math.random()*W,y:Math.random()*H,r:1.5+Math.random()*5.5,s:.35+Math.random()*.9,w:Math.random()*6.28,a:.14+Math.random()*.42});
    for(let i=0;i<16;i++) shards.push({x:Math.random()*W,y:Math.random()*H,z:10+Math.random()*26,r:Math.random()*6.28,rs:(Math.random()-.5)*.008,vx:-.15+Math.random()*.3,vy:-.25-Math.random()*.45,a:.06+Math.random()*.14});
  }
  function drawBg(t){
    bctx.clearRect(0,0,bgCanvas.width,bgCanvas.height);
    if(!bgImg||bgCanvas.style.display==='none') return;
    const cw=bgCanvas.width, ch=bgCanvas.height, iw=bgImg.naturalWidth, ih=bgImg.naturalHeight;
    const va=cw/ch, ia=iw/ih; let sx=0,sy=0,sw=iw,sh=ih;
    if(va>ia){ sh=sw/va; sy=Math.max(0,Math.min(ih-sh,ih*focusY-sh/2)) } else { sw=sh*va; sx=(iw-sw)*focusX }
    const pad=.03; sx+=sw*pad; sy+=sh*pad; sw*=1-pad*2; sh*=1-pad*2;
    const N=48, dh=ch/N, sH=sh/N, amp=dpr;
    for(let i=0;i<N;i++){
      const ny=i/N, k=1+(1-ny)*.45;
      const dx=(Math.sin(ny*9+t*1.5)*4.5+Math.cos(ny*15-t*2.1)*2)*k*amp;
      bctx.drawImage(bgImg,sx,sy+i*sH,sw,sH+.5,dx-8,i*dh,cw+16,dh+1.5);
    }
  }
  let t=0;
  function loop(){
    t+=.016; drawBg(t); fctx.clearRect(0,0,W,H);
    for(let w=0;w<3;w++){
      const by=H*(.14+w*.09); fctx.beginPath(); fctx.moveTo(0,by);
      for(let x=0;x<=W;x+=28) fctx.lineTo(x,by+Math.sin(x*.005+t*(.9+w*.25)+w)*18);
      fctx.lineTo(W,0); fctx.lineTo(0,0); fctx.closePath();
      fctx.fillStyle=`rgba(119,254,252,${.04-w*.01})`; fctx.fill();
    }
    for(const s of shards){
      if(!RM){ s.x+=s.vx; s.y+=s.vy; s.r+=s.rs; }
      if(s.y<-60){ s.y=H+40; s.x=Math.random()*W }
      fctx.save(); fctx.translate(s.x,s.y); fctx.rotate(s.r); fctx.beginPath();
      fctx.moveTo(0,-s.z); fctx.lineTo(s.z*.75,s.z*.65); fctx.lineTo(-s.z*.65,s.z*.35); fctx.closePath();
      fctx.fillStyle=`rgba(125,230,253,${s.a})`; fctx.strokeStyle=`rgba(255,255,255,${s.a*1.4})`; fctx.lineWidth=1; fctx.fill(); fctx.stroke(); fctx.restore();
    }
    for(const b of bubbles){
      if(!RM) { b.y-=b.s; b.w+=.03; } if(b.y<-20){ b.y=H+20; b.x=Math.random()*W }
      fctx.beginPath(); fctx.arc(b.x+Math.sin(b.w)*8,b.y,b.r,0,6.283);
      fctx.fillStyle=`rgba(119,254,252,${b.a*.4})`; fctx.fill();
      fctx.strokeStyle=`rgba(255,255,255,${b.a})`; fctx.stroke();
    }
    requestAnimationFrame(loop);
  }

  // Subtle mouse parallax on the silhouette
  addEventListener('pointermove',e=>{
    hero.style.translate=`${(e.clientX/W-.5)*-14}px ${(e.clientY/H-.5)*-8}px`;
  });

  resize(); select(0,false); useDefault(); loop();

  // ---------- Extras ----------
  let mus=null, vol=.35, booted=false, ready=false;
  function slug(s){return s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}
  function toast(t){const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),1600)}
  function music(){}
  function bindPanel(){
    const q=s=>document.querySelectorAll('#pb '+s);
    q('[data-copy]').forEach(b=>b.onclick=()=>{const v=b.dataset.copy;try{navigator.clipboard.writeText(v).then(()=>toast('COPIED // '+v),()=>toast(v))}catch(e){toast(v)}sfx('confirm')});
    q('.thumb').forEach(t=>t.onclick=()=>{t.classList.toggle('big');sfx('move')});
    const calc=()=>{let s=0;q('.opt input:checked').forEach(c=>s+=+c.dataset.p);const t=$('tot');if(t)t.textContent='$'+s};
    q('.opt input').forEach(c=>c.onchange=()=>{calc();sfx('move')});calc();
    const v=$('vol');if(v)v.oninput=()=>{vol=v.value/100;music(sound)};
    const th=$('theme');if(th)th.onclick=()=>{stage.classList.toggle('day');sfx('move')};
    const f=$('fn'),m=$('fm'),s=$('send');
    if(s){const u=()=>{s.href='mailto:you@example.com?subject='+encodeURIComponent('Hello from '+f.value)+'&body='+encodeURIComponent(m.value)};f.oninput=m.oninput=u;u()}
  }
  function route(){
    const h=location.hash.slice(1), i=ITEMS.findIndex(x=>slug(x.id)===h);
    if(i>=0){open=false;select(i,false);openPreview(i)} else if(h==='admin'){open=false;openPreview('admin')}
  }
  function boot(){
    if(booted||!ready) return; booted=true;
    $('boot').classList.add('gone'); replay(); music(sound); setTimeout(route,700);
  }
  setTimeout(()=>{ready=true;$('bp').classList.add('on')},1500);
  $('boot').addEventListener('click',boot);
  addEventListener('keydown',boot);
  addEventListener('hashchange',()=>{if(booted)route()});
  $('sound').addEventListener('click',()=>{if(booted)music(sound)});

  // 3D tilt (mouse only so touch taps stay flat)
  addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||W<=680){ menu.style.transform=''; return; }
    menu.style.transform=`rotateY(${(e.clientX/W-.5)*7}deg) rotateX(${(e.clientY/H-.5)*-5}deg)`;
  });
  // Swipe navigation
  let ty=0;
  addEventListener('touchstart',e=>{ty=e.touches[0].clientY},{passive:true});
  addEventListener('touchend',e=>{
    if(open||!booted) return; const d=e.changedTouches[0].clientY-ty;
    if(Math.abs(d)>45) select(active+(d<0?1:-1));
  },{passive:true});
  // Konami code
  const KON=['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a']; let kp=0;
  addEventListener('keydown',e=>{
    kp=(e.key===KON[kp]||e.key.toLowerCase()===KON[kp])?kp+1:0;
    if(kp===KON.length){kp=0;stage.classList.add('dark-hour');$('badge').textContent='DARK HOUR';toast('★ SECRET: DARK HOUR UNLOCKED');sfx('confirm')}
  });
  // Gamepad
  let pp={};
  (function pad(){
    const g=navigator.getGamepads&&navigator.getGamepads()[0];
    if(g&&booted){
      const b=i=>g.buttons[i]&&g.buttons[i].pressed, y=g.axes[1]||0;
      const st={u:b(12)||y<-.6,d:b(13)||y>.6,a:b(0),c:b(1)};
      if(!open){ if(st.u&&!pp.u) select(active-1); if(st.d&&!pp.d) select(active+1); if(st.a&&!pp.a) openPreview(active) }
      else if(st.c&&!pp.c) closePreview();
      pp=st;
    }
    requestAnimationFrame(pad);
  })();
  document.fonts&&document.fonts.ready.then(place);
})();
