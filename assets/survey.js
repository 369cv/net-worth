/* Net Worth — step-2 "shape the product" survey.
   Runs after a successful waitlist join. One question per screen, branches by segment,
   prices shown in USD or AED. Answers save to the Wix CMS collection WaitlistSurvey; a copy stays in localStorage.
   Investor-question map: see docs/WAITLIST_SURVEY.md */
(function(){
const AED=3.6725;
const SEG={
 individual:'An individual',couple:'A couple / household',business:'A business owner',realestate:'A real estate investor',
 wealth:'High net worth / family office',advisor:'A financial advisor',employer:'An employer / HR team'};
const one=(id,q,opts,extra={})=>({id,type:'one',q,opts,...extra});
const many=(id,q,opts,extra={})=>({id,type:'many',q,opts,...extra});

/* Common questions (asked of every segment). `when` limits a question to segments. */
const Q=[
 one('region','Where are you based?',['United States','United Arab Emirates','UK / Europe','Other Gulf (KSA, Qatar, Bahrain, Kuwait, Oman)','Somewhere else']),
 many('today','How do you keep track of your whole financial picture today?',['Spreadsheet','Each bank or broker app separately','A budgeting app (Monarch, Copilot, YNAB…)','Accounting software (QuickBooks, Xero, Zoho…)','My accountant or advisor','Property management software','I don\'t, really']),
 one('pain','What\'s the most frustrating part of that?',['Accounts are spread across too many places','I can\'t see my true net worth in one number','Mixing personal and business money','Tracking property values, rent and mortgages','Different currencies and countries','Planning ahead (retirement, buying, taxes)','Sharing the picture with a partner, advisor or team']),
 one('freq','How often does that cost you time, money or sleep?',['Every week','Every month','A few times a year','Rarely']),
 many('why_now','What changed in the last 12 months that made you look for something better?',['Started or grew a business','Bought or sold property','Moved country or now earn in two currencies','Got married, had a child or combined finances','A big raise, bonus, exit or inheritance','My current app shut down or got worse (e.g. Mint)','Preparing for taxes or an audit','Nothing specific, it has always bugged me']),

 /* segment branches */
 one('ind_accounts','How many financial accounts do you have in total (banks, cards, brokers, crypto, loans)?',['1–3','4–7','8–15','16+'],{when:['individual','couple']}),
 one('cpl_split','How do you and your partner handle money?',['Fully joint','Mostly joint, some separate','Mostly separate, shared bills','Fully separate'],{when:['couple']}),
 many('biz_banks','Which banks does your business use?',['Mashreq NEO BIZ','Emirates NBD','Wio Business','ADCB / FAB','A US bank (Chase, Mercury, Brex…)','A UK/EU bank or fintech (Revolut, Wise…)','Other'],{when:['business']}),
 one('biz_entities','How many companies or entities do you own?',['1','2–3','4–10','10+'],{when:['business','wealth']}),
 one('biz_mix','How separate are your personal and business finances?',['Completely separate','Mostly separate','Pretty mixed','One big pile'],{when:['business']}),
 one('re_count','How many properties do you own or manage?',['1 (my home)','2–4','5–20','21–100','100+'],{when:['realestate']}),
 many('re_where','Where are they?',['United States','UAE (Dubai, Abu Dhabi…)','UK / Europe','Elsewhere'],{when:['realestate']}),
 many('re_need','What do you need to track for each property?',['Current value','Mortgage and equity','Rent roll and leases','Expenses and maintenance','Cash flow and yield (cap rate, ROI)','Off-plan payment schedules','Documents and renewals'],{when:['realestate']}),
 one('hnw_band','Roughly what is your household net worth?',['Under $1M','$1M–$5M','$5M–$30M','$30M–$100M','$100M+'],{when:['wealth']}),
 many('hnw_assets','Which asset types do you hold?',['Public stocks and funds','Private equity / VC','Real estate','Private credit or hedge funds','Crypto','Art, watches, collectibles','Operating businesses'],{when:['wealth']}),
 one('adv_clients','How many client households do you serve?',['1–20','21–100','101–500','500+'],{when:['advisor']}),
 many('adv_tools','What do you use today for client reporting?',['Spreadsheets','Addepar / Orion / Black Diamond','eMoney / RightCapital','Custodian portals','Nothing dedicated'],{when:['advisor']}),
 one('emp_goal','What would a financial wellness benefit fix for your team?',['Retention','Financial stress / productivity','Equity and compensation understanding','Retirement readiness','Relocation / expat money questions'],{when:['employer']}),

 /* priorities, money, demand */
 many('features','Pick the 3 features that matter most to you.',null,{max:3}),
 one('spend','How much do you pay for money tools or financial help today, per month?',['Nothing','Under $10','$10–$30','$30–$100','$100–$500','$500+'],{money:true}),
 one('price_yes','At what monthly price would Net Worth feel like a great deal?',['Free only','$5','$10','$20','$50','$100','$250+'],{money:true}),
 one('price_no','And at what monthly price would it be too expensive to consider?',['$5','$10','$20','$50','$100','$250','$500+'],{money:true}),
 one('disappoint','If Net Worth never launched, how would you feel?',['Very disappointed','Somewhat disappointed','Not disappointed']),
 many('commit','Would you do any of these to get in early?',['Join a 15-minute call with the founders','Pay a founding-member price to skip the line','Test early features and give feedback','Introduce us to someone who needs this','None for now']),
 one('heard','How did you hear about Net Worth?',['Friend or colleague','Instagram / TikTok','LinkedIn','X / Twitter','Search','Podcast, newsletter or article','Other']),
 {id:'must',type:'text',q:'Optional: what would make Net Worth a must-have for you?'}
];
const FEAT={
 base:['One net worth number across everything','Automatic bank and card sync','Spending and budgets','Investments and performance','AI advisor that knows my numbers','Forecasts and retirement planning','Multi-currency (USD, AED…)','Tax prep and reports','Estate planning and wills','Shared access (partner, advisor, accountant)'],
 business:['Business + personal in one view','UAE business bank connections (NEO BIZ, Wio…)','Statement upload for any bank','Cash flow by entity'],
 realestate:['Property values, equity and LTV','Rent roll, leases and tenants','Property cash flow and yield','Off-plan payment tracking'],
 wealth:['Entities, trusts and ownership map','Private equity commitments and capital calls','Consolidated family reporting'],
 advisor:['Client dashboards and reports','White-label client portal'],
 employer:['Employee financial wellness hub','Equity and compensation education']};
function featuresFor(seg){return [...(FEAT[seg]||[]),...FEAT.base]}

let S=null;
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const cur=()=>S.a.region==='United Arab Emirates'||/Gulf/.test(S.a.region||'')?'AED':'USD';
function money(label){if(cur()==='USD')return label;return label.replace(/\$([\d,]+)(?:–\$?([\d,]+))?/g,(m,a,b)=>{const f=n=>'AED '+nice(+n.replace(/,/g,'')*AED);return b?f(a)+'–'+f(b).slice(4):f(a)})}
const NICE=[10,15,20,25,35,50,75,100,150,200,250,350,500,750,1000,1500,2000,2500,3500,5000];
const nice=x=>NICE.reduce((a,b)=>Math.abs(b-x)<Math.abs(a-x)?b:a).toLocaleString('en-US');
const list=()=>Q.filter(q=>!q.when||q.when.includes(S.seg));
function persist(){try{localStorage.setItem('nw-survey',JSON.stringify(S))}catch{}}

function start(ctx){if(!ctx||!ctx.email||ctx.role==='investor')return;
 const box=$('#wlDone');if(!box||box.querySelector('.sv-cta'))return;
 S={email:ctx.email,seg:SEG[ctx.role]?ctx.role:'individual',source:ctx.source||'',ref:ctx.ref||'',a:{},i:0,t0:Date.now()};
 box.insertAdjacentHTML('beforeend',`<div class="sv-cta"><b>Move up 100 spots and lock founding-member pricing</b><span>Answer 2 minutes of questions that decide what we build first.</span><button class="btn btn-light" type="button" data-sv-go>Shape Net Worth →</button></div>`);
 box.querySelector('[data-sv-go]').onclick=()=>{box.hidden=true;open()}}

function open(){let el=$('#svBox');if(!el){el=document.createElement('div');el.id='svBox';el.className='sv';$('#wl .wl-box').appendChild(el)}el.hidden=false;draw()}
function draw(){const L=list(),q=L[S.i],el=$('#svBox');if(!q)return finish();
 const opts=q.id==='features'?featuresFor(S.seg):q.opts,val=S.a[q.id],multi=q.type==='many';
 const pct=Math.round(S.i/L.length*100);
 el.innerHTML=`<div class="sv-top"><span>${S.i+1} of ${L.length}</span><button type="button" class="sv-skip" data-sv-skip>Skip</button></div>
 <div class="sv-bar"><i style="width:${pct}%"></i></div>
 <h3 class="sv-q" tabindex="-1">${esc(q.q)}</h3>${q.max?`<p class="sv-hint">Choose up to ${q.max}.</p>`:multi?'<p class="sv-hint">Choose all that apply.</p>':''}
 ${q.type==='text'?`<textarea class="sv-text" maxlength="600" rows="4" aria-label="${esc(q.q)}">${esc(val||'')}</textarea>`:
 `<div class="sv-opts" role="${multi?'group':'radiogroup'}" aria-label="${esc(q.q)}">${opts.map(o=>{const on=multi?(val||[]).includes(o):val===o;return `<button type="button" class="sv-o${on?' on':''}" role="${multi?'checkbox':'radio'}" aria-checked="${on}" data-v="${esc(o)}">${esc(q.money?money(o):o)}</button>`}).join('')}</div>`}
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
