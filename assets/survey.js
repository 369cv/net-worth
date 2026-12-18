/* Own Your Net Worth — step-2 "shape the product" survey.
   Runs after a successful waitlist join. One question per screen, branches by segment,
   amounts in AED. Answers save to the Wix CMS collection WaitlistSurvey; a copy stays in localStorage.
   Investor-question map: see docs/WAITLIST_SURVEY.md */
(function(){
const SEG={
 retail:'UAE Retail Investor',professional:'Professional / Accredited Investor',institutional:'Family Office / Institutional Lender',
 sme:'UAE SME Seeking Financing',partner:'Strategic / Banking Partner'};
const INV=['retail','professional','institutional'];
const one=(id,q,opts,extra={})=>({id,type:'one',q,opts,...extra});
const many=(id,q,opts,extra={})=>({id,type:'many',q,opts,...extra});

/* Common questions (asked of every segment). `when` limits a question to segments. All amounts in AED. */
const Q=[
 one('region','Where are you based?',['Dubai','Abu Dhabi','Sharjah / Northern Emirates','Other GCC (KSA, Qatar, Bahrain, Kuwait, Oman)','Outside the GCC']),
 one('residency','What is your residency status?',['UAE national','UAE resident expat','GCC national','Non-resident'],{when:INV}),

 /* investor branch */
 many('inv_today','Where does your savings or fixed-income money sit today?',['UAE bank current or savings account','Fixed deposits','Sukuk or bonds','Real estate','Gold','Another crowdfunding platform','Not invested yet'],{when:INV}),
 one('inv_ticket','How much would you allocate to SME notes in year one?',['AED 1,000–10,000','AED 10,000–50,000','AED 50,000–250,000','AED 250,000–1M','AED 1M+'],{when:INV}),
 one('inv_yield','What target net yield would make you move money?',['8–10% p.a.','10–12% p.a.','12–14% p.a.','14–16% p.a.','16%+ p.a.'],{when:INV}),
 one('inv_sharia','How important are Sharia-compliant structures?',['Essential, I only invest Sharia-compliant','Preferred','Doesn\'t matter to me']),
 one('inv_term','Which term length suits you best?',['Under 3 months (invoices)','3–6 months','6–12 months','12–24 months'],{when:INV}),
 one('inv_auto','Would you use Auto-Invest to spread money across deals automatically?',['Yes, from day one','Maybe, after a few manual deals','No, I want to pick every deal'],{when:INV}),
 many('inv_worry','What would stop you investing?',['Risk of SME default','Not being able to exit early','Not yet licensed','Not enough deal information','Fees','Nothing, I\'m ready'],{when:INV}),

 /* SME branch */
 one('sme_zone','Where is your company licensed?',['Dubai Mainland','Abu Dhabi Mainland','DIFC / ADGM','Free Zone (DMCC, JAFZA, IFZA, Meydan…)','Other Emirate'],{when:['sme']}),
 one('sme_age','How long has the company been trading?',['Under 12 months','1–2 years','3–5 years','5+ years'],{when:['sme']}),
 one('sme_rev','Annual revenue?',['Under AED 1M','AED 1M–5M','AED 5M–20M','AED 20M–50M','AED 50M+'],{when:['sme']}),
 many('sme_use','What would you use the financing for?',['Working capital','Invoice financing / receivables','Bridge loan','Inventory or stock','Equipment','Expansion'],{when:['sme']}),
 one('sme_amt','How much do you need?',['AED 100K–250K','AED 250K–500K','AED 500K–1M','AED 1M–2M'],{when:['sme']}),
 many('sme_docs','Which documents can you share?',['Audited financials','FTA VAT returns','24 months of bank statements','Trade licence and MOA','Security cheques / guarantees'],{when:['sme']}),
 one('sme_bank','Has a bank turned you down or been too slow in the last 12 months?',['Yes, declined','Yes, too slow','No, but terms were poor','No'],{when:['sme']}),

 /* partner branch */
 one('ptn_type','What kind of organisation are you?',['Bank','Free Zone / accelerator','Accountant / auditor','Technology / data provider','Other'],{when:['partner']}),

 /* priorities, demand */
 many('features','Pick the 3 features that matter most to you.',null,{max:3}),
 one('disappoint','If Own Your Net Worth never launched, how would you feel?',['Very disappointed','Somewhat disappointed','Not disappointed']),
 many('commit','Would you do any of these to get in early?',['Join a 15-minute call with the founders','Commit to the first deal at launch','Test early features and give feedback','Introduce us to an SME or investor','None for now']),
 one('heard','How did you hear about us?',['Friend or colleague','Instagram / TikTok','LinkedIn','X / Twitter','Search','Podcast, newsletter or article','Other']),
 {id:'must',type:'text',q:'Optional: what would make Own Your Net Worth a must-have for you?'}
];
const FEAT={
 base:['Sign-up with UAE Pass / Emirates ID','Segregated escrow for my money','Clear Tier A/B/C credit ratings','Plain-English credit analysis','Sharia-compliant deal filter','Mobile app'],
 retail:['AED 1,000 minimum','Auto-Invest','Monthly payout calendar','Secondary market to exit early'],
 professional:['Larger tickets per deal','Detailed credit memos and DSCR data','Auto-Invest rules by tier and sector'],
 institutional:['Forward-flow and whole-loan purchases','Portfolio-level reporting and API','Custom credit criteria'],
 sme:['48-hour credit decision','No equity dilution','Flexible 3–24 month terms','Transparent origination fees','Repeat funding for good payers'],
 partner:['Referral and co-lending programme','White-label deal flow','Data and reporting access']};
function featuresFor(seg){return [...(FEAT[seg]||[]),...FEAT.base]}

let S=null;
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const cur=()=>'AED';
const NICE=[10,15,20,25,35,50,75,100,150,200,250,350,500,750,1000,1500,2000,2500,3500,5000];
const nice=x=>NICE.reduce((a,b)=>Math.abs(b-x)<Math.abs(a-x)?b:a).toLocaleString('en-US');
const list=()=>Q.filter(q=>!q.when||q.when.includes(S.seg));
function persist(){try{localStorage.setItem('nw-survey',JSON.stringify(S))}catch{}}

function start(ctx){if(!ctx||!ctx.email||ctx.role==='investor')return;
 const box=$('#wlDone');if(!box||box.querySelector('.sv-cta'))return;
 S={email:ctx.email,seg:SEG[ctx.role]?ctx.role:'retail',source:ctx.source||'',ref:ctx.ref||'',a:{},i:0,t0:Date.now()};
 box.insertAdjacentHTML('beforeend',`<div class="sv-cta"><b>Move up 100 spots and lock founding-member pricing</b><span>Answer 2 minutes of questions that decide what we build first.</span><button class="btn btn-light" type="button" data-sv-go>Shape the platform →</button></div>`);
 box.querySelector('[data-sv-go]').onclick=()=>{box.hidden=true;open()}}

function open(){let el=$('#svBox');if(!el){el=document.createElement('div');el.id='svBox';el.className='sv';$('#wl .wl-box').appendChild(el)}el.hidden=false;draw()}
function draw(){const L=list(),q=L[S.i],el=$('#svBox');if(!q)return finish();
 const opts=q.id==='features'?featuresFor(S.seg):q.opts,val=S.a[q.id],multi=q.type==='many';
 const pct=Math.round(S.i/L.length*100);
 el.innerHTML=`<div class="sv-top"><span>${S.i+1} of ${L.length}</span><button type="button" class="sv-skip" data-sv-skip>Skip</button></div>
 <div class="sv-bar"><i style="width:${pct}%"></i></div>
 <h3 class="sv-q" tabindex="-1">${esc(q.q)}</h3>${q.max?`<p class="sv-hint">Choose up to ${q.max}.</p>`:multi?'<p class="sv-hint">Choose all that apply.</p>':''}
 ${q.type==='text'?`<textarea class="sv-text" maxlength="600" rows="4" aria-label="${esc(q.q)}">${esc(val||'')}</textarea>`:
 `<div class="sv-opts" role="${multi?'group':'radiogroup'}" aria-label="${esc(q.q)}">${opts.map(o=>{const on=multi?(val||[]).includes(o):val===o;return `<button type="button" class="sv-o${on?' on':''}" role="${multi?'checkbox':'radio'}" aria-checked="${on}" data-v="${esc(o)}">${esc(o)}</button>`}).join('')}</div>`}
 <div class="sv-nav">${S.i?'<button type="button" class="btn sv-back" data-sv-back>Back</button>':'<span></span>'}${multi||q.type==='text'?`<button type="button" class="btn btn-light" data-sv-next>${S.i===L.length-1?'Finish':'Next'}</button>`:''}</div>`;
 el.querySelector('.sv-q').focus({preventScroll:true});
 el.querySelectorAll('.sv-o').forEach(b=>b.onclick=()=>{const v=b.dataset.v;
  if(!multi){S.a[q.id]=v;persist();setTimeout(next,160);b.classList.add('on');return}
  let cur=S.a[q.id]||[];if(cur.includes(v))cur=cur.filter(x=>x!==v);else{if(q.max&&cur.length>=q.max)return;cur=[...cur,v]}
  S.a[q.id]=cur;persist();const on=cur.includes(v);b.classList.toggle('on',on);b.setAttribute('aria-checked',on)});
 el.querySelector('[data-sv-next]')?.addEventListener('click',()=>{if(q.type==='text')S.a[q.id]=el.querySelector('.sv-text').value.trim();next()});
 el.querySelector('[data-sv-back]')?.addEventListener('click',()=>{S.i--;draw()});
 el.querySelector('[data-sv-skip]').onclick=next}
function next(){S.i++;persist();draw()}
/* Saves one row to the Wix CMS collection "WaitlistSurvey" (visitors can insert, only admins read). */
let saved=false;
async function send(done){if(saved||!Object.keys(S.a).length)return;saved=true;
 const data={email:S.email,segment:S.seg,region:S.a.region||'',currency:cur(),source:S.source||'',complete:!!done,seconds:Math.round((Date.now()-S.t0)/1000),answers:S.a};
 try{const t=(await (await fetch('https://www.wixapis.com/oauth2/token',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({clientId:'93d68ff8-1a94-4b42-a760-c0ea27b7bac5',grantType:'anonymous'})})).json()).access_token;
  await fetch('https://www.wixapis.com/data/v2/items',{method:'POST',keepalive:true,headers:{'Content-Type':'application/json',Authorization:t},body:JSON.stringify({dataCollectionId:'WaitlistSurvey',dataItem:{data}})})}catch(e){}}
addEventListener('pagehide',()=>send(false));
function finish(){send(true);persist();const el=$('#svBox');
 el.innerHTML=`<div class="sv-end"><span class="spark"><svg class="ic"><use href="#i-spark"/></svg></span><h3>Thank you. You moved up the list.</h3>
 <p class="muted">Your answers go straight into what we build first. Founding-member pricing is reserved for ${esc(S.email)}.</p>
 ${(S.a.commit||[]).includes('Join a 15-minute call with the founders')?'<p class="muted">We\'ll email you to book the call.</p>':''}
 <button type="button" class="btn btn-light" data-close>Done</button></div>`}
window.NWSurvey={start};
})();
