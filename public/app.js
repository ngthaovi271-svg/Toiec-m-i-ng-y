{
/* ================= DATA ================= */
// [word, part of speech, IPA, nghĩa, ví dụ, dịch ví dụ]
const TOPICS=window.TOEIC_TOPICS||[];

// Nghe Part 2: [câu hỏi, [A,B,C], đáp án, giải thích]
const P2=[
["When does the train to Boston leave?",["At a quarter past nine.","I'll train the new staff.","It's a long way from here."],0,"Hỏi When → trả lời thời gian. B là bẫy từ giống âm (train)."],
["Who is in charge of the budget report?",["By next Monday.","Ms. Tanaka in accounting.","It was over budget."],1,"Hỏi Who → trả lời người hoặc bộ phận."],
["Would you like me to send the invoice now?",["Yes, that would be helpful.","I sent it by mail.","Ten percent off."],0,"Lời đề nghị giúp đỡ → đồng ý hoặc từ chối."],
["Where should I put these boxes?",["They arrived this morning.","In the storage room, please.","About twenty boxes."],1,"Hỏi Where → trả lời địa điểm."],
["Why was the meeting postponed?",["Because the director is sick.","In conference room B.","Let's meet at three."],0,"Hỏi Why → trả lời lý do, thường có Because."],
["How much is the registration fee?",["Register online.","It's eighty dollars per person.","Every three months."],1,"Hỏi How much → trả lời giá tiền."],
["Haven't you finished the presentation yet?",["I'm still working on the charts.","The present was nice.","It finished at noon."],0,"Câu hỏi phủ định → trả lời tình trạng thực tế. B là bẫy âm (present)."],
["Should we take a taxi or the subway?",["The subway is faster at this hour.","Yes, we should.","The tax is included."],0,"Câu hỏi lựa chọn → chọn một phương án, không trả lời Yes/No."]
];
// Nghe Part 3-4
const P34=[
{t:"Hội thoại: đơn hàng bị giao nhầm",l:[["W","Hi, I'm calling about the printer I ordered last week. It still hasn't arrived."],["M","I'm sorry about that. Can I have your order number, please?"],["W","Sure, it's 4572. I need it by Thursday for a client presentation."],["M","I see the problem. It was sent to your old address. I'll ship a new one today by express delivery, at no extra cost."]],
 q:[["Why is the woman calling?",["A delivery has not arrived.","She wants to cancel an order.","A printer is broken.","She needs a new address."],0],["When does the woman need the item?",["Today","By Thursday","Next week","By Monday"],1],["What will the man do?",["Give a refund","Send a replacement by express","Call her client","Visit her office"],1]]},
{t:"Hội thoại: đặt phòng đào tạo",l:[["M","Laura, have you booked a room for the training session?"],["W","Not yet. Room A is already reserved on Tuesday, so I was thinking of Wednesday afternoon."],["M","Wednesday works, but we'll have about forty people. Is Room B big enough?"],["W","It holds only thirty. I'll ask the hotel next door if they have a larger space."]],
 q:[["What are the speakers discussing?",["A place for a training session","A hotel stay for guests","A job interview","A new office"],0],["What is the problem with Room B?",["It is too expensive.","It is too small.","It is being repaired.","It is booked on Wednesday."],1],["What will the woman probably do next?",["Contact a nearby hotel","Cancel the session","Book Room A","Email the trainees"],0]]},
{t:"Bài nói: thông báo ở sân bay",l:[["W","Attention, passengers on flight 302 to Singapore. Due to heavy rain, our departure has been delayed by about forty-five minutes. The new boarding time is 3:15 p.m. at gate 12. Passengers who need to change a connecting flight should speak to an agent at the service desk. We apologize for the inconvenience."]],
 q:[["Why is the flight delayed?",["Bad weather","A technical problem","A missing crew member","Heavy traffic"],0],["What is the new boarding time?",["2:30 p.m.","3:15 p.m.","3:45 p.m.","4:15 p.m."],1],["Where should passengers go to change a connecting flight?",["Gate 12","The service desk","Baggage claim","The check-in counter"],1]]}
];
// Shadowing
const SHADOW=[
{t:"Thông báo văn phòng",s:["Good morning, everyone.","Starting next Monday, the main entrance will be closed for repairs.","Please use the side door near the parking lot.","The work should be finished by the end of the month.","Thank you for your patience."]},
{t:"Tin nhắn thoại",s:["Hi, this is Mark from Bright Office Supplies.","I'm calling about your order of printer paper.","Unfortunately, one item is out of stock.","We can deliver the rest tomorrow morning.","Please call me back at your convenience."]},
{t:"Quảng cáo khách sạn",s:["Are you looking for a reliable place to hold your next event?","Green Valley Hotel offers modern meeting rooms for up to two hundred guests.","Our team can handle catering, equipment, and decoration.","Book before June and receive a ten percent discount."]},
{t:"Giới thiệu diễn giả",s:["Welcome to the annual marketing conference.","Our first speaker today is Doctor Helen Park.","She has worked in digital marketing for over fifteen years.","Today she will share some practical ideas for reaching new customers.","Please join me in welcoming Doctor Park."]}
];
const SPEAKQ=[
"Where do you usually go when you want to relax on the weekend, and why?",
"How do you usually get to work or school, and how long does it take?",
"Would you prefer to work for a large company or a small company? Why?",
"Describe a useful skill you learned recently and explain how you learned it."
];
// Đọc Part 5: [câu, [A-D], đáp án, giải thích]
const P5=[
["The new software will help employees _____ their tasks more efficiently.",["complete","completion","completely","completed"],0,"Cấu trúc help + tân ngữ + động từ nguyên mẫu."],
["Ms. Rivera was _____ promoted to sales director.",["quick","quickly","quickness","quicken"],1,"Bổ nghĩa cho động từ promoted → cần trạng từ."],
["All applicants must submit their resumes _____ Friday, May 10.",["by","at","in","since"],0,"by + mốc thời gian = trước hạn chót."],
["The warranty does not cover damage _____ by misuse.",["cause","causing","caused","causes"],2,"Rút gọn mệnh đề bị động: damage (which is) caused by."],
["Neither the manager _____ his assistant attended the meeting.",["or","nor","and","but"],1,"Cặp liên từ neither … nor."],
["The conference room is too small to _____ all the participants.",["accommodate","accommodation","accommodating","accommodated"],0,"Cấu trúc too … to + động từ nguyên mẫu."],
["If the shipment _____ late again, we will find a new supplier.",["arrive","arrives","arrived","will arrive"],1,"Câu điều kiện loại 1: If + hiện tại đơn, will + V."],
["Mr. Chen has worked at the bank _____ 2015.",["for","since","during","ago"],1,"since + mốc thời gian, đi với thì hiện tại hoàn thành."],
["Please read the terms carefully before _____ the contract.",["sign","signed","signing","to sign"],2,"Sau giới từ before dùng V-ing."],
["The hotel offers _____ breakfast to all guests staying more than two nights.",["complimentary","complimenting","compliment","complimented"],0,"Cần tính từ đứng trước danh từ breakfast."]
];
const P7=[
{t:"Email nội bộ",x:"To: All staff\nFrom: Daniel Moore, Office Manager\nSubject: Office move\n\nDear colleagues,\n\nAs you know, our team will move to the fifth floor next week. Movers will pack your desks on Thursday afternoon, so please remove all personal items by noon that day. The new office will be ready on Monday morning.\n\nDuring the move, the phone system will not work, so please contact clients by email on Friday. If you have any questions, get in touch with me at extension 214.\n\nThank you,\nDaniel",
 q:[["What is the purpose of the email?",["To announce an office move","To introduce a new manager","To ask for client feedback","To explain a new phone system"],0],["What must staff do by Thursday noon?",["Pack their desks","Remove personal items","Email their clients","Call the office manager"],1],["What is indicated about Friday?",["The new office will open.","Phones will not be available.","Staff will work from home.","Movers will arrive."],1]]},
{t:"Thông báo cho thuê phòng họp",x:"Riverside Business Center: Room Rental\n\nMeeting rooms are available Monday to Saturday, 8 a.m. to 9 p.m.\n\nSmall rooms (up to 10 people) cost $40 per hour. Large rooms (up to 50 people) cost $120 per hour and include a projector and sound system. Coffee and tea can be added for $5 per person.\n\nReservations must be made at least 48 hours in advance. Cancellations made less than 24 hours before the booking will be charged 50 percent of the fee.",
 q:[["How much does a large room cost for two hours?",["$80","$120","$240","$250"],2],["What is included with a large room?",["Coffee and tea","A projector","Free parking","Lunch"],1],["What happens if a customer cancels 12 hours before the booking?",["There is no charge.","Half the fee is charged.","The full fee is charged.","The booking moves to another day."],1]]}
];
const EMAILS=[
{t:"Khách sạn hỏi thông tin tiệc",x:"From: Sarah Lee, Green Valley Hotel\nSubject: Your company dinner\n\nThank you for choosing Green Valley Hotel for your company dinner on June 12. To help us prepare, please reply with the number of guests, any dietary needs, and the time you would like dinner to be served.",task:"Reply to the email. Give the three pieces of information requested."},
{t:"Phòng IT thay máy tính",x:"From: IT Department\nSubject: New computers\n\nWe will replace all office computers next month. Please write back and describe two problems you have with your current computer, and ask one question about the new equipment.",task:"Reply to the email. Describe two problems and ask one question."}
];
const ESSAYS=[
"Some people prefer to work from home. Others prefer to work in an office. Which do you prefer? Give reasons and examples to support your opinion.",
"What is the most important quality of a good manager? Use specific reasons and examples to support your answer."
];

/* ================= HELPERS ================= */
const COL=[['#2f7bf6','#1c5cc7'],['#e23d3d','#a92a2a'],['#0f9b8a','#0b6f63'],['#f07b00','#b55d00'],['#d63f78','#a02d59']];
TOPICS.forEach((t,i)=>{t.c=COL[i%5][0];t.k=COL[i%5][1]});
const W=[],BYK={};
TOPICS.forEach((t,ti)=>t.w.forEach(a=>{
  let k=a[0].toLowerCase().replace(/[^a-z]+/g,'-');if(BYK[k])k+='-'+t.n;
  const w={en:a[0],pos:a[1],ipa:a[2],vi:a[3],ex:a[4],xv:a[5],g:a[6]&&a[4].includes(a[6])?a[6]:null,ti,k};
  W.push(w);BYK[k]=w;
}));
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reEsc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const today=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const addDays=(s,n)=>{const[y,m,d]=s.split('-').map(Number);return today(new Date(y,m-1,d+n))};
const dayDiff=(a,b)=>{const p=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};return Math.round((p(b)-p(a))/864e5)};
const fmtDate=s=>{const[y,m,d]=s.split('-');return d+'/'+m};
const norm=s=>s.toLowerCase().replace(/[.,!?;:"]/g,'').replace(/\s+/g,' ').trim();
const ABC='ABCD';
const IC={
 star:'<svg viewBox="0 0 24 24"><path d="m12 2 3 7 7 .6-5.4 4.7L18.2 22 12 18l-6.2 4 1.6-7.7L2 9.6 9 9z" fill="#fff"/></svg>',
 lock:'<svg viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="11" rx="2" fill="currentColor"/><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="currentColor" stroke-width="2.5" fill="none"/></svg>',
 spk:'<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8a5 5 0 0 1 0 8M18.5 5.5a8.5 8.5 0 0 1 0 13" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
 slow:'<svg viewBox="0 0 24 24"><path d="M3 15c0-4 3-7 7-7s7 3 7 7H3zm14 0h3a1 1 0 0 0 1-1v-1c0-1-1-2-2-2h-1M6 15v3M14 15v3" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
 mic:'<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
 stop:'<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/></svg>',
 check:'<svg viewBox="0 0 24 24"><path d="m5 12 5 5 9-10" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};
const fox=()=>$('foxT').innerHTML;

/* ================= HIỆU ỨNG ================= */
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function replay(el,cls){if(!el)return;el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls)}
function animIn(){
  replay(V,'pg-in');
  V.querySelectorAll('.tc,.sk,.vr,.kp>div').forEach((el,i)=>{if(i<30){el.style.setProperty('--i',i);el.classList.add('st-in')}});
}
function xpFly(n){
  if(calm())return;const a=$('xp').getBoundingClientRect(),el=document.createElement('div');
  el.className='xpfly';el.textContent='+'+n+' XP';el.style.left=(a.left+a.width/2)+'px';el.style.top=(a.bottom+6)+'px';
  document.body.appendChild(el);setTimeout(()=>el.remove(),1200);
}
function confetti(){
  if(calm())return;
  const c=document.createElement('canvas');c.id='confetti';document.body.appendChild(c);
  const x=c.getContext('2d'),dpr=devicePixelRatio||1,Wd=innerWidth,Ht=innerHeight;c.width=Wd*dpr;c.height=Ht*dpr;x.scale(dpr,dpr);
  const cols=(window.SEASON&&SEASON.colors())||['#ffc93c','#2f7bf6','#e23d3d','#0f9b8a','#f07b00','#d63f78'];
  const ps=Array.from({length:140},(_,i)=>({x:Wd/2+(Math.random()-.5)*80,y:Ht*.35,vx:(Math.random()-.5)*14,vy:-Math.random()*13-4,r:Math.random()*Math.PI,vr:(Math.random()-.5)*.3,w:6+Math.random()*6,h:8+Math.random()*8,c:cols[i%cols.length]}));
  const t0=performance.now();
  (function tick(t){
    const e=t-t0;x.clearRect(0,0,Wd,Ht);
    for(const p of ps){p.vy+=.32;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;x.save();x.globalAlpha=Math.max(0,1-e/2600);x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.w/2,-p.h/2,p.w,p.h*Math.abs(Math.cos(p.r*2)));x.restore()}
    if(e<2600)requestAnimationFrame(tick);else c.remove();
  })(t0);
}
function countUp(el){
  const m=/^([+]?)(\d+)(%?)$/.exec(el.textContent.trim());if(!m||calm())return;
  const to=+m[2],t0=performance.now(),d=900;
  (function tick(t){const k=Math.min(1,(t-t0)/d),v=Math.round(to*(1-Math.pow(1-k,3)));el.textContent=m[1]+v+m[3];if(k<1)requestAnimationFrame(tick)})(t0);
}

/* ================= STATE & STORAGE ================= */
const CFG=window.MOINGAY_CONFIG||{};
const freshS=()=>({xp:0,streak:0,last:'',day:'',dxp:0,done:{},sk:{nghe:0,noi:0,doc:0,viet:0},u:0});
let S=freshS();
let CARDS={};
const GOAL=30,LK='moingay-v2',OWNER='moingay-owner';
let SB=null,USER=null;const QW={};
function setSync(s){$('sync').textContent={wait:'Đang đồng bộ…',ok:'Đã lưu vào tài khoản',off:'Lưu trên máy này',err:'Chưa lưu được, sẽ thử lại'}[s]||''}
function saveLocal(){try{localStorage.setItem(LK,JSON.stringify({S,CARDS}))}catch(e){}}
function loadLocal(){try{const v=JSON.parse(localStorage.getItem(LK)||'null');if(v){S=Object.assign(S,v.S||{});CARDS=v.CARDS||{}}}catch(e){}}
// one write at a time per row; rows: progress(user_id) and cards(user_id,k)
function put(kind,key,data){
  if(!SB||!USER)return;
  const copy=JSON.parse(JSON.stringify(data)),uid=USER.id,id=kind+':'+key;
  QW[id]=(QW[id]||Promise.resolve()).then(async()=>{
    const now=new Date().toISOString();
    const q=kind==='stats'?SB.from('progress').upsert({user_id:uid,data:copy,updated_at:now}):SB.from('cards').upsert({user_id:uid,k:key,data:copy,updated_at:now});
    const{error}=await q;if(error)throw error;
  }).then(()=>setSync('ok'),e=>{console.warn('save',e);setSync('err')});
}
function saveStats(){S.u=Date.now();saveLocal();put('stats','main',S)}
function saveCard(k){CARDS[k].u=Date.now();CARDS[k].k=k;saveLocal();put('cards',k,CARDS[k])}
async function fetchAllCards(){const out=[];for(let from=0;;from+=1000){const{data,error}=await SB.from('cards').select('k,data').eq('user_id',USER.id).range(from,from+999);if(error)throw error;out.push(...data);if(data.length<1000)return out}}
async function sync(){
  if(!SB||!USER)return;
  setSync('wait');
  try{
    const[p,rows]=await Promise.all([SB.from('progress').select('data').eq('user_id',USER.id).maybeSingle(),fetchAllCards()]);
    if(p.error)throw p.error;
    const remote=p.data?p.data.data:null;
    if(remote&&(remote.u||0)>(S.u||0))S=Object.assign(freshS(),remote);
    const rc={};
    for(const row of rows){rc[row.k]=row.data;if(!CARDS[row.k]||(row.data.u||0)>(CARDS[row.k].u||0))CARDS[row.k]=row.data}
    saveLocal();
    if(!remote||(S.u||0)>(remote.u||0))put('stats','main',S);
    for(const k in CARDS)if(!rc[k]||(CARDS[k].u||0)>(rc[k].u||0))put('cards',k,CARDS[k]);
    setSync('ok');rollDay();updTop();softRender();
  }catch(e){console.warn(e);setSync('err')}
}
function rollDay(){const t=today();if(S.day!==t){S.day=t;S.dxp=0}if(S.last&&S.last!==t&&S.last!==addDays(t,-1))S.streak=0}
function addXP(n,skill){rollDay();const st0=S.streak;S.xp+=n;S.dxp+=n;S.sk=S.sk||{};if(skill)S.sk[skill]=(S.sk[skill]||0)+1;const t=today();if(S.last!==t){S.streak=S.last===addDays(t,-1)?S.streak+1:1;S.last=t}saveStats();updTop();xpFly(n);replay($("xp").parentNode,"bump");if(S.streak!==st0)replay($("streak").parentNode,"bump")}
function updTop(){$('streak').textContent=S.streak;$('xp').textContent=S.xp;const n=dueKeys().length;const a=document.querySelector('#nav a[href="#on-tap"]');a.innerHTML='Ôn tập'+(n?`<span class="n">${n}</span>`:'')}

/* ================= AUDIO / MIC (trình duyệt) ================= */
let REC=null,VOICES=[];
const hasWeb='speechSynthesis' in window;
const canAudio=()=>hasWeb;
const PREF=['Google US English','Samantha','Microsoft Aria','Microsoft Jenny','Ava','Allison','Alex'];
function loadVoices(){try{VOICES=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang))}catch(e){VOICES=[]}}
if(hasWeb){loadVoices();try{speechSynthesis.addEventListener('voiceschanged',loadVoices)}catch(e){}}
const vScore=v=>{const i=PREF.findIndex(p=>v.name.includes(p));return(i<0?0:40-i)+(/en[-_]US/i.test(v.lang)?10:0)};
function voiceFor(kind){
  if(!VOICES.length)return null;
  const ranked=[...VOICES].sort((x,y)=>vScore(y)-vScore(x));
  if(kind==='rounded')return ranked.find(v=>/\b(male|daniel|alex|fred|guy|david|mark|aaron|tom)\b/i.test(v.name)&&v!==ranked[0])||ranked[1]||ranked[0];
  return ranked[0];
}
function speak(x,rate=1){
  const lines=typeof x==='string'?[{text:x}]:x;
  if(REC||!hasWeb)return Promise.resolve();
  return new Promise(res=>{try{
    speechSynthesis.cancel();
    lines.forEach((l,i)=>{const u=new SpeechSynthesisUtterance(l.text);u.lang='en-US';const v=voiceFor(l.voice);if(v)u.voice=v;u.rate=rate;
      if(l.voice==='rounded'&&v===voiceFor())u.pitch=.75;if(i===lines.length-1){u.onend=res;u.onerror=res}speechSynthesis.speak(u)});
  }catch(e){res()}});
}
function stopAudio(){try{hasWeb&&speechSynthesis.cancel()}catch(e){}}
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
if(SR)document.body.classList.add('has-mic');
const micMsg=c=>({'not-allowed':'Bạn chưa cho phép dùng mic. Hãy bật quyền mic cho trang này trong trình duyệt.','service-not-allowed':'Trình duyệt chặn nhận giọng nói trên trang này.','no-speech':'Không nghe thấy tiếng. Thử nói to và gần mic hơn.','audio-capture':'Không tìm thấy mic.','network':'Nhận giọng nói cần kết nối mạng.'}[c]||'');
// must be called synchronously inside a click handler
function startRec(onUpd,onEnd){
  if(!SR)return false;
  stopAudio();
  const rec=new SR();rec.lang='en-US';rec.interimResults=true;rec.continuous=true;rec.maxAlternatives=1;
  const r={rec,fin:'',part:'',err:null,ended:false};
  rec.onresult=e=>{let fin='',part='';for(let i=0;i<e.results.length;i++){const t=e.results[i][0].transcript;if(e.results[i].isFinal)fin+=' '+t;else part+=' '+t}r.fin=fin.trim();r.part=part.trim();onUpd((r.fin+' '+r.part).trim())};
  rec.onerror=e=>{if(e.error!=='aborted')r.err=e.error};
  rec.onend=()=>{if(r.ended)return;r.ended=true;if(REC===r)REC=null;onEnd((r.fin+' '+r.part).trim(),r.err)};
  REC=r;
  try{rec.start()}catch(e){REC=null;return false}
  return true;
}
function stopRec(){if(REC)try{REC.rec.stop()}catch(e){}}

