// All matching happens in memory. Only curated IDs go into links.
const topics=[];
function topic(label,terms,dispute,answers){
 const rows=answers.trim().split('\n').map(line=>{
  const pos=line.indexOf(' ');
  return [Number(line.slice(0,pos)),line.slice(pos+1)]
 });
 topics.push({label,terms:terms.split('|'),dispute,rows})
}
const common=[
 ['Overthinking','overthink|worry|worries|worried|thinking|replay|spiral|ruminat|anxi|afraid|scared|fear|what if|obsess|racing mind|sleep|insomnia|stress|stressed|nervous|overwhelmed'],
 ['Getting older','ageing|aging|old|getting old|getting older|growing older|growing old|youth|age|older|old age|midlife|retir|turning 40|turning 50|turning 60|grey hair|wrinkle|mortality'],
 ['Other people’s opinions','approval|what people|what others|people think|think of me|people pleaser|please everyone|embarrass|judged|judging me|fit in|impress|validation|popular|rejection|ashamed|self conscious|opinion|reputation|likes|people say'],
 ['Choosing a direction','decid|choice|choose|lost|unsure|uncertain|don t know|dont know|don t know what i want|no idea|crossroads|confused|next step|want to do|move away|should i|direction|indecis|torn|move to'],
 ['Never enough','dissatisf|never enough|have everything|unhappy|sad|sadness|low mood|unfulfilled|emptiness|empty|still feel|success|more stuff|not enough|not happy|bored|restless|ungrateful'],
 ['Letting go','grief|grieving|griev|bereav|died|death|passed away|mourning|let go|let someone go|letting go|loss|miss my|miss him|miss someone|miss her|miss them|lost my mum|lost my dad|lost someone|breakup|break up|broke up|heartbreak|divorc|ex partner|move on|dead|dying|without them']
];
common.forEach(([label,terms],i)=>topics.push({label,terms:terms.split('|'),dispute:questions[i][11],rows:questions[i].slice(3,11)}));
topic('Work & ambition','work|working|career|office|job|ambition|employ|fired|laid off|redundant|lost my job|boss|business|corporate|salary|promotion|resign|profession|quit|working towards|ladder|colleague|manager|goals',
'Jung asks whether your working life leaves room for the person you are becoming. Diogenes counts the freedom your rewards cost you. Camus leaves room for staying with difficult work when other people need it.',`
10 Separate the parts of this ambition you chose from the ones you inherited. Which part of your character never gets a turn at work?
19 Picture a normal afternoon in the role, long after the congratulations. What would be satisfying about the activity itself?
13 Follow a day’s work all the way to the people it affects. Does the way you earn your living make it easier to act with care?
13 The turtle would rather drag its tail through mud than be honoured in a temple. What ordinary freedom would a better title take away?
1 Listen for the exact moment when the routine stops making sense. What question becomes audible on the way to work?
18 A bigger reward can put somebody else in charge of your day. Count the permissions you would need to enjoy what you earn.
10 Write down what the job requires. Then add the demands you have been making on yourself long after the working day ends.
19 Whose day changes when you make this choice? Looking from their position may reveal an option missing from the job description.`)
topic('Meaning & purpose','purpose|meaning|point of|meaningless|pointless|waste|wasting|wasting my life|wasted|life for|exist|why bother|nothing matters|worth it|going nowhere|alive|living for|stuck in life',
'Jung looks for a direction within a particular life. Camus is prepared to live without a final answer. Murdoch asks what becomes visible when the question of your own fulfilment briefly recedes.',`
10 Think of an interest you dropped because it made no sense to anyone else. What was trying to develop there?
4 A song would make a poor race to the last note. Which activity would still be worth doing if it led nowhere?
10 Begin at the scale of one intention. What would the next hour be for if you wanted to cause a little less harm?
3 A crooked tree survives the woodcutter. What do you value that would be spoilt by having to prove its usefulness?
2 Wanting life to give a final account of itself can leave you waiting indefinitely. Which commitment would matter even in the silence?
2 If the most powerful person you know offered to improve your life today, what might you simply ask them to stop doing?
8 A garden can be worth planting even when you will never see the harvest. What would you begin for somebody else?
20 Look outside the question of your own significance for a moment. What person, creature or task is already asking for care?`)
topic('Love & relationships','relationship|relationships|marriage|marry|married|love|partner|girlfriend|boyfriend|wife|husband|boyfriend|dating|trust|betray|romanc|intimacy|attract|commitment|crush',
'Jung asks what your attraction reveals about you. Murdoch worries that fascination with your own inner life can make the actual person disappear. A useful test is whether they can still surprise you.',`
13 Which quality in this person fascinates or infuriates you? How much of your picture comes from what they actually do?
9 A promise can express care without removing all uncertainty. Which impossible guarantee have you been hoping love might provide?
17 Imagine wishing both people well. What boundary or kind action becomes possible when your own welfare counts too?
7 Zhuangzi and Huizi dispute how we know what fish enjoy. What have you inferred about the other person that you could ask them directly?
3 Love rarely supplies a guarantee of its own future. What can you honestly offer now?
12 An entire jar of figs may be too much. Is your generous offer the thing the other person actually asked for?
14 A conversation involves a return of serve. Which of your words landed differently from the way you meant them?
8 Give the other person room to disappoint your theory about them. What have they already told you that you are reluctant to hear?`)
topic('Conflict & anger','anger|angry|argument|fight|furious|offend|argue|annoy|hate|conflict|upset|resent|forgive|hurt|shout|revenge|irritat|rude|disagree|confront|blame|frustrat',
'The empty boat invites you to check the motive you have supplied. Camus insists that some situations really demand a refusal. The difference depends on what happened and whose dignity is at stake.',`
1 Name the behaviour that crossed a line before interpreting your reaction. Could a familiar conflict be amplifying a real grievance?
8 Separate the word you have attached to this person from a description of what they did.
11 What can you say that is true, useful and well timed? A necessary sentence can still be unwelcome.
8 If the boat that hit yours were empty, how much anger would remain? Check the intention you have supplied.
17 Anger may be telling you where dignity needs defending. Would you insist on the same limit for somebody else?
6 Being willing to bark can be a strength. Who needs protecting, and who would simply feel the bite?
11 What evidence would you want before the same accusation could fairly be made against you?
4 Replace one damning adjective with an exact account of the incident. What response would fit that description?`)
topic('Exhaustion & pressure','burnout|burn out|burnt out|burned out|exhaust|tired|drained|pressure|busy|deadline|do it all|worn out|rest|relax|fatigue|overwork|too much to do|stretched|can t cope|no energy',
'Watts questions the effort of forcing yourself to rest. The Buddhist account asks which effort is worth sustaining. Diogenes looks for something you could put down altogether.',`
2 Which role makes a request for help feel out of character? What might happen if the reliable one said they were tired?
1 Trying hard to relax can become a second shift. What happens if you stop checking whether the break is working?
14 A string stretched too tightly cannot play well. Which demand could you loosen without abandoning what matters?
5 Cook Ding slows down at a difficult joint. Where could you stop forcing the blade?
15 A swim interrupts work during an emergency. Which ordinary joy reminds you why this work was worth doing?
5 The walking stick stays. What practical support have you refused because you felt you ought to manage without it?
15 A change of scenery may leave the demands inside your head intact. What would a genuinely private half hour look like?
11 Imagine noticing your tiredness in somebody you love. What particular help would you offer them?`)
topic('Loneliness & friendship','lonely|alone|making friends|no friends|loneliness|isolation|isolated|friend|belong|left out|connection|connect|excluded|social|community|company|single|nobody|no one cares',
'Montaigne is protective of private space and deeply particular about friendship. The Buddha gives good companionship a central role in practice. Time alone and unwanted isolation deserve different responses.',`
5 When have you felt at ease with someone? Consider the setting as well as how many people were there.
2 Notice one way the world has already reached you today, through a meal, a voice or a familiar street. What contact do you still want?
19 Who helps you act with more care? A small invitation can also be a way of offering that companionship.
18 Think of the friends who can laugh through a change in circumstances. Who would let you arrive without performing your old part?
15 A shared swim gives two friends a break from talking about trouble. Is there something small you could invite somebody to do together?
17 Draw the boundary of your neighbourhood a little wider. Who might welcome a familiar face there?
5 Which detail of a friendship are you missing most? That may tell you more than counting invitations.
2 Giving attention to someone else can make a different kind of meeting possible. Whose news would you genuinely like to hear?`)
topic('Creativity & perfection','perfect|creativ|creative|create|art|artist|photograph|photography|photo|photos|photographs|camera|write|writing|paint|design|idea|music|make things|project|procrastinat|block|stuck|start|finish|motivat|talent|inspir|discipline',
'The woodworker waits until he can see the form. Grand keeps waiting for a sentence to be perfect. One kind of patience answers to the work, the other risks keeping it forever out of sight.',`
17 Let an image, character or unfinished idea answer back in a sketch or a few lines. What did it bring in that you hadn’t planned?
14 Think of the moment when you stop monitoring your own hands. What conditions make that ease more likely?
14 Which string needs adjusting today, the one stretched tight by standards or the one left slack by avoidance?
15 The woodworker puts the imagined audience aside before looking for the right tree. What does the material itself suggest?
14 Grand spends years revising an opening sentence. What could a friend learn from seeing the imperfect thing today?
3 What could you begin with the tools already on the table?
13 Give yourself permission to leave one draft alone for a while. Which part do you keep wanting to return to?
10 Look again at the subject. Which particular detail would force you to change your favourite idea about it?`)
topic('Family & responsibility','family|families|parents|parent|mum|mom|mother|father|dad|brother|sister|son|daughter|children|child|kids|baby|responsib|obligation|duty|carer|caring for|caregiver|boundaries',
'Camus asks when freely chosen solidarity makes staying worthwhile. Montaigne asks how much of a private life you can protect inside a duty. Murdoch would start by asking the particular person what they need.',`
4 When everyone gets together, how old do you feel? Which part of the conversation belongs to the present?
15 Consider how each person’s usual part depends on the others. What changes when one person stops playing along?
18 Notice the feeling before you offer help and the one afterwards. What unspoken condition might accompany the gift?
11 The monkeys want the same food at a different time. Would changing how the responsibility is shared help more than arguing about the total?
16 What responsibility would you freely choose if the people around you gave you permission to leave?
12 Is anyone offering an entire jar of figs when a handful would do? Try asking about the size of the need.
10 What does the role actually require of you? What part of your day is still your own?
3 What family description of this person might be years out of date? Look for one thing that no longer fits.`)
topic('Money & possessions','money|debt|bills|rich|wealth|expensive|afford|cost of living|spending|buy|shopping|purchase|rent|house|financial|income|poor|possess|material|luxury',
'Diogenes tests how little a person can manage with. The Buddhist question concerns the grip a possession has on you. Neither question replaces the practical need for enough to live on.',`
2 Which part of your spending maintains a public image? Which part makes daily life more liveable?
10 What present need might be going unattended while you arrange a more secure future?
4 Separate the real use of an object from the demand that owning it should settle something about you.
3 What are you measuring by its resale value that also has another kind of worth?
5 What would you like a little more freedom to do on an ordinary day? How much of it actually costs money?
1 A simpler arrangement is useful only if it leaves you enough. Which possession makes demands on you that you could do without?
18 Look at the actual texture of your day. Which modest expense contributes most to your comfort?
11 Whose particular needs are missing from the numbers? Remember to count your own.`)
topic('Comparing myself','comparison|compare|comparing|comparing myself|envious|envy|jealous|behind|ahead of me|instagram|social media|better than|inferior|insecure|confidence|self esteem|failure|loser|not good enough',
'Jung treats envy as a possible clue to a neglected wish. Diogenes would question the contest itself. Those questions can lead to developing a skill or dropping a competition.',`
1 What permission does the person you envy seem to have? Is there something you would genuinely like to try?
6 What makes this ranking possible? Try naming a quality that the scale leaves out.
17 Imagine wishing the other person well without abandoning your own interests. What need of yours remains?
2 The giant bird needs an extraordinary depth of wind. What support is invisible when you compare two flights?
8 Even a goalkeeper depends on the rest of the side. Who helped you recover from your last mistake?
8 Who decided this particular measure of success should count as currency?
3 Compare two portraits of yourself taken years apart. Which achievement has ceased to matter in the meantime?
9 Notice how much of the other person disappears when they become a measure of your worth.`)
topic('Regret & mistakes','regret|guilt|guilty|apolog|mistake|messed up|shame|past|should have|my fault|failed|failure|wrong thing|screwed up|undo|forgive myself',
'The Buddhist emphasis on action directs attention to consequences and repair. Camus warns how easily a confession can recruit the injured person to reassure us. Montaigne leaves room for a changed self.',`
1 What can you recognise as yours without letting it become your entire identity?
3 Which part of the past can you act on in the present?
12 Describe what you intended and what actually happened. Is there a repair that would still be welcome?
9 What detail of today’s encounter might you miss if your last mistake fills the mirror?
19 What would remain of an apology if you took out the request for reassurance?
16 If this is a skill you can practise, what would one small repetition look like?
3 What has changed since the decision? What responsibility remains even though you have changed?
4 Replace the verdict about your entire character with a careful account of one action. What might help the person affected?`)
topic('Identity & change','who am i|identity|myself|authentic|self|reinvent|change|new life|personality|dream|transition|starting over|different person|become|unrecognisable|find myself',
'Jung’s project of bringing more of a personality into relationship sits uneasily beside the Buddhist challenge to finding a permanent self. Montaigne offers another possibility, a portrait accurate for today.',`
9 Which aspects of your life have been hard to fit into the account you give of yourself?
5 What changes if you think of yourself as an activity in a world rather than a fixed observer looking out?
6 Examine one thought or feeling that seems to define you. Does it stay put or obey you?
1 The butterfly and the dreamer each feel completely at home for a time. What once felt obvious that now seems strange?
7 An actor can inhabit several lives. Which part of you feels most real while you are actually doing something?
6 Which name given to you by others could you reclaim or decline?
3 What would an honest portrait of you today contradict in last year’s version?
7 Which small habits of attention are shaping the person you are becoming?`)

