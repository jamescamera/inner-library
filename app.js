const $=s=>document.querySelector(s);
const main=$('main'), modal=$('dialog');
const svg={
listen:'<path d="M3 15v-3a9 9 0 0 1 18 0v3M3 13h4v8H5a2 2 0 0 1-2-2zM21 13h-4v8h2a2 2 0 0 0 2-2z"/>',
out:'<path d="M5 19 19 5M6 5h13v13"/>',
search:'<circle cx="10.5" cy="10.5" r="7.4"/><path d="m16 16 5 5"/>',
saved:'<path d="M5.5 21V4.5Q5.5 3 7 3h10q1.5 0 1.5 1.5V21L12 16.7Z"/>',
moon:'<path d="M20.9 13.5A9 9 0 1 1 10.5 3.1a7.8 7.8 0 0 0 10.4 10.4Z"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
arrow:'<path d="M3 12h17m-7-7 7 7-7 7"/>',back:'<path d="M21 12H4m7-7-7 7 7 7"/>',
shuffle:'<path d="M3 6h2c6 0 7 12 13 12h3m-3-3 3 3-3 3M3 18h2q2 0 4-3M14 9q2-3 4-3h3m-3-3 3 3-3 3"/>',
grid:[2.8,14].map(x=>[2.8,14].map(y=>'<rect x="'+x+'" y="'+y+'" width="7.2" height="7.2" rx=".9"/>').join('')).join(''),
list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5"/>',
menu:'<path d="M3 7h18M3 17h18"/>',close:'<path d="m5 5 14 14M5 19 19 5"/>',
down:'<path d="m6 9 6 6 6-6"/>',link:'<path d="M9 15l6-6m-4-3 2-2a5 5 0 0 1 7 7l-2 2M6 11l-2 2a5 5 0 0 0 7 7l2-2"/>'
};
function icon(n){return '<svg width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true">'+svg[n]+'</svg>'}
const get=k=>{try{return localStorage.getItem('inner:'+k)}catch{return null}};
const set=(k,v)=>{try{localStorage.setItem('inner:'+k,v);return true}catch{return false}};
const volumes={
 jung:['Carl Jung','The unconscious','psyche','What shapes you beyond your awareness? Explore dreams, projections and the roles you play.','Jung’s idea'],
 watts:['Alan Watts','The art of letting go','ocean','Follow a wave, a dance and a few good jokes through Watts’s books and recorded talks.','Watts’s idea'],
 buddha:['The Buddha','Suffering & freedom','hero','From the sting of a remark to the company you keep, explore the Buddha’s teachings in the early discourses.','The teaching'],
 zhuangzi:['Zhuangzi','Freedom & change','hero','A butterfly dreams, a fish seems happy and a turtle turns down a government job. Find your way into a Daoist classic.','The story'],
 camus:['Albert Camus','The absurd & revolt','hero','Walk downhill with Sisyphus, swim with two friends in a city under quarantine and ask what makes a life worth living.','The idea'],
 diogenes:['Diogenes','Freedom & convention','hero','A jar, a lantern and a very inconvenient chicken. Explore the stories of Diogenes of Sinope, the philosopher who made a public art of needing less.','The story'],
 montaigne:['Montaigne','The art of living','hero','From his tower library to a patch of cabbages, Michel de Montaigne turns his curiosity on the strangest subject he knows. Himself.','In the Essays'],
 murdoch:['Iris Murdoch','Love & attention','hero','Look through a window, into a novel and across a dinner table. What would it take to see another person clearly?','The idea']
};
const keys=Object.keys(volumes),names=k=>volumes[k][0],num=n=>String(n).padStart(2,'0');
const entries=keys.flatMap(k=>guides[k].entries.map(e=>Object.assign(e,{k,key:k+'/'+e.slug})));
const lookup=new Map(entries.map(e=>[e.key,e])), at=(k,n)=>guides[k].entries[n-1];
const saved=new Set((get('saved')||'').split(',').filter(key=>lookup.has(key)));
const url=(e,p)=>'#'+e.key+(p?'~'+p:'');
const art=e=>`<img src="${e.k}/${e.id}.webp" class="plate" alt="">`;
const cover=k=>k+'/'+volumes[k][2]+'.webp';
const external=(k,id)=>{const [name,link]=guides[k].sources[id];return `<a href="${link}" target="_blank" rel="noopener noreferrer">${name} ↗</a>`};
let filter='',layout=get('layout')==='list'?'list':'grid',timer,route,key;
function notify(t){$('#live').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('#live').textContent='',2300)}
function theme(){
 const dark=document.documentElement.dataset.mode==='night',el=$('[data-do=mode]');
 el.innerHTML=icon(dark?'sun':'moon');el.title=dark?'Light mode':'Dark mode';el.setAttribute('aria-label',el.title);
 $('meta[name=theme-color]').content=dark?'#191b1b':'#faf7ef';
}
theme();
for(const name of ['search','menu']) $('[data-do='+name+']').innerHTML=icon(name);
$('.saved').insertAdjacentHTML('afterbegin',icon('saved'));
function updateSaved(){
 $('#savedText').textContent='Saved'+(saved.size?' ('+saved.size+')':'');
 $('.saved').classList.toggle('filled',saved.size>0);
 document.querySelectorAll('.save').forEach(b=>{
 const n=b.dataset.id,on=saved.has(n);
 b.setAttribute('aria-pressed',on);b.title=(on?'Unsave ':'Save ')+lookup.get(n).title;
 b.setAttribute('aria-label',b.title);
 if(b.querySelector('span'))b.querySelector('span').textContent=on?'Saved':'Save'
 });
}
const save=(id,full=false)=>`<button class="save" data-do="save" data-id="${id}">${icon('saved')}${full?'<span></span>':''}</button>`;
function hero(k){
 const prev=lookup.get(get('last-'+k)), n=keys.indexOf(k);
 const first=k?(prev||at(k,1)):null;
 return `<section class="intro ${k?'volume':'home'}"><div class="lead">
 <div class="eyebrow">${k?'Field guide '+num(n+1)+' / '+volumes[k][1]:'An illustrated collection'}</div>
 <h1>${k?names(k):'The Inner<br><em>Library.</em>'}</h1>
 <p>${k?volumes[k][3]:'Explore 160 ideas from eight thinkers. Follow <a class="threadHome" href="#thread">the common thread</a> or bring a question to the Philosophers’ Table.'}</p>
 <div class="actions"><a class="button" href="${first?url(first):'#table'}">${k?(prev?'Continue reading':'Begin reading'):'Ask the table'} ${icon('arrow')}</a>
 <button data-do="random">${icon('shuffle')} Surprise me</button></div></div>
 <img class="psyche" fetchpriority="high" width="1536" height="1024" src="${k?cover(k):'cover.webp'}" alt="${k?'':'An open book unfolding into a mountain landscape with a winding path.'}"></section>`
}
function home(){
 const last=lookup.get(get('last'));
 return hero()+`<section class="shelf"><div class="row"><h2>Field guides</h2><a href="#paths">Reading paths ${icon('arrow')}</a></div>
 <div class="volumes">${keys.map((k,i)=>`<a href="#${k}" class="${k}"><small>Vol. ${num(i+1)}</small><img class="psyche" alt="" src="${cover(k)}"><h3>${names(k)}</h3><p>${volumes[k][1]}</p>${icon('arrow')}</a>`).join('')}</div></section>
 ${last?`<a class="resume" href="${url(last)}">${art(last)}<div><small>Continue reading · ${names(last.k)}</small><h3>${last.title}</h3></div>${icon('arrow')}</a>`:''}
 <section class="section"><div class="eyebrow">One question, eight perspectives</div><h2>What’s on your mind?</h2>${questionList()}</section>`
}
// The paired readings are an editorial route through one ordinary evening.
const thread=[
 ['Look again.',
  'Your friend is twenty minutes late for dinner. By the time you hear the doorbell, you’ve decided how little your time means to them. All the clock told you was the time.',
  ['zhuangzi',8,'How quickly a collision acquires a villain.'],
  ['montaigne',9,'How much of the story can you be sure of?']],
 ['Loosen your grip.',
  'The food has gone cold. You can warm it up. It’s harder to let go of the lovely evening you’d already pictured, the one where you opened the door looking effortlessly relaxed.',
  ['buddha',4,'When did a wish become a demand?'],
  ['watts',1,'The effort of trying to look at ease.']],
 ['Know yourself.',
  'What stings is that you always turn up early. Sometimes you sit outside in the car so nobody will know how early. A small part of you envies anyone who can keep people waiting.',
  ['jung',1,'What might you secretly like permission to do?'],
  ['diogenes',19,'Who made the rule you’re so good at keeping?']],
 ['Look beyond yourself.',
  'Halfway through the apology you notice your friend is struggling with the same coat button for the third time. You forget the line you’ve been rehearsing. “How was today?”',
  ['murdoch',2,'What can you hear when your own voice goes quiet?'],
  ['buddha',11,'Even a true thing has its moment.']],
 ['Participate.',
  'You tell them you were hurt. They listen. You agree that next time, a text would help. Then one of you puts a record on and the other scrapes the good bits off the bottom of the pan.',
  ['camus',13,'What can you do for the person in front of you?'],
  ['watts',4,'Which part of the evening were you waiting for?']]
];
function threadArt(){
 // Each strand uses a guide's ink. They meet at the horizon, then separate.
 const strands=[
  ['#9d4226','M0 58 C155 58 179 187 340 126 S497 101 600 114 S808 219 947 109 S1122 87 1200 66'],
  ['#235b88','M0 78 C103 78 190 171 354 112 S521 126 600 114 S723 43 894 115 S1078 162 1200 92'],
  ['#bc7519','M0 98 C144 98 214 41 368 98 S556 114 600 114 S764 207 924 122 S1083 134 1200 113'],
  ['#396549','M0 118 C202 118 204 8 369 84 S546 115 600 114 S719 68 892 124 S1047 91 1200 45'],
  ['#304e87','M0 134 C130 134 287 65 405 119 S520 119 600 114 S790 63 935 86 S1081 190 1200 151'],
  ['#b45528','M0 150 C112 150 195 69 330 117 S510 134 600 114 S777 71 852 98 S1070 172 1200 130'],
  ['#802d47','M0 168 C147 168 223 202 390 121 S530 119 600 114 S753 147 871 128 S1039 78 1200 174'],
  ['#744c89','M0 44 C146 44 242 165 389 137 S488 99 600 114 S789 193 933 135 S1092 33 1200 83']
 ];
 return `<svg class="weave" viewBox="0 0 1200 210" fill="none" aria-hidden="true">
 <defs><linearGradient id="edges"><stop stop-color="white" stop-opacity="0"/><stop offset=".12" stop-color="white"/><stop offset=".88" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></linearGradient>
 <mask id="fade"><rect width="1200" height="210" fill="url(#edges)"/></mask></defs>
 <g stroke="var(--accent)" transform="translate(600 55)">
 ${Array.from({length:36},(_,i)=>`<path transform="rotate(${10*i})" d="M0 -36V-${i%3?40:46}"/>`).join('')}
 <circle r="29" fill="var(--accent)" />
 </g>
 <g mask="url(#fade)">${strands.map(([ink,d])=>`<path stroke="${ink}" d="${d}" />`).join('')}</g></svg>`
}
function threadReading([k,id,gloss]){
 const e=at(k,id);
 return `<a href="${url(e)}">${art(e)}<div><small>${names(k)}</small><h3>${e.title}</h3><p>${gloss}</p></div>${icon('arrow')}</a>`
}
function threadPage(){
 return `<article class="thread">
 <div class="threadIntro"><small>Eight thinkers · Five principles</small>
 <h1>The Common <em>Thread.</em></h1>
 ${threadArt()}
 <h2>Less grasping. <em>More noticing.</em></h2>
 <p>Here’s one way to read the eight thinkers together. Imagine you’ve invited a friend over for dinner.</p></div>
 ${thread.map(([title,story,...pair],i)=>`<section class="principle">
 <div><small>${num(i+1)} / 05</small><h2>${title}</h2><p>${story}</p></div>
 <div class="threadPair">${pair.map(threadReading).join('')}</div>
 </section>`).join('')}
 <div class="threadEnd">
 <h2>Hold things a little more lightly.<br>See things a little more clearly.<br><em>Live a little more fully.</em></h2>
 <p>What becomes possible when you stop insisting that things be otherwise?</p>
 <a class="button" href="#table">Ask the table ${icon('arrow')}</a>
 </div></article>`
}

