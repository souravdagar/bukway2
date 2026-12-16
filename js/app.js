// Bukway app logic
{
const $=id=>document.getElementById(id);
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LD=!!(window.CSS&&CSS.supports&&CSS.supports("color","light-dark(#000,#fff)"));
const darkNow=()=>{const t=document.documentElement.dataset.theme;return t?t==="dark":!!(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches)};
function pickLD(s,dark){let out="",i=0;for(;;){const k=s.indexOf("light-dark(",i);if(k<0){out+=s.slice(i);break}out+=s.slice(i,k);let j=k+11,d=1,cm=-1;for(;j<s.length&&d;j++){const ch=s[j];if(ch==="(")d++;else if(ch===")")d--;else if(ch===","&&d===1&&cm<0)cm=j}out+=pickLD((dark?s.slice(cm+1,j-1):s.slice(k+11,cm)).trim(),dark);i=j}return out}
let ldCss="";
function applyLD(){if(LD)return;let st=document.getElementById("ldfix");if(!st){st=document.createElement("style");st.id="ldfix";document.head.appendChild(st);
  [...document.styleSheets].forEach(sh=>{if(sh.ownerNode===st)return;try{ldCss+=[...sh.cssRules].map(r=>r.cssText).join("\n")+"\n";sh.disabled=true}catch(e){}})}
  st.textContent=pickLD(ldCss,darkNow())}
const setP=(k,v)=>document.documentElement.style.setProperty(k,LD?v:pickLD(v,darkNow()));
if(!LD){applyLD();new MutationObserver(()=>{applyLD();if(typeof applyTheme==="function")applyTheme()}).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});if(window.matchMedia)matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change",()=>applyLD())}
const gateOn={};
function gateFn(k,txt,ms,fn){if(gateOn[k])return false;gateOn[k]=1;const b=document.getElementById("busy");document.getElementById("busyT").textContent=txt;b.classList.add("on");setTimeout(()=>{b.classList.remove("on");try{fn()}finally{gateOn[k]=0}},ms);return true}
const load=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch(e){return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const areas=[{n:"Noida",la:28.5355,lo:77.3910},{n:"Dwarka",la:28.5921,lo:77.0460},{n:"Ghaziabad",la:28.6692,lo:77.4538},{n:"Gurugram",la:28.4595,lo:77.0266},{n:"Rohini",la:28.7495,lo:77.0565},{n:"Laxmi Nagar",la:28.6304,lo:77.2777},{n:"Faridabad",la:28.4089,lo:77.3178},{n:"Saket",la:28.5245,lo:77.2066},{n:"Meerut",la:28.9845,lo:77.7064}];
const schools=[
{n:"Sunrise Public School, Noida",t:"Private",a:0,b:"CBSE"},{n:"Kendriya Vidyalaya, Dwarka",t:"Govt",a:1,b:"CBSE"},{n:"Green Valley Inter College, Ghaziabad",t:"Private",a:2,b:"UP Board"},{n:"Rajkiya Inter College, Noida",t:"Govt",a:0,b:"UP Board"},{n:"St. Anne's Convent School, Gurugram",t:"Private",a:3,b:"ICSE"},{n:"Modern Academy, Rohini",t:"Private",a:4,b:"CBSE"},{n:"Government Girls Senior Secondary School, Laxmi Nagar",t:"Govt",a:5,b:"CBSE"},{n:"Government Senior Secondary School, Faridabad",t:"Govt",a:6,b:"Haryana Board"},{n:"Rani Laxmibai Vidyalaya, Saket",t:"Private",a:7,b:"CBSE"},{n:"Jawahar Navodaya Vidyalaya, Gurugram",t:"Govt",a:3,b:"CBSE"},{n:"City Heights Public School, Ghaziabad",t:"Private",a:2,b:"CBSE"}];
const schoolCols=["#d32f2f","#1e5bb8","#2e7d32","#00838f","#8e1b3a","#6a3fb5","#c2185b","#e65100","#d84315","#283593","#0277bd"];
schools.forEach((x,i)=>x.col=schoolCols[i]);
let realS=(()=>{try{return JSON.parse(localStorage.getItem("bw-rs"))||[]}catch(e){return []}})();realS.forEach(x=>schools.push(x));
const hv=(A,B)=>{const r=Math.PI/180,x=(B.lo-A.lo)*r*Math.cos((A.la+B.la)*r/2),y=(B.la-A.la)*r;return Math.sqrt(x*x+y*y)*6371};
const schLL=s=>s.lat!=null?{la:s.lat,lo:s.lon}:{la:areas[s.a].la,lo:areas[s.a].lo};
const hashS=t=>{let h=0;for(const ch of t)h=(h*31+ch.charCodeAt(0))|0;return Math.abs(h)};
const classes=["1","2","3","4","5","6","7","8","9","10","11","12"];
const boards=["CBSE","ICSE","UP Board","Haryana Board","Rajasthan Board","Bihar Board","MP Board","NIOS"];
const conds=["Like new","Good","Usable"];
const popular=["NCERT","RD Sharma","Sample papers","HC Verma","Notes","Free"];
const catalog={"9788174506368":{t:"Mathematics",pub:"NCERT",s:"Maths",m:150},"9789386320919":{t:"Mathematics",pub:"RD Sharma",s:"Maths",m:745},"9788121925143":{t:"Science",pub:"Lakhmir Singh",s:"Science",m:620}};
const seed=[
["Mathematics","RD Sharma","Maths","10","CBSE",0,"Good",745,320,0,0,"Some pencil marks",2024],
["Complete Class 10 set","6 books","All subjects","10","CBSE",0,"Good",2400,1050,1,0,"Some pencil marks",2024],
["Science","NCERT","Science","10","CBSE",1,"Like new",160,80,0,0,"None",2025],
["Physics Notes","Topper, 96%","Physics","10","CBSE",0,"Good",300,120,0,1,"Handwritten",2025],
["Mathematics","NCERT","Maths","10","CBSE",10,"Good",150,70,0,0,"None",2024],
["Sample Papers","Oswaal","All subjects","10","CBSE",0,"Like new",499,230,0,0,"None",2025],
["Chemistry Notes","Topper, 94%","Chemistry","10","CBSE",1,"Like new",250,100,0,1,"Handwritten",2025],
["Science","Lakhmir Singh","Science","9","CBSE",1,"Usable",520,170,0,0,"Pen notes on some pages",2023],
["Ganit Kaksha 10","UP Board","Maths","10","UP Board",2,"Good",110,50,0,0,"None",2024],
["Vigyan Kaksha 9","UP Board","Science","9","UP Board",3,"Like new",120,60,0,0,"None",2025],
["Complete Class 12 set","UP Board","All subjects","12","UP Board",3,"Good",1300,550,1,0,"Some pencil marks",2024],
["Concise Physics","Selina","Physics","9","ICSE",4,"Like new",640,310,0,0,"None",2025],
["Chemistry","Frank","Chemistry","10","ICSE",4,"Good",560,230,0,0,"Some pencil marks",2024],
["Concepts of Physics Vol 1","HC Verma","Physics","11","CBSE",5,"Good",695,290,0,0,"Highlighted throughout",2023],
["English Grammar","Wren & Martin","English","8","ICSE",4,"Good",540,220,0,0,"None",2022],
["Biology Notes for NEET","Topper, AIR 2,140","Biology","12","CBSE",9,"Good",600,250,0,1,"Handwritten",2025],
["Mathematics","RD Sharma","Maths","9","CBSE",0,"Like new",695,340,0,0,"None",2025],
["Complete Class 5 set","5 books","All subjects","5","CBSE",8,"Like new",1100,480,1,0,"None",2025],
["Hindi Kshitij","NCERT","Hindi","10","CBSE",0,"Good",120,0,0,0,"Some pencil marks",2024,1],
["Social Science","NCERT","SST","10","CBSE",1,"Good",180,0,0,0,"Some pencil marks",2023,1],
["Maths Formula Notes","Senior, 98%","Maths","10","CBSE",0,"Like new",200,0,0,1,"Handwritten",2025,1],
["Hindi Kshitij","Haryana Board","Hindi","10","Haryana Board",7,"Good",90,0,0,0,"None",2023,1],
["English Honeydew","NCERT","English","8","CBSE",10,"Usable",65,0,0,0,"Pen notes on some pages",2022,1],
["Accountancy","TS Grewal","Accounts","11","CBSE",3,"Good",650,280,0,0,"Some pencil marks",2024]];
const base=seed.map((r,i)=>({id:i+1,t:r[0],pub:r[1],s:r[2],c:r[3],b:r[4],sc:r[5],a:schools[r[5]].a,k:r[6],m:r[7],p:r[8],set:r[9],notes:r[10],w:r[11],ed:r[12],free:r[13]||0}));
const helpers=[
{id:1,n:"Riya S.",sc:0,c:"Class 12",gives:"Free Class 10 Science and Maths notes",subj:"Maths, Science"},
{id:2,n:"Arjun M.",sc:0,c:"Passed Class 12, 2025",gives:"Giving away full Class 11 PCM books",subj:"Physics, JEE tips"},
{id:3,n:"Sana K.",sc:1,c:"Class 11",gives:"Free Class 9 and 10 English notes",subj:"English, Hindi"},
{id:4,n:"Vikas Y.",sc:3,c:"Class 12",gives:"UP Board Class 10 books free",subj:"Ganit, Vigyan"},
{id:5,n:"Neha T.",sc:6,c:"Passed Class 12, 2024",gives:"Free Class 12 Biology notes",subj:"Biology, NEET"},
{id:6,n:"Karan P.",sc:4,c:"Class 12",gives:"ICSE Class 9 books and notes free",subj:"Chemistry, Maths"},
{id:7,n:"Ananya R.",sc:9,c:"Class 12",gives:"Free help for Navodaya entrance",subj:"Maths, Reasoning"},
{id:8,n:"Pooja V.",sc:7,c:"Class 12",gives:"Haryana Board Hindi and Sanskrit books free",subj:"Hindi, Sanskrit"},
{id:9,n:"Rohan D.",sc:10,c:"Passed Class 10, 2025",gives:"Free Class 8 books and notes",subj:"English, Maths"}];
const giv={1:[6,41],2:[9,57],3:[4,23],4:[7,30],5:[5,36],6:[3,18],7:[2,12],8:[4,19],9:[5,15]};helpers.forEach(h=>{h.given=giv[h.id][0];h.love=giv[h.id][1]});
const donOf={19:1,20:3,21:1,22:8,23:9};base.forEach(b=>{if(donOf[b.id])b.don=donOf[b.id]});
let loved=load("bw-love",{});
let wish=load("bw-wish",[]);
const wOn=id=>wish.includes(id);
let mine=load("bw-mine",[]),orders=load("bw-orders",[]),reqs=load("bw-reqs",[]),user=load("bw-user",null),prefs=load("bw-prefs",null);
let books=mine.concat(base);
const byId=id=>books.find(b=>b.id===id);
const locKnown=()=>!!prefs&&!prefs.skipA&&!prefs.guest;
const me=()=>({a:prefs?.a??0,sc:prefs?.sc??-1,c:user?.c||prefs?.c||"10"});
const hasSch=()=>me().sc>=0;
const pal=["#4f8ef7","#2bb3a3","#ff7a59","#8b6cf0","#f5b82e","#3fae6a","#ef5a8f","#2a3550"];
const okImg=u=>typeof u==="string"&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(u);
function cover(b){if(b.photos&&b.photos.length&&okImg(b.photos[0]))return `<img class="cv ph" src="${b.photos[0]}" alt="">`;
  const v=b.id%4,bg=pal[Math.abs(b.id)%8],lt=bg==="#f5b82e",fg=lt?"#22201a":"#fff";
  const words=String(b.t).split(" "),lines=[];let cur="";
  for(const w of words){if((cur+" "+w).trim().length>11&&cur){lines.push(cur);cur=w}else cur=(cur+" "+w).trim()}
  if(cur)lines.push(cur);
  const L=lines.slice(0,4),fs=L.some(l=>l.length>9)?15:17,lab=b.notes?"NOTES":"CLASS "+esc(b.c);
  const pat=v===0?`<rect y="118" width="120" height="42" fill="#000" opacity=".2"/>`:v===1?`<rect x="6" y="6" width="108" height="148" fill="none" stroke="${fg}" stroke-opacity=".6" stroke-width="1.5"/>`:v===2?`<circle cx="104" cy="140" r="34" fill="#fff" opacity=".22"/><circle cx="104" cy="140" r="18" fill="#fff" opacity=".35"/>`:`<path d="M0 132 L120 102 L120 112 L0 142Z M0 146 L120 116 L120 126 L0 156Z" fill="#000" opacity=".16"/>`;
  return `<svg class="cv" viewBox="0 0 120 160" aria-hidden="true" focusable="false"><rect width="120" height="160" fill="${bg}"/><rect width="7" height="160" fill="#000" opacity=".14"/>${pat}<text x="12" y="22" font-size="9" font-weight="800" fill="${fg}" opacity=".85" font-family="Nunito Sans,sans-serif">${esc(String(b.pub).toUpperCase().slice(0,20))}</text><g font-family="Baloo 2,sans-serif" font-weight="800" font-size="${fs}" fill="${fg}">${L.map((l,i)=>`<text x="12" y="${48+i*(fs+2)}">${esc(l)}</text>`).join("")}</g><text x="12" y="146" font-size="12" font-weight="800" fill="${fg}" font-family="Nunito Sans,sans-serif">${lab}</text><text x="12" y="${48+L.length*(fs+2)+2}" font-size="9" font-weight="700" fill="${fg}" opacity=".8" font-family="Nunito Sans,sans-serif">${esc(b.b)}</text></svg>`;
}
const distA=(ai,bi,seedN)=>{if(ai===bi)return .4+(seedN%7)/10;const A=areas[ai],B=areas[bi],r=Math.PI/180,x=(B.lo-A.lo)*r*Math.cos((A.la+B.la)*r/2),y=(B.la-A.la)*r;return Math.sqrt(x*x+y*y)*6371};
const km=b=>{if(prefs&&prefs.lat!=null&&!prefs.guest){const B=areas[b.a];return hv({la:prefs.lat,lo:prefs.lon},{la:B.la,lo:B.lo})+(b.id%5)/10}return distA(me().a,b.a,b.id)};
const kmTxt=d=>d<10?d.toFixed(1)+" km":Math.round(d)+" km";
const off=b=>Math.round(100-b.p/b.m*100);
const priceHtml=b=>b.free?`<b>Free</b>`:`<b>₹${b.p}</b><s>₹${b.m}</s><em>${off(b)}% off</em>`;
const card=(b,i=0)=>`<div class="card" style="animation-delay:${Math.min(i,10)*45}ms"><div class="cvw"><a class="cvl" href="#book-${b.id}" tabindex="-1">${cover(b)}</a><span class="dist"><svg class="i"><use href="#i-pin"/></svg>${kmTxt(km(b))}</span><button class="wl ${wOn(b.id)?"on":""}" data-wish="${b.id}" aria-pressed="${wOn(b.id)}" aria-label="Save to wishlist"><svg class="i"><use href="#i-bookmark"/></svg></button><button class="qv" data-qv="${b.id}" aria-label="Quick view"><svg class="i"><use href="#i-eye"/></svg><span>Quick view</span></button></div><a class="cbody" href="#book-${b.id}"><h3>${esc(b.pub)} ${esc(b.t)}</h3><div class="meta">Class ${esc(b.c)} · ${esc(b.b)}</div><div class="tags">${b.sc===me().sc?'<span class="tag k">Your school</span>':""}${b.free&&b.don?`<span class="tag gift">Gift from ${esc(helpers.find(h=>h.id===b.don).n)}</span>`:`<span class="tag">${esc(b.k)}</span>`}</div><div class="price">${priceHtml(b)}</div></a></div>`;
const hcard=(h,i=0)=>`<div class="mentor" style="animation-delay:${i*50}ms"><div class="hd">${avatar(h)}<div><b>${esc(h.n)}</b><div class="meta">${esc(h.c)} · <a href="#school-${h.sc}">${esc(schools[h.sc].n)}</a></div></div></div><div class="gives">${esc(h.gives)}</div><div class="meta">Helps with ${esc(h.subj)} · ${kmTxt(distA(me().a,schools[h.sc].a,h.id))} away</div>${reqBtn(h)}</div>`;
const reqBtn=h=>{const r=reqs.find(r=>r.h===h.id);return r?`<button class="btn y" data-req="${h.id}"><svg class="i"><use href="#i-phone"/></svg>${r.ok?"Call or chat":"Request sent"}</button>`:`<button class="btn" data-req="${h.id}"><svg class="i"><use href="#i-phone"/></svg>Request to talk</button>`};
const opt=(arr,all,idx)=>(all?`<option value="">${all}</option>`:"")+arr.map((v,i)=>`<option value="${idx?i:esc(v)}">${classes.includes(v)&&!idx?"Class "+v:esc(v)}</option>`).join("");
$("fClass").innerHTML=opt(classes,"All classes");$("fBoard").innerHTML=opt(boards,"All boards");const fillSchSel=()=>{$("fSchool").innerHTML=opt(schools.map(s=>s.n),"All schools",1)};fillSchSel();$("fCond").innerHTML=opt(conds,"Any condition");
$("sClass").innerHTML=opt(classes);$("sBoard").innerHTML=opt(boards);$("sCond").innerHTML=opt(conds);$("obClass").innerHTML=opt(classes);
const bInfo={"CBSE":["CBSE","Central board, NCERT books"],"ICSE":["ICSE","Council board, Selina and more"],"UP Board":["UP","Uttar Pradesh state board"],"Bihar Board":["BR","Bihar state board"],"MP Board":["MP","Madhya Pradesh state board"],"Rajasthan Board":["RJ","Rajasthan state board"],"Haryana Board":["HR","Haryana state board"],"NIOS":["NIOS","Open schooling"]};
$("homeBoards").innerHTML=boards.map((b,i)=>{const n=books.filter(x=>x.b===b).length,[ab,sub]=bInfo[b]||[b.slice(0,3),""];return `<button class="bcard" data-board="${esc(b)}" style="--bc:${pal[i%pal.length]};animation-delay:${i*50}ms"><span class="bbadge">${esc(ab)}</span><b>${esc(b)}</b><small>${esc(sub)}</small><span class="bfoot">${n?n+(n===1?" book":" books"):"Coming soon"}<svg class="i"><use href="#i-chr"/></svg></span></button>`}).join("");
{const sc=$("homeBoards"),upd=()=>{$("bPrev").disabled=sc.scrollLeft<8;$("bNext").disabled=sc.scrollLeft+sc.clientWidth>=sc.scrollWidth-8};
  const go=d=>sc.scrollBy({left:d*Math.max(220,sc.clientWidth*.8),behavior:"smooth"});
  $("bPrev").addEventListener("click",()=>go(-1));$("bNext").addEventListener("click",()=>go(1));
  sc.addEventListener("scroll",upd,{passive:true});addEventListener("resize",upd);setTimeout(upd,300)}
const st={school:false,set:false,notes:false,free:false};
const near=(a,b)=>(b.sc===me().sc)-(a.sc===me().sc)||km(a)-km(b);
function drawBuy(){
  const q=$("q").value.trim().toLowerCase(),c=$("fClass").value,bd=$("fBoard").value,sc=$("fSchool").value,dist=+$("fDist").value,k=$("fCond").value;
  const words=normQ(q);
  const list=books.filter(b=>smartMatch(b,words)&&(!c||b.c===c)&&(!bd||b.b===bd)&&(sc===""||b.sc==sc)&&km(b)<=dist&&(!k||b.k===k)&&(!st.school||b.sc===me().sc)&&(!st.set||b.set)&&(!st.notes||b.notes)&&(!st.free||b.free)).sort(near);
  if(!list.length&&dist<9999){const far=books.filter(b=>smartMatch(b,words)&&(!c||b.c===c)&&(!bd||b.b===bd)&&(sc===""||b.sc==sc)&&(!k||b.k===k)&&(!st.school||b.sc===me().sc)&&(!st.set||b.set)&&(!st.notes||b.notes)&&(!st.free||b.free)).sort(near);
    if(far.length){$("count").textContent=far.length+" books farther away";$("buyGrid").innerHTML=`<div class="farnote"><svg class="i"><use href="#i-truck"/></svg><span>Nothing within ${dist} km, so here are the closest books farther away. Doorstep delivery brings them to you.</span></div>`+far.map(card).join("");return}}
  $("count").textContent=list.length+" books";
  $("buyGrid").innerHTML=list.length?list.map(card).join(""):bagKid("No books match yet. Post a wanted request and we'll alert you when a senior lists it.",`<div class="pass-b" style="justify-content:center"><button class="btn" data-wantnew="${esc($("q").value)}">Post a wanted request</button><button class="btn alt" id="clearAll2">Clear all filters</button></div>`);
  if($("clearAll2"))$("clearAll2").addEventListener("click",()=>{clearF();drawBuy()});
}
function drawHeader(){applyTheme();const u=me();if(!locKnown()){$("locName").textContent="Set location";$("locSch").textContent="Find books near you"}else{$("locName").textContent=areas[u.a].n+(u.a===8?"":", Delhi NCR");$("locSch").textContent=hasSch()?schools[u.sc].n:"Pick your school"}paintWCount()}
function drawHome(){
  const u=me(),s=hasSch()?schools[u.sc]:null,schBooks=s?books.filter(b=>b.sc===u.sc):[],schHelp=s?helpers.filter(h=>h.sc===u.sc):[];
  $("heroT").textContent=s?"Your seniors' books, at half the price":"School books from seniors near you";
  $("heroP").textContent=s?`Buy, sell or get free books from ${s.n} and around ${areas[u.a].n}.`:"Buy at half price, sell to juniors, or get books free.";
  $("heroPillT").textContent=s?`${s.n} · Class ${u.c}`:locKnown()?`${areas[u.a].n} · Pick your school`:"Set your location";
  const lk=locKnown();$("heroPill").classList.toggle("hide",!lk);$("locCard").classList.toggle("hide",lk);$("homeQF").classList.toggle("hide",!lk);$("leaderWrap").classList.toggle("hide",!lk);$("passOn").classList.toggle("hide",!lk);
  $("heroChips").innerHTML=`<a href="#buy" data-go="myclass"><svg class="i"><use href="#i-book"/></svg>Class ${esc(u.c)} books</a><a href="#buy" data-go="free"><svg class="i"><use href="#i-gift"/></svg>Free books</a><a href="#buy" data-go="notes"><svg class="i"><use href="#i-pen"/></svg>Notes</a><a href="#buy" data-go="set"><svg class="i"><use href="#i-layers"/></svg>Full sets</a>`;
  bindGo($("heroChips"));
  $("heroStats").innerHTML=s?`<a href="#buy" data-go="school"><b>${schBooks.filter(b=>!b.free).length}</b> from your school</a><span>·</span><a href="#buy" data-go="free"><b>${books.filter(b=>b.free&&km(b)<=10).length}</b> free nearby</a><span>·</span><a href="#helpers"><b>${schHelp.length}</b> seniors helping</a>`:`<a href="#buy" data-go="all"><b>${books.filter(b=>km(b)<=10).length}</b> books within 10 km</a><span>·</span><a href="#helpers"><b>${helpers.length}</b> seniors giving free</a>`;
  bindGo($("heroStats"));
  const pickBooks=(schBooks.length?schBooks:books).slice().sort(near).slice(0,3);
  $("heroStack").innerHTML=pickBooks.map(cover).join("");$("events").innerHTML=s?eventsHtml(u.sc):"";$("events").classList.toggle("hide",!s);$("hsHeroes").innerHTML=heroesHtml();$("askRow").innerHTML=askRowHtml();$("ecoScene").innerHTML=ecoScene();bindGo($("ecoScene"));animateCounts($("ecoScene"));drawHomeQF();$("passOn").innerHTML=passOnHtml();$("leader").innerHTML=leaderHtml();
  $("pickSchool").classList.toggle("hide",!!s||!locKnown());$("schLink").classList.toggle("hide",!s);if(s)$("schLink").href="#school-"+u.sc;$("mySchoolRows").classList.toggle("hide",!s);$("mySchoolRows2").classList.toggle("hide",!s);
  if(s){$("fromSch").textContent=`From ${s.n}`;$("hsSchool").innerHTML=schBooks.sort(near).map(card).join("")||`<div class="empty">No books from your school yet. Be the first to <a href="#sell">sell one</a>.</div>`;
    $("hsHelp").innerHTML=helpers.slice().sort((a,b)=>(b.sc===u.sc)-(a.sc===u.sc)||distA(u.a,schools[a.sc].a,a.id)-distA(u.a,schools[b.sc].a,b.id)).slice(0,6).map(hcard).join("")}
  $("forClass").textContent=`For Class ${u.c}`;
  $("hsClass").innerHTML=books.filter(b=>b.c===u.c&&!b.notes).sort(near).slice(0,10).map(card).join("")||`<div class="empty">No Class ${esc(u.c)} books nearby yet.</div>`;
  $("nearT").textContent=s?"Near you, from other schools":"Nearest to you";$("nearN").textContent=!locKnown()?"Set your location for exact distances. Showing books around Delhi NCR.":s?`Books from students around ${areas[u.a].n}, closest first.`:"Closest books first. Pick up yourself or get them delivered.";$("hsNear").innerHTML=books.filter(b=>!s||b.sc!==u.sc).sort((a,b)=>km(a)-km(b)).slice(0,10).map(card).join("")||`<div class="empty">No other books nearby yet.</div>`;
  $("hsNotes").innerHTML=books.filter(b=>b.notes).sort(near).map(card).join("");
}
function drawHelpers(){const u=me(),first=$("hSchool").getAttribute("aria-pressed")==="true";
  $("helpGrid").innerHTML=helpers.slice().sort((a,b)=>(first?(b.sc===u.sc)-(a.sc===u.sc):0)||distA(u.a,schools[a.sc].a,a.id)-distA(u.a,schools[b.sc].a,b.id)).map(hcard).join("")}
$("hSchool").addEventListener("click",e=>{const b=e.currentTarget;b.setAttribute("aria-pressed",b.getAttribute("aria-pressed")!=="true");drawHelpers()});
const crow=(t,v,good)=>`<div class="crow"><dt>${t}</dt><dd><svg class="i"><use href="#i-${good?"check":"pen"}"/></svg>${esc(v)}</dd></div>`;
function condRows(b,short){
  if(b.notes)return crow("Type","Handwritten notes, scanned copy included",1)+crow("Pages","Complete, chapter by chapter",1)+(short?"":crow("Written by",b.pub,1)+crow("Condition",b.k==="Like new"?"Neat, no torn pages":"Neat, a few folded corners",b.k==="Like new"));
  const g={"Like new":["No marks or creases","Clean and crisp","Tight, like new"],"Good":["Light wear on the corners","Clean, slight yellowing","Firm"],"Usable":["Worn, spine taped","Some yellowing and stains","Loose in a few places"]}[b.k];
  const rows=[crow("Cover",g[0],b.k!=="Usable"),crow("Pages",g[1],b.k!=="Usable"),crow("Writing inside",b.w,b.w==="None"),crow("Binding",g[2],b.k!=="Usable"),crow("Missing pages","None, all pages checked",1),crow("Edition",b.ed+" edition, current syllabus",1)];
  return (short?rows.slice(0,3):rows).join("");
}
function drawBook(id){
  const b=byId(id),el=$("s-book");views++;nudgeCheck();
  if(!b){el.innerHTML=`<a class="back" href="#buy"><svg class="i"><use href="#i-back"/></svg>Back</a><div class="empty">This book is no longer listed.</div>`;return}
  const same=books.filter(x=>x.id!==b.id&&x.c===b.c).sort(near);
  const notes=same.filter(x=>x.notes).slice(0,8),others=same.filter(x=>!x.notes).slice(0,10);
  const help=helpers.filter(h=>h.sc===b.sc).slice(0,3),yourSchool=b.sc===me().sc;
  el.innerHTML=`<a class="back" href="#buy"><svg class="i"><use href="#i-back"/></svg>Back to books</a>
  <div class="pd"><div><div class="shot" id="shotMain">${cover(b)}</div>${b.photos&&b.photos.length?`<div class="thumbs real">${b.photos.filter(okImg).map((p,i)=>`<button class="tb${i?"":" on"}" data-tb="${i}" aria-label="Photo ${i+1}"><img src="${p}" alt=""></button>`).join("")}</div><p class="note" style="text-align:center;margin-top:8px">Photos by the seller. Tap to see each one.</p>`:`<div class="thumbs"><span>Cover</span><span>Back</span><span>Inside</span><span>Index</span></div><p class="note" style="text-align:center;margin-top:8px">Demo cover. Real listings show the seller's photos.</p>`}</div>
  <div><div class="meta">${esc(b.s)} · Class ${esc(b.c)} · ${esc(b.b)}</div><h1>${esc(b.pub)} ${esc(b.t)}</h1>
  <div class="price">${priceHtml(b)}</div>
  <div class="facts"><button class="wlb ${wOn(b.id)?"on":""}" data-wish="${b.id}" aria-pressed="${wOn(b.id)}"><svg class="i"><use href="#i-bookmark"/></svg><span>${wOn(b.id)?"Saved":"Save"}</span></button>${yourSchool?'<span class="tag k">From your school</span>':""}<span class="tag">${kmTxt(km(b))} away</span>${b.set?'<span class="tag">Full set</span>':""}${b.notes?'<span class="tag">Notes</span>':""}<span class="tag">Pickup or delivery</span></div>
  <div class="acts"><button class="btn" data-buy="${b.id}">${b.free?"Get it free":"Buy now"}</button><button class="btn alt" data-chat="${b.id}"><svg class="i"><use href="#i-chat"/></svg>Ask seller</button></div>
  <div class="box"><h3>Condition report <span class="grade">${esc(b.k)}</span></h3><dl style="margin:0">${condRows(b)}</dl></div>
  ${giftBox(b)}<div class="box"><h3>Seller</h3><div class="seller"><div class="av">${b.mine?esc((user?.n||"Y")[0]):"S"}</div><div><b>${b.mine?"You":"Class "+Math.min(+b.c+1,12)+" student"}</b><div class="meta"><a href="#school-${b.sc}">${esc(schools[b.sc].n)}</a> (${schools[b.sc].t==="Govt"?"Government":"Private"}) · ${esc(areas[b.a].n)}</div></div></div><p class="note" style="margin-top:10px">Name and number stay hidden. Chat stays inside Bukway.</p></div>
  </div></div>
  <div class="sticky-buy"><button class="btn alt" data-chat="${b.id}"><svg class="i"><use href="#i-chat"/></svg>Ask</button><button class="btn" data-buy="${b.id}">${b.free?"Get it free":"Buy now"}</button></div>
  ${others.length?`<div class="row-h" style="margin-top:24px"><h2>More Class ${esc(b.c)} books</h2></div><div class="hs">${others.map(card).join("")}</div>`:""}
  ${notes.length?`<div class="row-h"><h2>Notes for Class ${esc(b.c)}</h2></div><div class="hs">${notes.map(card).join("")}</div>`:""}
  ${help.length?`<div class="row-h"><h2>Seniors helping at this school</h2></div><div class="hs">${help.map(hcard).join("")}</div>`:""}`;
}
function drawCheckout(id){
  const b=byId(id),el=$("s-checkout");if(!b){location.hash="buy";return}
  if(!user){requireLogin(()=>drawCheckout(id),"Log in to buy",()=>{location.hash="book-"+id});el.innerHTML="";return}
  const d=km(b),dfee=d<=5?29:d<=30?49:79,far=d>30,same=b.sc===me().sc,plat=b.free?0:9;
  const ways=[{t:"Pick up from seller",s:far?"Too far to pick up":kmTxt(d)+" away, near "+areas[b.a].n,f:0,off:far},{t:"School-gate exchange",s:same?"Meet at your school after class":"Only for books from your school",f:0,off:!same},{t:"Doorstep delivery",s:"We collect from the seller's home and bring it to yours in "+(far?"3 to 5 days":"1 to 2 days"),f:dfee,off:false}];
  const first=ways.findIndex(w=>!w.off),u18=user.u18;
  el.innerHTML=`<a class="back" href="#book-${b.id}"><svg class="i"><use href="#i-back"/></svg>Back to book</a><h2>Checkout</h2>
  <div class="ck"><div>
    <div class="box"><h3>How do you want it?</h3>${ways.map((w,i)=>`<label class="opt"><input type="radio" name="way" value="${i}" ${i===first?"checked":""} ${w.off?"disabled":""}><span><b>${w.t}</b><small>${w.s}</small></span><b>${w.f?"₹"+w.f:"Free"}</b></label>`).join("")}</div>
    <div class="box"><h3>Payment</h3><label class="opt"><input type="radio" name="pay" value="UPI" checked><span><b>UPI</b><small>${u18?"Paid from your parent's UPI app":"Google Pay, PhonePe, Paytm"}</small></span></label><label class="opt"><input type="radio" name="pay" value="Cash"><span><b>Cash on pickup or delivery</b></span></label></div>
  </div><div>
    <div class="box"><div class="mini">${cover(b)}<div><b>${esc(b.pub)} ${esc(b.t)}</b><div class="meta">Class ${esc(b.c)} · ${esc(b.k)}</div></div></div><div class="bill" id="bill"></div></div>
    <button class="btn wide" id="place">${u18?"Send to parent for approval":"Place order"}</button>
    <p class="note" style="margin-top:10px">Demo: no real order or payment is made.</p>
  </div></div>`;
  const w=()=>ways[+el.querySelector("input[name=way]:checked").value];
  const fee=x=>credit()>0&&x.f>0?0:x.f;
  const upd=()=>{const x=w(),f=fee(x),cr=credit()>0&&x.f>0;$("bill").innerHTML=`<div><span>Book price</span><span>${b.free?"Free":"₹"+b.p}</span></div><div><span>Platform fee</span><span>₹${plat}</span></div><div><span>${x.t}</span><span>${cr?`<s>₹${x.f}</s> <b class="freetag">Free · invite reward</b>`:x.f?"₹"+x.f:"Free"}</span></div><div class="t"><span>Total</span><span>₹${b.p+plat+f}</span></div>`};
  upd();el.querySelectorAll("input[name=way]").forEach(r=>r.addEventListener("change",upd));
  $("place").addEventListener("click",()=>{if(gateFn("place",u18?"Sending to your parent…":"Placing your order…",1000,()=>$("place").click()))return;const x=w(),usedCr=credit()>0&&x.f>0;if(usedCr)setCredit(credit()-1);orders.unshift({id:Date.now(),b:b.id,way:x.t,tot:b.p+plat+(usedCr?0:x.f),pay:el.querySelector("input[name=pay]:checked").value,step:u18?0:1,don:b.free&&b.don?b.don:0});save("bw-orders",orders);location.hash="orders";if(b.free&&b.don)setTimeout(()=>thanks(b.don),150)});
}
const gateHtml=(t,why)=>`<div class="gate"><div class="av"><svg class="i"><use href="#i-user"/></svg></div><h2>${t}</h2><p class="note" style="margin-bottom:16px">${why}</p><button class="btn" data-login>Log in with phone</button></div>`;
function drawOrders(){
  if(!user){$("orderList").innerHTML=gateHtml("Your orders show here","Log in to buy books and see your orders.");return}
  const steps=["Parent approval","Confirmed","Picked up","Delivered"];
  const rq=reqs.map(r=>{const h=helpers.find(x=>x.id===r.h);return `<div class="order"><div class="top">${avatar(h)}<div><b>Talk request to ${esc(h.n)}</b><div class="meta">${r.ok?"Accepted · call through your Bukway masked number":"Waiting for "+esc(h.n)+" to accept"}</div></div><button class="chip" data-req="${h.id}">${r.ok?"Call or chat":"View"}</button></div></div>`}).join("");
  $("orderList").innerHTML=(orders.length||reqs.length)?orders.map(o=>{const b=byId(o.b)||{id:0,t:"Book",pub:"",c:"",b:"",notes:0};const s=o.way==="Doorstep delivery"?steps:["Parent approval","Confirmed","Ready for pickup","Collected"];return `<div class="order"><div class="top">${cover(b)}<div><b>${esc(b.pub)} ${esc(b.t)}</b><div class="meta">${esc(o.way)} · ${esc(o.pay)} · ₹${o.tot}</div></div></div><div class="track">${s.map((t,i)=>`<span class="${i<=o.step?"on":""}">${t}</span>`).join("")}</div>${o.step<3?`<button class="chip" style="margin-top:10px" data-adv="${o.id}">Demo: next step</button>`:""}${o.don?`<div style="margin-top:10px">${loveBtn(o.don,"Thank "+helpers.find(h=>h.id===o.don).n.split(" ")[0])}</div>`:""}</div>`}).join("")+rq:bagKid("No orders yet. Your next book is waiting nearby.",`<a class="btn" href="#buy">Find a book near you</a>`);
}
const setTog=(id,key,v)=>{st[key]=v;$(id).setAttribute("aria-pressed",v)};
[["tSchool","school"],["tSet","set"],["tNotes","notes"],["tFree","free"]].forEach(([id,key])=>$(id).addEventListener("click",()=>{if(key==="school"&&!hasSch()){openOb(2);return}setTog(id,key,!st[key]);drawBuy()}));
const clearF=()=>{["fClass","fBoard","fSchool","fCond","q"].forEach(id=>$(id).value="");$("fDist").value="10";["school","set","notes","free"].forEach(k=>setTog("t"+k[0].toUpperCase()+k.slice(1),k,false))};
$("tReset").addEventListener("click",()=>{clearF();drawBuy()});
["q","fClass","fBoard","fSchool","fDist","fCond"].forEach(id=>$(id).addEventListener("input",drawBuy));
$("fClass").addEventListener("input",()=>{if($("fClass").value)setDefaultClass($("fClass").value)});
const goBuy=()=>{if(location.hash==="#buy")drawBuy();else location.hash="buy"};
function bindGo(root){root.querySelectorAll("[data-go]").forEach(a=>a.addEventListener("click",()=>{const g=a.dataset.go;clearF();if(g==="myclass")$("fClass").value=me().c;if(g==="school"&&hasSch())setTog("tSchool","school",true);setTog("tSet","set",g==="set");setTog("tNotes","notes",g==="notes");setTog("tFree","free",g==="free");if(g==="free")$("fDist").value="10";drawBuy()}))}
bindGo(document);
$("homeBoards").addEventListener("click",e=>{const b=e.target.closest("[data-board]");if(!b)return;clearF();$("fBoard").value=b.dataset.board;goBuy()});
const syn={maths:"math",mathematics:"math",ganit:"math",sci:"science",vigyan:"science",bio:"biology",phy:"physics",chem:"chemistry",eng:"english",sst:"social",rd:"sharma",hc:"verma",guide:"",book:"",books:"",kitab:"",ki:"",ke:"",for:"",the:""};
const normQ=q=>String(q).toLowerCase().replace(/class\s*|kaksha\s*/g,"").replace(/(\d+)(st|nd|rd|th)\b/g,"$1").split(/[\s,]+/).filter(Boolean).map(w=>syn[w]!==undefined?syn[w]:w).filter(Boolean);
const lev=(a,b)=>{if(Math.abs(a.length-b.length)>1)return 2;const m=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=m[0];m[0]=i;for(let j=1;j<=b.length;j++){const t=m[j];m[j]=Math.min(m[j]+1,m[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=t}}return m[b.length]};
function smartMatch(b,ws){const h=(b.pub+" "+b.t+" "+b.s+" "+b.b+" "+b.c+(b.set?" full set":"")+(b.notes?" notes":"")+(b.free?" free":"")).toLowerCase(),toks=h.split(/[^a-z0-9]+/);
  return ws.every(w=>/^\d+$/.test(w)?toks.includes(w):h.includes(w)||(w.length>=4&&toks.some(t=>t.length>=3&&lev(t,w)<=1)))}
const addRecent=v=>{v=v.trim();if(!v)return;const r=load("bw-recent",[]).filter(x=>x!==v);r.unshift(v);save("bw-recent",r.slice(0,5))};
const needs=[["all","All books","i-bag"],["set","Full sets","i-layers"],["notes","Notes","i-pen"],["free","Free books","i-gift"]];
const qfCount=(qf,k)=>books.filter(b=>b.c===qf.c&&(!qf.b||b.b===qf.b)&&(k==="all"||(k==="set"&&b.set)||(k==="notes"&&b.notes)||(k==="free"&&b.free))).length;
const initQF=()=>{const o={auto:1};if(prefs?.cSet)o.c=me().c;if(hasSch())o.b=schools[me().sc].b;return o.c!==undefined?o:{}};
const qfBody=qf=>{const st=qf.c===undefined?1:qf.b===undefined?2:3;let h="";
    h+=`<div class="qf"><div class="qf-h"><b>Quick finder</b><span>Step ${st} of 3</span></div><div class="qf-bar"><i style="width:${Math.round(st*33.4)}%"></i></div>`;
    if(st===1)h+=`<h3>Which class are you looking for?</h3><div class="chips"><button class="chip mine" data-qc="${me().c}">My class (${me().c})</button>${classes.filter(c=>c!==me().c).map(c=>`<button class="chip" data-qc="${c}">Class ${c}</button>`).join("")}</div>`;
    else if(st===2)h+=`<h3>Class ${esc(qf.c)} · Which board?</h3><div class="chips">${hasSch()?`<button class="chip mine" data-qb="${esc(schools[me().sc].b)}">My school's board (${esc(schools[me().sc].b)})</button>`:""}${boards.map(b=>`<button class="chip" data-qb="${esc(b)}">${esc(b)}</button>`).join("")}<button class="chip" data-qb="">Any board</button></div><button class="qback" data-qback>Back</button>`;
    else h+=`${qf.auto?`<p class="qauto"><svg class="i"><use href="#i-check"/></svg><span>Showing <b>Class ${esc(qf.c)}${qf.b?" · "+esc(qf.b):""}</b> from your profile</span><button class="qchg" data-qchange>Change</button></p>`:""}<h3>${qf.auto?"":`Class ${esc(qf.c)}${qf.b?" · "+esc(qf.b):""} · `}What do you need?</h3><div class="qneed">${needs.map(([k,t,ic])=>`<button data-qn="${k}"><svg class="i"><use href="#${ic}"/></svg><b>${t}</b><small>${qfCount(qf,k)} found</small></button>`).join("")}</div>${qf.auto?"":`<button class="qback" data-qback>Back</button>`}`;
    h+=`</div>`;
    return h};
const applyQF=(c,bd,k)=>{clearF();$("fClass").value=c;setDefaultClass(c);$("fBoard").value=bd||"";if(k==="set")setTog("tSet","set",true);if(k==="notes")setTog("tNotes","notes",true);if(k==="free")setTog("tFree","free",true);$("fDist").value="9999";goBuy()};
document.querySelectorAll(".searchbox").forEach(box=>{
  const inp=box.querySelector("input"),drop=box.querySelector(".drop"),home=box.dataset.box==="home";let qf={};
  const quick=()=>{const recent=load("bw-recent",[]);
    let h=!hasSch()?`<button class="qtip" data-qschool><svg class="i"><use href="#i-school"/></svg><span><b>Pick your school</b> to see your seniors' books first</span></button>`:"";
    if(qfMode){h+=qfBody(qf)+`<button class="qback" data-qclose>Close quick finder</button>`;return h}
    h+=`<button class="qfopen" data-openqf><span class="qfi"><svg class="i"><use href="#i-sliders"/></svg></span><span><b>Quick finder</b><small>Find your books in 3 taps: class, board, what you need</small></span><svg class="i"><use href="#i-chr"/></svg></button>`;
    if(recent.length)h+=`<h3>Recent searches</h3><div class="chips">${recent.map(r=>`<button class="chip" data-p="${esc(r)}">${esc(r)}</button>`).join("")}</div>`;
    h+=`<h3>Popular</h3><div class="chips">${popular.map(p=>`<button class="chip" data-p="${esc(p)}">${esc(p)}</button>`).join("")}</div>`;return h};
  const fill=()=>{const raw=inp.value.trim(),q=raw.toLowerCase();
    if(!q){if(!qf.manual&&qf.c===undefined)qf=initQF();drop.innerHTML=quick();return}
    const ws=normQ(q),hits=books.filter(b=>smartMatch(b,ws)).sort(near).slice(0,6);
    const num=(q.match(/\d+/)||[])[0],cm=classes.filter(c=>c===num||("class "+c).startsWith(q)),bm=boards.filter(b=>b.toLowerCase().includes(q));
    drop.innerHTML=(cm.length||bm.length?`<div class="chips">${cm.map(c=>`<button class="chip" data-c="${c}">Class ${c}</button>`).join("")}${bm.map(b=>`<button class="chip" data-b="${esc(b)}">${esc(b)}</button>`).join("")}</div>`:"")+(hits.length?hits.map(b=>`<button class="sug" data-id="${b.id}">${cover(b)}<span>${esc(b.pub)} ${esc(b.t)}<br><small>Class ${esc(b.c)} · ${esc(b.b)} · ${b.free?"Free":"₹"+b.p}</small></span><small>${kmTxt(km(b))}</small></button>`).join(""):`<p class="note" style="padding:8px 2px">No exact match. Clear the search box to use the quick finder.</p>`)+`<button class="sug" data-p="${esc(raw)}"><b>See all results for "${esc(raw)}"</b></button>`};
  let qfMode=false;const qb=box.querySelector(".qfbtn");
  const setQB=()=>{const on=qfMode&&drop.classList.contains("on");qb.classList.toggle("on",on);qb.setAttribute("aria-expanded",on)};
  const open=()=>{if(inp.value.trim())qfMode=false;fill();drop.classList.add("on");setQB()};
  qb.addEventListener("mousedown",e=>e.preventDefault());
  qb.addEventListener("click",()=>{drop.classList.remove("on");qfMode=false;setQB();inp.blur();openQFModal()});
  document.addEventListener("click",e=>{if(!box.contains(e.target)&&drop.classList.contains("on")){drop.classList.remove("on");qfMode=false;setQB()}});
  inp.addEventListener("focus",open);inp.addEventListener("input",open);
  drop.addEventListener("mousedown",e=>e.preventDefault());
  drop.addEventListener("click",e=>{const t=e.target.closest("button");if(!t)return;
    if(t.dataset.qc!==undefined){qf.c=t.dataset.qc;fill();return}
    if(t.dataset.qb!==undefined){qf.b=t.dataset.qb;fill();return}
    if(t.hasAttribute("data-qchange")){qf={manual:1};fill();return}
    if(t.hasAttribute("data-openqf")){drop.classList.remove("on");qfMode=false;setQB();inp.blur();openQFModal();return}
    if(t.hasAttribute("data-qclose")){qfMode=false;drop.classList.remove("on");setQB();return}
    if(t.hasAttribute("data-qback")){qf.manual=1;delete qf.auto;if(qf.b!==undefined)delete qf.b;else delete qf.c;fill();return}
    drop.classList.remove("on");qfMode=false;setQB();inp.blur();
    if(t.hasAttribute("data-qschool")){openOb(prefs&&!prefs.skipA?2:1);return}
    if(t.dataset.qn){const k=t.dataset.qn,c=qf.c,bd=qf.b;qf={};if(home)inp.value="";applyQF(c,bd,k);return}
    if(t.dataset.id){if(home)inp.value="";location.hash="book-"+t.dataset.id;return}
    clearF();if(t.dataset.c){$("fClass").value=t.dataset.c;setDefaultClass(t.dataset.c)}if(t.dataset.b)$("fBoard").value=t.dataset.b;if(t.dataset.p!==undefined){$("q").value=t.dataset.p;addRecent(t.dataset.p)}
    if(home)inp.value="";goBuy()});
  const go=()=>{const v=inp.value.trim();if(!v){inp.focus();open();return}addRecent(v);clearF();$("q").value=v;drop.classList.remove("on");inp.blur();if(home)inp.value="";goBuy()};
  box.querySelector(".sbtn").addEventListener("mousedown",e=>e.preventDefault());
  box.querySelector(".sbtn").addEventListener("click",e=>{e.preventDefault();go()});
  inp.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();go()}if(e.key==="Escape"){drop.classList.remove("on");inp.blur()}});
  inp.addEventListener("blur",()=>setTimeout(()=>{if(!qfMode){drop.classList.remove("on");setQB()}},150));
});
const modal=$("modal"),sheet=$("sheet");const closeM=()=>{modal.classList.remove("on");if(onCancel){const f=onCancel;onCancel=null;f()}};let onCancel=null;
const openM=html=>{sheet.classList.remove("qfsheet");sheet.innerHTML=`<button class="x" aria-label="Close">×</button>`+html;modal.classList.add("on");sheet.scrollTop=0};
modal.addEventListener("click",e=>{if(e.target===modal||e.target.closest(".x"))closeM()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&modal.classList.contains("on"))closeM()});
function requireLogin(next,title,cancel){
  if(user){next();return}
  onCancel=cancel||null;let sent=false,ph="",role="student";
  openM(`<h2 id="mTitle">${esc(title||"Log in to continue")}</h2><p class="note" style="margin-bottom:12px">Quick login with your phone. No password.</p><div class="panel" id="lg">
    <div id="lg1"><label class="f" for="lph">Mobile number</label><div class="inline"><span>+91</span><input type="tel" id="lph" inputmode="numeric" maxlength="10" placeholder="98765 43210"></div></div>
    <div id="lgOtp" class="hide"><label class="f" for="lotp">4-digit code</label><input type="text" id="lotp" inputmode="numeric" maxlength="4" placeholder="••••"><p class="small" style="margin-top:6px">Demo: no SMS is sent. Use code 1234.</p></div>
    <div id="lg2" class="hide" style="display:grid;gap:12px"><div><label class="f" for="lnm">Your name</label><input type="text" id="lnm" placeholder="Aarav"></div><div class="seg"><button id="lrS" aria-pressed="true">I'm a student</button><button id="lrP" aria-pressed="false">I'm a parent</button></div><div><label class="f" for="lcl" id="lclL">Class this year</label><select id="lcl">${opt(classes)}</select></div><div><label class="f" for="linv">Friend's invite code (optional)</label><input type="text" id="linv" placeholder="AARAV42" autocapitalize="characters" maxlength="10"></div><label class="chk" id="lu18Row"><input type="checkbox" id="lu18" checked> I'm under 18</label><div id="lparBox"><label class="f" for="lpar">Parent's mobile number</label><input type="tel" id="lpar" inputmode="numeric" maxlength="10" placeholder="Parent approves orders and calls"></div></div>
    <div class="msg" id="lmsg"></div><button class="btn wide" id="lgo">Send code</button><button class="skip2" id="lskip">Skip for now</button></div>`);
  $("lcl").value=me().c;$("lph").focus();$("lskip").addEventListener("click",closeM);
  const msg=t=>{$("lmsg").textContent=t;$("lmsg").classList.toggle("on",!!t)};
  const setRole=r=>{role=r;$("lrS").setAttribute("aria-pressed",r==="student");$("lrP").setAttribute("aria-pressed",r==="parent");$("lu18Row").classList.toggle("hide",r==="parent");$("lparBox").classList.toggle("hide",r==="parent"||!$("lu18").checked);$("lclL").textContent=r==="parent"?"Your child's class":"Class this year"};
  $("lrS").addEventListener("click",()=>setRole("student"));$("lrP").addEventListener("click",()=>setRole("parent"));$("lu18").addEventListener("change",()=>setRole(role));
  let stage=0;
  $("lgo").addEventListener("click",()=>{
    if(stage===0){ph=$("lph").value.replace(/\D/g,"");if(!/^[6-9]\d{9}$/.test(ph))return msg("Enter a valid 10-digit mobile number.");if(gateFn("lgo","Sending your code…",800,()=>$("lgo").click()))return;$("lgOtp").classList.remove("hide");$("lgo").textContent="Verify";msg("Code sent to +91 "+ph+".");$("lotp").focus();stage=1;return}
    if(stage===1){if($("lotp").value!=="1234")return msg("Wrong code. In this demo the code is 1234.");if(gateFn("lgo","Checking your code…",700,()=>$("lgo").click()))return;msg("");$("lg1").classList.add("hide");$("lgOtp").classList.add("hide");$("lg2").classList.remove("hide");$("lgo").textContent="Continue";stage=2;$("lnm").focus();return}
    const n=$("lnm").value.trim(),u18=role==="student"&&$("lu18").checked,par=$("lpar").value.replace(/\D/g,"");
    if(!n)return msg("Please enter your name.");if(u18&&!/^[6-9]\d{9}$/.test(par))return msg("Students under 18 need a parent's 10-digit number.");
    user={n,ph,role,c:$("lcl").value,u18,par};{const ic=($("linv").value||"").trim().toUpperCase();if(ic){setTimeout(()=>applyInvite(ic),900)}}save("bw-user",user);prefs={...(prefs||{a:0,sc:-1}),c:user.c,cSet:true};save("bw-prefs",prefs);
    onCancel=null;modal.classList.remove("on");drawHome();next()});
}
function quickView(id){const b=byId(id);
  openM(`<div class="qvb"><div class="shot">${cover(b)}</div><div><div class="meta">${esc(b.s)} · Class ${esc(b.c)} · ${esc(b.b)}</div><h2 id="mTitle">${esc(b.pub)} ${esc(b.t)}</h2><div class="price">${priceHtml(b)}</div><div class="facts"><span class="tag">${kmTxt(km(b))} away</span><span class="grade">${esc(b.k)}</span>${b.sc===me().sc?'<span class="tag k">Your school</span>':""}</div><dl style="margin:0 0 14px">${condRows(b,1)}</dl><div style="display:grid;gap:8px"><button class="btn" data-buy="${b.id}">${b.free?"Get it free":"Buy now"}</button><a class="btn alt" href="#book-${b.id}" id="qvMore">See full details</a></div></div></div>`);
  $("qvMore").addEventListener("click",()=>modal.classList.remove("on"))}