const ONES='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
const TENS=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
function nw(n){n=+n;if(n<20)return ONES[n];if(n<100)return TENS[Math.floor(n/10)]+(n%10?' '+ONES[n%10]:'');if(n<1000)return ONES[Math.floor(n/100)]+' hundred'+(n%100?' '+nw(n%100):'');return String(n)}
function words(s){
  return s.toLowerCase().replace(/\b([ap])\.?\s?m\.?(?=\s|$|[,!?])/g,'$1m').replace(/\bdr\b\.?/g,'doctor').replace(/%/g,' percent').replace(/(\d+):(\d+)/g,'$1 $2')
   .replace(/\d+/g,m=>' '+nw(m)+' ').replace(/[-–]/g,' ').replace(/[^a-z' ]/g,' ').replace(/'/g,'').split(/\s+/).filter(Boolean);
}
// mark which target words were said (LCS)
function compare(target,said){
  const raw=target.split(/\s+/),T=raw.map(w=>words(w).join(' ')),Sd=words(said);
  // expand target tokens that became several words (numbers)
  const flat=[];raw.forEach((w,i)=>{const ws=words(w);if(!ws.length)flat.push({i,w:''});ws.forEach(x=>flat.push({i,w:x}))});
  const n=flat.length,m=Sd.length,dp=Array.from({length:n+1},()=>new Array(m+1).fill(0));
  for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)dp[i][j]=flat[i].w&&flat[i].w===Sd[j]?dp[i+1][j+1]+1:Math.max(dp[i+1][j],dp[i][j+1]);
  const hit=new Array(n).fill(false);let i=0,j=0;
  while(i<n&&j<m){if(flat[i].w&&flat[i].w===Sd[j]){hit[i]=true;i++;j++}else if(dp[i+1][j]>=dp[i][j+1])i++;else j++}
  const ok=raw.map((_,k)=>{const parts=flat.map((f,x)=>f.i===k?hit[x]||!f.w:null).filter(v=>v!==null);return parts.every(Boolean)});
  const tot=flat.filter(f=>f.w).length||1,score=Math.round(hit.filter(Boolean).length/tot*100);
  return{html:raw.map((w,k)=>`<span class="${ok[k]?'w-ok':'w-miss'}">${esc(w)}</span>`).join(' '),score};
}

