/* PORTFOLIO DATA: boxes are [x1,y1,x2,y2] in the source PNG's pixels; text typeset live over the blank artwork */
const WORK=[
 {id:'admin-portal',W:1754,H:741,title:'Admin Portal',tag:'One place to ask about people and finances.',
  blurb:'The answers to most back-office questions already exist, spread across payroll, the books, the inbox and the shared drive. Admin Portal connects all four and lets you ask in plain English: what an employee earned last quarter, or a year-to-date P&L, without logging into four systems.',
  steps:['Connect Gusto for payroll and people.','Connect QuickBooks for the books.','Connect email and the shared drive for everything else.','Ask a question in plain English and get the answer pulled from the right source.'],
  human:'Access is scoped: each person only sees what they are allowed to see.'},
 {id:'story-engine',W:1672,H:790,title:'Story Engine',tag:'The stories already happening in your business, ready to share.',
  blurb:'Every business has good stories it never gets around to telling. Story Engine collects them from quick voice memos, notes and photos, keeps the ones a stranger would care about, and turns each one into a newsletter piece, social posts and a Google profile update.',
  steps:['Interview: voice memos, notes and photos from the week.','Pick the stories: only the ones a stranger would care about.','Write and repackage one anchor story for newsletter, social, Google profile and (optionally) SMS.','Press pitch, but only when there is a real news hook.','Lay it all out on a monthly calendar.','Voice check and handoff: quotes, facts and owner approval, in one ready-to-review document.'],
  human:'Nothing goes out until the owner signs off. Real quotes, checked facts.'},
 {id:'decision-brief',W:1731,H:744,title:'Decision Brief',tag:'One business question in. One sourced brief out.',
  blurb:'You have a real fork in the road: keep the system you have or switch to the one everybody keeps recommending. Decision Brief takes that one question, researches both options against your actual constraints, and hands back a short brief with the bottom line up top and the evidence underneath.',
  steps:['Frame: one question, plus the constraints the answer has to fit.','Research: both options, checked against sources and tested side by side.','Build the brief: bottom line, options and evidence, next steps. Ready to share.'],
  modes:['Opportunity screen: run a stack of ideas through the same filter.','Weekly watch: a check-in that only reports what changed.'],
  human:'You ask the question and make the call. The brief just does the homework.'},
 {id:'vacation-finder',W:1754,H:769,title:'Vacation Finder',tag:'Find stays that fit your calendar.',
  blurb:'Looking for a rental that fits your actual schedule means a dozen tabs and a lot of messaging. Vacation Finder reads your calendar and preferences, searches Airbnb and Vrbo, filters down to what fits, and sends one digest a week. Pick a place and it starts the conversation with the host for you.',
  steps:['Calendar and preferences: when you are free and what you want.','Search Airbnb and Vrbo.','Filter by dates, geography and anything else that matters.','Weekly email digest of what fits.','You pick a location.','AI messages the host on the platform.','Once the host replies, a human takes over to book.'],
  human:'It never books anything. A person takes over the moment the host replies.'},
 {id:'networking-assistant',W:1754,H:791,title:'Networking Assistant',tag:'From business card to approved follow-up.',
  blurb:'You come home from an event with a pocket full of business cards and good intentions. Networking Assistant scans each card, saves the contact to your phone and CRM, checks whether you have already been in touch, and drafts a follow-up that fits where that person is in your pipeline.',
  steps:['Scan a business card.','Save the contact to your phone and your CRM.','Check outreach history, and respect opt-outs.','Draft a message that fits the contact’s CRM stage.','Human approval, or hold it for review.','Send and log, then keep an eye out for replies.'],
  human:'Only approved messages go out. Anything else waits on hold for you.'},
 {id:'post-promoter',W:1751,H:788,title:'Post Promoter',tag:'Nothing sends without approval. Nothing counts as sent without proof.',
  blurb:'Outreach at volume is where small businesses get burned: duplicate sends, ignored opt-outs, an account flagged by the platform. Post Promoter builds the list, lets a person write the message, checks every send against the rules, and keeps a ledger of what actually got delivered.',
  steps:['Build the outreach list: right fit, opt-outs removed.','A human drafts the message.','Queue and classify: saved, de-duplicated, then Ready or Hold.','Send the approved message only, inside the platform’s rules and limits.','Log every send to a CRM ledger: delivered, pending, failed or uncertain.'],
  human:'A person writes every message. Warnings pause the run, and nothing is retried until it is reconciled.'}
];
function diagram(d,eager){
 const f=document.createElement('div');f.className='dg';f.style.aspectRatio=d.W+'/'+d.H;
 f.innerHTML=`<img src="img/portfolio/${d.id}.webp" alt="${d.title} workflow diagram" ${eager?'':'loading="lazy"'} width="${d.W}" height="${d.H}">`;
 return f;
}
/* gallery + pop-up */
(()=>{
 const grid=document.getElementById('reels'),pop=document.getElementById('reelPop');if(!grid||!pop)return;
 const tilts=['0deg','-1.2deg','1.4deg','1deg','-1.5deg'];
 WORK.forEach((d,i)=>{
  const b=document.createElement('button');b.type='button';b.className='tape-card';b.style.setProperty('--tilt',tilts[i%5]);
  b.setAttribute('aria-label','Open '+d.title);
  b.insertAdjacentHTML('beforeend',`<h3>${d.title}</h3><p>${d.tag}</p><span class="open">▶ PLAY</span>`);b.append(diagram(d));
  b.addEventListener('click',()=>show(i));grid.append(b);
 });
  let cur=0;
 function show(i){
  cur=(i+WORK.length)%WORK.length;const d=WORK[cur];
  const st=pop.querySelector('.stage');st.innerHTML='';const g=diagram(d,true);g.insertAdjacentHTML('beforeend',`<a class="zoom" href="img/portfolio/${d.id}.webp" target="_blank" rel="noopener">⤢ full size</a>`);st.append(g);
  pop.querySelector('.ch').textContent=String(cur+1).padStart(2,'0')+' / '+String(WORK.length).padStart(2,'0');
  const slot=(c,before)=>pop.querySelector('.'+c)||before.insertAdjacentElement('beforebegin',Object.assign(document.createElement('div'),{className:c}));
  const head=slot('head',st),copy=pop.querySelector('.copy')||st.insertAdjacentElement('afterend',Object.assign(document.createElement('div'),{className:'copy'}));
  head.innerHTML=`<h3>${d.title}</h3><p class="tagline">${d.tag}</p>`;
  copy.innerHTML=`<p>${d.blurb}</p>`;
  if(!pop.open){pop.showModal();document.documentElement.classList.add('popped')}
  pop.scrollTop=0;
 }
 pop.querySelector('.x').addEventListener('click',()=>pop.close());
 pop.querySelector('.prev').addEventListener('click',()=>show(cur-1));
 pop.querySelector('.next').addEventListener('click',()=>show(cur+1));
 pop.addEventListener('click',e=>{if(e.target===pop)pop.close()});
 pop.addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(cur+1);if(e.key==='ArrowLeft')show(cur-1)});
 pop.addEventListener('close',()=>document.documentElement.classList.remove('popped'));
})();