const chats={};
function openChat(id){const b=byId(id);
  requireLogin(()=>{chats[id]=chats[id]||[];
  openM(`<h2 id="mTitle">Chat about ${esc(b.pub)} ${esc(b.t)}</h2><p class="note">Demo chat: the seller's replies are automatic here.</p><div class="msgs" id="msgs"></div><div class="quick">${["Is it still available?","Can I pick it up today?","Are any pages missing?","Can you send more photos?"].map(q=>`<button class="chip" data-q="${esc(q)}">${esc(q)}</button>`).join("")}</div><form id="chatF" style="display:flex;gap:8px;margin-top:10px"><input type="text" id="chatIn" placeholder="Type a message" aria-label="Message"><button class="btn">Send</button></form>`);
  const draw=()=>{$("msgs").innerHTML=chats[id].map(m=>`<div class="bub ${m.me?"me":""}">${esc(m.t)}</div>`).join("")||`<p class="note">Ask the seller anything about this book.</p>`};
  const send=t=>{if(!t.trim())return;chats[id].push({me:1,t});draw();setTimeout(()=>{const r=/photo/i.test(t)?"Sure, I'll add photos of the inside pages.":/missing/i.test(t)?"No, all pages are there. I checked.":/today|pick/i.test(t)?"Yes, after 5 pm works for me.":"Yes, it's still available!";chats[id].push({me:0,t:r});if($("msgs"))draw()},700)};
  sheet.querySelectorAll("[data-q]").forEach(c=>c.addEventListener("click",()=>send(c.dataset.q)));
  $("chatF").addEventListener("submit",e=>{e.preventDefault();send($("chatIn").value);$("chatIn").value=""});draw()},"Log in to chat with the seller")}