const AI_ON=CFG.aiGrading!==false&&!!CFG.gradeUrl;
if(AI_ON)document.body.classList.add('has-ai');
async function aiGrade(o){ // {skill,kind,task,answer,max,box,btn}
  const box=o.box;
  if(o.answer.trim().split(/\s+/).length<3){box.innerHTML='<div class="note bad">Bạn hãy viết hoặc nói nhiều hơn một chút rồi chấm.</div>';return}
  if(CFG.requireLoginForAI&&SB&&!USER){box.innerHTML='<div class="note info">Bạn cần <button class="lnk" data-act="login">đăng nhập</button> để được chấm bài.</div>';return}
  o.btn.disabled=true;box.innerHTML='<div class="note info">Đang chấm bài, thường mất 10 đến 40 giây…</div>';
  try{
    const headers={'Content-Type':'application/json'};if(CFG.supabaseAnonKey)headers.apikey=CFG.supabaseAnonKey;
    if(SB){const{data}=await SB.auth.getSession();const t=data&&data.session&&data.session.access_token;if(t)headers.Authorization='Bearer '+t}
    const r=await fetch(CFG.gradeUrl,{method:'POST',headers,body:JSON.stringify({kind:o.kind,task:o.task,answer:o.answer,max:o.max})});
    const v=await r.json().catch(()=>({}));
    if(!r.ok)throw{msg:v.error};
    const sc=Math.max(0,Math.min(o.max,Number(v.score)||0));
    const errs=Array.isArray(v.errors)?v.errors:[];
    box.innerHTML=`<div class="card fb" style="margin-top:16px"><div class="row" style="justify-content:space-between"><h3>Nhận xét</h3><span><span class="score">${esc(sc)}</span><span class="mut"> / ${o.max}</span></span></div>
      <p>${esc(v.summary)}</p>
      ${errs.length?'<h3 style="font-size:18px;margin-top:12px">Lỗi cần sửa</h3>'+errs.map(e=>`<div class="err"><del>${esc(e.wrong)}</del> → <ins>${esc(e.fix)}</ins><br><span class="mut">${esc(e.why)}</span></div>`).join(''):''}
      ${v.better?`<h3 style="font-size:18px;margin-top:12px">Bản tham khảo</h3><div class="tr">${esc(v.better)}</div>`:''}
      ${Array.isArray(v.tips)&&v.tips.length?'<ul>'+v.tips.map(t=>`<li>${esc(t)}</li>`).join('')+'</ul>':''}
      <p class="mut" style="font-size:13px;margin:10px 0 0">Điểm do AI ước lượng theo thang của đề thi, chỉ để tham khảo.</p></div>`;
    addXP(5,o.skill);
  }catch(e){
    box.innerHTML=`<div class="note bad">${esc((e&&e.msg)||'Chưa chấm được lúc này, bạn thử lại sau.')}</div>`;
  }finally{o.btn.disabled=false}
}

/* ================= SRS ================= */
const dueKeys=()=>{const t=today();return Object.keys(CARDS).filter(k=>BYK[k]&&CARDS[k].due<=t)};
function newCard(k,due){CARDS[k]={k,e:2.5,i:0,r:0,l:0,due};saveCard(k)}
function sched(c,g){
  c=Object.assign({},c);const t=today();
  if(g===0){c.r=0;c.l=(c.l||0)+1;c.e=Math.max(1.3,c.e-.2);c.i=0;c.due=t;return c}
  if(c.r===0)c.i=[0,1,1,3][g];else if(c.r===1)c.i=[0,2,3,5][g];
  else c.i=Math.max(c.i+1,Math.round(c.i*[0,1.2,c.e,c.e*1.3][g]));
  c.e=Math.max(1.3,c.e+[0,-.15,0,.15][g]);c.r++;c.due=addDays(t,c.i);return c;
}
const ivl=n=>n===0?'ôn lại ngay':n<30?n+' ngày':Math.round(n/30)+' tháng';
function status(k){const c=CARDS[k];if(!c)return['Chưa học',''];if(c.i>=21)return['Đã thuộc','var(--ok)'];if(c.r>=2)return['Đang ôn','var(--blue)'];return['Mới học','#f07b00']}