function questionList(){return `<div class="prompts">${questions.map(([slug,title],i)=>`<a href="#questions/${slug}"><small>${num(i+1)}</small>${title}${icon('arrow')}</a>`).join('')}</div>`}
function questionPage(q){
 if(!q)return `<section class="section"><div class="eyebrow">Questions</div><h1>What’s on your mind?</h1><p>Choose a situation. Compare eight readings of it and see where they part ways.</p><a href="#table" class="askLink">Ask your own question ${icon('arrow')}</a>${questionList()}</section>`;
 return `<article class="compare"><div class="readerTools"><a href="#questions">${icon('back')} All questions</a><button data-do="share" aria-label="Copy link">${icon('link')}</button></div>
 <div class="opener"><small>One question · Eight perspectives</small><h1>${q[1]}</h1><p>${q[2]}</p></div>
 <div class="interpret">${keys.map((k,i)=>{
 const [id,text]=q[3+i],e=at(k,id);
 return `<a href="${url(e)}">${art(e)}<div><h2>${names(k)}</h2><p>${text}</p><span>${e.title} ${icon('arrow')}</span></div></a>`
 }).join('')}</div>
 <div class="prose"><h2>Where they differ</h2><p>${q[11]}</p><aside><small>For reflection</small><p>${q[12]}</p></aside>
 <p class="note">These are our interpretations. Each illustration links to the reading and its sources.</p><div class="next"><a href="#questions">All questions</a><a class="button" href="#questions/${questions[(questions.indexOf(q)+1)%questions.length][0]}">Next question ${icon('arrow')}</a></div></div></article>`
}
function library(){
 const collection=route==='saved',group=collection?entries.filter(e=>saved.has(e.key)):guides[key].entries;
 if(!group.length){$('#library').innerHTML=`<div class="empty">${icon('saved')}<h2>Your bookmarks will appear here</h2><p>Use the bookmark on any idea to keep it in this browser.</p><a class="button" href="#library-home">Explore guides ${icon('arrow')}</a></div>`;return}
 const all=collection?'All guides':'All themes',groupBy=e=>collection?names(e.k):e.theme,themes=[...new Set(group.map(groupBy))];
 if(!themes.includes(filter))filter='';
 const items=group.filter(e=>!filter||groupBy(e)===filter);
 $('#library').innerHTML=`<div class="row"><h2>${collection?'Saved':'Readings'} <sup>${items.length}</sup></h2>
 <div class="controls"><label>${filter||all} ${icon('down')}<select aria-label="Filter readings"><option value="">${all}</option>${themes.map(t=>'<option '+(t===filter?'selected':'')+'>'+t+'</option>').join('')}</select></label>
 <div class="switch">${['grid','list'].map(k=>`<button aria-label="${k} view" title="${k} view" data-do="${k}" aria-pressed="${layout===k}">${icon(k)}</button>`).join('')}</div></div></div>
 <div class="cards ${layout}">${items.map(e=>`<article class="card"><a href="${url(e)}"><small>${num(e.id)}</small>${art(e)}<div>${collection?'<b>'+names(e.k)+'</b>':''}<h3>${e.title}</h3><p>${e.sub}</p></div></a>${save(e.key)}</article>`).join('')}</div>`;
 updateSaved()
}
function pathsPage(){return `<section class="section"><div class="eyebrow">Thirty-two ways in</div><h1>Reading paths</h1><p>Start with a situation and follow it through a handful of related ideas.</p>
${keys.map(k=>`<h2 class="chapter"><a href="#${k}">${names(k)} ${icon('arrow')}</a></h2><div class="paths">${guides[k].paths.map(([name,desc,ids],i)=>`<a href="${url(at(k,ids[0]),i+1)}">${art(at(k,ids[0]))}<div><small>${ids.length} readings</small><h2>${name}</h2><p>${desc}</p></div>${icon('arrow')}</a>`).join('')}</div>`).join('')}</section>`}
const recordings=guides.watts.recordings;
function audioLink(r,compact=false){
 const matched=entries.filter(e=>e.talk===r.id);
 return `<div class="recording">
 <a class="audio" href="${r.url}" target="_blank" rel="noopener noreferrer">
 <span class="headphones">${icon('listen')}</span><span><small>Being in the Way · Ep. ${r.id}</small><strong>${r.title}</strong></span>${icon('out')}</a>
 <p>${r.cue}</p>
 ${compact?'':`<div class="related">Read ${matched.map(e=>`<a href="${url(e)}">${e.title}</a>`).join('')}</div>`}</div>`
}
function listenPage(){
 return `<section class="section prose listen"><div class="eyebrow">The listening room</div><h1>Alan Watts in his own voice</h1><p>Explore twelve talks from <em>Being in the Way</em>, hosted by Alan’s son Mark Watts. Each title opens the episode on the Be Here Now Network. Choose an idea below it to read alongside the recording.</p>
 ${recordings.map(r=>audioLink(r)).join('')}</section>`
}
function about(){
 const notes=[
 'Carl Jung’s analytical psychology offers ways of interpreting experience. A strong feeling alone cannot establish a projection, and the collective unconscious remains a contested proposal. Entries distinguish Jung’s writings from later interpretations and relevant research.',
 'Alan Watts was an English writer and broadcaster with a distinctive reading of Zen, Daoism and Hindu philosophy. The guide presents his interpretations. The listening room links to twelve episodes drawn from archive recordings, hosted by his son Mark Watts.',
 'This selection focuses on early Buddhist teachings preserved in the Pali discourses. The texts were transmitted over generations. They represent one body of Buddhist literature among many. The links open English translations by Ṭhānissaro Bhikkhu. Traditional claims about rebirth and liberation belong to this religious context.',
 'Zhuangzi is the name of a thinker and a book compiled from several voices. The first seven chapters are traditionally associated with Zhuang Zhou, though authorship is debated. We draw on later chapters too. Links open Herbert Giles’s 1889 translation, which uses older spellings such as Chuang Tzŭ and includes his commentary. Our retellings use modern names.',
 'Albert Camus wrote fiction, journalism and philosophical essays. This guide reads his work in the context of French colonial Algeria and the political struggles of his time. A character’s voice can differ sharply from his own. Some readings discuss death and violence.',
 'Diogenes of Sinope survives largely through stories written down much later. These are anecdotes about the ancient Cynic tradition. Accounts and wording vary. The page links lead to C. D. Yonge’s translation of Diogenes Laertius, a different writer who collected them.',
 'Michel de Montaigne revised his Essays over many years. We let contradictions between chapters stand. Links use the Charles Cotton translation edited by William Carew Hazlitt. Chapter numbering varies by edition.',
 'The Iris Murdoch guide draws on The Sovereignty of Good, The Bell and The Sea, The Sea. We pair her philosophical arguments with scenes from fiction. Those pairings are interpretations, and the novels give their characters room to disagree.'
 ];
 return `<section class="section prose"><div class="eyebrow">About the collection</div><h1>The Inner Library</h1>
 <p>Eight illustrated guides to questions we keep coming back to. You can <a href="#library-home">browse the shelf</a>, <a href="#questions">compare eight perspectives</a> or <a href="#listen">listen to Alan Watts</a>.</p>
 <p><a href="#thread">The Common Thread</a> offers one interpretation of where the eight guides meet. The summaries, everyday examples and closing reflections are our own interpretations. The links between thinkers are invitations to read them together. They don’t imply that one influenced the other. The comparison pages imagine how each idea might apply today. Follow the sources on each reading for the texts, talks and scholarship behind it.</p>
 ${keys.map((k,i)=>`<h2>${names(k)}</h2><p>${notes[i]}</p><details><summary>Sources and further reading</summary><div class="refs">${Object.keys(guides[k].sources).map(id=>external(k,id)).join('')}</div></details>`).join('')}
 <h2>The Philosophers’ Table</h2><p><a href="#table">Bring a question</a> to a collection of written perspectives. The Table looks for keywords in English and suggests one of 18 topics. Change the topic to see a different reading. All eight responses are editorial interpretations linked to sources. The Table keeps the submitted question in memory in this tab until you clear it or reload.</p><h2>About this edition</h2><p>This independent collection includes the original <a href="https://jamescamera.github.io/jung/">Jung</a> and <a href="https://jamescamera.github.io/watts/">Watts</a> guides. Illustrations are AI-generated interpretations. The portraits are imaginative. The reflections are for personal exploration.</p>
 <p>Bookmarks, reading position by entry and display choices stay in this browser when local storage is available. Clearing site data removes them. This site uses no analytics. External sites have their own privacy practices.</p></section>`
}
function closingSection({heading,body,see}){
 const companion=see&&lookup.get(see);
 const link=companion?`<a class="companion" href="${url(companion)}">${art(companion)}<span><small>${names(companion.k)}</small>${companion.title}</span>${icon('arrow')}</a>`:'';
 return `<section class="closing"><h2>${heading}</h2><p>${body}</p>${link}</section>`
}
function reader(e,p){
 const k=e.k,path=guides[k].paths[p-1],ids=path?path[2]:guides[k].entries.map(x=>x.id);
 const i=ids.indexOf(e.id),prev=at(k,ids[i-1]),next=at(k,ids[i+1]);
 set('last',e.key);set('last-'+k,e.key);
 const origin=history.state?.origin, q=questions.find(x=>'questions/'+x[0]===origin);
 const choices={thread:'Back to the thread',table:'Back to table',paths:'Reading paths',saved:'Saved',listen:'Listen','library-home':'Library',questions:'Questions',about:'About',[k]:names(k)};
 const to=q?origin:choices[origin]?origin:path?'paths':k;
 const back=q?'Back to question':choices[to];
 return `<article class="reader">
 <div class="readerTools"><a href="#${to}" data-return>${icon('back')}${back}</a><button data-do="share" aria-label="Copy link" title="Copy link">${icon('link')}</button>${save(e.key,true)}</div>
 <div class="opener"><button data-do="zoom" aria-label="Enlarge illustration">${art(e)}</button><small><a href="#${k}">${names(k)}</a> &nbsp; / &nbsp; ${path?path[0]:e.theme} &nbsp; / &nbsp; ${num(i+1)} of ${ids.length}</small><h1>${e.title}</h1><p>${e.sub}</p></div>
 <div class="prose"><h2>${volumes[k][4]}</h2><p>${e.idea}</p>
 <h2>In everyday life</h2><p>${e.example}</p>
 ${closingSection(e.closing)}
 <aside><small>For reflection</small><p>${e.prompt}</p></aside>
 ${e.talk?'<h2>Listen to Watts</h2>'+audioLink(recordings.find(r=>r.id===e.talk),true):''}
 <details><summary>Sources &amp; further reading</summary>${e.closing.context?'<p class="contextNote">'+e.closing.context+'</p>':''}${k==='jung'?'<p>'+e.book+'</p>':''}<div class="refs">${e.refs.map(id=>external(k,id)).join('')}</div></details>
 <div class="related">Related ${e.related.map(n=>`<a href="${url(at(k,n))}">${at(k,n).title}</a>`).join('')}</div>
 ${q?`<a class="questionReturn" href="#${to}" data-return>${icon('back')} ${q[1]}</a>`:''}
 <div class="next">${prev?`<a href="${url(prev,p)}">${icon('back')} Previous</a>`:''}
 <a class="button" href="${next?url(next,p):'#'+to}" ${next?'':'data-return'}>${next?next.title:'Finish & return'} ${icon('arrow')}</a></div></div></article>`
}
function render(){
 modal.close();
 const [slug,part]=location.hash.slice(1).split('~'),e=lookup.get(slug),q=questions.find(x=>'questions/'+x[0]===slug);
 const p=e&&guides[e.k].paths[+part-1]?.[2].includes(e.id)?+part:0;
 const pages={thread:'The Common Thread',table:'The Philosophers’ Table',listen:'Listen',paths:'Reading paths',saved:'Saved',about:'About',questions:'Questions'};
 route=e||q||keys.includes(slug)||Object.hasOwn(pages,slug)?slug:'library-home';
 key=e?.k||(keys.includes(route)?route:null);
 document.title=[e?.title||q?.[1]||pages[route],key&&names(key),'The Inner Library'].filter(Boolean).join(' — ');
 const active=p?'paths':key?'library-home':q?'questions':route;
 document.querySelectorAll('nav a,.saved').forEach(a=>a.hash==='#'+active?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 main.dataset.guide=key||'';
 main.innerHTML=route==='thread'?threadPage():route==='table'?tablePage():e?reader(e,p):q||route==='questions'?questionPage(q):route==='listen'?listenPage():route==='paths'?pathsPage():route==='about'?about():route==='library-home'?home():(key?hero(key):'')+'<section id="library"></section>';
 if(route==='table')setupTable();
 if($('#library')){filter=history.state?.filter||'';library()}
 updateSaved();main.focus({preventScroll:true});window.scrollTo(0,history.state?.y||0)
}
function results(q){
 const simplify=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const words=simplify(q).trim().split(/\s+/);
 const items=entries.filter(e=>words.every(w=>simplify([names(e.k),e.title,e.theme,e.sub,e.idea,e.example,e.prompt,e.closing.heading,e.closing.body,e.closing.context,e.book,...e.refs.map(id=>guides[e.k].sources[id][0]),num(e.id)].join(' ')).includes(w)));
 $('#results').innerHTML=items.map(e=>`<a href="${url(e)}"><small>${names(e.k)}</small>${e.title}${icon('arrow')}</a>`).join('')||'<p>No matches. Try “wave” or “time”.</p>';
}
function go(hash){
 history.replaceState({...history.state,y:scrollY,filter},'');
 const next=lookup.get(hash.slice(1).split('~')[0]),current=lookup.get(route);
 const origin=current?history.state?.origin||current.k:route;
 const depth=current?(history.state?.depth?history.state.depth+1:0):1;
 const same=!current||current.k===next?.k;
 const state=next&&same?{origin,depth:current&&!history.state?.origin?0:depth}:{};
 history.pushState(state,'',hash);render()
}
function openDialog(search){
 modal.innerHTML=`<div class="row"><h2 id="dialogTitle">${search?'Search the library':'Menu'}</h2><button data-do="close" aria-label="Close">${icon('close')}</button></div>`+(search?`<input type="search" placeholder="Search ideas, themes or examples…" aria-label="Search ideas" autofocus><div id="results"></div>`:$('nav').innerHTML);
 if(search){results('');$('dialog input').oninput=e=>results(e.target.value)}
 modal.showModal()
}
document.addEventListener('click',async ev=>{
 const a=ev.target.closest('a[href^="#"]');
 if(a&&!ev.ctrlKey&&!ev.metaKey&&!ev.shiftKey){
 ev.preventDefault();modal.close();
 if(a.hash==='#main'){main.focus();return}
 if(a.hasAttribute('data-return')&&history.state?.depth&&history.state.origin===a.hash.slice(1)){history.go(-history.state.depth);return}
 go(a.hash);return
 }
 if(ev.target===modal){const r=modal.getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)modal.close()}
 const b=ev.target.closest('button');if(!b)return;
 const action=b.dataset.do;
 if(action==='mode'){const root=document.documentElement;root.dataset.mode=root.dataset.mode==='night'?'day':'night';set('mode',root.dataset.mode);theme()}
 if(action==='menu'||action==='search')openDialog(action==='search');
 if(action==='close')modal.close();
 if(action==='zoom'){
 const e=lookup.get(route);
 modal.innerHTML=`<div class="row"><h2 id="dialogTitle">${e.title}</h2><button data-do="close" aria-label="Close">${icon('close')}</button></div>${art(e)}`;
 modal.showModal()
 }
 if(action==='random'){
 const pool=key?guides[key].entries:entries;
 go(url(pool[Math.floor(Math.random()*pool.length)]))
 }
 if(action==='save'){
 const id=b.dataset.id;
 if(saved.has(id))saved.delete(id);else saved.add(id);
 const ok=set('saved',[...saved].join(','));
 if(route==='saved')library();updateSaved();
 notify((saved.has(id)?'Bookmark added':'Bookmark removed')+(ok?'':' · This session only'))
 }
 if(action==='grid'||action==='list'||action==='reset'){
 if(action==='reset')filter='';else{layout=action;set('layout',layout)}
 library();$('[data-do="'+layout+'"]').focus({preventScroll:true})
 }
 if(action==='top')window.scrollTo(0,0);
 if(action==='share'){try{await navigator.clipboard.writeText(location.href);notify('Link copied')}catch{window.prompt('Copy link',location.href)}}
});
document.addEventListener('change',ev=>{if(ev.target.matches('#library select')){filter=ev.target.value;library();$('select').focus({preventScroll:true})}});
document.addEventListener('keydown',ev=>{
 if(modal.open){if(ev.key==='Enter'&&ev.target.matches('input'))$('#results a')?.click();return}
 if(ev.target.matches('textarea,input,select'))return;
 if(ev.key==='/'&&!ev.metaKey&&!ev.ctrlKey){ev.preventDefault();openDialog(true)}
});
history.scrollRestoration='manual';
window.addEventListener('popstate',render);
render();