function openReq(hid){const h=helpers.find(x=>x.id===hid);
  requireLogin(()=>{const r=reqs.find(r=>r.h===hid);
    if(!r){openM(`<div class="hd" style="display:flex;gap:12px;align-items:center;margin-bottom:10px">${avatar(h)}<div><h2 id="mTitle" style="margin:0">Request to talk to ${esc(h.n)}</h2><div class="meta">${esc(h.c)} · ${esc(schools[h.sc].n)}</div></div></div><div class="gives" style="background:var(--yl);border-radius:10px;padding:10px">${esc(h.gives)}</div><label class="f" for="rWhy" style="margin-top:12px">What do you need?</label><select id="rWhy"><option>I'd like your old books or notes</option><option>Help with ${esc(h.subj.split(",")[0])}</option><option>Advice about exams and coaching</option></select><div class="safe"><svg class="i"><use href="#i-shield"/></svg><span>${esc(h.n)} sees only your first name and class. If they accept, you both get a Bukway masked number. ${user.u18?"Your parent will get an SMS about this request.":""}</span></div><button class="btn wide" id="rSend" style="margin-top:12px">Send request</button>`);
      $("rSend").addEventListener("click",()=>{if(gateFn("rsend","Sending your request…",800,()=>$("rSend").click()))return;reqs.unshift({h:hid,why:$("rWhy").value,ok:0,t:Date.now()});save("bw-reqs",reqs);openReq(hid);refresh();setTimeout(()=>{const q=reqs.find(q=>q.h===hid);if(q){q.ok=1;save("bw-reqs",reqs);refresh();if(modal.classList.contains("on")&&$("reqState"))openReq(hid)}},2200)});return}
    const num="+91 80 "+(4100+hid*37)+" "+(2200+hid*11);
    openM(`<div style="display:flex;gap:12px;align-items:center;margin-bottom:10px">${avatar(h)}<div><h2 id="mTitle" style="margin:0">${esc(h.n)}</h2><div class="meta">${esc(h.c)} · ${esc(schools[h.sc].n)}</div></div></div><div id="reqState">${r.ok?`<div class="call">Accepted! Call ${esc(h.n.split(" ")[0])} on your Bukway masked number<b>${num}</b><span class="note">Works only from ${user.u18?"your parent's":"your"} registered number. Real numbers stay hidden on both sides.</span></div><p class="note">Demo: this number is not real.</p>`:`<div class="call">Request sent<span class="note" style="display:block;font-weight:700">Waiting for ${esc(h.n.split(" ")[0])} to accept. You'll get a notification.</span></div>`}</div><a class="btn alt wide" href="#orders" id="rSee">See all my requests</a>`);
    $("rSee").addEventListener("click",()=>modal.classList.remove("on"))},"Log in to contact a senior")}
const refresh=()=>{const h=location.hash.slice(1).split("-")[0];if(h==="helpers")drawHelpers();if(h==="orders")drawOrders();if(h==="home"||!h)drawHome();if(h==="book")drawBook(+location.hash.split("-")[1])};
document.addEventListener("click",e=>{const t=e.target;
  const wb=t.closest("[data-wish]");if(wb){e.preventDefault();toggleWish(+wb.dataset.wish,wb);return}
  const tb=t.closest("[data-tb]");if(tb){const bk=byId(+location.hash.split("-")[1]),i=+tb.dataset.tb;if(bk&&bk.photos&&okImg(bk.photos[i])){$("shotMain").innerHTML=`<img class="cv ph" src="${bk.photos[i]}" alt="Photo ${i+1}">`;document.querySelectorAll("[data-tb]").forEach(x=>x.classList.toggle("on",x===tb))}return}
  const wn=t.closest("[data-wantnew]");if(wn){openWantForm(wn.dataset.wantnew||"");return}
  const hv2=t.closest("[data-have]");if(hv2){haveIt(+hv2.dataset.have);return}
  const ps=t.closest("[data-pass]");if(ps){$("pnudge").classList.remove("on");passSheet(ps.dataset.pass);return}
  const lv=t.closest("[data-love]");if(lv){toggleLove(+lv.dataset.love,lv);return}
  const nt=t.closest("[data-note]");if(nt){$("tyMsg").textContent=`Your note "${nt.dataset.note}" was sent.`;return}
  const qv=t.closest("[data-qv]");if(qv){e.preventDefault();quickView(+qv.dataset.qv);return}
  const by=t.closest("[data-buy]");if(by){modal.classList.remove("on");location.hash="checkout-"+by.dataset.buy;return}
  const c=t.closest("[data-chat]");if(c){openChat(+c.dataset.chat);return}
  const rq=t.closest("[data-req]");if(rq){openReq(+rq.dataset.req);return}
  if(t.closest("[data-login]")){requireLogin(()=>route(),"Log in");return}
  const a=t.closest("[data-adv]");if(a){const o=orders.find(o=>o.id==a.dataset.adv);if(o){o.step++;save("bw-orders",orders);drawOrders()}return}
  const d=t.closest("[data-del]");if(d){const id=+d.dataset.del;mine=mine.filter(b=>b.id!==id);books=books.filter(b=>b.id!==id);save("bw-mine",mine);drawProfile()}});
const rate={"Like new":.5,"Good":.42,"Usable":.3};
const sugP=()=>Math.max(10,Math.round((+$("sMrp").value||0)*rate[$("sCond").value]/10)*10);
let sellPhotos=[];
function shrink(file){return new Promise((res,rej)=>{if(!/^image\//.test(file.type))return rej();const url=URL.createObjectURL(file),im=new Image();im.onload=()=>{const M=640,r=Math.min(1,M/Math.max(im.width,im.height)),w=Math.round(im.width*r),h=Math.round(im.height*r),c=document.createElement("canvas");c.width=w;c.height=h;c.getContext("2d").drawImage(im,0,0,w,h);URL.revokeObjectURL(url);res(c.toDataURL("image/jpeg",.7))};im.onerror=()=>{URL.revokeObjectURL(url);rej()};im.src=url})}
function paintPhotos(){$("phGrid").innerHTML=sellPhotos.map((p,i)=>`<div class="ph"><img src="${p}" alt="Photo ${i+1}">${i===0?'<span class="phc">Cover</span>':""}<button type="button" class="phx" data-phx="${i}" aria-label="Remove photo ${i+1}"><svg class="i"><use href="#i-x"/></svg></button></div>`).join("");sellPrev()}
$("sPhoto").addEventListener("change",async e=>{const files=[...e.target.files].slice(0,4-sellPhotos.length);if(e.target.files.length>files.length)toast("You can add up to 4 photos");
  for(const f of files){try{const d=await shrink(f);if(okImg(d))sellPhotos.push(d)}catch(err){toast("Couldn't read one photo. Try a JPG or PNG.")}}e.target.value="";paintPhotos()});
$("phGrid").addEventListener("click",e=>{const x=e.target.closest("[data-phx]");if(!x)return;sellPhotos.splice(+x.dataset.phx,1);paintPhotos()});
function saveMine(){for(let tries=0;tries<40;tries++){try{localStorage.setItem("bw-mine",JSON.stringify(mine));return true}catch(e){const old=[...mine].reverse().find(b=>b.photos&&b.photos.length);if(!old)return false;old.photos.pop()}}return false}
let priceTouched=false;
const sellPrev=()=>{$("sellPrev").innerHTML=cover({id:mine.length+7,t:$("sTitle").value||"Your book",pub:$("sPub").value||"Author",c:$("sClass").value,b:$("sBoard").value,notes:0,photos:sellPhotos});
  const free=$("sFree").checked,m=+$("sMrp").value||0,sp=$("sPrice");sp.closest(".full").classList.toggle("hide",free);
  if(free){$("sug").innerHTML="You're giving this book away <b>free</b>";return}
  if(!m){$("sug").innerHTML="Enter the printed price (MRP) to see a suggested price.";return}
  const s=sugP(),quick=Math.max(10,Math.round(s*.8/10)*10),high=Math.min(m,Math.round(s*1.2/10)*10);
  if(!priceTouched)sp.value=s;
  const p=+sp.value||0,offp=m?Math.round(100-p/m*100):0;
  $("sug").innerHTML=`<div class="pchips"><button type="button" data-pr="${quick}" class="${p===quick?"on":""}">Quick sale<b>₹${quick}</b></button><button type="button" data-pr="${s}" class="${p===s?"on":""}">Suggested<b>₹${s}</b></button><button type="button" data-pr="${high}" class="${p===high?"on":""}">Higher<b>₹${high}</b></button></div><div class="pnote">${p>m?`<span class="warn">Your price is more than the MRP (₹${m}). Buyers won't pay more than a new book.</span>`:p?`Juniors save <b>₹${m-p}</b> (${offp}% off). ${p<=s?"Books at or below the suggested price sell faster.":"Higher prices can take longer to sell."}`:"Type your own price, or tap one above."}</div>`};
$("sPrice").addEventListener("input",()=>{priceTouched=true;sellPrev()});
$("sug").addEventListener("click",e=>{const b=e.target.closest("[data-pr]");if(!b)return;$("sPrice").value=b.dataset.pr;priceTouched=true;sellPrev()});
["sTitle","sPub","sClass","sBoard","sMrp","sCond","sFree"].forEach(id=>$(id).addEventListener("input",sellPrev));
$("sellForm").addEventListener("submit",e=>{e.preventDefault();
  if(!sellPhotos.length){const ok=$("ok");ok.style.display="block";ok.textContent="Add at least one photo of your book, so buyers see the real copy.";document.querySelector(".upl").scrollIntoView({block:"center"});return}
  {const f=$("sFree").checked,mm=+$("sMrp").value||0,pp=+$("sPrice").value||0;if(!f&&(pp<1||pp>mm)){const ok=$("ok");ok.style.display="block";ok.textContent=pp<1?"Please set your selling price.":`Your price can't be more than the MRP (₹${mm}).`;$("sPrice").focus();return}}
  requireLogin(function sellGo(){if(gateFn("sell","Listing your book…",900,sellGo))return;const free=$("sFree").checked,m=+$("sMrp").value||1,u=me();
    const b={id:Date.now(),t:$("sTitle").value,pub:$("sPub").value||"",s:$("sSub").value||"General",c:$("sClass").value,b:$("sBoard").value,sc:hasSch()?u.sc:0,a:hasSch()?schools[u.sc].a:u.a,k:$("sCond").value,m,p:free?0:Math.round(+$("sPrice").value)||sugP(),set:0,notes:0,w:$("sWrite").value,ed:new Date().getFullYear(),free:free?1:0,mine:1,photos:sellPhotos.slice(0,4)};learnISBN($("sIsbn").value,b);
    mine.unshift(b);books.unshift(b);if(!saveMine())toast("Your device is full, so some photos weren't saved");$("sellForm").reset();sellPhotos=[];$("phGrid").innerHTML="";priceTouched=false;$("ok").style.display="none";$("sClass").value=me().c;sellPrev();location.hash="book-"+b.id;checkWanted([b]);setTimeout(()=>shareCard({n:1,free,saved:b.m-b.p,c:b.c}),250)},"Log in to list your book")});
const root=document.documentElement;
function applyTheme(){const u=me(),P=["--y","--accInk","--yl","--bg","--btn","--btnInk","--line"];
  if(hasSch()){const c=schools[u.sc].col;setP("--y",c);setP("--accInk","#fff");setP("--yl",`color-mix(in srgb,${c} 10%,var(--card))`);setP("--bg",`light-dark(color-mix(in srgb,${c} 3%,#fff),#131214)`);setP("--btn",c);setP("--btnInk","#fff");setP("--line",`light-dark(color-mix(in srgb,${c} 13%,#fff),#33303a)`)}
  else P.forEach(p=>root.style.removeProperty(p))}
function schoolArt(s){const c=s.col,ini=s.n.split(/[\s,.]+/).filter(w=>/^[A-Z]/.test(w)).slice(0,3).map(w=>w[0]).join("");
  const win=[58,92,198,232].map(x=>[116,160].map(y=>`<rect x="${x}" y="${y}" width="24" height="22" rx="3" fill="${c}" fill-opacity=".18" stroke="${c}" stroke-width="2"/>`).join("")).join("");
  return `<svg class="sart" viewBox="0 0 300 230" role="img" aria-label="${esc(s.n)}"><ellipse cx="150" cy="212" rx="146" ry="12" fill="${c}" opacity=".14"/><circle cx="20" cy="178" r="20" fill="#7cc47f"/><rect x="18" y="190" width="4" height="22" fill="#6b5a3a"/><circle cx="282" cy="182" r="16" fill="#7cc47f"/><rect x="280" y="192" width="4" height="20" fill="#6b5a3a"/><rect x="40" y="96" width="220" height="114" rx="6" fill="#fff" stroke="${c}" stroke-width="3"/>${win}<path d="M28 102 L150 44 L272 102Z" fill="${c}"/><rect x="122" y="150" width="56" height="60" rx="4" fill="${c}"/><line x1="150" y1="150" x2="150" y2="210" stroke="#fff" stroke-width="2"/><line x1="150" y1="44" x2="150" y2="6" stroke="#666" stroke-width="2"/><path d="M150 6 h32 l-7 8 l7 8 h-32z" fill="${c}"><animateTransform attributeName="transform" type="skewY" values="0;4;0" dur="2.4s" repeatCount="indefinite"/></path><circle cx="150" cy="82" r="19" fill="#fff" stroke="${c}" stroke-width="3"/><text x="150" y="88" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="15" fill="${c}">${esc(ini)}</text></svg>`}
function eventsHtml(sc){const ev=[["Annual Day",(12+sc)+" Dec"],["Pre-board exams",(5+sc%4)+" Jan"],["Results day: sell books to juniors",(20+sc%6)+" Mar"]];
  return `<div class="ev-h"><b>School events</b><span class="note">Sample dates</span></div>`+ev.map(([t,d],i)=>`<div class="ev" style="animation-delay:${i*60}ms"><span>${d.split(" ")[0]}<small>${d.split(" ")[1]}</small></span><b>${esc(t)}</b></div>`).join("")}
const loveBtn=(id,label)=>{const h=helpers.find(x=>x.id===id),on=!!loved[id];return `<button class="love ${on?"on":""}" data-love="${id}" data-label="${esc(label||"")}" aria-pressed="${on}"><svg class="i"><use href="#i-heart"/></svg><span>${esc(label||(on?"Loved":"Send love"))}</span><b>${h.love+(on?1:0)}</b></button>`};
function heroesHtml(){const u=me();return helpers.slice().sort((a,b)=>(b.sc===u.sc)-(a.sc===u.sc)||b.given-a.given).map((h,i)=>`<div class="mentor" style="animation-delay:${i*50}ms"><div class="hd">${avatar(h)}<div><b>${esc(h.n)}</b><div class="meta">${esc(h.c)} · ${esc(schools[h.sc].n)}</div></div></div><div class="gives">Gave ${h.given} books and notes free</div>${loveBtn(h.id)}</div>`).join("")}
function giftBox(b){if(!b.free)return "";if(b.mine)return `<div class="box gift"><h3>Your gift to a junior</h3><p class="meta">Whoever gets this book can send you love.</p></div>`;const h=helpers.find(x=>x.id===b.don);if(!h)return "";
  return `<div class="box gift"><h3>A gift from ${esc(h.n)}</h3><p class="meta">${esc(h.c)} at ${esc(schools[h.sc].n)}. Has given ${h.given} books and notes free to juniors.</p>${loveBtn(h.id,"Say thanks")}</div>`}
function toggleLove(id,btn){loved[id]=!loved[id];save("bw-love",loved);const h=helpers.find(x=>x.id===id),on=loved[id];
  document.querySelectorAll(`[data-love="${id}"]`).forEach(b=>{b.classList.toggle("on",on);b.setAttribute("aria-pressed",on);b.querySelector("b").textContent=h.love+(on?1:0);if(!b.dataset.label)b.querySelector("span").textContent=on?"Loved":"Send love"});
  if(on){btn.classList.remove("pop");void btn.offsetWidth;btn.classList.add("pop");const f=document.createElement("i");f.className="fly";f.innerHTML='<svg class="i"><use href="#i-heart"/></svg>';btn.appendChild(f);setTimeout(()=>f.remove(),900);toast("Love sent to "+h.n.split(" ")[0])}}
function thanks(hid){const h=helpers.find(x=>x.id===hid);
  openM(`<div class="ty"><div class="bigheart"><svg class="i"><use href="#i-heart"/></svg></div><h2 id="mTitle">It's yours, free!</h2><p>${esc(h.n)} gave this book so you can study. Send some love to say thanks.</p>${loveBtn(hid,"Send love to "+h.n.split(" ")[0])}<div class="quick" style="justify-content:center;flex-wrap:wrap;margin-top:14px">${["Thank you so much!","This will really help me","I'll pass it on next year"].map(n=>`<button class="chip" data-note="${esc(n)}">${esc(n)}</button>`).join("")}</div><p class="note" id="tyMsg" style="min-height:20px;margin:8px 0"></p><a class="btn alt wide" href="#orders" id="tyGo">See my order</a></div>`);
  $("tyGo").addEventListener("click",()=>modal.classList.remove("on"))}
function toast(t){const el=$("toast");el.textContent=t;el.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove("on"),2400)}
function setDefaultClass(c){if(me().c===c){if(prefs&&!prefs.cSet){prefs.cSet=true;save("bw-prefs",prefs)}return}prefs={...(prefs||{a:0,sc:-1}),c,cSet:true};save("bw-prefs",prefs);if(user){user.c=c;save("bw-user",user)}toast(`Class ${c} saved as your default class`)}
let views=0,nudged=false;try{nudged=sessionStorage.getItem("bw-nudge")==="1"}catch(e){}
function showNudge(){if(user||nudged||!prefs||$("pnudge").classList.contains("on")||modal.classList.contains("on")||$("ob").classList.contains("on"))return;nudged=true;try{sessionStorage.setItem("bw-nudge","1")}catch(e){}$("nudge").classList.add("on")}
function nudgeCheck(){if(views>=2)setTimeout(showNudge,1200)}
setTimeout(showNudge,25000);
$("nLogin").addEventListener("click",()=>{$("nudge").classList.remove("on");requireLogin(()=>{toast("Welcome to Bukway, "+user.n.split(" ")[0]);route()},"Welcome to Bukway")});
$("nSkip").addEventListener("click",()=>$("nudge").classList.remove("on"));
const isDark=()=>root.dataset.theme?root.dataset.theme==="dark":!!(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches);
const paintThemeBtn=()=>{$("themeBtn").innerHTML=`<svg class="i"><use href="#i-${isDark()?"sun":"moon"}"/></svg>`};
root.dataset.theme=load("bw-theme",null)||"light";
paintThemeBtn();
$("themeBtn").addEventListener("click",()=>{const t=isDark()?"light":"dark";root.dataset.theme=t;save("bw-theme",t);paintThemeBtn();toast(t==="dark"?"Dark mode on":"Light mode on")});
const setsBy={CBSE:[["Mathematics","NCERT","Maths",150],["Science","NCERT","Science",160],["English","NCERT","English",120],["Hindi","NCERT","Hindi",110],["Social Science","NCERT","SST",180],["Mathematics","RD Sharma","Maths",745],["Science","Lakhmir Singh","Science",620]],ICSE:[["Concise Physics","Selina","Physics",640],["Concise Chemistry","Selina","Chemistry",620],["Concise Biology","Selina","Biology",600],["Mathematics","ML Aggarwal","Maths",700],["English Grammar","Wren & Martin","English",540],["History and Civics","Total","History",450]],"UP Board":[["Ganit","UP Board","Maths",110],["Vigyan","UP Board","Science",120],["Hindi","UP Board","Hindi",90],["English","UP Board","English",95],["Samajik Vigyan","UP Board","SST",100],["Sanskrit","UP Board","Sanskrit",80]]};
const myBoard=()=>hasSch()?schools[me().sc].b:"CBSE";
const setFor=(bd,c)=>(setsBy[bd]||setsBy.CBSE).map(([t,pub,sub,m],i)=>({id:900+i*3+(+c),t:bd==="UP Board"?t+" Kaksha "+c:t,pub,s:sub,m,c,b:bd,notes:0}));
const prevC=()=>String(Math.max(1,+me().c-1));
const waiting=()=>8+((me().sc+2)*3+(+me().c))%9;
const heartSvg='<svg class="i"><use href="#i-heart"/></svg>';
function passOnHtml(){if(me().c==="1")return "";const pc=prevC(),s=hasSch()?schools[me().sc]:null,demo=setFor(myBoard(),pc).slice(0,3);
  return `<div class="pass-in"><div><span class="tag gift">${heartSvg} Pass it on</span><h2 style="margin-top:8px">Your old Class ${pc} books can make a junior smile</h2><p class="meta" style="font-size:16px;margin:0 0 14px"><b style="color:var(--ink)">${waiting()} juniors</b> ${s?"at "+esc(s.n):"near you"} are looking for Class ${pc} books right now. List your whole set in 30 seconds.</p><div class="pass-b"><button class="btn" data-pass="sell">Sell to a junior</button><button class="btn alt" data-pass="gift">${heartSvg}Gift for free</button></div></div><div class="pass-art">${demo.map(cover).join("")}<span class="ph">${heartSvg}</span></div></div>`}
const lbBase=[340,410,180,150,260,120,90,70,200,110,140];
const passed=i=>(lbBase[i]||0)+mine.filter(b=>b.sc===i).length;
function leaderHtml(){const u=me(),order=schools.map((x,i)=>i).filter(i=>!schools[i].real||i===u.sc).sort((a,b)=>passed(b)-passed(a)),top=order.slice(0,5);
  if(hasSch()&&!top.includes(u.sc))top.push(u.sc);const max=passed(order[0]);
  let head=`<p class="meta" style="margin:0 0 10px">Books passed on to juniors this school year (sample numbers).</p>`;
  if(hasSch()){const r=order.indexOf(u.sc);head=`<p style="margin:0 0 10px;font-weight:700">${r===0?`${esc(schools[u.sc].n)} is number 1! Keep passing books on to stay on top.`:`${esc(schools[u.sc].n)} is number ${r+1}. Pass on ${passed(order[r-1])-passed(u.sc)+1} more books to beat ${esc(schools[order[r-1]].n)}!`}</p>`}
  return head+top.map(i=>`<a class="lb-row ${i===u.sc?"me":""}" href="#school-${i}"><span class="rk">${order.indexOf(i)+1}</span><div class="lb-n"><b>${esc(schools[i].n)}</b><div class="lb-bar"><i style="width:${Math.round(passed(i)/max*100)}%;background:${schools[i].col}"></i></div></div><b>${passed(i)}</b></a>`).join("")+`<button class="btn wide" data-pass="gift" style="margin-top:12px">${heartSvg}Add your books for ${hasSch()?"your school":"your area"}</button>`}
function passSheet(mode){
  requireLogin(()=>{let m=mode==="gift"?"gift":"sell",pc=prevC(),cond="Good";const bd=myBoard();let list=setFor(bd,pc),on=list.map(()=>true),pr={};const sp=x=>Math.max(10,Math.round(x.m*rate[cond]/10)*10),pOf=(x,i)=>pr[i]??sp(x);
    const sum=()=>{const chosen=list.filter((x,i)=>on[i]),saved=list.reduce((a,x,i)=>a+(on[i]?(m==="gift"?x.m:x.m-Math.min(x.m,pOf(x,i))):0),0);$("pkSum").innerHTML=`${chosen.length} books · juniors save <b>₹${saved}</b>${m==="sell"?" · tap a price to change it":""}`;return chosen};
    const paint=()=>{
      $("pkList").innerHTML=list.map((x,i)=>`<div class="pk"><input type="checkbox" data-pk="${i}" ${on[i]?"checked":""} aria-label="Include ${esc(x.t)}">${cover(x)}<div><b>${esc(x.pub)} ${esc(x.t)}</b><div class="meta">MRP ₹${x.m}${m==="sell"?` · suggested ₹${sp(x)}`:""}</div></div>${m==="gift"?"<b>Free</b>":`<label class="pkp"><span>₹</span><input type="number" min="1" max="${x.m}" value="${pOf(x,i)}" data-pp="${i}" aria-label="Your price for ${esc(x.t)}"></label>`}</div>`).join("");
      const chosen=sum();$("pkGo").textContent=m==="gift"?`Gift ${chosen.length} books to juniors`:`List ${chosen.length} books for juniors`;$("pkGo").disabled=!chosen.length};
    openM(`<h2 id="mTitle">Pass on your old books</h2><p class="note" style="margin-bottom:12px">We filled in the usual ${esc(bd)} books. Untick what you don't have.</p>
      <div class="grid2" style="margin-bottom:10px"><div><label class="f" for="pkC">Class</label><select id="pkC">${opt(classes)}</select></div><div><label class="f" for="pkK">Condition</label><select id="pkK">${opt(conds)}</select></div></div>
      <div class="seg2"><button id="pmS" aria-pressed="${m==="sell"}">Sell at your price</button><button id="pmG" aria-pressed="${m==="gift"}">${heartSvg}Gift free</button></div>
      <label class="qs-shot" for="pkPhoto" id="pkPhL" style="margin-top:10px"><svg class="i"><use href="#i-camera"/></svg><span><b>Photo of your books</b><small>Required. One photo of the pile is enough</small></span></label><input type="file" id="pkPhoto" accept="image/*" class="vh"><div id="pkList" style="margin:10px 0"></div><div class="sugp" id="pkSum" style="margin-bottom:10px"></div><button class="btn wide" id="pkGo"></button>`);
    let pkPhoto=null;$("pkPhoto").addEventListener("change",async e=>{const f=e.target.files[0];if(!f)return;try{const d=await shrink(f);if(okImg(d)){pkPhoto=d;$("pkPhL").innerHTML=`<img src="${d}" alt=""><span><b>Photo added</b><small>Tap to change it</small></span>`;$("pkPhL").classList.add("done")}}catch(err){toast("Couldn't read that photo. Try a JPG or PNG.")}e.target.value=""});
    $("pkC").value=pc;$("pkK").value=cond;
    $("pkC").addEventListener("change",e=>{pc=e.target.value;list=setFor(bd,pc);on=list.map(()=>true);pr={};paint()});
    $("pkK").addEventListener("change",e=>{cond=e.target.value;pr={};paint()});
    const setM=x=>{m=x;$("pmS").setAttribute("aria-pressed",x==="sell");$("pmG").setAttribute("aria-pressed",x==="gift");paint()};
    $("pmS").addEventListener("click",()=>setM("sell"));$("pmG").addEventListener("click",()=>setM("gift"));
    $("pkList").addEventListener("change",e=>{const c=e.target.closest("[data-pk]");if(c){on[+c.dataset.pk]=c.checked;paint()}});
    $("pkList").addEventListener("input",e=>{const p=e.target.closest("[data-pp]");if(!p)return;const i=+p.dataset.pp,x=list[i];let v=Math.round(+p.value)||0;pr[i]=v;p.classList.toggle("bad",v<1||v>x.m);sum()});
    $("pkGo").addEventListener("click",()=>{const r=rate[cond],u=me(),first=!mine.length;let saved=0,n=0;
      if(m==="sell"&&list.some((x,i)=>on[i]&&(pOf(x,i)<1||pOf(x,i)>x.m))){toast("Fix the prices marked in red (between ₹1 and the MRP)");return}
      if(!pkPhoto){toast("Add a photo of your books first");$("pkPhL").scrollIntoView({block:"center"});return}
      if(gateFn("pk",m==="gift"?"Getting your gifts ready…":"Listing your books…",1000,()=>$("pkGo").click()))return;
      list.forEach((x,i)=>{if(!on[i])return;const p=m==="gift"?0:pOf(x,i);saved+=x.m-p;n++;
        const b={id:Date.now()+i,t:x.t,pub:x.pub,s:x.s,c:pc,b:bd,sc:hasSch()?u.sc:0,a:hasSch()?schools[u.sc].a:u.a,k:cond,m:x.m,p,set:0,notes:0,w:"Some pencil marks",ed:new Date().getFullYear()-1,free:m==="gift"?1:0,mine:1,photos:[pkPhoto]};mine.unshift(b);books.unshift(b)});
      if(!saveMine())toast("Your device is full, so some photos weren't saved");refresh();checkWanted(mine.slice(0,n));shareCard({n,free:m==="gift",saved,c:pc});if(first)setTimeout(()=>toast("Badge earned: First Book Passed"),900)});
    paint()},"Log in to pass on your books")}
function shareCard(o){const s=hasSch()?schools[me().sc]:null,name=user?.n?.split(" ")[0]||"I",kg=(o.n*.4).toFixed(1);
  const text=`I just passed my Class ${o.c} books to juniors${s?" at "+s.n:""} on Bukway! ${o.free?"Gifted them free":"Sold them at half price"} and saved juniors Rs ${o.saved}. Pass yours on too!`;
  openM(`<div class="ty"><h2 id="mTitle">You made a junior's day!</h2><div class="sc-card"><small>BUKWAY · ${esc(s?s.n:"Delhi NCR")}</small><h2>${esc(name)} passed ${o.n} book${o.n>1?"s":""} to juniors</h2><div>${o.free?"Gifted free":"Sold at half price"} · saved juniors ₹${o.saved} · ${kg} kg paper reused</div>${heartSvg}</div><p>Share it and get your friends to pass on their books too.</p><div class="grid2"><a class="btn" href="https://wa.me/?text=${encodeURIComponent(text)}" target="_blank" rel="noopener">Share on WhatsApp</a><button class="btn alt" id="cpy">Copy message</button></div><p class="note" id="cpyMsg" style="min-height:20px;margin-top:8px"></p><button class="skip2" id="scDone">Done</button></div>`);
  $("cpy").addEventListener("click",()=>{const done=()=>$("cpyMsg").textContent="Copied! Paste it in your class group.";try{navigator.clipboard.writeText(text).then(done,()=>{$("cpyMsg").textContent=text})}catch(e){$("cpyMsg").textContent=text}});
  $("scDone").addEventListener("click",()=>modal.classList.remove("on"))}
function impactHtml(){const gifted=mine.filter(b=>b.free).length,saved=mine.reduce((a,b)=>a+(b.m-b.p),0),kg=(mine.length*.4).toFixed(1);
  const bd=[["First Book Passed",mine.length>=1],["Book Hero: 3 books gifted",gifted>=3],["Set Passer: 5 or more books",mine.length>=5],["Notes Giver",mine.some(b=>b.notes)]];
  return `<div class="box"><h3>Your impact</h3><div class="imp"><div><b>${mine.length}</b>books passed on</div><div><b>₹${saved}</b>saved for juniors</div><div><b>${kg} kg</b>paper reused</div></div><div class="badges">${bd.map(([t,on])=>`<span class="badge ${on?"on":""}">${on?'<svg class="i"><use href="#i-check"/></svg>':""}${t}</span>`).join("")}</div><button class="btn wide" data-pass="gift" style="margin-top:12px">${heartSvg}Pass on more books</button></div>`}
let pnShown=false;try{pnShown=sessionStorage.getItem("bw-pn")==="1"}catch(e){}
function showPassNudge(){if(pnShown||!prefs||me().c==="1"||modal.classList.contains("on")||$("ob").classList.contains("on")||$("nudge").classList.contains("on")||$("snudge").classList.contains("on")||!hasSch()&&!snShown){if(!pnShown)setTimeout(showPassNudge,8000);return}
  pnShown=true;try{sessionStorage.setItem("bw-pn","1")}catch(e){}const s=hasSch()?schools[me().sc]:null;
  $("pnText").innerHTML=`<b>A junior needs your old books</b><div class="meta">${waiting()} juniors ${s?"at "+esc(s.n):"near you"} are looking for Class ${prevC()} books. Make their day!</div>`;$("pnudge").classList.add("on")}
setTimeout(showPassNudge,8000);
$("pnLater").addEventListener("click",()=>$("pnudge").classList.remove("on"));
const fem=new Set([1,3,5,7,8]);
function avatar(h){const c=schools[h.sc].col,skin=["#f1c27d","#e0ac69","#c68642","#f6d2a8","#d9a066"][h.id%5],hair=["#2b1d14","#3b2a1e","#1a1a1a","#4a2f1b"][h.id%4],f=fem.has(h.id);
  return `<div class="av pic" aria-hidden="true"><svg viewBox="0 0 48 48"><rect width="48" height="48" fill="${c}" fill-opacity=".16"/>${f?`<path d="M12 22c0-9 5-14 12-14s12 5 12 14v14H12z" fill="${hair}"/>`:""}<path d="M8 48c1-9 7-13 16-13s15 4 16 13z" fill="${c}"/><path d="M20 35l4 5 4-5" fill="#fff"/><rect x="21" y="28" width="6" height="7" fill="${skin}"/><circle cx="24" cy="21" r="9.5" fill="${skin}"/>${f?`<path d="M14.5 20c1-7 5-10 9.5-10s9 3 9.5 10c-3-3-7-5-11-5-3 0-6 2-8 5z" fill="${hair}"/>`:`<path d="M14.5 19c0-6 4-9.5 9.5-9.5s9.5 3 9.5 9.5c-2-3-5-4.5-9.5-4.5s-7.5 1.5-9.5 4.5z" fill="${hair}"/>`}<circle cx="20.5" cy="22" r="1.2" fill="#2b1d14"/><circle cx="27.5" cy="22" r="1.2" fill="#2b1d14"/><path d="M21 25.5q3 2.5 6 0" fill="none" stroke="#2b1d14" stroke-width="1.2" stroke-linecap="round"/></svg></div>`}
const patBg=c=>`url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><g fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity=".3"><path d="M8 10h18v22H8zM12 15h10"/><path d="M70 34l18-18 5 5-18 18-7 2z"/><path d="M18 92c0-10 4-16 10-16s10 6 10 16zM26 96h4"/><path d="M88 70l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z"/><circle cx="56" cy="56" r="9"/><path d="M47 56h18M56 47c4 4 4 14 0 18c-4-4-4-14 0-18"/><path d="M98 104h14M105 97v14"/></g></svg>')}")`;
const pMsg=["Dear students, before you buy new books, check if a senior already has them. When you finish a class, pass your books to your juniors. Every book we reuse saves paper, saves trees and saves money for a family.","Books are meant to be read again and again. I request every student to sell or gift last year's books to juniors instead of throwing them away. Small steps like this protect our environment.","A good student shares. Give your old books and notes to juniors, and help them study well. Let our school lead the city in reusing books and saving paper."];
function drawSchool(i){const sc=schools[i],el=$("s-school");if(!sc){location.hash="home";return}
  const bk=books.filter(b=>b.sc===i).sort((a,b)=>km(a)-km(b)),hp=helpers.filter(h=>h.sc===i),order=schools.map((x,j)=>j).sort((a,b)=>passed(b)-passed(a)),rank=order.indexOf(i)+1,mineSch=me().sc===i,d=(sc.lat!=null||prefs?.lat!=null)?hv(prefs?.lat!=null?{la:prefs.lat,lo:prefs.lon}:{la:areas[me().a].la,lo:areas[me().a].lo},schLL(sc)):distA(me().a,sc.a,i+3);
  el.innerHTML=`<a class="back" href="#home"><svg class="i"><use href="#i-back"/></svg>Home</a>
  <div class="sp-hero" style="background-color:${sc.col};background-image:${patBg(sc.col)}"><div><span class="sp-type">${sc.t==="Govt"?"Government school":"Private school"} · ${esc(sc.b)}</span><h1>${esc(sc.n)}</h1><p>${sc.real?esc(sc.addr||"Near you")+" · on OpenStreetMap":esc(areas[sc.a].n)+", Delhi NCR"} · ${kmTxt(d)} from you</p>${mineSch?`<span class="sp-type" style="background:#fff;color:${sc.col}">Your school</span>`:`<button class="btn" id="setSch" style="background:#fff;color:${sc.col}">Set as my school</button>`}</div><div class="sp-art">${schoolArt(sc)}</div></div>
  <div class="sp-stats"><div><b>${bk.filter(b=>!b.free).length}</b>books for sale</div><div><b>${bk.filter(b=>b.free).length}</b>free books</div><div><b>${hp.length}</b>seniors helping</div><div><b>#${rank}</b>in the book challenge</div></div>
  <div class="pr"><div class="pr-ic"><svg class="i"><use href="#i-school"/></svg></div><div><span class="tag">From the Principal's desk</span><blockquote>${esc(pMsg[i%3])}</blockquote><p class="note">Sample message. Schools can post their own message on Bukway.</p><div class="pass-b" style="margin-top:10px"><button class="btn" data-pass="sell">Sell my old books</button><button class="btn alt" data-pass="gift">${heartSvg}Gift to a junior</button></div></div></div>
  <div class="events" style="margin-top:6px">${eventsHtml(i)}</div>
  <div class="row-h"><h2>Books from ${esc(sc.n)}</h2></div>
  <div class="grid">${bk.map(card).join("")||`<div class="empty">No books listed yet. Be the first from this school!</div>`}</div>
  ${hp.length?`<div class="row-h" style="margin-top:24px"><h2>Seniors helping here</h2></div><div class="mgrid">${hp.map(hcard).join("")}</div>`:""}`;
  if($("setSch"))$("setSch").addEventListener("click",()=>{prefs={...(prefs||{a:sc.a}),sc:i,a:prefs?.a??sc.a};save("bw-prefs",prefs);toast(sc.n+" is now your school");route()})}
let snShown=false;try{snShown=sessionStorage.getItem("bw-sn")==="1"}catch(e){}
const popOpen=()=>["nudge","pnudge","snudge","anudge"].some(id=>$(id).classList.contains("on"))||modal.classList.contains("on")||$("ob").classList.contains("on");
function showSchNudge(){if(snShown||hasSch()||!prefs)return;if(popOpen()){setTimeout(showSchNudge,6000);return}snShown=true;try{sessionStorage.setItem("bw-sn","1")}catch(e){}$("snudge").classList.add("on")}
setTimeout(showSchNudge,9000);
$("snGo").addEventListener("click",()=>{$("snudge").classList.remove("on");openOb(prefs&&prefs.a!=null&&!prefs.skipA?2:1)});
$("snLater").addEventListener("click",()=>$("snudge").classList.remove("on"));
function drawHomeQF(){const u=me(),bd=hasSch()?schools[u.sc].b:"";
  $("homeQF").innerHTML=`<div class="sbc-h"><div><b>Shop by class</b><small>${bd?esc(bd)+" books from your area":"Tap a class to see books near you"}</small></div><a href="#buy" data-go="all">All books</a></div><div class="sbc">${classes.map(c=>{const n=books.filter(x=>x.c===c&&(!bd||x.b===bd)).length;return `<button data-sbc="${c}" class="${c===u.c?"mine":""}"><span><small>Class</small>${c}</span><i>${c===u.c?"Your class":n?n+(n===1?" book":" books"):"Soon"}</i></button>`}).join("")}</div>`;bindGo($("homeQF"));setTimeout(()=>{const sc=$("homeQF").querySelector(".sbc"),mi=sc&&sc.querySelector(".mine");if(mi)sc.scrollLeft=Math.max(0,mi.offsetLeft-sc.offsetLeft-90)},60)}
$("homeQF").addEventListener("click",e=>{const t=e.target.closest("[data-sbc]");if(!t)return;applyQF(t.dataset.sbc,hasSch()?schools[me().sc].b:"","all")});
document.addEventListener("click",e=>{const c=e.target.closest(".pclose");if(c)c.parentElement.classList.remove("on")});
function paintWCount(){if(typeof paintBell==="function")paintBell();document.querySelectorAll("[data-wcount]").forEach(e=>{e.textContent=wish.length;e.classList.toggle("hide",!wish.length)})}
function toggleWish(id,btn){const on=!wOn(id);wish=on?[id,...wish]:wish.filter(x=>x!==id);save("bw-wish",wish);
  document.querySelectorAll(`[data-wish="${id}"]`).forEach(b=>{b.classList.toggle("on",on);b.setAttribute("aria-pressed",on);const sp=b.querySelector("span");if(sp)sp.textContent=on?"Saved":"Save"});
  if(on){btn.classList.remove("pop");void btn.offsetWidth;btn.classList.add("pop")}
  paintWCount();toast(on?"Saved to your wishlist":"Removed from wishlist");if(location.hash==="#wishlist")drawWish()}
function drawWish(){const list=wish.map(byId).filter(Boolean);$("wishGrid").innerHTML=list.length?list.map(card).join(""):bagKid("No saved books yet. Tap the bookmark on any book to save it here.",`<a class="btn" href="#buy">Find books</a>`)}
const pdItems=()=>[["#profile","My profile","i-user"],["#orders","Track orders","i-truck",orders.length],["#wishlist","Wishlist","i-bookmark",wish.length],["#wanted","Wanted books","i-hand",myWants().length],["#sell","Sell or gift a book","i-plus"],["#helpers","Seniors helping free","i-heart"]];
function paintPD(){$("pDrop").innerHTML=`<div class="pd-hd">${user?`<div class="av">${esc(user.n[0].toUpperCase())}</div><div><b>${esc(user.n)}</b><small>+91 ${esc(user.ph)}</small></div>`:`<div class="av"><svg class="i"><use href="#i-user"/></svg></div><div><b>Hello!</b><small>Log in to buy and sell</small></div>`}</div>`+pdItems().map(([h,t,ic,n])=>`<a href="${h}" role="menuitem"><svg class="i"><use href="#${ic}"/></svg><span>${t}</span>${n?`<b class="nb">${n}</b>`:""}</a>`).join("")+`<button data-pd="loc" role="menuitem"><svg class="i"><use href="#i-pin"/></svg><span>Change location or school</span></button>`+(user?`<button data-pd="out" role="menuitem"><svg class="i"><use href="#i-out"/></svg><span>Log out</span></button>`:`<button data-pd="in" class="pd-login" role="menuitem"><svg class="i"><use href="#i-user"/></svg><span>Log in</span></button>`)}
function closePD(){$("pDrop").classList.remove("on");$("pBtn").setAttribute("aria-expanded","false")}
$("pBtn").addEventListener("click",e=>{e.stopPropagation();const on=!$("pDrop").classList.contains("on");if(on)paintPD();$("pDrop").classList.toggle("on",on);$("pBtn").setAttribute("aria-expanded",on)});
document.addEventListener("click",e=>{if(!e.target.closest(".pmenu"))closePD()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closePD()});
$("pDrop").addEventListener("click",e=>{const b=e.target.closest("[data-pd]");if(!b){if(e.target.closest("a"))closePD();return}closePD();const k=b.dataset.pd;
  if(k==="loc")openOb(locKnown()?2:1);if(k==="out"){user=null;save("bw-user",null);toast("Logged out");route()}if(k==="in")requireLogin(()=>{toast("Welcome, "+user.n.split(" ")[0]);route()},"Log in")});
function drawProfile(){const el=$("profBox"),u=me();
  const head=user?`<div class="prof"><div class="av">${esc(user.n[0].toUpperCase())}</div><div><h2 style="margin:0">${esc(user.n)}</h2><div class="meta">${user.role==="parent"?"Parent":"Class "+esc(user.c)+" student"} · +91 ${esc(user.ph)}</div></div></div>`:`<div class="prof"><div class="av"><svg class="i"><use href="#i-user"/></svg></div><div><h2 style="margin:0">Hello!</h2><div class="meta">Browse freely. Log in only to buy, sell or talk to a senior.</div></div><button class="btn" data-login style="margin-left:auto">Log in</button></div>`;
  const menu=`<div class="pmlist">${pdItems().slice(1).map(([h,t,ic,n])=>`<a href="${h}"><span class="pmi"><svg class="i"><use href="#${ic}"/></svg></span><span>${t}</span>${n?`<b class="nb">${n}</b>`:""}<svg class="i chv"><use href="#i-chr"/></svg></a>`).join("")}<button data-pm="loc"><span class="pmi"><svg class="i"><use href="#i-pin"/></svg></span><span>Change location or school<small>${locKnown()?esc(areas[u.a].n)+(hasSch()?" · "+esc(schools[u.sc].n):""):"Not set yet"}</small></span><svg class="i chv"><use href="#i-chr"/></svg></button><button data-pm="anim"><span class="pmi"><svg class="i"><use href="#i-layers"/></svg></span><span>Animations<small>${!reducedOS()||animOn()?"On":"Off (your phone\'s setting)"}</small></span><svg class="i chv"><use href="#i-chr"/></svg></button><button data-pm="theme"><span class="pmi"><svg class="i"><use href="#i-moon"/></svg></span><span>Dark mode<small>${isDark()?"On":"Off"}</small></span><svg class="i chv"><use href="#i-chr"/></svg></button></div>`;
  let rest="";
  if(user)rest=`<div class="box kv"><div><span>School</span><b>${hasSch()?esc(schools[u.sc].n):"Not picked"}</b></div><div><span>Area</span><b>${locKnown()?esc(areas[u.a].n):"Not set"}</b></div><div><span>Class</span><b>${esc(u.c)}</b></div>${user.u18?`<div><span>Parent's number</span><b>+91 ${esc(user.par)}</b></div>`:""}</div>
  ${impactHtml()}<div class="box"><h3>My listings</h3>${mine.length?mine.map(b=>`<div class="mine">${cover(b)}<div><a href="#book-${b.id}"><b>${esc(b.pub)} ${esc(b.t)}</b></a><div class="meta">${b.free?"Free":"₹"+b.p} · Class ${esc(b.c)}</div></div><button data-del="${b.id}">Remove</button></div>`).join(""):`<p class="note">No listings yet. <a href="#sell">Sell a book</a></p>`}</div>
  <button class="btn alt wide" id="logout"><svg class="i"><use href="#i-out"/></svg>Log out</button>`;
  el.innerHTML=head+menu+inviteHtml()+rest;bindInvite(el);
  el.querySelectorAll("[data-pm]").forEach(b=>b.addEventListener("click",()=>{if(b.dataset.pm==="loc")openOb(locKnown()?2:1);else if(b.dataset.pm==="anim"){if(!reducedOS()){toast("Animations are already on");return}setAnim(!animOn());toast(animOn()?"Animations on":"Animations off");if(animOn())playMascot();drawProfile()}else{$("themeBtn").click();drawProfile()}}));
  if($("logout"))$("logout").addEventListener("click",()=>{user=null;save("bw-user",null);toast("Logged out");route()})}
addEventListener("scroll",()=>document.querySelector("header").classList.toggle("scrolled",scrollY>8),{passive:true});
setTimeout(()=>{const s=$("splash");if(s){s.classList.add("out");setTimeout(()=>s.remove(),500)}},900);
function playMascot(){const l=$("logo");if(!l||reducedOS()&&!animOn())return;l.classList.remove("mplay");void l.offsetWidth;l.classList.add("mplay");setTimeout(()=>l.classList.remove("mplay"),5600)}
{let mp=false;try{mp=sessionStorage.getItem("bw-mp")==="1"}catch(e){}if(!mp){setTimeout(playMascot,1500);try{sessionStorage.setItem("bw-mp","1")}catch(e){}}}
$("logo").addEventListener("mouseenter",()=>{if(!$("logo").classList.contains("mplay"))playMascot()});
function kid(o){const s=o.shirt||"var(--y)",sk=o.skin||"#f6c99a",hr=o.hair||"#2b1d14",f=o.girl;
  const arms=o.arms==="give"?`<path d="M40 56 L58 62" stroke="${sk}" stroke-width="7" stroke-linecap="round"/><path d="M20 56 L14 74" stroke="${sk}" stroke-width="7" stroke-linecap="round"/>`
   :o.arms==="reach"?`<path d="M20 56 L2 60" stroke="${sk}" stroke-width="6" stroke-linecap="round"/><path d="M40 56 L46 74" stroke="${sk}" stroke-width="6" stroke-linecap="round"/>`
   :o.arms==="hold"?`<path d="M18 56 L14 70 L24 72" fill="none" stroke="${sk}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M42 56 L46 70 L36 72" fill="none" stroke="${sk}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`
   :o.arms==="wave"?`<g class="k-wave"><path d="M40 54 L54 36" stroke="${sk}" stroke-width="6" stroke-linecap="round"/><circle cx="55" cy="34" r="4" fill="${sk}"/></g><path d="M20 56 L16 74" stroke="${sk}" stroke-width="6" stroke-linecap="round"/>`
   :`<path d="M20 56 L16 74" stroke="${sk}" stroke-width="6" stroke-linecap="round"/><path d="M40 56 L44 74" stroke="${sk}" stroke-width="6" stroke-linecap="round"/>`;
  return `<g class="kid">${o.bag?`<rect x="5" y="44" width="17" height="30" rx="6" fill="#2f3a56"/><rect x="8" y="50" width="11" height="8" rx="2" fill="#3e4a6b"/>`:""}${f?`<circle cx="44" cy="20" r="7" fill="${hr}"/>`:""}<rect class="kl" x="21" y="80" width="8" height="28" rx="4" fill="#2f3a56"/><rect class="kr" x="31" y="80" width="8" height="28" rx="4" fill="#2f3a56"/><ellipse cx="25" cy="108" rx="6" ry="3" fill="#222"/><ellipse cx="35" cy="108" rx="6" ry="3" fill="#222"/><path d="M15 84 C15 58 21 48 30 48 C39 48 45 58 45 84 Z" fill="${s}"/><path d="M26 48 L30 56 L34 48" fill="#fff" opacity=".8"/>${arms}<circle cx="30" cy="28" r="16" fill="${sk}"/>${f?`<path d="M14 27c0-11 7-17 16-17s16 6 16 17c-3-6-9-9-16-9s-13 3-16 9z" fill="${hr}"/>`:`<path d="M14 26c0-11 7-17 16-17s16 6 16 17c-5-5-10-7-16-7s-11 2-16 7z" fill="${hr}"/>`}<g class="k-eyes"><circle cx="25" cy="29" r="1.9" fill="#2b1d14"/><circle cx="35" cy="29" r="1.9" fill="#2b1d14"/></g><circle cx="21" cy="34" r="2.4" fill="#ff8a8a" opacity=".55"/><circle cx="39" cy="34" r="2.4" fill="#ff8a8a" opacity=".55"/><path d="M26 35 q4 4 8 0" fill="none" stroke="#2b1d14" stroke-width="1.6" stroke-linecap="round"/></g>`}
const bookG=(c,w=26,h=18)=>`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="2" fill="${c}"/><rect x="-0.8" y="${-h/2}" width="1.6" height="${h}" fill="#fff" opacity=".7"/><path d="M${-w/2+3} ${-h/2+5}h${w/2-6}M${-w/2+3} ${-h/2+9}h${w/2-6}M3 ${-h/2+5}h${w/2-6}M3 ${-h/2+9}h${w/2-6}" stroke="#fff" stroke-width="1.2" opacity=".8"/>`;
const heartP='<path d="M0 8s-9-5.5-9-11.5a4.5 4.5 0 0 1 9-1.2 4.5 4.5 0 0 1 9 1.2C9 2.5 0 8 0 8z" fill="#e0245e"/>';
const cloud=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="cloud"><ellipse cx="0" cy="0" rx="26" ry="11" fill="var(--card)"/><ellipse cx="14" cy="-7" rx="15" ry="11" fill="var(--card)"/><ellipse cx="-12" cy="-4" rx="11" ry="8" fill="var(--card)"/></g></g>`;
function ecoScene(){const reused=12480,kg=Math.round(reused*.4),trees=Math.round(kg/59);
  return `<div class="eco-in"><div class="eco-txt"><span class="tag gift">${heartSvg} Good for you, good for the planet</span><h2>One book, two happy students</h2><p>When a senior passes a book on, the junior saves money, the senior earns or helps, and no new paper is cut.</p>
  <div class="eco-stats"><div><b data-count="${reused}">${reused.toLocaleString("en-IN")}</b><span>books reused in Delhi NCR</span></div><div><b data-count="${kg}" data-suf=" kg">${kg.toLocaleString("en-IN")} kg</b><span>paper saved</span></div><div><b data-count="${trees}">${trees.toLocaleString("en-IN")}</b><span>trees saved</span></div></div><p class="note" style="margin-top:8px">Sample numbers. About 0.4 kg of paper per book.</p>
  <div class="pass-b" style="margin-top:12px"><button class="btn" data-pass="sell">Pass on my books</button><a class="btn alt" href="#buy" data-go="all">Buy used books</a></div></div>
  <svg class="eco-svg" viewBox="24 18 476 214" role="img" aria-label="A senior with a school bag hands a book to a junior, a heart appears and a small plant grows">
   <circle cx="455" cy="48" r="26" fill="var(--y)" opacity=".35"/>${cloud(110,44,1)}${cloud(330,30,.8)}
   <path d="M0 206 H520" stroke="var(--line)" stroke-width="3"/>
   <g transform="translate(40 120)"><g class="tree"><rect x="16" y="40" width="9" height="46" rx="3" fill="#8b5e3c"/><circle cx="20" cy="30" r="24" fill="#5fbf73"/><circle cx="4" cy="44" r="15" fill="#4caf63"/><circle cx="36" cy="44" r="15" fill="#4caf63"/></g></g>
   <g transform="translate(130 98)"><g class="kid-s">${kid({arms:"give",bag:1})}</g></g>
   <g transform="translate(330 124) scale(.75)"><g class="kid-j">${kid({arms:"reach",shirt:"#4f8ef7",girl:1,hair:"#3b2a1e",skin:"#e8b48a"})}</g></g>
   <g transform="translate(196 157)"><g class="hb">${bookG("#e4572e")}</g></g>
   <g transform="translate(355 112)"><g class="hh">${heartP}</g></g>
   <g transform="translate(262 206)"><g class="sprout"><path d="M0 0 V-22" stroke="#4caf63" stroke-width="3" stroke-linecap="round"/><path d="M0 -14 C-12 -16 -14 -26 -14 -26 C-4 -26 0 -20 0 -14Z" fill="#5fbf73"/><path d="M0 -18 C12 -20 14 -30 14 -30 C4 -30 0 -24 0 -18Z" fill="#5fbf73"/></g></g>
   <g transform="translate(72 148)"><g class="leaf"><path d="M0 0 C-6 -4 -6 -12 0 -16 C6 -12 6 -4 0 0Z" fill="#5fbf73"/></g></g>
  </svg></div>`}
function carryScene(){return `<svg class="carry-svg" viewBox="0 0 360 170" role="img" aria-label="A student walks along carrying a stack of books to pass on">
  ${cloud(60,34,.7)}${cloud(250,24,.6)}<path d="M0 156 H360" stroke="var(--line)" stroke-width="3"/>
  <g class="road"><path d="M0 164 H18 M40 164 H58 M80 164 H98 M120 164 H138 M160 164 H178 M200 164 H218 M240 164 H258 M280 164 H298 M320 164 H338 M360 164 H378 M400 164 H418" stroke="var(--line)" stroke-width="3" stroke-linecap="round"/></g>
  <g class="bush"><g transform="translate(330 138)"><circle r="12" fill="#5fbf73"/><circle cx="12" cy="4" r="9" fill="#4caf63"/></g></g>
  <g transform="translate(150 48)"><g class="walker">${kid({arms:"hold",bag:1})}<g class="stack"><g transform="translate(30 70)">${bookG("#4f8ef7",30,9)}</g><g transform="translate(30 61)">${bookG("#2bb3a3",28,9)}</g><g transform="translate(30 52)">${bookG("#ff7a59",26,9)}</g></g></g></g>
  <g transform="translate(205 40)"><g class="hh2">${heartP}</g></g></svg>`}
function bagKid(msg,cta){return `<div class="empty bagkid"><svg viewBox="0 0 120 130" width="120" height="130" aria-hidden="true"><ellipse cx="60" cy="124" rx="34" ry="4" fill="#000" opacity=".08"/><g transform="translate(30 12)">${kid({arms:"wave",bag:1})}</g><g transform="translate(22 66)"><rect x="-2" y="-8" width="6" height="12" fill="#ff7a59"/><rect x="5" y="-11" width="6" height="15" fill="#4f8ef7"/></g></svg><p>${msg}</p>${cta||""}</div>`}
function animateCounts(root){const els=root.querySelectorAll("[data-count]");if(!els.length)return;if(!window.requestAnimationFrame){els.forEach(el=>el.textContent=(+el.dataset.count).toLocaleString("en-IN")+(el.dataset.suf||""));return}
  const run=()=>els.forEach(el=>{const to=+el.dataset.count,suf=el.dataset.suf||"",t0=performance.now();const step=t=>{const p=Math.min(1,(t-t0)/1400),e=1-Math.pow(1-p,3);el.textContent=Math.round(to*e).toLocaleString("en-IN")+suf;if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)});
  if(!window.IntersectionObserver){run();return}const io=new IntersectionObserver(es=>{if(es.some(x=>x.isIntersecting)){io.disconnect();run()}},{threshold:.3});io.observe(root)}
function walkLoad(){const dash=Array.from({length:9},(_,i)=>`M${i*28-28} 117 H${i*28-14}`).join(" ");
  return `<div class="walkload" aria-hidden="true"><svg viewBox="0 0 90 122"><ellipse cx="45" cy="114" rx="22" ry="3" fill="#000" opacity=".08"/><g class="wl-road"><path d="${dash}" stroke="var(--line)" stroke-width="3" stroke-linecap="round"/></g><g transform="translate(14 4)"><g class="walker">${kid({bag:1})}<g class="totebag"><path d="M40 84 L44 74 L48 84" fill="none" stroke="#7a4b2a" stroke-width="2" stroke-linejoin="round"/><rect x="38" y="78" width="5" height="12" rx="1" fill="#4f8ef7"/><rect x="43.5" y="75" width="5" height="15" rx="1" fill="#ff7a59"/><rect x="49" y="79" width="5" height="11" rx="1" fill="#2bb3a3"/><path d="M35 84 H57 L55 102 H37 Z" fill="#f5b82e"/><path d="M41 90 H51" stroke="#fff" stroke-width="2" opacity=".6"/></g></g></g><g transform="translate(70 16)"><g class="wl-heart"><path d="M0 6s-7-4-7-9a3.5 3.5 0 0 1 7-1 3.5 3.5 0 0 1 7 1c0 5-7 9-7 9z" fill="#e0245e"/></g></g></svg></div>`}
document.querySelectorAll(".busy-in .bookload,.splash .bookload").forEach(el=>el.outerHTML=walkLoad());
$("carryScene").innerHTML=carryScene();
const reducedOS=()=>!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);
const animOn=()=>document.documentElement.classList.contains("anim-on");
const setAnim=on=>{document.documentElement.classList.toggle("anim-on",on);save("bw-anim",on?"on":"off")};
if(load("bw-anim",null)==="on")document.documentElement.classList.add("anim-on");
setTimeout(()=>{let shown=false;try{shown=sessionStorage.getItem("bw-an")==="1"}catch(e){}if(!reducedOS()||load("bw-anim",null)||shown)return;try{sessionStorage.setItem("bw-an","1")}catch(e){}$("anudge").classList.add("on")},2500);
$("anOn").addEventListener("click",()=>{setAnim(true);$("anudge").classList.remove("on");toast("Animations on");setTimeout(playMascot,400);route()});
$("anOff").addEventListener("click",()=>{save("bw-anim","off");$("anudge").classList.remove("on")});
{const ex=["RD Sharma Class 10","NCERT Science","Class 9 notes","HC Verma","UP Board Ganit","Free books near me","Full set Class 10"];
  document.querySelectorAll(".searchbox").forEach(box=>{const inp=box.querySelector("input"),clr=box.querySelector(".sclr"),lab=box.querySelector("label");
    const upd=()=>lab.classList.toggle("has",!!inp.value);inp.addEventListener("input",upd);upd();
    clr.addEventListener("mousedown",e=>e.preventDefault());clr.addEventListener("click",()=>{inp.value="";upd();if(inp.id==="q"){$("q").value="";drawBuy()}inp.focus();inp.dispatchEvent(new Event("input"))});
    let wi=0,ci=0,del=false,t=null;const base="Search ";
    const tick=()=>{if(document.activeElement===inp||inp.value){inp.placeholder="Search class, board or book name";t=setTimeout(tick,1200);return}
      const w=ex[wi];if(!del){ci++;inp.placeholder=base+"“"+w.slice(0,ci)+"”";if(ci>=w.length){del=true;t=setTimeout(tick,1600);return}}else{ci--;inp.placeholder=base+"“"+w.slice(0,ci)+"”";if(ci<=0){del=false;wi=(wi+1)%ex.length}}
      t=setTimeout(tick,del?35:85)};
    if(!(reducedOS()&&!animOn()))t=setTimeout(tick,800+Math.random()*600)})}
document.addEventListener("keydown",e=>{if(e.key!=="/"||e.ctrlKey||e.metaKey||e.altKey)return;const a=document.activeElement;if(a&&(a.tagName==="INPUT"||a.tagName==="TEXTAREA"||a.tagName==="SELECT"||a.isContentEditable))return;
  const box=document.querySelector(".screen.on .searchbox input");if(box){e.preventDefault();box.focus();box.scrollIntoView({block:"center",behavior:"smooth"})}});
let mqf={};
function qfmHtml(){const st=mqf.c===undefined?1:mqf.b===undefined?2:3,u=me(),sb=hasSch()?schools[u.sc].b:"";
  const steps=["Class","Board","What you need"].map((t,i)=>`<div class="qfm-st ${i+1<st?"done":i+1===st?"on":""}"><i>${i+1<st?'<svg class="i"><use href="#i-check"/></svg>':i+1}</i><span>${t}</span></div>`).join('<span class="qfm-ln"></span>');
  let body="";
  if(st===1)body=`<h3>Which class are you looking for?</h3><div class="qfm-cls">${classes.map(c=>`<button data-mc="${c}" class="${c===u.c&&prefs?.cSet?"mine":""}"><small>Class</small>${c}${c===u.c&&prefs?.cSet?"<em>Yours</em>":""}</button>`).join("")}</div>`;
  else if(st===2)body=`<h3>Class ${esc(mqf.c)} · Which board?</h3><div class="qfm-brd">${boards.map((b,i)=>{const [ab]=bInfo[b]||[b.slice(0,3)];return `<button data-mb="${esc(b)}" class="${b===sb?"mine":""}" style="--bc:${pal[i%pal.length]}"><span class="bbadge">${esc(ab)}</span><b>${esc(b)}</b>${b===sb?"<em>Your school</em>":""}</button>`}).join("")}<button data-mb="" class="any"><span class="bbadge" style="background:var(--ink)">All</span><b>Any board</b></button></div>`;
  else body=`${mqf.auto?`<p class="qauto"><svg class="i"><use href="#i-check"/></svg><span>Showing <b>Class ${esc(mqf.c)}${mqf.b?" · "+esc(mqf.b):""}</b> from your profile</span><button class="qchg" data-mchange>Change</button></p>`:`<h3>Class ${esc(mqf.c)}${mqf.b?" · "+esc(mqf.b):""} · What do you need?</h3>`}<div class="qfm-need">${needs.map(([k,t,ic])=>{const n=qfCount(mqf,k);return `<button data-mn="${k}"><span class="qni"><svg class="i"><use href="#${ic}"/></svg></span><b>${t}</b><small>${n} found</small></button>`}).join("")}</div>`;
  return `<div class="qfm"><div class="qfm-hd"><span class="qfi big"><svg class="i"><use href="#i-sliders"/></svg></span><div><h2 id="mTitle">Quick finder</h2><p>Find your books in 3 taps</p></div></div><div class="qfm-steps">${steps}</div><div class="qfm-body" key="${st}">${body}</div>${st>1&&!mqf.auto?`<button class="qback" data-mback>Back</button>`:""}</div>`}
function paintQFM(){const s=$("sheet");s.innerHTML=`<button class="x" aria-label="Close">×</button>`+qfmHtml();s.classList.add("qfsheet")}
function openQFModal(){mqf=initQF();modal.classList.add("on");paintQFM();
  const s=$("sheet");if(!s.dataset.qfb){s.dataset.qfb=1;s.addEventListener("click",e=>{if(!s.classList.contains("qfsheet"))return;const t=e.target.closest("button");if(!t)return;
    if(t.dataset.mc!==undefined){mqf={c:t.dataset.mc};paintQFM();return}
    if(t.dataset.mb!==undefined){mqf.b=t.dataset.mb;paintQFM();return}
    if(t.hasAttribute("data-mchange")){mqf={};paintQFM();return}
    if(t.hasAttribute("data-mback")){if(mqf.b!==undefined)delete mqf.b;else delete mqf.c;paintQFM();return}
    if(t.dataset.mn){const c=mqf.c,b=mqf.b,k=t.dataset.mn;modal.classList.remove("on");s.classList.remove("qfsheet");applyQF(c,b,k)}})}}

/* ---------- wanted board, alerts, invites, ask a senior ---------- */
const sampleWants=[
{id:-1,t:"HC Verma Concepts of Physics Vol 2",c:"11",b:"CBSE",a:0,who:"Class 10 student",days:2,max:300},
{id:-2,t:"ML Aggarwal Mathematics",c:"9",b:"ICSE",a:3,who:"Class 8 student",days:1,max:0},
{id:-3,t:"NCERT Biology",c:"12",b:"CBSE",a:5,who:"Class 11 student",days:0,max:120},
{id:-4,t:"Ganit Kaksha 9",c:"9",b:"UP Board",a:2,who:"Parent",days:3,max:0,free:1},
{id:-5,t:"Arihant All in One Science",c:"10",b:"CBSE",a:1,who:"Class 9 student",days:4,max:250},
{id:-6,t:"Mathematics RD Sharma",c:"10",b:"CBSE",a:0,who:"Class 9 student",days:0,max:350},
{id:-7,t:"Lakhmir Singh Chemistry",c:"9",b:"CBSE",a:7,who:"Class 8 student",days:5,max:200}];
let userWants=load("bw-wanted",[]),alerts=load("bw-alerts",[]),wtTab="near";
const myWants=()=>userWants;
const wantKm=w=>{if(prefs&&prefs.lat!=null&&!prefs.guest){const B=areas[w.a]||areas[0];return hv({la:prefs.lat,lo:prefs.lon},{la:B.la,lo:B.lo})+(Math.abs(w.id)%5)/10}return distA(me().a,w.a,Math.abs(w.id))};
const wantMatches=w=>books.filter(b=>!b.mine&&smartMatch(b,normQ(w.t))&&b.c===w.c&&(!w.free||b.free)&&(!w.max||b.free||b.p<=w.max));
const ago=d=>d<=0?"today":d===1?"yesterday":d+" days ago";
const siteLink=()=>String(location.href).split("#")[0];
const waLink=m=>`https://wa.me/?text=${encodeURIComponent(m)}`;
const inviteCode=()=>user?((String(user.n).replace(/[^A-Za-z]/g,"").toUpperCase().slice(0,6)||"BUKWAY")+(hashS(String(user.ph))%90+10)):"";
const credit=()=>+load("bw-credit",0)||0;
const setCredit=n=>{save("bw-credit",Math.max(0,n))};
const askMsg=c=>`Hi Bhaiya/Didi! 🙏 Do you still have your Class ${c} books? Please list them on Bukway so juniors like me can get them at half price. It takes 1 minute: ${siteLink()}${user?` (use my code ${inviteCode()} and we both get free delivery)`:""}`;
const inviteMsg=()=>`Hey! I'm using Bukway to buy and sell school books from seniors near us 📚 Use my code ${inviteCode()} when you join and we both get free delivery: ${siteLink()}`;
function wantCard(w,mine){const n=wantMatches(w).length,d=wantKm(w);
  return `<div class="wcard${mine?" mine":""}"><div class="wtop"><span class="wic"><svg class="i"><use href="#i-hand"/></svg></span><div><b>${esc(w.t)}</b><div class="meta">Class ${esc(w.c)} · ${esc(w.b)} · ${mine?"your request":kmTxt(d)+" away"} · ${ago(w.days||0)}</div></div></div>
  <div class="tags">${w.max?`<span class="tag">Up to ₹${w.max}</span>`:""}${w.free?'<span class="tag gift">Free only</span>':""}${mine?"":`<span class="tag">${esc(w.who||"Student")}</span>`}${n?`<span class="tag k">${n} available now</span>`:""}</div>
  <div class="wact">${mine?(n?`<button class="btn" data-wsee="${w.id}">See ${n} available</button>`:`<span class="wwait"><svg class="i"><use href="#i-bell"/></svg>We'll alert you when it's listed</span>`)+`<button class="chip" data-wdel="${w.id}">Remove</button>`:`<button class="btn" data-have="${w.id}"><svg class="i"><use href="#i-hand"/></svg>I have this book</button>`}<a class="btn alt wa" href="${waLink(askMsg(w.c))}" target="_blank" rel="noopener"><svg class="i"><use href="#i-wa"/></svg>Ask a senior</a></div></div>`}
function drawWanted(){const g=$("wantGrid");$("wtNear").setAttribute("aria-pressed",wtTab==="near");$("wtMine").setAttribute("aria-pressed",wtTab==="mine");
  if(wtTab==="mine"){g.innerHTML=userWants.length?userWants.map(w=>wantCard(w,1)).join(""):bagKid("You haven't asked for any books yet.",`<button class="btn" data-wantnew="">Post a request</button>`);return}
  const list=sampleWants.slice().sort((a,b)=>(b.c===me().c)-(a.c===me().c)||wantKm(a)-wantKm(b));
  g.innerHTML=(userWants.length?`<div class="wnote"><svg class="i"><use href="#i-bell"/></svg><span>You have ${userWants.length} request${userWants.length>1?"s":""}. <a href="#wanted" id="toMine">See my requests</a></span></div>`:"")+list.map(w=>wantCard(w,0)).join("")+`<p class="note" style="grid-column:1/-1">Sample requests to show how the Wanted board works.</p>`;
  if($("toMine"))$("toMine").addEventListener("click",e=>{e.preventDefault();wtTab="mine";drawWanted()})}
$("wtNear").addEventListener("click",()=>{wtTab="near";drawWanted()});$("wtMine").addEventListener("click",()=>{wtTab="mine";drawWanted()});
$("wantPost").addEventListener("click",()=>openWantForm(""));
$("wantGrid").addEventListener("click",e=>{const s=e.target.closest("[data-wsee]");if(s){const w=userWants.find(x=>x.id==s.dataset.wsee);if(w){clearF();$("q").value=w.t;$("fClass").value=w.c;$("fDist").value="9999";goBuy()}return}
  const dl=e.target.closest("[data-wdel]");if(dl){userWants=userWants.filter(x=>x.id!=dl.dataset.wdel);save("bw-wanted",userWants);toast("Request removed");drawWanted()}});
function openWantForm(pre){requireLogin(()=>{const titles=[...new Set(books.map(b=>(b.pub&&!/books|set|topper|senior/i.test(b.pub)?b.pub+" ":"")+b.t))].slice(0,40);
  openM(`<h2 id="mTitle">Post a wanted request</h2><p class="note" style="margin-bottom:12px">Tell seniors near you which book you need. We'll alert you as soon as someone lists it.</p>
  <form id="wantF" class="wform"><div class="full"><label class="f" for="wT">Book name</label><input type="text" id="wT" list="wTL" required minlength="3" placeholder="HC Verma Concepts of Physics Vol 1" value="${esc(pre)}"><datalist id="wTL">${titles.map(t=>`<option value="${esc(t)}">`).join("")}</datalist></div>
  <div><label class="f" for="wC">Class</label><select id="wC">${opt(classes)}</select></div><div><label class="f" for="wB">Board</label><select id="wB">${opt(boards)}</select></div>
  <div class="full"><label class="f" for="wM">Most you'd pay ₹ (optional)</label><input type="number" id="wM" min="0" placeholder="300"></div>
  <label class="switch full"><input type="checkbox" id="wF"> Free books only</label>
  <div class="msg full" id="wErr"></div><button class="btn full">Post request</button></form>`);
  $("wC").value=me().c;$("wB").value=hasSch()?schools[me().sc].b:"CBSE";
  $("wantF").addEventListener("submit",e=>{e.preventDefault();const t=$("wT").value.trim();if(t.length<3){$("wErr").textContent="Type the book name.";$("wErr").classList.add("on");return}
    const w={id:Date.now(),t,c:$("wC").value,b:$("wB").value,max:+$("wM").value||0,free:$("wF").checked?1:0,a:me().a,days:0,who:"You"};
    if(gateFn("want","Posting your request…",800,()=>$("wantF").requestSubmit?$("wantF").requestSubmit():$("wantF").dispatchEvent(new Event("submit",{cancelable:true}))))return;
    userWants.unshift(w);save("bw-wanted",userWants);const m=wantMatches(w);
    if(m.length)pushAlert({t:`Good news! ${m.length} cop${m.length>1?"ies":"y"} of "${t}" already available`,sub:`Class ${w.c} · closest ${kmTxt(Math.min(...m.map(km)))} away`,book:m.sort((a,b)=>km(a)-km(b))[0].id});
    openM(`<div class="ty"><div class="bigheart" style="filter:none"><svg class="i" style="fill:none;color:var(--y)"><use href="#i-bell"/></svg></div><h2 id="mTitle">${m.length?"It's already here!":"Request posted!"}</h2><p>${m.length?`${m.length} cop${m.length>1?"ies":"y"} of <b>${esc(t)}</b> ${m.length>1?"are":"is"} available near you.`:`We'll alert you on the bell at the top as soon as a senior lists <b>${esc(t)}</b>.`}</p>
    <div class="pass-b" style="justify-content:center;margin-top:10px">${m.length?`<button class="btn" data-wsee2="${w.id}">See ${m.length>1?"them":"it"}</button>`:""}<a class="btn ${m.length?"alt":""} wa" href="${waLink(askMsg(w.c))}" target="_blank" rel="noopener"><svg class="i"><use href="#i-wa"/></svg>Ask a senior on WhatsApp</a></div><button class="skip2" id="wDone">Done</button></div>`);
    $("wDone").addEventListener("click",()=>{modal.classList.remove("on");wtTab="mine";location.hash==="#wanted"?drawWanted():location.hash="wanted"});
    const s2=sheet.querySelector("[data-wsee2]");if(s2)s2.addEventListener("click",()=>{modal.classList.remove("on");clearF();$("q").value=w.t;$("fClass").value=w.c;$("fDist").value="9999";goBuy()})})},"Log in to post a request")}
function haveIt(id){const w=sampleWants.find(x=>x.id===id)||userWants.find(x=>x.id===id);if(!w)return;location.hash="sell";
  setTimeout(()=>{$("sTitle").value=w.t;$("sClass").value=w.c;$("sBoard").value=w.b;sellPrev();toast("Add the details and list it. The junior gets alerted.");$("sTitle").focus()},120)}
function checkWanted(nb){if(!nb||!nb.length)return;let helped=0;
  sampleWants.forEach(w=>{if(nb.some(b=>smartMatch(b,normQ(w.t))&&b.c===w.c))helped++});
  userWants.forEach(w=>{const m=nb.filter(b=>smartMatch(b,normQ(w.t))&&b.c===w.c);if(m.length)pushAlert({t:`"${w.t}" was just listed`,sub:`Class ${w.c} · ${kmTxt(km(m[0]))} away`,book:m[0].id})});
  if(helped)setTimeout(()=>toast(`Your book matches ${helped} junior${helped>1?"s'":"'s"} request${helped>1?"s":""}. They've been alerted!`),1400)}
function pushAlert(a){alerts.unshift({id:Date.now()+Math.random(),time:Date.now(),read:0,...a});alerts=alerts.slice(0,30);save("bw-alerts",alerts);paintBell();toast(a.t)}
function paintBell(){const n=alerts.filter(a=>!a.read).length,e=$("bellN");if(!e)return;e.textContent=n;e.classList.toggle("hide",!n);$("bellBtn").classList.toggle("ring",!!n)}
const tAgo=t=>{const m=Math.round((Date.now()-t)/60000);return m<1?"just now":m<60?m+" min ago":m<1440?Math.round(m/60)+" h ago":Math.round(m/1440)+" days ago"};
$("bellBtn").addEventListener("click",()=>{openM(`<h2 id="mTitle">Alerts</h2><p class="note" style="margin-bottom:12px">When a book you asked for is listed, it shows up here.</p>${alerts.length?`<div class="alist">${alerts.map(a=>`<button class="aitem${a.read?"":" new"}" ${a.book?`data-abook="${a.book}"`:""}><span class="wic"><svg class="i"><use href="#i-bell"/></svg></span><span><b>${esc(a.t)}</b><small>${esc(a.sub||"")} · ${tAgo(a.time)}</small></span><svg class="i chv"><use href="#i-chr"/></svg></button>`).join("")}</div>`:bagKid("No alerts yet. Post a wanted request and we'll tell you when it's listed.",`<button class="btn" data-wantnew="">Post a request</button>`)}`);
  alerts.forEach(a=>a.read=1);save("bw-alerts",alerts);paintBell();
  sheet.querySelectorAll("[data-abook]").forEach(b=>b.addEventListener("click",()=>{modal.classList.remove("on");location.hash="book-"+b.dataset.abook}))});
function inviteHtml(){if(!user)return `<div class="inv"><div class="inv-ic"><svg class="i"><use href="#i-gift2"/></svg></div><div class="inv-t"><b>Invite friends, both get free delivery</b><p>Log in to get your invite code.</p></div><button class="btn" data-login>Log in</button></div>`;
  const used=load("bw-invused",null),cr=credit();
  return `<div class="inv"><div class="inv-ic"><svg class="i"><use href="#i-gift2"/></svg></div><div class="inv-t"><b>Invite friends, both get free delivery</b><p>Share your code. When a friend joins with it, you both get one free doorstep delivery.</p>
  <div class="code"><span id="invCode">${esc(inviteCode())}</span><button class="chip" id="invCopy">Copy</button></div>
  <div class="pass-b"><a class="btn wa" href="${waLink(inviteMsg())}" target="_blank" rel="noopener"><svg class="i"><use href="#i-wa"/></svg>Share on WhatsApp</a></div>
  <p class="note" id="invMsg" style="margin-top:6px">${cr?`You have <b>${cr} free deliver${cr>1?"ies":"y"}</b> ready to use.`:"No free deliveries yet."} Friends joined: 0 (demo)</p>
  ${used?"":`<div class="code2"><input type="text" id="invIn" placeholder="Have a friend's code?" maxlength="10" autocapitalize="characters" aria-label="Friend's invite code"><button class="btn alt" id="invApply">Apply</button></div>`}</div></div>`}
function bindInvite(el){const c=el.querySelector("#invCopy");if(c)c.addEventListener("click",()=>{const t=inviteMsg();try{navigator.clipboard.writeText(t).then(()=>toast("Invite message copied"),()=>{$("invMsg").textContent=t})}catch(e){$("invMsg").textContent=t}});
  const a=el.querySelector("#invApply");if(a)a.addEventListener("click",()=>{applyInvite(($("invIn").value||"").trim().toUpperCase());drawProfile()})}
function applyInvite(code){if(!/^[A-Z]{2,8}\d{2}$/.test(code)){toast("That invite code doesn't look right");return}
  if(code===inviteCode()){toast("That's your own code. Share it with friends!");return}
  if(load("bw-invused",null)){toast("You've already used an invite code");return}
  save("bw-invused",code);setCredit(credit()+1);toast("Invite applied! Your next delivery is free")}
function askRowHtml(){const c=me().c;return `<div class="askc"><span class="wic"><svg class="i"><use href="#i-wa"/></svg></span><div><b>Need Class ${esc(c)} books?</b><p>Ask your seniors on WhatsApp to list them on Bukway.</p></div><a class="btn wa" href="${waLink(askMsg(c))}" target="_blank" rel="noopener">Ask a senior</a></div>
  <div class="askc"><span class="wic"><svg class="i"><use href="#i-gift2"/></svg></span><div><b>Invite friends, both get free delivery</b><p>${user?`Your code: <b>${esc(inviteCode())}</b>`:"Log in to get your invite code."}</p></div>${user?`<a class="btn alt wa" href="${waLink(inviteMsg())}" target="_blank" rel="noopener">Invite</a>`:`<button class="btn alt" data-login>Get my code</button>`}</div>
  <div class="askc"><span class="wic"><svg class="i"><use href="#i-hand"/></svg></span><div><b>Can't find a book?</b><p>Post a wanted request and get alerted when it's listed.</p></div><a class="btn alt" href="#wanted">Wanted board</a></div>`}
function renderSellWants(){let box=$("sellWants");if(!box){box=document.createElement("div");box.id="sellWants";box.className="swants";$("sellIntro").after(box)}
  const list=sampleWants.slice().sort((a,b)=>wantKm(a)-wantKm(b)).slice(0,4);
  box.innerHTML=`<b><svg class="i"><use href="#i-hand"/></svg>Juniors near you want</b><div class="swl">${list.map(w=>`<button data-have="${w.id}"><span>${esc(w.t)}</span><small>Class ${esc(w.c)} · ${kmTxt(wantKm(w))}</small></button>`).join("")}</div><a href="#wanted">See all wanted books</a>`}
addEventListener("hashchange",()=>{if(location.hash==="#sell")renderSellWants()});
if(location.hash==="#sell")setTimeout(renderSellWants,50);
setTimeout(paintBell,100);

/* ---------- quick sell ---------- */
let qs=null,qsTick=null;
function openQuickSell(){qs={c:prevC(),b:myBoard(),sel:null,name:"",mrp:0,cond:"Good",price:0,touched:false,free:false,photo:null,t0:Date.now(),fast:!!user};
  openM(`<div class="qfm qs"><div class="qfm-hd"><span class="qfi big"><svg class="i"><use href="#i-plus"/></svg></span><div><h2 id="mTitle">Quick sell</h2><p>Scan, snap and list in seconds</p></div><span class="qs-timer" id="qsT">0s</span></div>
  <div class="qs-body">
   <div class="qs-row"><h3><i>1</i>Tap your book</h3><div class="qs-sel"><select id="qsC" aria-label="Class">${opt(classes)}</select><select id="qsB" aria-label="Board">${opt(boards)}</select></div></div>
   <button type="button" class="qs-scan" id="qsScan"><svg class="i"><use href="#i-scan"/></svg><span><b>Scan the barcode</b><small>On the back cover. Fills in the details for you</small></span></button><p class="qs-hint hide" id="qsScanMsg"></p><div class="qs-books" id="qsBooks"></div>
   <div class="qs-custom"><input type="text" id="qsName" placeholder="Not here? Type the book name" aria-label="Book name"><input type="number" id="qsMrp" class="hide" min="1" placeholder="MRP ₹" aria-label="Printed price"></div>
   <h3><i>2</i>Condition</h3>
   <div class="qs-cond">${[["Like new","No marks"],["Good","Light use"],["Usable","Worn, readable"]].map(([k,s])=>`<button type="button" data-qsk="${k}"><b>${k}</b><small>${s}</small></button>`).join("")}</div>
   <h3><i>3</i>Photo of your book</h3>
   <label class="qs-shot" for="qsPhoto" id="qsPhL"><svg class="i"><use href="#i-camera"/></svg><span><b>Take or add a photo</b><small>Required, so buyers see your real book</small></span></label><input type="file" id="qsPhoto" accept="image/*" class="vh">
   <h3><i>4</i>Your price</h3>
   <div class="qs-price" id="qsPW"><button type="button" class="qs-pm" id="qsMinus" aria-label="Lower price">−</button><label class="pricebox"><span>₹</span><input type="number" id="qsP" min="1" inputmode="numeric" aria-label="Your price"></label><button type="button" class="qs-pm" id="qsPlus" aria-label="Raise price">+</button></div>
   <p class="qs-hint" id="qsHint"></p>
   <div class="qs-opts"><label class="switch"><input type="checkbox" id="qsFree"> Gift it free</label></div>
   <a class="qback" href="#sell" data-full id="qsFull">Add more details in the full form</a>
  </div><div class="qs-foot"><div class="msg" id="qsErr"></div><button class="btn wide" id="qsGo">List now</button></div></div>`);
  sheet.classList.add("qfsheet");$("qsC").value=qs.c;$("qsB").value=qs.b;
  const list=()=>setFor(qs.b,qs.c);
  const cur=()=>qs.sel!==null?list()[qs.sel]:(qs.name.trim().length>=3&&qs.mrp>0?{t:qs.name.trim(),pub:"",s:qs.subS||"General",m:qs.mrp}:null);
  const sug=()=>{const x=cur();return x?Math.max(10,Math.round(x.m*rate[qs.cond]/10)*10):0};
  const paintBooks=()=>{$("qsBooks").innerHTML=list().map((x,i)=>`<button type="button" data-qsb="${i}" class="${qs.sel===i?"on":""}">${cover(x)}<span><b>${esc(x.pub)} ${esc(x.t)}</b><small>MRP ₹${x.m}</small></span></button>`).join("")};
  const paintCond=()=>sheet.querySelectorAll("[data-qsk]").forEach(b=>b.classList.toggle("on",b.dataset.qsk===qs.cond));
  const paintPrice=force=>{const x=cur(),s=sug();if(!qs.touched)qs.price=s;const inp=$("qsP");if(force||document.activeElement!==inp)inp.value=qs.price||"";$("qsPW").classList.toggle("hide",qs.free);
    $("qsHint").innerHTML=qs.free?"You're gifting this book <b>free</b> to a junior":!x?"Pick a book and we'll suggest a price":qs.price>x.m?`<span class="warn">That's more than the MRP (₹${x.m})</span>`:`Suggested ₹${s} · juniors save <b>₹${Math.max(0,x.m-qs.price)}</b>`;
    $("qsGo").textContent=qs.free?"Gift now":x&&qs.price?`List now for ₹${qs.price}`:"List now";$("qsErr").classList.remove("on")};
  paintBooks();paintCond();paintPrice();
  const sm=t=>{const m=$("qsScanMsg");m.textContent=t;m.classList.remove("hide")};
  $("qsScan").addEventListener("click",()=>openScanner((isbn,info)=>{if(!$("qsName"))return;qs.isbn=isbn;qs.sel=null;
    if(info){const p=info.pub||"";qs.name=((p&&!info.t.toLowerCase().includes(p.toLowerCase())?p+" ":"")+info.t).trim();qs.subS=info.s;if(info.c&&classes.includes(info.c)){qs.c=info.c;$("qsC").value=info.c}if(info.b&&boards.includes(info.b)){qs.b=info.b;$("qsB").value=info.b}qs.mrp=info.m||0;$("qsName").value=qs.name;$("qsMrp").value=qs.mrp||"";$("qsMrp").classList.remove("hide");qs.touched=false;paintBooks();paintPrice(1);
      sm(info.m?"Found it! Now add a photo and list.":"Found it! Type the printed price (MRP) from the back cover.");if(!info.m)$("qsMrp").focus()}
    else{sm("We don't know this book yet. Type its name and MRP once, and the next scan fills them in.");$("qsMrp").classList.remove("hide");$("qsName").focus()}}));
  $("qsBooks").addEventListener("click",e=>{const b=e.target.closest("[data-qsb]");if(!b)return;qs.sel=+b.dataset.qsb;qs.name="";$("qsName").value="";$("qsMrp").classList.add("hide");qs.touched=false;paintBooks();paintPrice(1)});
  $("qsName").addEventListener("input",e=>{qs.name=e.target.value;if(qs.name.trim()){qs.sel=null;paintBooks()}$("qsMrp").classList.toggle("hide",!qs.name.trim());qs.touched=false;paintPrice(1)});
  $("qsMrp").addEventListener("input",e=>{qs.mrp=Math.round(+e.target.value)||0;qs.touched=false;paintPrice(1)});
  const reset=()=>{qs.c=$("qsC").value;qs.b=$("qsB").value;qs.sel=null;qs.touched=false;paintBooks();paintPrice(1)};
  $("qsC").addEventListener("change",reset);$("qsB").addEventListener("change",reset);
  sheet.querySelectorAll("[data-qsk]").forEach(b=>b.addEventListener("click",()=>{qs.cond=b.dataset.qsk;qs.touched=false;paintCond();paintPrice(1)}));
  $("qsP").addEventListener("input",e=>{qs.price=Math.round(+e.target.value)||0;qs.touched=true;paintPrice()});
  const bump=d=>{const x=cur();if(!x)return;qs.touched=true;qs.price=Math.min(x.m,Math.max(10,(qs.price||sug())+d));paintPrice(1)};
  $("qsMinus").addEventListener("click",()=>bump(-10));$("qsPlus").addEventListener("click",()=>bump(10));
  $("qsFree").addEventListener("change",e=>{qs.free=e.target.checked;paintPrice(1)});
  $("qsPhoto").addEventListener("change",async e=>{const f=e.target.files[0];if(!f)return;try{const d=await shrink(f);if(okImg(d)){qs.photo=d;$("qsPhL").innerHTML=`<img src="${d}" alt=""><span><b>Photo added</b><small>Tap to change it</small></span>`;$("qsPhL").classList.add("done");$("qsErr").classList.remove("on")}}catch(err){toast("Couldn't read that photo. Try a JPG or PNG.")}e.target.value=""});
  $("qsFull").addEventListener("click",()=>modal.classList.remove("on"));
  $("qsGo").addEventListener("click",()=>{const x=cur(),err=t=>{$("qsErr").textContent=t;$("qsErr").classList.add("on")};
    if(!x)return err(qs.name.trim()?"Add the printed price (MRP) for this book.":"Tap your book, or type its name.");
    if(!qs.free&&(qs.price<1||qs.price>x.m))return err(qs.price<1?"Set your price.":`Your price can't be more than the MRP (₹${x.m}).`);
    if(!qs.photo){$("qsPhL").scrollIntoView({block:"center"});return err("Add a photo of your book, so buyers see the real copy.")}
    qs.cur=x;requireLogin(qsList,"Log in to list your book")});
  clearInterval(qsTick);qsTick=setInterval(()=>{const e=$("qsT");if(!e){clearInterval(qsTick);return}e.textContent=Math.round((Date.now()-qs.t0)/1000)+"s"},1000)}
function qsList(){if(gateFn("qs","Listing your book…",500,qsList))return;const x=qs.cur,u=me();
  const b={id:Date.now(),t:x.t,pub:x.pub||"",s:x.s||"General",c:qs.c,b:qs.b,sc:hasSch()?u.sc:0,a:hasSch()?schools[u.sc].a:u.a,k:qs.cond,m:x.m,p:qs.free?0:qs.price,set:0,notes:0,w:"Not mentioned by seller",ed:new Date().getFullYear()-1,free:qs.free?1:0,mine:1,photos:qs.photo?[qs.photo]:[]};
  if(qs.isbn&&qs.sel===null)learnISBN(qs.isbn,b);mine.unshift(b);books.unshift(b);if(!saveMine())toast("Your device is full, so the photo wasn't saved");checkWanted([b]);refresh();
  const secs=Math.round((Date.now()-qs.t0)/1000),name=(b.pub?b.pub+" ":"")+b.t,msg=`I just listed "${name}" (Class ${b.c}) ${b.free?"FREE":"for ₹"+b.p} on Bukway. Juniors, grab it! ${siteLink()}`;
  openM(`<div class="ty"><div class="qs-done">${cover(b)}<span class="qs-tick"><svg class="i"><use href="#i-check"/></svg></span></div><h2 id="mTitle">${qs.fast&&secs<60?`Listed in ${secs} seconds!`:"Your book is listed!"}</h2><p><b>${esc(name)}</b> · Class ${esc(b.c)} · ${b.free?"Free":"₹"+b.p}. Juniors near you can see it now.</p>
  <div class="grid2"><button class="btn" id="qsMore"><svg class="i"><use href="#i-plus"/></svg>List another</button><a class="btn wa" href="${waLink(msg)}" target="_blank" rel="noopener"><svg class="i"><use href="#i-wa"/></svg>Share</a></div><a class="skip2" href="#book-${b.id}" id="qsView" style="display:inline-block;margin-top:10px">View my book</a></div>`);
  $("qsMore").addEventListener("click",openQuickSell);$("qsView").addEventListener("click",()=>modal.classList.remove("on"))}
document.addEventListener("click",e=>{const a=e.target.closest('a[href="#sell"]');if(a&&!a.hasAttribute("data-full")){e.preventDefault();e.stopPropagation();openQuickSell()}},true);
/* ---------- barcode scan + ISBN lookup ---------- */
let scanStream=null,scanTimer=null,scanCb=null,zx=null,zxLoad=null;
function validISBN(s){s=String(s).replace(/\D/g,"");if(s.length!==13||!/^97[89]/.test(s))return "";let t=0;for(let i=0;i<12;i++)t+=(+s[i])*(i%2?3:1);return (10-t%10)%10===+s[12]?s:""}
const romanC={I:"1",II:"2",III:"3",IV:"4",V:"5",VI:"6",VII:"7",VIII:"8",IX:"9",X:"10",XI:"11",XII:"12"};
function guessClass(t){let m=String(t).match(/class\s*[-:]?\s*(\d{1,2})\b/i)||String(t).match(/\b(\d{1,2})(?:th|st|nd|rd)\b/i);if(m&&+m[1]>=1&&+m[1]<=12)return String(+m[1]);m=String(t).match(/class\s*[-:]?\s*(XII|XI|IX|X|VIII|VII|VI|IV|V|III|II|I)\b/i);return m?romanC[m[1].toUpperCase()]:""}
function guessSubj(t){const s=String(t).toLowerCase(),map=[["math","Maths"],["ganit","Maths"],["physics","Physics"],["chemistry","Chemistry"],["biology","Biology"],["science","Science"],["vigyan","Science"],["english","English"],["hindi","Hindi"],["sanskrit","Sanskrit"],["social","SST"],["history","SST"],["geography","SST"],["account","Accounts"],["economics","Economics"],["computer","Computer"]];const f=map.find(([k])=>s.includes(k));return f?f[1]:"General"}
const normBook=(t,pub,date)=>{t=String(t).trim().slice(0,80);return {t,pub:String(pub||"").trim().slice(0,40),s:guessSubj(t),c:guessClass(t),ed:(String(date||"").match(/\d{4}/)||[])[0]||""}};
async function lookupISBN(isbn){const loc=catalog[isbn]||load("bw-isbn",{})[isbn];if(loc)return {...loc};
  const get=async url=>{const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),6000);try{const r=await fetch(url,{signal:ac.signal});if(!r.ok)throw new Error("net");return await r.json()}finally{clearTimeout(tm)}};
  try{const j=await get(`https://openlibrary.org/api/books?bibkeys=ISBN:${isbn}&format=json&jscmd=data`),d=j&&j["ISBN:"+isbn];if(d&&d.title)return normBook(d.title,(d.publishers&&d.publishers[0]&&d.publishers[0].name)||(d.authors&&d.authors[0]&&d.authors[0].name),d.publish_date)}catch(e){}
  try{const j=await get(`https://www.googleapis.com/books/v1/volumes?q=isbn:${isbn}&maxResults=1`),v=j&&j.items&&j.items[0]&&j.items[0].volumeInfo;if(v&&v.title)return normBook(v.title,v.publisher||(v.authors&&v.authors[0]),v.publishedDate)}catch(e){}
  return null}
async function handleISBN(isbn,cb){const b=$("busy");$("busyT").textContent="Finding your book…";b.classList.add("on");let info=null;try{info=await lookupISBN(isbn)}catch(e){}b.classList.remove("on");if(cb)cb(isbn,info)}
const learnISBN=(isbn,b)=>{const i=validISBN(isbn);if(!i||catalog[i])return;const L=load("bw-isbn",{});L[i]={t:b.t,pub:b.pub||"",s:b.s||"General",m:b.m,c:b.c,b:b.b};save("bw-isbn",L)};
function loadZX(){if(window.ZXing)return Promise.resolve();if(zxLoad)return zxLoad;const srcs=["js/zxing.min.js","https://unpkg.com/@zxing/library@0.21.3/umd/index.min.js"];
  const one=src=>new Promise((res,rej)=>{const s=document.createElement("script");s.src=src;s.onload=()=>window.ZXing?res():rej();s.onerror=rej;document.head.appendChild(s)});
  zxLoad=one(srcs[0]).catch(()=>one(srcs[1])).catch(e=>{zxLoad=null;throw e});return zxLoad}
function stopScan(){clearInterval(scanTimer);scanTimer=null;if(zx){try{zx.reset()}catch(e){}zx=null}if(scanStream){try{scanStream.getTracks().forEach(t=>t.stop())}catch(e){}scanStream=null}const o=$("scanOv");if(o){o.classList.remove("on");const v=$("scanV");if(v)v.srcObject=null}scanCb=null}
function scanEl(){let o=$("scanOv");if(o)return o;o=document.createElement("div");o.id="scanOv";o.className="scan";o.setAttribute("role","dialog");o.setAttribute("aria-label","Scan book barcode");
  o.innerHTML=`<div class="scan-in"><button class="x" id="scanX" aria-label="Close">×</button><h2>Scan the barcode</h2><p class="scan-st" id="scanSt"></p><div class="scan-view"><video id="scanV" playsinline muted></video><div class="scan-frame"><i></i></div><div class="scan-off" id="scanOff"><svg class="i"><use href="#i-scan"/></svg></div></div><p class="scan-tip">Hold the barcode on the back cover inside the frame, in good light.</p><form id="scanF" class="scan-man"><input type="text" id="scanIn" inputmode="numeric" maxlength="17" placeholder="Or type the ISBN: 978…" aria-label="ISBN number"><button class="btn">Find</button></form></div>`;
  document.body.appendChild(o);
  $("scanX").addEventListener("click",stopScan);o.addEventListener("click",e=>{if(e.target===o)stopScan()});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&o.classList.contains("on"))stopScan()});
  $("scanF").addEventListener("submit",e=>{e.preventDefault();const i=validISBN($("scanIn").value);if(!i){$("scanSt").textContent="That doesn't look like an ISBN. It has 13 digits and starts with 978.";return}const cb=scanCb;stopScan();handleISBN(i,cb)});
  return o}
function openScanner(cb){const o=scanEl(),v=$("scanV"),st=t=>{$("scanSt").textContent=t};stopScan();scanCb=cb;$("scanIn").value="";$("scanOff").classList.remove("hide");o.classList.add("on");st("Starting your camera…");
  const noCam=()=>{if(scanCb!==cb)return;st("Camera isn't available here. Allow camera access, or type the ISBN below.")};
  const got=code=>{const i=validISBN(code);if(!i||scanCb!==cb)return;try{navigator.vibrate&&navigator.vibrate(60)}catch(e){}stopScan();handleISBN(i,cb)};
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){noCam();return}
  navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"}},audio:false}).then(async s=>{if(scanCb!==cb||!o.classList.contains("on")){s.getTracks().forEach(t=>t.stop());return}
    scanStream=s;v.srcObject=s;try{await v.play()}catch(e){}$("scanOff").classList.add("hide");st("Point at the barcode on the back cover");
    let det=null;if("BarcodeDetector" in window){try{det=new BarcodeDetector({formats:["ean_13"]})}catch(e){}}
    if(det){scanTimer=setInterval(async()=>{if(v.readyState<2)return;try{const r=await det.detect(v);if(r&&r[0])got(r[0].rawValue)}catch(e){}},250);return}
    loadZX().then(()=>{if(scanCb!==cb)return;zx=new ZXing.BrowserMultiFormatReader();zx.decodeFromStream(s,v,res=>{if(res)got(res.getText())})}).catch(()=>{if(scanCb===cb)st("Scanning isn't supported on this browser. Type the ISBN below.")})
  }).catch(noCam)}
function applyIsbnToForm(isbn,info){const ok=$("ok");$("sIsbn").value=isbn;ok.style.display="block";
  if(info){$("sTitle").value=info.t;$("sPub").value=info.pub||"";$("sSub").value=info.s||"";if(info.m)$("sMrp").value=info.m;if(info.c&&classes.includes(info.c))$("sClass").value=info.c;if(info.b&&boards.includes(info.b))$("sBoard").value=info.b;priceTouched=false;ok.textContent=info.m?"Found it! Check the details, add a photo and list.":"Found it! Now type the printed price (MRP) from the back cover."}
  else ok.textContent="We don't know this book yet. Type the details once, and the next scan fills them in.";
  sellPrev()}
$("find").addEventListener("click",()=>{const i=validISBN($("sIsbn").value);if(!i){const ok=$("ok");ok.style.display="block";ok.textContent="Type the 13-digit ISBN from the back cover (it starts with 978), or tap Scan.";return}handleISBN(i,applyIsbnToForm)});
$("scanBtn").addEventListener("click",()=>openScanner(applyIsbnToForm));
const screens=["home","buy","sell","helpers","orders","profile","book","checkout","school","wishlist","wanted"];
function route(){
  if(!prefs){prefs={a:0,sc:-1,c:"10",skipA:true,guest:true};save("bw-prefs",prefs)}
  const [name,arg]=location.hash.slice(1).split("-"),s=screens.includes(name)?name:"home";
  drawHeader();
  if(s==="book")drawBook(+arg);if(s==="checkout")drawCheckout(+arg);if(s==="orders")drawOrders();if(s==="profile")drawProfile();if(s==="buy")drawBuy();if(s==="home")drawHome();if(s==="helpers")drawHelpers();if(s==="school")drawSchool(+arg);if(s==="wishlist")drawWish();if(s==="wanted")drawWanted();
  if(s==="sell"){$("sellIntro").textContent=hasSch()?`List in under a minute. Juniors at ${schools[me().sc].n} see it first.`:"List in under a minute. Students near you see it first.";$("sBoard").value=hasSch()?schools[me().sc].b:"CBSE"}
  screens.forEach(n=>$("s-"+n).classList.toggle("on",n===s));
  const tab=s==="book"||s==="checkout"?"buy":s==="school"?"home":s==="orders"?"profile":s;
  document.querySelectorAll("#topNav a,#tabbar a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+tab));$("pBtn").classList.toggle("on",tab==="profile");closePD();
  $("tabbar").classList.toggle("hide",s==="checkout");
  try{window.scrollTo(0,0)}catch(e){}
}
addEventListener("hashchange",route);
let draft={a:null,sc:null,t:""};
const step=n=>{if(n===1&&$("schMsg"))$("schMsg").classList.remove("on");[1,2].forEach(i=>{$("ob"+i).classList.toggle("hide",i!==n);$("d"+i).classList.toggle("on",i<=n)});if(n===2)paintSchools()};
function openOb(n){draft={a:prefs?.a??null,sc:prefs&&prefs.sc>=0?prefs.sc:null,t:"",lat:prefs?.lat??null,lon:prefs?.lon??null};$("obClass").value=me().c;$("ob").classList.add("on");paintAreas();step(n);document.querySelectorAll("#schType button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.t===""));$("schQ").value=""}
const paintAreas=()=>{$("obAreas").innerHTML=areas.slice(0,8).map((a,i)=>`<button data-a="${i}" aria-pressed="${draft.a===i}">${esc(a.n)}</button>`).join("");$("locNext").disabled=draft.a===null};
let showDemo=false;
const iniOf=n=>String(n).split(/[\s,.]+/).filter(w=>/^[A-Z]/.test(w)).slice(0,2).map(w=>w[0]).join("")||String(n)[0];
function schCard(s,nearest){const sel=draft.sc===s.i;return `<button class="sch2${sel?" sel":""}" data-s="${s.i}" aria-pressed="${sel}" style="--sc:${s.col}"><span class="crest">${esc(iniOf(s.n))}</span><span class="sbody"><b>${esc(s.n)}</b><span class="srow"><span class="dpill"><svg class="i"><use href="#i-pin"/></svg>${kmTxt(s.d)}</span><span class="stype ${s.t==="Govt"?"g":"p"}">${s.t==="Govt"?"Government":"Private"}</span>${s.real?"":`<span class="sboard">${esc(s.b)}</span>`}${nearest?`<span class="snear">Nearest</span>`:""}</span><small>${s.cnt?`${s.cnt} book${s.cnt>1?"s":""} listed`:"No books yet, be the first"}</small></span><span class="schk">${sel?'<svg class="i"><use href="#i-check"/></svg>':'<svg class="i"><use href="#i-chr"/></svg>'}</span></button>`}
function paintSchools(){const q=$("schQ").value.trim().toLowerCase(),U=draft.lat!=null?{la:draft.lat,lo:draft.lon}:null;
  const A0={la:areas[draft.a??0].la,lo:areas[draft.a??0].lo};
  const all=schools.map((s,i)=>({...s,i,d:(U||s.lat!=null)?hv(U||A0,schLL(s)):distA(draft.a??0,s.a,i+3),cnt:books.filter(b=>b.sc===i).length})).filter(s=>(!draft.t||s.t===draft.t)&&s.n.toLowerCase().includes(q));
  const real=all.filter(s=>s.real&&(s.d<=6||s.i===draft.sc)).sort((x,y)=>x.d-y.d),demo=all.filter(s=>!s.real).sort((x,y)=>x.d-y.d);
  const demoFar=real.length&&demo.length&&demo[0].d>50&&!demo.some(s=>s.i===draft.sc);
  $("schIntro").textContent=real.length?`We found ${real.length} real school${real.length>1?"s":""} near you. Tap yours.`:`Government and private schools near ${areas[draft.a??0].n}. Tap yours.`;
  let h="";
  if(real.length)h+=`<div class="shead"><b>Schools near you</b><span>${real.length} found · OpenStreetMap</span></div>`+real.map((s,k)=>schCard(s,k===0)).join("");
  if(demo.length){h+=`<div class="shead"><b>${real.length?"Bukway demo schools":"Schools near you"}</b><span>${real.length?"Sample schools in Delhi NCR":demo.length+" schools"}</span></div>`;
    h+=demoFar&&!showDemo?`<button class="sshow" id="showDemo">Show ${demo.length} demo schools in Delhi NCR</button>`:demo.map((s,k)=>schCard(s,!real.length&&k===0)).join("")}
  if(!real.length&&!demo.length)h=`<div class="snone"><b>No school found</b><span>Try another name or clear the filter.</span></div>`;
  if(real.length)h+=`<p class="small" style="margin:8px 2px 0">Real school names © OpenStreetMap contributors. Government or private is guessed from the name.</p>`;
  $("schList").innerHTML=h;if($("showDemo"))$("showDemo").addEventListener("click",()=>{showDemo=true;paintSchools()});
  $("schNext").disabled=draft.sc===null}
function fetchSchools(la,lo){const near=()=>schools.filter(s=>s.real&&hv({la,lo},schLL(s))<=3.5).length;
  const cs=load("bw-rsc",[]);if(cs.some(c=>hv({la,lo},c)<1&&Date.now()-c.t<7*864e5))return Promise.resolve(near());
  const q=`[out:json][timeout:10];(node["amenity"="school"](around:3000,${la},${lo});way["amenity"="school"](around:3000,${la},${lo}););out center 60;`;
  const ask=url=>{const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),12000);return fetch(url,{method:"POST",signal:ac.signal,headers:{"Content-Type":"application/x-www-form-urlencoded"},body:"data="+encodeURIComponent(q)}).then(r=>{clearTimeout(tm);if(!r.ok)throw new Error("map");return r.json()})};
  const urls=["https://overpass-api.de/api/interpreter","https://overpass.kumi.systems/api/interpreter"];
  return (Promise.any?Promise.any(urls.map(ask)):ask(urls[0])).then(j=>{
    (j.elements||[]).forEach(e=>{const t=e.tags||{},name=String(t["name:en"]||t.name||"").trim(),lat=e.lat??e.center?.lat,lon=e.lon??e.center?.lon;if(!name||lat==null)return;const id="osm"+e.type[0]+e.id;if(schools.some(s=>s.osm===id))return;
      const txt=name+" "+(t.operator||"")+" "+(t["operator:type"]||"");const gov=/govt|government|rajkiya|kendriya|navodaya|pm shri|sarvodaya|municipal|nagar nigam|zila|parishad|primary school|composite|kasturba|राजकीय|सरकारी|प्राथमिक/i.test(txt)||/^(government|public)$/i.test(t["operator:type"]||"");
      const b=/kendriya|navodaya|cbse/i.test(name)?"CBSE":/icse|convent/i.test(name)?"ICSE":/inter college|rajkiya|prathmik|primary|parishad/i.test(name)?"UP Board":"CBSE";
      let best=0,bd=1e9;areas.forEach((a,k)=>{const d=hv({la:lat,lo:lon},a);if(d<bd){bd=d;best=k}});
      const s={n:name.slice(0,70),t:gov?"Govt":"Private",a:best,b,col:schoolCols[hashS(id)%schoolCols.length],real:1,osm:id,lat,lon,addr:t["addr:suburb"]||t["addr:street"]||t["addr:city"]||""};schools.push(s);realS.push(s)});
    try{localStorage.setItem("bw-rs",JSON.stringify(realS))}catch(e){}fillSchSel();
    cs.push({la,lo,t:Date.now()});save("bw-rsc",cs.slice(-10));return near()})}
const BOOKLOAD=walkLoad();
const obMsg=(t,load)=>{const m=$("gpsMsg");m.innerHTML=(load?BOOKLOAD:"")+`<span>${esc(t)}</span>`;m.classList.toggle("on",!!t);m.classList.toggle("withload",!!load)};
$("obAreas").addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(!b)return;draft.a=+b.dataset.a;draft.lat=draft.lon=null;obMsg("");paintAreas()});
$("gps").addEventListener("click",()=>{obMsg("Finding your location…",1);
  const fail=()=>obMsg("Couldn't get your location. Check that location is allowed for this site (it's always blocked inside Claude's preview). For now, pick your area below.");
  const schM=(t,load)=>{const m=$("schMsg");m.innerHTML=(load?BOOKLOAD:"")+`<span>${esc(t)}</span>`;m.classList.toggle("on",!!t);m.classList.toggle("withload",!!load)};
  try{if(!navigator.geolocation)return fail();navigator.geolocation.getCurrentPosition(p=>{const{latitude:la,longitude:lo}=p.coords;let best=0,bd=1e9;areas.forEach((a,i)=>{const d=hv({la,lo},a);if(d<bd){bd=d;best=i}});draft.a=best;draft.lat=la;draft.lon=lo;paintAreas();obMsg("");
    step(2);schM("Finding real schools near you…",1);
    fetchSchools(la,lo).then(n=>{schM(n?`Found ${n} real schools within 3 km of you.`:"No schools on the map near you yet, so these are Bukway's demo schools.");if(!$("ob2").classList.contains("hide"))paintSchools()}).catch(()=>schM("Couldn't load real schools right now (no internet, or the map service is busy). You can pick a demo school or try again later."))},fail,{timeout:8000,maximumAge:600000,enableHighAccuracy:false})}catch(e){fail()}});
$("locNext").addEventListener("click",()=>{if(draft.a!==null){if(draft.sc!==null&&schools[draft.sc]&&distA(draft.a,schools[draft.sc].a,0)>30)draft.sc=null;step(2)}});
$("schQ").addEventListener("input",paintSchools);
$("schType").addEventListener("click",e=>{const b=e.target.closest("[data-t]");if(!b)return;draft.t=b.dataset.t;$("schType").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));paintSchools()});
$("schList").addEventListener("click",e=>{const b=e.target.closest("[data-s]");if(!b)return;draft.sc=+b.dataset.s;paintSchools();openClsPop()});
let clsSel=null;
function paintCls(){$("clsGrid").innerHTML=classes.map(c=>`<button data-cl="${c}" aria-pressed="${clsSel===c}"><small>Class</small>${c}</button>`).join("");$("clsGo").disabled=clsSel===null}
function openClsPop(){clsSel=prefs?.cSet?me().c:null;$("clsSch").textContent=schools[draft.sc].n;paintCls();$("clsPop").classList.add("on")}
const closeCls=()=>$("clsPop").classList.remove("on");
$("clsGrid").addEventListener("click",e=>{const b=e.target.closest("[data-cl]");if(!b)return;clsSel=b.dataset.cl;paintCls()});
$("clsGo").addEventListener("click",()=>{if(clsSel===null)return;$("obClass").value=clsSel;closeCls();finishOb(draft.sc,true)});
$("clsSkip").addEventListener("click",()=>{closeCls();finishOb(draft.sc,false)});
$("clsX").addEventListener("click",closeCls);
$("clsPop").addEventListener("click",e=>{if(e.target.id==="clsPop")closeCls()});
const finishOb=(sc,cs)=>{const was=!!prefs?.cSet;prefs={a:draft.a??0,sc,c:$("obClass").value,lat:draft.lat??null,lon:draft.lon??null,cSet:was||!!cs};save("bw-prefs",prefs);if(user){user.c=prefs.c;save("bw-user",user)}$("ob").classList.remove("on");if(!location.hash)location.hash="home";route()};
$("schNext").addEventListener("click",()=>{if(draft.sc!==null)finishOb(draft.sc,true)});
$("schSkip").addEventListener("click",()=>finishOb(-1));
$("locSkip").addEventListener("click",()=>{const sk=draft.a===null;if(sk)draft.a=0;finishOb(-1);if(sk){prefs.skipA=true;save("bw-prefs",prefs)}});
$("obBack").addEventListener("click",()=>step(1));
$("locBtn").addEventListener("click",()=>openOb(1));
$("pickBtn").addEventListener("click",()=>openOb(prefs?2:1));
$("heroPill").addEventListener("click",()=>openOb(locKnown()?2:1));
$("lcPick").addEventListener("click",()=>openOb(1));
$("lcGps").addEventListener("click",()=>{openOb(1);$("gps").click()});
$("sClass").value=me().c;sellPrev();route();
}