/* ================= ROUTER ================= */
const V=$('view');
const R={};
let cur='hoc';
function route(){
  const h=location.hash.slice(1);cur=R[h]?h:'hoc';
  document.querySelectorAll('#nav a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+cur));
  if(REC)stopRec();stopAudio();
  R[cur]();
  window.SEASON&&SEASON.decorate();
  animIn();
}
function softRender(){if(['hoc','so-tu'].includes(cur)||(cur==='on-tap'&&!RV)){R[cur]();window.SEASON&&SEASON.decorate()}}
addEventListener('hashchange',()=>{route();scrollTo(0,0)});
V.addEventListener('click',e=>{
  const s=e.target.closest('[data-say]');
  if(s){e.preventDefault();speak(s.dataset.say,+(s.dataset.rate||1));return}
  const a=e.target.closest('[data-act]');if(!a||a.disabled)return;
  const fn=ACT[a.dataset.act];if(fn)fn(a,e);
});
const ACT={};

/* ---------- Lộ trình ---------- */
R.hoc=()=>{
  rollDay();
  const due=dueKeys().length,learned=Object.keys(CARDS).filter(k=>BYK[k]).length;
  const nx=nextLesson();
  let h=`<section class="hero"><div>
    <h1>Luyện TOEIC mỗi ngày</h1>
    <p>Bạn đã học ${learned} / ${W.length} từ. ${due?`Có <b>${due} từ</b> đến hạn ôn hôm nay.`:'Hôm nay không có từ nào đến hạn ôn.'}</p>
    <div class="goal"><div><span>Mục tiêu hôm nay</span><span>${Math.min(S.dxp,GOAL)} / ${GOAL} XP</span></div><div class="bar"><i style="width:${Math.min(100,S.dxp/GOAL*100)}%"></i></div></div>
    <div class="row">${due?`<a class="btn dark" href="#on-tap">Ôn ${due} từ</a>`:''}${nx?`<button class="btn" data-act="lesson" data-t="${nx[0]}" data-l="${nx[1]}">${learned?'Học bài tiếp':'Bắt đầu bài đầu tiên'}</button>`:''}</div>
  </div>${fox()}</section><div class="wrap">
  <h2 class="sec">Luyện 4 kỹ năng</h2><p class="mut" style="margin:0 0 10px">Số bài đã làm ở từng kỹ năng</p>
  <div class="skills">
    <a class="sk" href="#nghe" style="background:#2f7bf6"><h3>Nghe</h3><p>Part 2, 3, 4 và chép chính tả</p><b>${S.sk.nghe||0}</b></a>
    <a class="sk" href="#noi" style="background:#e23d3d"><h3>Nói</h3><p>Shadowing và trả lời câu hỏi</p><b>${S.sk.noi||0}</b></a>
    <a class="sk" href="#doc" style="background:#0f9b8a"><h3>Đọc</h3><p>Part 5 và Part 7</p><b>${S.sk.doc||0}</b></a>
    <a class="sk" href="#viet" style="background:#f07b00"><h3>Viết</h3><p>Câu, email, bài luận</p><b>${S.sk.viet||0}</b></a>
  </div>
  <h2 class="sec">Lộ trình 600 từ TOEIC</h2><p class="mut" style="margin:0">50 chủ đề, mỗi chủ đề 12 từ chia làm 2 bài. Học chủ đề nào trước cũng được; bài 2 mở khi xong bài 1. Từ đã học được đưa vào lịch ôn tập.</p>`;
  let g='';
  TOPICS.forEach((t,ti)=>{
    if(t.g!==g){if(g)h+='</div>';g=t.g;h+=`<h3 class="grp">${esc(g)}</h3><div class="tg">`}
    const n=W.filter(w=>w.ti===ti&&CARDS[w.k]).length;
    h+=`<div class="tc" id="topic-${t.n}"><div class="tch" style="background:${t.c}"><span>Chủ đề ${t.n} · ${esc(t.e)}</span><b>${esc(t.t)}</b><div class="bar"><i style="width:${n/12*100}%;background:#fff"></i></div><span>${n} / 12 từ đã học</span></div><div class="tcb">`;
    for(let li=0;li<2;li++){
      const d=S.done[lid(ti,li)],open=li===0||!!S.done[lid(ti,0)];
      h+=`<button class="lb${d?' dn':''}" data-act="lesson" data-t="${ti}" data-l="${li}" ${open?'':'disabled'} style="--c:${t.c};--k:${t.k}">${open?(d?IC.check:IC.star):IC.lock}<span>Bài ${li+1}${d?` · ${d}×`:''}<small>${t.w.slice(li*6,li*6+3).map(a=>esc(a[0])).join(', ')}…</small></span></button>`;
    }
    h+='</div></div>';
  });
  V.innerHTML=h+'</div></div>';
};
const lid=(ti,li)=>'L'+TOPICS[ti].n+'-'+li;
function nextLesson(){for(let ti=0;ti<TOPICS.length;ti++)for(let li=0;li<2;li++)if(!S.done[lid(ti,li)])return[ti,li];return null}
ACT.lesson=a=>startLesson(+a.dataset.t,+a.dataset.l);

/* ---------- Lesson engine ---------- */
let L=null;
function genLesson(ti,li){
  const tw=W.filter(w=>w.ti===ti),ws=tw.slice(li*6,li*6+6),qs=[];
  ws.forEach(w=>qs.push({t:'intro',w}));
  const mk=(t,w)=>{
    if(t==='listen'&&!canAudio())t='choose';
    const opts=shuf([w,...shuf(tw.filter(x=>x!==w)).slice(0,3)]);
    if(t==='choose')return{t,w,a:w.vi,o:opts.map(x=>x.vi)};
    if(t==='reverse'||t==='listen')return{t,w,a:w.en,o:opts.map(x=>x.en)};
    if(t==='gap')return{t,w,a:w.en,o:opts.map(x=>x.en),s:w.g?w.ex.replace(w.g,'_____'):w.ex.replace(new RegExp('\\b'+reEsc(w.en)+'\\w*','i'),'_____')};
    if(t==='type')return{t,w,a:w.en};
    const parts=w.ex.split(' '),pn=parts.map(norm);
    const ex=shuf(tw.map(x=>x.en).filter(x=>!x.includes(' ')&&!pn.includes(x))).slice(0,2);
    return{t:'build',w,a:w.ex,tiles:shuf([...parts,...ex])};
  };
  const order=shuf(['choose','reverse','listen','gap','type','gap']);
  ws.forEach((w,i)=>qs.push(mk(order[i],w)));
  qs.push({t:'match',p:shuf(ws).slice(0,4)});
  shuf(ws).slice(0,3).forEach((w,i)=>qs.push(mk(['gap','listen','type'][i],w)));
  const bw=ws.filter(w=>w.ex.split(' ').length<=9);if(bw.length)qs.push(mk('build',pick(bw)));
  return qs;
}
function startLesson(ti,li){
  const qs=genLesson(ti,li);
  L={ti,li,qs,i:0,hp:5,miss:0,total:qs.length,doneN:0};
  $('les').hidden=false;$('end').hidden=true;document.body.style.overflow='hidden';
  showQ();
}
$('quit').onclick=()=>{L=null;stopAudio();closeLesson()};
function closeLesson(){$('les').hidden=true;$('end').hidden=true;document.body.style.overflow='';route()}
function setFoot(cls,html,label,dis){if(cls==="bad")replay($("hp").parentNode,"hit");$('foot').className='foot'+(cls?' '+cls:'');$('fbk').innerHTML=html;const b=$('check');b.textContent=label;b.disabled=!!dis;b.hidden=false}
function showQ(){
  const q=L.qs[L.i];L.sel=null;L.checked=false;L.built=[];
  $('pbar').style.width=(L.doneN/L.total*100)+'%';$('hp').textContent=L.hp;
  setFoot('','', 'Kiểm tra',true);
  let h='';const spk=(t,c='ib')=>`<button class="${c}" data-say="${esc(t)}" aria-label="Nghe">${IC.spk}</button>`;
  if(q.t==='intro'){const w=q.w;h=`<div class="intro"><span class="chip">Từ mới · ${esc(w.pos)}</span><div class="w">${esc(w.en)}</div><div class="row" style="justify-content:center">${spk(w.en)}<span class="ipa">${esc(w.ipa)}</span></div><p class="big" style="font-size:24px;margin:14px 0 0">${esc(w.vi)}</p><div class="ex"><div class="row" style="flex-wrap:nowrap">${spk(w.ex,'ib sm')}<b>${esc(w.ex)}</b></div><p class="mut" style="margin:6px 0 0">${esc(w.xv)}</p></div></div>`;setFoot('','', 'Tiếp tục',false);L.checked=true}
  if(q.t==='choose')h=`<h2>Chọn nghĩa đúng</h2><div class="word">${spk(q.w.en)}${esc(q.w.en)}</div>`;
  if(q.t==='reverse')h=`<h2>Từ nào có nghĩa “${esc(q.w.vi)}”?</h2>`;
  if(q.t==='listen')h=`<h2>Nghe và chọn từ bạn nghe được</h2><button class="ib spkbig" data-say="${esc(q.w.en)}" aria-label="Nghe lại">${IC.spk}</button>`;
  if(q.t==='gap')h=`<h2>Điền từ vào chỗ trống</h2><div class="vi">${esc(q.s)}<p class="mut" style="margin:6px 0 0;font-size:16px;font-weight:600">${esc(q.w.xv)}</p></div>`;
  if(['choose','reverse','listen','gap'].includes(q.t))h+=`<div class="opts">${q.o.map((o,i)=>`<button class="opt" data-i="${i}">${esc(o)}</button>`).join('')}</div>`;
  if(q.t==='type')h=`<h2>Viết từ tiếng Anh</h2><div class="vi">${esc(q.w.vi)} <span class="chip">${esc(q.w.pos)}</span></div><input class="tx" id="typeIn" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ từ tiếng Anh">`;
  if(q.t==='build')h=`<h2>Xếp các từ thành câu tiếng Anh</h2><div class="vi">${esc(q.w.xv)}</div><div class="ans" id="ans"></div><div class="bank">${q.tiles.map((w,i)=>`<button class="tile" data-t="${i}">${esc(w)}</button>`).join('')}</div>`;
  if(q.t==='match'){$('check').hidden=true;L.pairs=0;
    h=`<h2>Ghép từ với nghĩa</h2><div class="opts" style="grid-template-columns:repeat(2,minmax(0,1fr))"><div style="display:grid;gap:12px">${shuf(q.p).map(w=>`<button class="opt" data-m="L" data-v="${esc(w.k)}">${esc(w.en)}</button>`).join('')}</div><div style="display:grid;gap:12px">${shuf(q.p).map(w=>`<button class="opt" data-m="R" data-v="${esc(w.k)}">${esc(w.vi)}</button>`).join('')}</div></div>`}
  $('q').innerHTML=h;$('q').scrollTop=0;replay($("q"),"q-in");
  if(q.t==='listen'||q.t==='intro')speak(q.w.en);
  const ti=$('typeIn');if(ti){ti.focus();ti.oninput=()=>{L.sel=ti.value;$('check').disabled=!ti.value.trim()}}
}
$('q').addEventListener('click',e=>{
  if(!L)return;const q=L.qs[L.i];
  const sp=e.target.closest('[data-say]');if(sp){speak(sp.dataset.say);return}
  if(L.checked)return;
  const o=e.target.closest('.opt[data-i]');
  if(o){$('q').querySelectorAll('.opt').forEach(x=>x.classList.remove('on'));o.classList.add('on');L.sel=q.o[+o.dataset.i];$('check').disabled=false;if(q.t==='reverse'||q.t==='gap')speak(L.sel);return}
  const t=e.target.closest('.tile');
  if(t){
    if(t.dataset.t!=null){if(t.classList.contains('used'))return;t.classList.add('used');L.built.push(+t.dataset.t)}
    else{const k=+t.dataset.b;L.built.splice(L.built.indexOf(k),1);$('q').querySelector(`.tile[data-t="${k}"]`).classList.remove('used')}
    $('ans').innerHTML=L.built.map(k=>`<button class="tile" data-b="${k}">${esc(q.tiles[k])}</button>`).join('');
    $('check').disabled=!L.built.length;return;
  }
  const m=e.target.closest('.opt[data-m]');if(m)doMatch(q,m);
});
function doMatch(q,m){
  if(m.classList.contains('done'))return;
  if(m.dataset.m==='L')speak(BYK[m.dataset.v].en);
  const side=m.dataset.m,same=$('q').querySelector(`.opt.on[data-m="${side}"]`),other=$('q').querySelector(`.opt.on[data-m="${side==='L'?'R':'L'}"]`);
  if(same)same.classList.remove('on');
  if(!other){m.classList.add('on');return}
  if(other.dataset.v===m.dataset.v){
    [m,other].forEach(x=>{x.classList.remove('on');x.classList.add('right');setTimeout(()=>x.classList.add('done'),280)});
    if(++L.pairs===q.p.length){L.checked=true;L.doneN++;$('pbar').style.width=(L.doneN/L.total*100)+'%';setFoot('good','<h3>Tuyệt vời!</h3>','Tiếp tục',false)}
  }else{other.classList.remove('on');[m,other].forEach(x=>{x.classList.add('shake');setTimeout(()=>x.classList.remove('shake'),300)})}
}
$('check').onclick=()=>{
  if(!L)return;const q=L.qs[L.i];
  if(L.checked){if(q.t==='intro')L.doneN++;return nextQ()}
  let ok;
  if(q.t==='build')ok=norm(L.built.map(k=>q.tiles[k]).join(' '))===norm(q.a);
  else if(q.t==='type')ok=norm(L.sel||'')===norm(q.a);
  else ok=L.sel===q.a;
  L.checked=true;
  $('q').querySelectorAll('button:not([data-say]),input').forEach(b=>b.disabled=true);
  if(ok){L.doneN++;$('pbar').style.width=(L.doneN/L.total*100)+'%';setFoot('good',`<h3>${pick(['Chính xác!','Giỏi lắm!','Tuyệt vời!'])}</h3><p>${esc(q.w.en)} · ${esc(q.w.vi)}</p>`,'Tiếp tục');if(q.t==='build')speak(q.a);else if(q.t!=='choose')speak(q.w.en)}
  else{L.hp--;L.miss++;$('hp').textContent=L.hp;setFoot('bad',`<h3>Chưa đúng</h3><p>Đáp án: <b>${esc(q.a)}</b>${q.t!=='build'?' · '+esc(q.w.vi):''}</p>`,'Tiếp tục');L.qs.push(Object.assign({},q))}
};
function nextQ(){if(L.hp<=0)return finish(false);L.i++;if(L.i>=L.qs.length)return finish(true);showQ()}
function finish(win){
  const{ti,li,miss}=L;let gained=0,added=0;
  if(win){
    gained=10+(miss===0?5:0);
    W.filter(w=>w.ti===ti).slice(li*6,li*6+6).forEach(w=>{if(!CARDS[w.k]){newCard(w.k,addDays(today(),1));added++}});
    const id=lid(ti,li);S.done[id]=(S.done[id]||0)+1;addXP(gained);
  }
  L=null;$('les').hidden=true;$('end').hidden=false;
  $('endc').innerHTML=win
    ?`${fox()}<h1>${miss===0?'Hoàn hảo, không sai câu nào!':'Hoàn thành bài học!'}</h1><p>${esc(TOPICS[ti].t)} · Bài ${li+1}${added?` · ${added} từ mới vào lịch ôn, lần ôn đầu là ngày mai`:''}</p>
      <div class="res"><div><b>+${gained}</b><span>XP</span></div><div><b>${S.streak}</b><span>ngày liên tiếp</span></div><div><b>${Math.round(10/(10+miss)*100)}%</b><span>độ chính xác</span></div></div>
      <button class="btn" id="back">Tiếp tục</button>`
    :`<h1>Hết tim rồi!</h1><p>Làm lại bài này nhé, lần sau bạn sẽ nhớ từ tốt hơn.</p><div class="res"></div>
      <div class="row" style="justify-content:center"><button class="btn" id="retry">Làm lại</button><button class="btn ghost" id="back">Về lộ trình</button></div>`;
  $('back').onclick=closeLesson;
  window.SEASON&&SEASON.decorate();
  if(win){confetti();$("endc").querySelectorAll(".res b").forEach(countUp);const f=$("endc").querySelector(".fox");if(f)f.classList.add("cheer")}
  const r=$('retry');if(r)r.onclick=()=>startLesson(ti,li);
}

/* ---------- Ôn tập (SRS) ---------- */
let RV=null;
R['on-tap']=()=>{
  if(RV&&RV.i<RV.q.length)return drawCard();
  RV=null;
  const keys=Object.keys(CARDS).filter(k=>BYK[k]),due=dueKeys(),t=today();
  const mature=keys.filter(k=>CARDS[k].i>=21).length;
  const fc=[];for(let d=0;d<7;d++){const day=addDays(t,d);fc.push([d===0?'Hôm nay':d===1?'Ngày mai':fmtDate(day),keys.filter(k=>d===0?CARDS[k].due<=day:CARDS[k].due===day).length])}
  const mx=Math.max(1,...fc.map(x=>x[1]));
  const next=keys.map(k=>CARDS[k].due).filter(d=>d>t).sort()[0];
  V.innerHTML=`<div class="wrap"><h1 style="font-size:clamp(30px,5vw,42px)">Ôn tập ngắt quãng</h1>
   <p class="mut">Mỗi từ quay lại đúng lúc bạn sắp quên. Nhớ càng tốt thì khoảng cách giữa các lần ôn càng dài: 1 ngày, 3 ngày, 1 tuần, rồi vài tuần.</p>
   <div class="kp"><div><b style="color:var(--bad)">${due.length}</b><span>đến hạn hôm nay</span></div><div><b>${keys.length-mature}</b><span>đang học</span></div><div><b style="color:var(--ok)">${mature}</b><span>đã thuộc (ôn cách ≥ 21 ngày)</span></div></div>
   ${due.length?`<div class="row"><button class="btn dark" data-act="rvStart">Bắt đầu ôn ${Math.min(due.length,40)} từ</button></div>`
   :`<div class="note info"><h3>Không có từ nào đến hạn</h3><p style="margin:0">${keys.length?`Lần ôn tiếp theo là ${next?fmtDate(next):'hôm nay'}. Bạn có thể ôn sớm hoặc học bài mới.`:'Hãy học bài đầu tiên trong Lộ trình để có từ ôn tập.'}</p></div>
     <div class="row" style="margin-top:14px">${keys.length?'<button class="btn ghost" data-act="rvEarly">Ôn sớm 10 từ</button>':''}<a class="btn" href="#hoc">Học bài mới</a></div>`}
   ${keys.length?`<h2 class="sec" style="font-size:22px">Lịch ôn 7 ngày tới</h2><div class="fc">${fc.map(([l,n])=>`<div><span>${l}</span><i style="width:${n/mx*100}%;${n?'':'background:var(--line);width:4px'}"></i><b>${n}</b></div>`).join('')}</div>`:''}
  </div>`;
};
ACT.rvStart=()=>{RV={q:shuf(dueKeys()).slice(0,40),i:0,n:0};drawCard()};
ACT.rvEarly=()=>{const ks=Object.keys(CARDS).filter(k=>BYK[k]).sort((a,b)=>CARDS[a].due<CARDS[b].due?-1:1).slice(0,10);RV={q:shuf(ks),i:0,n:0};drawCard()};
function drawCard(){
  const k=RV.q[RV.i],w=BYK[k],c=CARDS[k];
  if(RV.dir==null)RV.dir=Math.random()<.5?'en':'vi';
  const front=RV.dir==='en'
    ?`<span class="chip">Nghĩa của từ này là gì?</span><div class="w">${esc(w.en)}</div><div class="row" style="justify-content:center"><button class="ib sm" data-say="${esc(w.en)}" aria-label="Nghe">${IC.spk}</button><span class="ipa">${esc(w.ipa)}</span></div>`
    :`<span class="chip">Từ tiếng Anh là gì?</span><div class="w" style="font-size:clamp(28px,6vw,40px)">${esc(w.vi)}</div><span class="chip">${esc(w.pos)} · ${esc(TOPICS[w.ti].t)}</span>`;
  const back=`<hr style="width:100%;border:0;border-top:2px solid var(--line)"><div class="w" style="font-size:30px">${esc(w.en)} <span class="ipa" style="font-size:18px">${esc(w.ipa)}</span></div><div class="big" style="font-size:22px">${esc(w.vi)}</div>
    <div style="text-align:left;background:var(--soft);border-radius:14px;padding:12px 14px;width:100%"><div class="row" style="flex-wrap:nowrap"><button class="ib sm" data-say="${esc(w.ex)}" aria-label="Nghe câu">${IC.spk}</button><b>${esc(w.ex)}</b></div><p class="mut" style="margin:6px 0 0">${esc(w.xv)}</p></div>`;
  const g=[0,1,2,3].map(x=>sched(c,x).i);
  V.innerHTML=`<div class="wrap"><div class="row" style="justify-content:space-between"><div class="pg">Thẻ ${RV.i+1} / ${RV.q.length} · đã ôn ${RV.n}</div><button class="btn ghost" data-act="rvQuit" style="min-height:40px;padding:6px 14px">Dừng</button></div>
   <div class="card flash">${front}${RV.flip?back:''}</div>
   ${RV.flip?`<div class="grades">
     <button style="background:var(--bad)" data-act="grade" data-g="0">Quên<small>${ivl(g[0])}</small></button>
     <button style="background:#f07b00" data-act="grade" data-g="1">Khó<small>${ivl(g[1])}</small></button>
     <button style="background:var(--blue)" data-act="grade" data-g="2">Nhớ<small>${ivl(g[2])}</small></button>
     <button style="background:var(--ok)" data-act="grade" data-g="3">Dễ<small>${ivl(g[3])}</small></button></div><p class="mut" style="font-size:14px">Phím tắt: 1 2 3 4</p>`
   :`<div class="row" style="margin-top:16px"><button class="btn dark" style="flex:1" data-act="flip">Hiện đáp án</button></div><p class="mut" style="font-size:14px">Phím tắt: Space</p>`}</div>`;
  if(!RV.flip&&RV.dir==='en')speak(w.en);
}
ACT.flip=()=>{RV.flip=true;drawCard();replay(V.querySelector(".flash"),"flipin");if(RV.dir==='vi')speak(BYK[RV.q[RV.i]].en)};
ACT.grade=a=>{
  const g=+a.dataset.g,k=RV.q[RV.i];
  CARDS[k]=sched(CARDS[k],g);saveCard(k);
  if(g===0)RV.q.push(k);else{RV.n++;addXP(1)}
  RV.i++;RV.flip=false;RV.dir=null;
  if(RV.i>=RV.q.length){const n=RV.n;RV=null;R['on-tap']();V.querySelector('.wrap').insertAdjacentHTML('afterbegin',`<div class="note good" style="margin-bottom:16px"><h3>Xong phiên ôn!</h3><p style="margin:0">Bạn đã ôn ${n} từ, +${n} XP.</p></div>`)}
  else{drawCard();replay(V.querySelector(".flash"),"cardin")}
};
ACT.rvQuit=()=>{RV=null;R['on-tap']()};

/* ---------- Nghe ---------- */
const LS={m:'p2',i:0,ans:null,a34:{},dk:null,dres:null};
const seg=(act,cur,items)=>`<div class="seg">${items.map(([v,l])=>`<button class="${v===cur?'on':''}" data-act="${act}" data-v="${v}">${l}</button>`).join('')}</div>`;
const ttl=(t,s)=>`<h1 style="font-size:clamp(30px,5vw,42px)">${t}</h1><p class="mut">${s}</p>`;
R.nghe=()=>{
  let h=`<div class="wrap">${ttl('Luyện nghe','Dạng bài giống đề TOEIC. Nghe trước, xem lời thoại sau.')}${seg('lsM',LS.m,[['p2','Part 2 · Hỏi – đáp'],['p34','Part 3–4 · Hội thoại, bài nói'],['dict','Chép chính tả']])}`;
  if(LS.m==='p2'){
    const it=P2[LS.i%P2.length],a=LS.ans;
    h+=`<div class="card"><div class="pg">Câu ${LS.i%P2.length+1} / ${P2.length}</div><p>Nghe một câu hỏi và ba câu trả lời. Chọn câu trả lời phù hợp nhất. Đề thi thật không in chữ.</p>
      <div class="row"><button class="btn" data-act="p2Play">${IC.spk} Nghe</button><button class="btn ghost" data-act="p2Play" data-rate=".8">${IC.slow} Nghe chậm</button></div>
      <div class="opts" style="grid-template-columns:repeat(3,minmax(0,1fr))">${[0,1,2].map(i=>`<button class="opt ${a==null?'':i===it[2]?'right':i===a?'wrong':''}" data-act="p2Ans" data-i="${i}" ${a!=null?'disabled':''}>${ABC[i]}</button>`).join('')}</div>
      ${a!=null?`<div class="note ${a===it[2]?'good':'bad'}"><h3>${a===it[2]?'Chính xác!':'Chưa đúng, đáp án là '+ABC[it[2]]}</h3><p style="margin:0">${esc(it[3])}</p></div>
      <div class="tr"><b>${esc(it[0])}</b>\n${it[1].map((x,i)=>ABC[i]+'. '+esc(x)).join('\n')}</div><div class="row" style="margin-top:14px"><button class="btn" data-act="p2Next">Câu tiếp</button></div>`:''}</div>`;
  }
  if(LS.m==='p34'){
    const it=P34[LS.i%P34.length];
    const all=it.q.every((_,qi)=>LS.a34[qi]!=null);
    h+=`<div class="card"><div class="pg">Bài ${LS.i%P34.length+1} / ${P34.length}</div><h2 style="font-size:24px">${esc(it.t)}</h2><p class="mut">Đọc trước câu hỏi, rồi nghe và trả lời.</p>
      <div class="row"><button class="btn" data-act="p34Play">${IC.spk} Nghe</button><button class="btn ghost" data-act="p34Play" data-rate=".8">${IC.slow} Nghe chậm</button></div></div>
      ${it.q.map((q,qi)=>{const a=LS.a34[qi];return `<div class="card"><b>${qi+1}. ${esc(q[0])}</b><div class="opts" style="grid-template-columns:1fr">${q[1].map((o,oi)=>`<button class="opt l ${a==null?'':oi===q[2]?'right':oi===a?'wrong':''}" data-act="p34Ans" data-q="${qi}" data-i="${oi}" ${a!=null?'disabled':''}>${ABC[oi]}. ${esc(o)}</button>`).join('')}</div></div>`}).join('')}
      ${all?`<details class="card" open><summary>Lời thoại</summary><div class="tr">${it.l.map(l=>(it.l.length>1?(l[0]==='W'?'Nữ: ':'Nam: '):'')+esc(l[1])).join('\n')}</div></details><div class="row" style="margin-top:14px"><button class="btn" data-act="p34Next">Bài tiếp</button></div>`
      :`<details class="card"><summary>Xem lời thoại</summary><div class="tr">${it.l.map(l=>(it.l.length>1?(l[0]==='W'?'Nữ: ':'Nam: '):'')+esc(l[1])).join('\n')}</div></details>`}`;
  }
  if(LS.m==='dict'){
    if(!LS.dk||!BYK[LS.dk])LS.dk=pickDict();
    const w=BYK[LS.dk];
    h+=`<div class="card"><p>Nghe câu ví dụ và gõ lại chính xác. Câu được lấy từ những từ bạn đã học.</p>
      <div class="row"><button class="btn" data-say="${esc(w.ex)}">${IC.spk} Nghe</button><button class="btn ghost" data-say="${esc(w.ex)}" data-rate=".75">${IC.slow} Nghe chậm</button></div>
      <div style="margin-top:14px"><input class="tx" id="dictIn" autocomplete="off" spellcheck="false" placeholder="Gõ câu bạn nghe được"></div>
      <div class="row" style="margin-top:14px"><button class="btn dark" data-act="dictCheck">Kiểm tra</button><button class="btn ghost" data-act="dictNext">Câu khác</button></div><div id="dictRes"></div></div>`;
  }
  V.innerHTML=h+'</div>';
  const di=$('dictIn');if(di)di.onkeydown=e=>{if(e.key==='Enter')ACT.dictCheck()};
};
function pickDict(){const ks=Object.keys(CARDS).filter(k=>BYK[k]);return pick(ks.length>=3?ks:W.slice(0,10).map(w=>w.k))}
ACT.lsM=a=>{LS.m=a.dataset.v;LS.ans=null;LS.a34={};R.nghe()};
ACT.p2Play=a=>{const it=P2[LS.i%P2.length];speak([{text:it[0],voice:'airy'},...it[1].map((x,i)=>({text:ABC[i]+'. '+x,voice:'rounded'}))],+(a.dataset.rate||1))};
ACT.p2Ans=a=>{LS.ans=+a.dataset.i;if(LS.ans===P2[LS.i%P2.length][2])addXP(2,'nghe');R.nghe()};
ACT.p2Next=()=>{LS.i++;LS.ans=null;R.nghe();ACT.p2Play({dataset:{}})};
ACT.p34Play=a=>{const it=P34[LS.i%P34.length];speak(it.l.map(l=>({text:l[1],voice:l[0]==='W'?'airy':'rounded'})),+(a.dataset.rate||1))};
ACT.p34Ans=a=>{const qi=+a.dataset.q,i=+a.dataset.i,it=P34[LS.i%P34.length];LS.a34[qi]=i;if(i===it.q[qi][2])addXP(2,'nghe');const y=scrollY;R.nghe();scrollTo(0,y)};
ACT.p34Next=()=>{LS.i++;LS.a34={};R.nghe();scrollTo(0,0)};
ACT.dictCheck=()=>{const w=BYK[LS.dk],v=$('dictIn').value;if(!v.trim())return;const r=compare(w.ex,v);if(r.score>=80)addXP(2,'nghe');
  $('dictRes').innerHTML=`<div class="note ${r.score>=80?'good':'bad'}"><h3>${r.score}% chính xác</h3><p style="margin:0">${r.html}</p><p class="mut" style="margin:6px 0 0">${esc(w.xv)}</p></div>`};
ACT.dictNext=()=>{LS.dk=pickDict();R.nghe();setTimeout(()=>{const i=$('dictIn');i&&i.focus()},0)};

/* ---------- Nói ---------- */
const SH={m:'sh',p:0,s:0,rate:.9,hide:false,res:{},live:'',last:null,rec:false,vs:null,qi:0};
function shSents(){if(SH.p>=0)return SHADOW[SH.p].s;if(!SH.vs){const ks=Object.keys(CARDS).filter(k=>BYK[k]);SH.vs=shuf(ks.length>=4?ks:W.slice(0,10).map(w=>w.k)).slice(0,8).map(k=>BYK[k].ex)}return SH.vs}
R.noi=()=>{
  let h=`<div class="wrap">${ttl('Luyện nói','Shadowing: nghe từng câu rồi nói lại ngay, bắt chước giọng và nhịp. Máy sẽ nghe và tô đỏ những từ chưa rõ.')}${seg('spM',SH.m,[['sh','Shadowing'],['qa','Trả lời câu hỏi (TOEIC Q5–7)']])}
   <div class="note info nomic" style="margin-bottom:14px">Trình duyệt này chưa hỗ trợ nhận giọng nói. Hãy dùng Chrome, Edge hoặc Safari bản mới. Ở đây bạn vẫn nghe và nói theo được, rồi tự đánh giá.</div>`;
  if(SH.m==='sh'){
    const ss=shSents(),s=ss[SH.s],key=SH.p+'-'+SH.s;
    h+=`<div class="seg">${SHADOW.map((p,i)=>`<button class="${i===SH.p?'on':''}" data-act="shP" data-v="${i}">${esc(p.t)}</button>`).join('')}<button class="${SH.p<0?'on':''}" data-act="shP" data-v="-1">Câu từ vựng đã học</button></div>
    <div class="card"><div class="row" style="justify-content:space-between"><div class="pg">Câu ${SH.s+1} / ${ss.length}</div>
      <div class="row"><label class="mut" for="shRate">Tốc độ</label><select class="tx" id="shRate">${[[.75,'Chậm'],[.9,'Vừa'],[1,'Bình thường']].map(([v,l])=>`<option value="${v}" ${v===SH.rate?'selected':''}>${l}</option>`).join('')}</select>
      <button class="btn ghost" data-act="shHide" style="min-height:44px;padding:6px 14px">${SH.hide?'Hiện chữ':'Ẩn chữ'}</button></div></div>
      <p class="big" style="margin:14px 0">${SH.hide&&!SH.last?'• • • • •':SH.last?SH.last.html:esc(s)}</p>
      <div class="row" style="gap:18px;align-items:center">
        <button class="btn" data-act="shPlay">${IC.spk} Nghe câu</button>
        <button class="mic needmic ${SH.rec?'on':''}" data-act="shRec" aria-label="${SH.rec?'Dừng':'Nói lại'}">${SH.rec?IC.stop:IC.mic}</button>
        <span class="needmic mut">${SH.rec?'Đang nghe bạn nói… bấm để dừng':'Bấm mic rồi nói lại câu'}</span>
        <span class="nomic row"><button class="btn ok" data-act="shSelf" data-v="100">Nói được</button><button class="btn ghost" data-act="shSelf" data-v="50">Chưa trôi chảy</button></span>
      </div>
      <div class="live" id="live">${esc(SH.live)}</div>
      ${SH.last?`<div class="note ${SH.last.score>=85?'good':SH.last.score>=60?'info':'bad'}"><h3>${SH.last.score}% · ${SH.last.score>=85?'Rất tốt!':SH.last.score>=60?'Khá, thử lại cho rõ hơn':'Nghe lại và thử lần nữa'}</h3><p style="margin:0">Từ màu đỏ là từ máy chưa nghe rõ.</p></div>`:''}
      <div class="row" style="margin-top:16px"><button class="btn ghost" data-act="shGo" data-v="-1" ${SH.s?'':'disabled'}>Câu trước</button><button class="btn dark" data-act="shGo" data-v="1">${SH.s<ss.length-1?'Câu tiếp':'Làm lại từ đầu'}</button><button class="btn ghost" data-act="shAll">${IC.spk} Nghe cả đoạn</button></div></div>
    <div class="sents">${ss.map((x,i)=>{const r=SH.res[SH.p+'-'+i];return `<button class="${i===SH.s?'on':''}" data-act="shJump" data-v="${i}"><span>${SH.hide&&i===SH.s?'• • •':esc(x)}</span><span class="sc" style="color:${r==null?'var(--mut)':r>=85?'var(--ok)':r>=60?'var(--blue)':'var(--bad)'}">${r==null?'–':r+'%'}</span></button>`}).join('')}</div>`;
  }else{
    const q=SPEAKQ[SH.qi%SPEAKQ.length];
    h+=`<div class="card"><div class="pg">Câu hỏi ${SH.qi%SPEAKQ.length+1} / ${SPEAKQ.length} · nên nói khoảng 30–60 giây</div><p class="big" style="font-size:24px">${esc(q)}</p>
      <div class="row"><button class="btn" data-say="${esc(q)}">${IC.spk} Nghe câu hỏi</button><button class="btn ghost" data-act="qaNext">Câu khác</button></div>
      <div class="row" style="margin-top:16px;gap:16px"><button class="mic needmic ${SH.rec?'on':''}" data-act="qaRec" aria-label="${SH.rec?'Dừng':'Ghi âm câu trả lời'}">${SH.rec?IC.stop:IC.mic}</button><span class="needmic mut">${SH.rec?'Đang nghe… bấm để dừng':'Bấm mic và trả lời bằng tiếng Anh. Lời bạn nói sẽ hiện ở ô dưới.'}</span></div>
      <label for="qaTxt" class="mut" style="display:block;margin:14px 0 6px">Câu trả lời của bạn (có thể sửa hoặc gõ)</label><textarea class="tx" id="qaTxt"></textarea>
      <div class="row" style="margin-top:14px"><button class="btn dark needai" data-act="qaGrade">Chấm điểm</button><span class="noai mut">Tính năng chấm tự động đang tắt. Gợi ý: trả lời thẳng câu hỏi, đưa 2 lý do và 1 ví dụ.</span></div><div id="qaFb"></div></div>`;
  }
  V.innerHTML=h+'</div>';
  const r=$('shRate');if(r)r.onchange=()=>{SH.rate=+r.value};
  const t=$('qaTxt');if(t){t.value=SH.qaText||'';t.oninput=()=>{SH.qaText=t.value}}
};
ACT.spM=a=>{if(REC)stopRec();SH.m=a.dataset.v;SH.live='';R.noi()};
ACT.shP=a=>{SH.p=+a.dataset.v;SH.s=0;SH.last=null;SH.live='';if(SH.p<0)SH.vs=null;R.noi()};
ACT.shHide=()=>{SH.hide=!SH.hide;R.noi()};
ACT.shPlay=()=>{speak(shSents()[SH.s],SH.rate)};
ACT.shAll=()=>{speak(shSents().map(t=>({text:t})),SH.rate)};
ACT.shGo=a=>{const ss=shSents();SH.s=(SH.s+ +a.dataset.v+ss.length)%ss.length;SH.last=null;SH.live='';R.noi();speak(ss[SH.s],SH.rate)};
ACT.shJump=a=>{SH.s=+a.dataset.v;SH.last=null;SH.live='';R.noi();speak(shSents()[SH.s],SH.rate)};
ACT.shSelf=a=>{SH.res[SH.p+'-'+SH.s]=+a.dataset.v;addXP(1,'noi');ACT.shGo({dataset:{v:1}})};
ACT.shRec=()=>{
  if(SH.rec){stopRec();return}
  const target=shSents()[SH.s],key=SH.p+'-'+SH.s;
  const ok=startRec(t=>{SH.live=t;const l=$('live');if(l)l.textContent=t},(text,why)=>{
    SH.rec=false;
    if(text){const r=compare(target,text);SH.last=r;const prev=SH.res[key];SH.res[key]=Math.max(prev||0,r.score);if(r.score>=80)addXP(2,'noi')}
    else if(why)SH.live=micMsg(why)||'Không ghi âm được. Thử lại nhé.';
    if(cur==='noi')R.noi();
  });
  if(ok){SH.rec=true;SH.last=null;SH.live='';R.noi()}
};
ACT.qaNext=()=>{SH.qi++;SH.qaText='';R.noi()};
ACT.qaRec=()=>{
  if(SH.rec){stopRec();return}
  const base=(SH.qaText||'').trim();
  const ok=startRec(t=>{SH.qaText=(base+' '+t).trim();const x=$('qaTxt');if(x)x.value=SH.qaText},()=>{SH.rec=false;if(cur==='noi')R.noi()});
  if(ok){SH.rec=true;R.noi()}
};
ACT.qaGrade=a=>aiGrade({skill:'noi',kind:'speak',task:'TOEIC Speaking, respond to a question: "'+SPEAKQ[SH.qi%SPEAKQ.length]+'"',answer:$('qaTxt').value,max:3,box:$('qaFb'),btn:a});

/* ---------- Đọc ---------- */
const RD={m:'p5',i:0,ans:null,a7:{},right:0,tot:0};
R.doc=()=>{
  let h=`<div class="wrap">${ttl('Luyện đọc','Part 5 luyện ngữ pháp và từ vựng. Part 7 luyện đọc hiểu email, thông báo.')}${seg('rdM',RD.m,[['p5','Part 5 · Điền vào câu'],['p7','Part 7 · Đọc hiểu']])}`;
  if(RD.m==='p5'){
    const it=P5[RD.i%P5.length],a=RD.ans;
    h+=`<div class="card"><div class="row" style="justify-content:space-between"><div class="pg">Câu ${RD.i%P5.length+1} / ${P5.length}</div><div class="pg">Đúng ${RD.right} / ${RD.tot}</div></div>
      <p class="big" style="font-size:22px">${esc(it[0])}</p>
      <div class="opts">${it[1].map((o,i)=>`<button class="opt l ${a==null?'':i===it[2]?'right':i===a?'wrong':''}" data-act="p5Ans" data-i="${i}" ${a!=null?'disabled':''}>(${ABC[i]}) ${esc(o)}</button>`).join('')}</div>
      ${a!=null?`<div class="note ${a===it[2]?'good':'bad'}"><h3>${a===it[2]?'Chính xác!':'Đáp án đúng: ('+ABC[it[2]]+') '+esc(it[1][it[2]])}</h3><p style="margin:0">${esc(it[3])}</p></div><div class="row" style="margin-top:14px"><button class="btn" data-act="p5Next">Câu tiếp</button></div>`:''}</div>`;
  }else{
    const it=P7[RD.i%P7.length],all=it.q.every((_,qi)=>RD.a7[qi]!=null);
    h+=`<div class="card"><div class="pg">Bài ${RD.i%P7.length+1} / ${P7.length} · ${esc(it.t)}</div><div class="pass">${esc(it.x)}</div></div>
      ${it.q.map((q,qi)=>{const a=RD.a7[qi];return `<div class="card"><b>${qi+1}. ${esc(q[0])}</b><div class="opts" style="grid-template-columns:1fr">${q[1].map((o,oi)=>`<button class="opt l ${a==null?'':oi===q[2]?'right':oi===a?'wrong':''}" data-act="p7Ans" data-q="${qi}" data-i="${oi}" ${a!=null?'disabled':''}>(${ABC[oi]}) ${esc(o)}</button>`).join('')}</div></div>`}).join('')}
      ${all?'<div class="row" style="margin-top:14px"><button class="btn" data-act="p7Next">Bài tiếp</button></div>':''}`;
  }
  V.innerHTML=h+'</div>';
};
ACT.rdM=a=>{RD.m=a.dataset.v;RD.i=0;RD.ans=null;RD.a7={};R.doc()};
ACT.p5Ans=a=>{RD.ans=+a.dataset.i;RD.tot++;if(RD.ans===P5[RD.i%P5.length][2]){RD.right++;addXP(2,'doc')}R.doc()};
ACT.p5Next=()=>{RD.i++;RD.ans=null;R.doc()};
ACT.p7Ans=a=>{const qi=+a.dataset.q,i=+a.dataset.i;RD.a7[qi]=i;if(i===P7[RD.i%P7.length].q[qi][2])addXP(2,'doc');const y=scrollY;R.doc();scrollTo(0,y)};
ACT.p7Next=()=>{RD.i++;RD.a7={};R.doc();scrollTo(0,0)};

/* ---------- Viết ---------- */
const WR={m:'s',pair:null,ei:0,oi:0};
function pickPair(){const ks=Object.keys(CARDS).filter(k=>BYK[k]);const pool=ks.length>=4?ks:W.map(w=>w.k);const a=pick(pool),same=pool.filter(k=>k!==a&&BYK[k].ti===BYK[a].ti);return[a,pick(same.length?same:pool.filter(k=>k!==a))]}
const draftKey=()=>'mn-draft-'+WR.m+(WR.m==='s'?WR.pair.join('+'):WR.m==='e'?WR.ei:WR.oi);
function getDraft(){try{return localStorage.getItem(draftKey())||''}catch(e){return''}}
function setDraft(v){try{localStorage.setItem(draftKey(),v)}catch(e){}}
R.viet=()=>{
  if(!WR.pair)WR.pair=pickPair();
  let h=`<div class="wrap">${ttl('Luyện viết','Ba dạng bài của phần thi TOEIC Writing. Viết xong, AI chấm theo thang điểm của đề thi và sửa lỗi cho bạn.')}${seg('wrM',WR.m,[['s','Viết câu (Q1–5)'],['e','Trả lời email (Q6–7)'],['o','Bài luận ý kiến (Q8)']])}<div class="card">`;
  let task='',max=3,hint='';
  if(WR.m==='s'){const[a,b]=WR.pair.map(k=>BYK[k]);task=`Write ONE sentence that uses both words "${a.en}" and "${b.en}" (word forms may change).`;max=3;
    h+=`<div class="pg">Viết một câu có dùng cả hai từ dưới đây</div><div class="row" style="margin:6px 0 14px"><span class="big" style="font-size:26px">${esc(a.en)}</span><span class="big mut" style="font-size:26px">/</span><span class="big" style="font-size:26px">${esc(b.en)}</span></div><p class="mut">${esc(a.en)}: ${esc(a.vi)} · ${esc(b.en)}: ${esc(b.vi)}</p>`;hint='Ví dụ cách dùng: '+a.ex;}
  if(WR.m==='e'){const it=EMAILS[WR.ei%EMAILS.length];task=it.task+' Email: '+it.x;max=4;
    h+=`<div class="pg">Đề ${WR.ei%EMAILS.length+1} / ${EMAILS.length} · ${esc(it.t)} · khoảng 10 phút</div><div class="pass">${esc(it.x)}</div><p><b>Yêu cầu:</b> ${esc(it.task)}</p>`;}
  if(WR.m==='o'){const it=ESSAYS[WR.oi%ESSAYS.length];task='Opinion essay: '+it;max=5;
    h+=`<div class="pg">Đề ${WR.oi%ESSAYS.length+1} / ${ESSAYS.length} · tối thiểu 300 từ · khoảng 30 phút</div><p class="big" style="font-size:21px">${esc(it)}</p>`;}
  h+=`<label for="wTxt" class="mut" style="display:block;margin:10px 0 6px">Bài viết của bạn · <span id="wc">0 từ</span></label><textarea class="tx" id="wTxt" style="min-height:${WR.m==='s'?110:WR.m==='e'?200:320}px"></textarea>
    <div class="row" style="margin-top:14px"><button class="btn dark needai" data-act="wrGrade">Chấm điểm</button><button class="btn ghost" data-act="wrNew">Đề khác</button></div>
    <div class="note info noai">Tính năng chấm tự động đang tắt. ${WR.m==='s'?'Hãy tự kiểm tra: câu có đủ hai từ, đúng ngữ pháp và có nghĩa.':'Hãy tự kiểm tra: trả lời đủ yêu cầu, có mở bài và kết bài, câu đa dạng.'}</div>
    <div id="wLocal"></div><div id="wFb"></div></div></div>`;
  V.innerHTML=h;WR.task=task;WR.max=max;WR.hint=hint;
  const t=$('wTxt'),wc=()=>{const n=(t.value.trim().match(/\S+/g)||[]).length;$('wc').textContent=n+' từ'};
  t.value=getDraft();wc();t.oninput=()=>{setDraft(t.value);wc()};
};
ACT.wrM=a=>{WR.m=a.dataset.v;R.viet()};
ACT.wrNew=()=>{if(WR.m==='s')WR.pair=pickPair();else if(WR.m==='e')WR.ei++;else WR.oi++;R.viet()};
ACT.wrGrade=a=>{
  const txt=$('wTxt').value;
  if(WR.m==='s'){const miss=WR.pair.map(k=>BYK[k]).filter(w=>!new RegExp('\\b'+reEsc(w.en.split(' ')[0]).slice(0,Math.max(3,w.en.length-2)),'i').test(txt));
    $('wLocal').innerHTML=miss.length?`<div class="note bad">Câu của bạn chưa có từ: <b>${miss.map(w=>esc(w.en)).join(', ')}</b>.</div>`:''}
  aiGrade({skill:'viet',kind:'write',task:WR.task,answer:txt,max:WR.max,box:$('wFb'),btn:a});
};

/* ---------- Sổ từ ---------- */
const VS={q:'',t:'all'};
R['so-tu']=()=>{
  V.innerHTML=`<div class="wrap">${ttl('Sổ từ TOEIC',`${W.length} từ trong ${TOPICS.length} chủ đề. Phiên âm, nghĩa tiếng Việt và câu ví dụ do ứng dụng tự biên soạn.`)}
    <div class="row"><input class="tx" id="vq" placeholder="Tìm từ hoặc nghĩa" style="flex:1 1 220px" autocomplete="off"><select class="tx" id="vt"><option value="all">Tất cả chủ đề</option>${[...new Set(TOPICS.map(t=>t.g))].map(g=>`<optgroup label="${esc(g)}">${TOPICS.map((t,i)=>t.g===g?`<option value="${i}">${t.n}. ${esc(t.t)}</option>`:'').join('')}</optgroup>`).join('')}</select></div>
    <div class="vl" id="vl"></div></div>`;
  $('vq').value=VS.q;$('vt').value=VS.t;
  $('vq').oninput=e=>{VS.q=e.target.value;drawVL()};$('vt').onchange=e=>{VS.t=e.target.value;drawVL()};
  drawVL();
};
function drawVL(){
  const q=norm(VS.q);
  const list=W.filter(w=>(VS.t==='all'||w.ti===+VS.t)&&(!q||w.en.includes(q)||w.vi.toLowerCase().includes(q)));
  $('vl').innerHTML=list.map(w=>{const[s,c]=status(w.k),cd=CARDS[w.k];return `<div class="vr"><button class="ib sm" data-say="${esc(w.en)}" aria-label="Nghe ${esc(w.en)}">${IC.spk}</button>
    <div><span class="en">${esc(w.en)}</span> <span class="ipa">${esc(w.ipa)}</span> <span class="chip">${esc(w.pos)}</span><p><b style="color:var(--ink)">${esc(w.vi)}</b> · ${esc(w.ex)}</p></div>
    <div class="vs">${cd?`<span class="chip" style="color:#fff;background:${c}">${s}</span><br><span class="mut">ôn ${cd.due<=today()?'hôm nay':fmtDate(cd.due)}</span>`:`<button class="btn ghost" style="min-height:40px;padding:6px 12px;font-size:14px" data-act="addCard" data-k="${w.k}">Thêm vào ôn</button>`}</div></div>`}).join('')||'<p class="mut">Không tìm thấy từ nào.</p>';
}
ACT.addCard=a=>{newCard(a.dataset.k,today());updTop();drawVL()};

/* ---------- keyboard ---------- */
addEventListener('keydown',e=>{
  const tg=e.target.tagName;
  if(!$('les').hidden&&L){if(e.key==='Enter'&&!$('check').disabled&&!$('check').hidden){e.preventDefault();$('check').click()}return}
  if(tg==='INPUT'||tg==='TEXTAREA'||tg==='SELECT')return;
  if(cur==='on-tap'&&RV){
    if(e.key===' '&&!RV.flip){e.preventDefault();ACT.flip()}
    else if(RV.flip&&'1234'.includes(e.key)&&e.key.length===1){ACT.grade({dataset:{g:+e.key-1}})}
  }
});

/* ---------- tài khoản (Supabase) ---------- */
function openLogin(){if(!SB)return;$('loginMsg').textContent='';$('loginDlg').showModal();setTimeout(()=>$('loginEmail').focus(),0)}
ACT.login=openLogin;
$('acct').onclick=()=>{if(USER){$('acctEmail').textContent=USER.email||'';$('acctDlg').showModal()}else openLogin()};
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
$('loginForm').onsubmit=async e=>{
  e.preventDefault();const email=$('loginEmail').value.trim();if(!email||!SB)return;
  $('loginBtn').disabled=true;$('loginMsg').textContent='Đang gửi…';
  const{error}=await SB.auth.signInWithOtp({email,options:{emailRedirectTo:location.origin+location.pathname}});
  $('loginBtn').disabled=false;
  $('loginMsg').textContent=error?'Không gửi được: '+error.message:'Đã gửi link đăng nhập tới '+email+'. Mở email và bấm vào link trên chính thiết bị này.';
};
$('logoutBtn').onclick=async()=>{if(SB)await SB.auth.signOut();$('acctDlg').close()};
function onUser(u){
  const prev=USER;USER=u||null;
  $('acct').textContent=USER?'Tài khoản':'Đăng nhập';
  if(USER){
    let owner=null;try{owner=localStorage.getItem(OWNER)}catch(e){}
    if(owner&&owner!==USER.id){S=freshS();CARDS={};saveLocal()}
    try{localStorage.setItem(OWNER,USER.id)}catch(e){}
    if(!prev||prev.id!==USER.id)sync();
  }else{
    setSync('off');
    if(prev){S=freshS();CARDS={};try{localStorage.removeItem(LK);localStorage.removeItem(OWNER)}catch(e){}rollDay();updTop();route()}
  }
}
async function initSupabase(){
  if(!CFG.supabaseUrl||!CFG.supabaseAnonKey){setSync('off');return}
  try{
    const{createClient}=await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.119.2/+esm');
    SB=createClient(CFG.supabaseUrl,CFG.supabaseAnonKey,{auth:{persistSession:true,detectSessionInUrl:true,flowType:'pkce'}});
    $('acct').hidden=false;
    // không gọi Supabase trực tiếp trong callback này (tránh khóa phiên); đẩy sang lượt sau
    SB.auth.onAuthStateChange((ev,session)=>{setTimeout(()=>onUser(session&&session.user),0)});
  }catch(e){console.warn('supabase',e);setSync('off')}
}

/* ---------- boot ---------- */
function boot(){
  loadLocal();
  S.sk=Object.assign({nghe:0,noi:0,doc:0,viet:0},S.sk||{});S.done=S.done||{};
  rollDay();updTop();route();
  initSupabase();
  if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))navigator.serviceWorker.register('sw.js').catch(()=>{});
}
boot();
}