// The six illustrated scenarios have specific settings. Leave these details out
// when someone brings a different situation to the Table.
const adapt=(i,lines)=>lines.forEach((s,n)=>{if(s)topics[i].rows[n]=[topics[i].rows[n][0],s]});
adapt(0,[
 'Does a familiar fear keep returning in different circumstances? Notice what feels old about the question before you try to settle it.',
 'Checking every few minutes whether you’ve stopped thinking about something is a good way to keep it in mind. What would happen if you let the thought pass unfinished?',
 'There is the original difficulty, and then there is the distress of criticising yourself for struggling. Can you tell them apart?',
 'How much of the situation have you had to fill in for yourself? Separate the observable facts from the motives and reactions you imagine.',
 'Grand revises his opening sentence endlessly. What small, useful action is available even while the larger question remains open?',
 'Imagine the long scroll of reasons coming to an end. Which sentence was actually worth keeping?',null,
 'What was happening around you while the same thoughts went round? Give one real detail your full attention.'
]);
adapt(2,[
 null,null,'Try weighing your next words by whether they are true, helpful and well timed. An audience’s approval tells you only part of that.',null,null,null,null,
 'What went unnoticed around you while you were watching yourself through other people’s eyes?'
]);
adapt(3,[
 'Let two different wishes each have a fair hearing. What possibility does neither side seem able to imagine?',
 'Picture an ordinary wet Tuesday three months after making the choice. How much would you enjoy the activity itself?',null,
 'Huizi’s enormous gourd looks useless until somebody imagines floating on it. What unspoken assumption is keeping your list of possibilities so short?',
 null,null,'The person who wanted this five years ago may have changed. What would an honest portrait of you today include?',
 'Describe the decision from the seat of someone affected by it. Which possibility have you left out of the picture?'
]);
topics[3].dispute='Watts brings you back to the pleasure of an activity. Buddhist right intention can point towards a harder choice when it will reduce harm. Diogenes counts the freedom you stand to lose.';
adapt(4,['Which expectations have you been trying to meet? Which of your interests get very little say in the plan?',null,'What have you been relying on to give you lasting satisfaction? Can something that changes carry that much weight?']);
adapt(5,['You might miss a person, a place or a side of yourself that came alive in a particular time. Which seems hardest to leave behind?',null,'Wishing someone well from a distance can include wishing yourself well and keeping a necessary boundary.',null,null,'The cup story has a limit here. A real loss can’t be tidied away. Could you put down one rule about how you ought to feel?']);

const examples=['I’m wasting my life working towards things I don’t even want.','I keep comparing myself to my friends.','I’m scared to show anyone my photographs.'];
let tableText='', tableChoice=-1;
const clean=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const stems=new Set('embarrass grie judg employ creat motivat invent overthink ruminat anxi spiral obsess retir pleas embarrass judg decid indecis dissatisf grie griev bereav employ resign profess exist wast romant irritat resent confront frustrat exhaust motivat inspir procrastinat responsib apolog'.split(' '));
function ranked(t){
 const s=' '+clean(t)+' ';
 return topics.map((topic,i)=>{
  let score=0;
  for(const term of topic.terms){
   if(s.includes(' '+term+' ')){
    if(['afraid','scared','fear','myself','work','friend','friends','self','hate','lost','thinking','should i'].includes(term))score+=1;
    else if(['grief','died','death','breakup','lonely','loneliness','burnout','photograph','photography','photos','angry','divorce','jealous','regret','wasting my life'].includes(term))score+=8;
    else score+=term.includes(' ')?6:3;
   }
   else if(stems.has(term)&&s.includes(' '+term))score+=2;
   else if(term.length>3&&['s','es','ed','ing'].some(end=>s.includes(' '+term+end+' ')))score+=1;
  }
  return {score,i}
 }).sort((a,b)=>b.score-a.score)
}
function portraits(){return '<div class="portraits" aria-hidden="true">'+keys.map(face).join('')+'</div>'}
function face(k){return '<span class="portrait '+k+'"><img class="psyche" src="'+cover(k)+'" alt=""></span>'}
function tablePage(){
 return `<section class="tablePage">
 <div class="tableHeading">${portraits()}<h1>The Philosophers’ <em>Table</em></h1>
 <p>Bring one question. Explore eight ways of looking at it.</p></div>
 <form id="ask" autocomplete="off">
 <label for="concern">What’s on your mind?</label>
 <textarea id="concern" placeholder="I’m starting to wonder whether…" required maxlength="500" rows="3" spellcheck="false"></textarea>
 <div class="formFoot"><button type="button" data-table="clear">Clear</button><button type="submit" class="button">Ask the table ${icon('arrow')}</button></div>
 </form>
 <p class="private">Your words stay in this tab. Keywords match your question to written interpretations. You can change the topic.</p>
 <div id="answer" tabindex="-1"></div>
 <section id="starters"><small>Try a question</small>${examples.map((t,i)=>`<button data-example="${i}">${t}${icon('arrow')}</button>`).join('')}<a href="#questions">Browse six illustrated comparisons ${icon('arrow')}</a></section>
 </section>`
}
function tableResult(jump=false){
 const area=$('#answer'),choices=ranked(tableText),t=topics[tableChoice];
 $('#starters').hidden=!!tableText.trim();
 if(!tableText.trim()){area.innerHTML='';return}
 const suggested=choices.filter(x=>x.score&&x.i!==tableChoice).slice(0,3);
 area.innerHTML=`<div class="angle"><div><small>${t?'Reading your question through':'Choose a starting point'}</small>
 <select aria-label="Change topic" id="angle"><option disabled value="" ${t?'':'selected'}>Choose a topic</option>${choices.map(({i})=>`<option value="${i}" ${i===tableChoice?'selected':''}>${topics[i].label}</option>`).join('')}</select></div><button data-table="edit">Edit question</button></div>
 <p id="yourWords"></p>
 ${suggested.length?`<div class="alternates">Also try ${suggested.map(({i})=>`<button data-angle="${i}">${topics[i].label}</button>`).join('')}</div>`:''}
 ${t?`<div class="dispute"><h2>Where they differ</h2><p>${t.dispute}</p></div>
 <div class="interpret perspectives">${keys.map((k,i)=>{
 const [id,text]=t.rows[i],e=at(k,id);
 return `<a href="${url(e)}"><div class="who">${face(k)}<h2>${names(k)}</h2></div><p>${text}</p><span>${e.title} ${icon('arrow')}</span></a>`
 }).join('')}</div><div class="again"><button class="button" data-table="clear">Ask another question</button></div>`:
 '<p class="unmatched">No clear match yet. Pick the closest topic above or try another wording.</p>'}`;
 $('#yourWords').textContent=tableText;
 if(jump){area.focus({preventScroll:true});area.scrollIntoView({block:'start'})}
}
function setupTable(){
 const box=$('#concern');
 box.value=tableText;
 if(tableText)tableResult();
 const ask=()=>{
  if(!box.value.trim()){box.value='';box.reportValidity();return}
  tableText=box.value.trim();const best=ranked(tableText)[0];tableChoice=best.score?best.i:-1;
  tableResult(true);
 };
 $('#ask').onsubmit=e=>{e.preventDefault();ask()};
 box.oninput=()=>{if(tableText){tableText='';tableChoice=-1;tableResult()}};
 box.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();ask()}};
 $('.tablePage').onchange=e=>{if(e.target.id==='angle'){tableChoice=+e.target.value;tableResult(true)}};
 $('.tablePage').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.example!==undefined){box.value=examples[+b.dataset.example];ask()}
  if(b.dataset.angle!==undefined){tableChoice=+b.dataset.angle;tableResult(true)}
  if(b.dataset.table){
   if(b.dataset.table==='clear'){tableText='';box.value='';tableChoice=-1;tableResult()}
   box.focus();box.scrollIntoView({block:'center'})
  }
 }
}
