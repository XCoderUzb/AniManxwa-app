"use strict";
const $=(s,e=document)=>e.querySelector(s),act={};
document.body.insertAdjacentHTML("beforeend",`<div id="sp"><div class="wd"><b class="f">A</b>${[..."niManxw"].map((c,i)=>`<span class="mi${i>1?" m":""}" style="--i:${i}">${c}</span>`).join("")}<span class="l"><b class="up">A</b><b class="lo">a</b></span></div></div>`);
setTimeout(()=>{const x=document.getElementById("sp");x&&x.remove()},3000);
const H1="43ce4e22fdc2538fe7c94f4d61d559d62f7849164bfef97493ab74f05d31fe93",H2="b1343a7a42a7919658db5bd928d9655813636d0e4ccbc9200a479e3ce6921f05",HC="3358df839d57cbd194b4c7e2ae67b293d2dd8420fdaa811de6bcce5a31cb4539",TYPES=["Manga","Manhwa","Manhua","Novella"],
GENRES=["Harakat","Ramantika","Fantaziya","Komedia","Horror","Drama","Ilmiy-Fantastika","Sarguzasht","Sirli","Hayotdan parcha","Sport","Psixologik","G'ayratabiiy","O'zga dunyo"];
const E=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const sha=async t=>[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t)))].map(b=>b.toString(16).padStart(2,"0")).join("");
const rid=()=>[...crypto.getRandomValues(new Uint8Array(23))].map(b=>b%10).join("").replace(/^0/,"7");
const art=(t,i)=>"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="768" height="1097"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl('+(i*47%360)+',70%,38%)"/><stop offset="1" stop-color="#0b0b0c"/></linearGradient></defs><rect width="768" height="1097" fill="url(#g)"/><text x="384" y="548" fill="#fff" font-size="56" font-family="sans-serif" text-anchor="middle">'+E(t)+'</text></svg>');
function seed(){return [["Qora Qilich","Manhwa","Obuna","Ongoing",980,["Harakat","Fantaziya"]],["Oy Soyasi","Manga","Bepul","Tugallangan",760,["Drama","Sirli"]],["Yurak Sadosi","Manhua","Obuna","Ongoing",640,["Ramantika"]],["Shahar Qorovuli","Manhwa","Bepul","Ongoing",520,["Harakat","Sport"]],["Sirli Orol","Novella","Bepul","Tugallangan",410,["Sarguzasht"]],["Kechki Maktab","Manga","Obuna","Ongoing",300,["Komedia","Hayotdan parcha"]]]
.map((a,i)=>({id:i+1,title:a[0],type:a[1],pay:a[2],status:a[3],reads:a[4],genres:a[5],desc:"Namuna ma'lumot. Admin paneldan tahrirlang yoki o'chiring.",author:"-",studio:"-",year:2024,vols:0,seasons:0,tags:[],cover:art(a[0],i+1),
chapters:[1,2,3].map(n=>({id:n,vol:0,season:0,num:n,title:"",at:i%2?0:Date.now(),pages:[art(a[0]+" - "+n+"-bob",i+n),art(a[0]+" - "+n+"-bob (2)",i+n+3)]}))}))}
const API=window.ANIMANXWA_API||localStorage.getItem("ax_api")||"__API__",SRV=API.startsWith("http")?API.replace(/\/+$/,""):"";
if(!window.ANIMANXWA_API){const loadCentral=()=>{const s=document.createElement("script");s.src="https://server.zerion.uz/api.js?t="+Date.now();s.onload=()=>{const next=window.ANIMANXWA_API;if(next){try{localStorage.setItem("ax_api",next)}catch(e){}if(next!==API)location.reload()}};s.onerror=()=>setTimeout(loadCentral,600000);document.head.appendChild(s)};loadCentral()}
let S=JSON.parse(localStorage.ax||"null")||{uid:rid(),name:"Foydalanuvchi",avatar:"",saved:{},read:[],admins:[],baza:[],manga:SRV?[]:seed(),bal:0,ok:0,lvl:0};
let TAB="home",Q="",TY="",GN="",ST=[],G=[],CV="",AV="",PG=[],CM=null;
let SJ=null,GT=0,GIN=0;const save=()=>{try{const j=JSON.stringify(S.saved);if(SJ!==null&&j!==SJ)S.savT=Date.now();SJ=j}catch(e){}localStorage.ax=JSON.stringify(S);if(S.gt&&SRV&&!GIN){clearTimeout(GT);GT=setTimeout(()=>gsync(),6000)}};
let SYNC=false;const PGC={};
async function api(p,o={}){const h={"Content-Type":"application/json"};if(S.tok)h.Authorization="Bearer "+S.tok;if(S.gt)h["X-Auth"]=S.gt;if(S.uid)h["X-Uid"]=S.uid;let r;
try{r=await fetch(SRV+p,{method:o.method||"GET",headers:h,body:o.body?JSON.stringify(o.body):undefined})}catch(e){throw Error("Internet yoki server ishlamayapti")}
const j=await r.json().catch(()=>({}));if(r.status==401&&S.tok){S.tok="";S.ok=0;S.lvl=0;save();render();throw Error("Sessiya tugadi, qayta kiring")}if(!r.ok){const e=Error(j.error||(r.status==404?"Serverda bu funksiya yo'q (404): Render'dagi server.js yangilanmagan bo'lishi mumkin":"Xato "+r.status));e.need=j.need;e.until=j.until;throw e}return j}
const loadBaza=async()=>{const j=await api("/api/admin/baza");S.baza=j.list;S.r2=!!j.r2;save()};
async function sync(){if(!SRV)return;SYNC=true;try{S.manga=await api("/api/manga");ageFilter();save();api("/api/genres").then(j=>{S.gl=j.list||[];save()}).catch(()=>{})}catch(e){}SYNC=false;render();pushDev();pollN();ads().then(()=>{if(TAB=="home"&&!ST.length)render()});me()}
const adminOn=()=>S.ok&&S.admins.includes(S.uid);
const need=()=>{if(adminOn()||isTr())return true;S.ok=0;S.lvl=0;S.tok="";save();closeOv();render();toast("Admin sessiyasi tugadi");return false};
const isSaved=id=>Object.values(S.saved).some(a=>a.includes(id));
const isNew=m=>m.status=="Ongoing"&&m.chapters.some(c=>Date.now()-c.at<2592e5);
const toast=t=>{const e=$("#ts");e.textContent=t;e.classList.add("on");setTimeout(()=>e.classList.remove("on"),2300)};
const cl=c=>(c.season?c.season+"-fasl ":"")+(c.vol?c.vol+"-jild ":"")+c.num+(c.to?"-"+c.to:"")+"-bob"+(c.title?" · "+E(c.title):"");
const badge=m=>"";
const heart=m=>`<button class="h" data-a="heart" data-id="${m.id}">${isSaved(m.id)?"♥":"♡"}</button>`;
const card=m=>`<div data-a="open" data-id="${m.id}"><div class="p"><img src="${m.cover}" data-cv="${m.id}" draggable="false" loading="lazy" decoding="async">${badge(m)}${heart(m)}${isNew(m)?'<span class="n">YANGI BOB</span>':""}</div><div class="t">${E(m.title)}</div><div class="mt">★ ${rt(m)} · ${m.chapters.length} bob${vw(m)}</div></div>`;
const sel=(id,a,v)=>`<select class="in" id="${id}">${a.map(o=>`<option ${o==v?"selected":""}>${o}</option>`).join("")}</select>`;
const toUrl=(f,w,h,crop)=>new Promise(r=>{const i=new Image();i.onload=()=>{const c=document.createElement("canvas");if(crop){const k=Math.max(w/i.width,h/i.height),sw=w/k,sh=h/k;c.width=w;c.height=h;c.getContext("2d").drawImage(i,(i.width-sw)/2,(i.height-sh)/2,sw,sh,0,0,w,h)}else{const k=Math.min(1,w/i.width,h/i.height);c.width=i.width*k;c.height=i.height*k;c.getContext("2d").drawImage(i,0,0,c.width,c.height)}r(c.toDataURL("image/jpeg",.85))};i.src=URL.createObjectURL(f)});

/* ---- oynalar (overlay) ---- */
function showOv(){const o=$("#o"),t=ST[ST.length-1]||"";applyShield(t.startsWith("<!--rd-->"));o.hidden=!ST.length;o.innerHTML=!ST.length?"":t.startsWith("<!--rd-->")?'<div class="oc rdc">'+t+'</div>':'<div class="ob"><button class="bk" data-a="back">‹ Orqaga</button></div><div class="oc">'+t+'</div>'}
const ov=h=>{ST.push(h);showOv()},closeOv=()=>{ST=[];showOv()};
act.back=()=>{ST.pop();showOv()};

/* ---- asosiy tablar ---- */
function nav(){const T=[["home","🏠","Asosiy"],["reels","🎬","Reels"]];if(adminOn()||isPrem()||isTr())T.push(["add"]);T.push(["saved","❤","Saqlanganlar"],["prof",(S.avatar?'<img class="navav" src="'+E(S.avatar)+'" alt="">':"👤"),"Profil"]);
$("#nav").innerHTML=T.map(t=>t[0]=="add"?`<button class="plus" data-a="${adminOn()?"tab":isTr()?"tmenu":"rladd"}" data-t="add">+</button>`:`<button class="${TAB==t[0]||(TAB=="search"&&t[0]=="home")?"on":""}" data-a="tab" data-t="${t[0]}"><i>${t[1]}</i>${t[2]}</button>`).join("")}
function render(){if(TAB=="add"&&!adminOn())TAB="home";$("#v").classList.toggle("rls",TAB=="reels");$("#v").innerHTML=({home,search,reels,add,saved,prof})[TAB]();nav();carFx();if(TAB=="reels")rlInit()}
act.tab=d=>{TAB=d.t;render();const v=$("#v");v.classList.remove("fd");void v.offsetWidth;v.classList.add("fd")};
function home(){if(!S.manga.length)return `<div class="gr skg">${'<div class="sk"></div>'.repeat(6)}</div><p class="mu" style="margin-top:20px;text-align:center">${SYNC?"Yuklanmoqda...<br>Server uyg'onayotgan bo'lsa 1 daqiqagacha kutish mumkin.":"Hozircha manga yo'q."}</p>`;const t=[...vis(S.manga)].sort((a,b)=>b.reads-a.reads),bn=[...new Set([...t.slice(0,12),...vis(S.manga).filter(isNew)])].slice(0,20);
return `${chipHTML()}<input class="q" placeholder="🔍 Manga qidirish..." readonly data-a="gos">${adS()}<div class="ny">${nyFx()}<div id="nybg"></div><div class="car2" id="car">${bn.map(m=>`<div class="cc" data-a="open" data-id="${m.id}"><div class="c3"><div class="cfc"><img src="${m.cover}" data-cv="${m.id}" draggable="false" decoding="async"><span class="crt">★ ${rt(m)}${vw(m)}</span>${isNew(m)?'<span class="n">YANGI BOB</span>':""}<div class="ctt">${E(m.title)}</div></div><i class="cbk">❄<b>AniManxwa</b></i><i class="csl"></i><i class="csr"></i><i class="ctp"></i><i class="cbt"></i></div></div>`).join("")}</div></div><h3>Mangalar</h3>${pgrid(byId(S.manga))}`}
act.gos=()=>{TAB="search";render();setTimeout(()=>$("#qi")&&$("#qi").focus(),60)};
const sres=()=>{const q=Q.toLowerCase();return byId(vis(S.manga).filter(m=>(!TY||m.type==TY)&&(!GN||m.genres.includes(GN))&&(m.title+" "+(m.titleEn||"")+" "+(m.titleRu||"")+" "+(m.titleJa||"")+" "+(m.titleJaEn||"")+" "+m.status+" "+m.year+" "+m.author+" "+m.tags.join(" ")).toLowerCase().includes(q)))};
const chip=(a,v,on)=>`<span class="ch ${on?"on":""}" data-a="${a}" data-v="${E(v)}">${E(v)}</span>`;
function search(){return `<input class="q" id="qi" value="${E(Q)}" placeholder="Nom (o'zbekcha, English, Русский), muallif yoki teg">${adS()}<div class="chips">${TYPES.map(t=>chip("ty",t,TY==t)).join("")}</div><div class="chips">${allGenres().map(g=>chip("gn",g,GN==g)).join("")}</div><div class="gr" id="sg">${sres().map(card).join("")||'<p class="mu">Hech narsa topilmadi</p>'}</div>`}
act.ty=d=>{TY=TY==d.v?"":d.v;render()};act.gn=d=>{GN=GN==d.v?"":d.v;render()};
const cov=k=>{const l=(S.saved[k]||[]).map(i=>S.manga.find(m=>m.id==i)).filter(Boolean).slice(0,4);return `<div class="cv${l.length==1?" c1":""}">${l.map(m=>`<img src="${m.cover}" draggable="false">`).join("")||"<i>♥</i>"}</div>`};
const copy=async(t,msg)=>{try{await navigator.clipboard.writeText(t)}catch(e){const a=document.createElement("textarea");a.value=t;document.body.appendChild(a);a.select();document.execCommand("copy");a.remove()}toast(msg||"Nusxalandi ✓")};
function burst(el){const r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;for(let i=0;i<8;i++){const s=document.createElement("span"),g=i*.785;s.className="fx";s.textContent="♥";s.style.cssText=`left:${x}px;top:${y}px;--x:${Math.cos(g)*38}px;--y:${Math.sin(g)*38}px`;document.body.appendChild(s);setTimeout(()=>s.remove(),750)}}
function ask(t,v,cb,ph){const d=document.createElement("div");d.className="dg";d.innerHTML=`<div class="bd"></div><div class="dp"><h4>${t}</h4><input class="in" maxlength="120" placeholder="${ph||"Playlist nomi"}" value="${E(v)}"><div class="two"><button class="bt2">Bekor</button><button class="btn">Saqlash</button></div></div>`;document.body.appendChild(d);const i=$("input",d),x=()=>d.remove();setTimeout(()=>i.focus(),50);$(".bd",d).onclick=$(".bt2",d).onclick=x;$(".btn",d).onclick=()=>{const n=i.value.trim();if(n){x();cb(n)}}}
function sheet(id){let s=$("#sh");if(!s){s=document.createElement("div");s.id="sh";document.body.appendChild(s)}s.hidden=false;
s.innerHTML=`<div class="bd" data-a="shx" data-id="${id}"></div><div class="sp"><div class="gp"></div><h4>Playlistga saqlash</h4>${Object.keys(S.saved).map(k=>`<div class="pr" data-a="plk" data-id="${id}" data-n="${E(k)}">${cov(k)}<div class="pn"><b>${E(k)}</b><span class="mu">${S.saved[k].length} ta</span></div><span class="ck">${S.saved[k].includes(id)?"✓":""}</span></div>`).join("")}<button class="btn" data-a="plnew" data-id="${id}">+ Yangi playlist</button></div>`}
function saved(){const k=Object.keys(S.saved);return `${adS()}<h3>Saqlanganlar</h3><div class="pg">${k.map(n=>`<div class="pl" data-a="plopen" data-n="${E(n)}">${cov(n)}<b>${E(n)}</b><span class="mu">${S.saved[n].length} ta manga</span></div>`).join("")}<div class="pl add" data-a="plnew0"><div class="cv"><i>+</i></div><b>Yangi playlist</b></div></div>${k.length?"":'<p class="mu">Hali hech narsa saqlanmagan. Manga ustidagi ♡ ni bosing.</p>'}`}
act.heart=(d,a)=>{const id=+d.id;if(!isSaved(id)){const k=Object.keys(S.saved)[0]||"Saqlanganlar";(S.saved[k]=S.saved[k]||[]).push(id);save();a.textContent="♥";a.classList.add("pop");setTimeout(()=>a.classList.remove("pop"),450);burst(a)}sheet(id)};
act.shx=d=>{const h=$("#sh"),id=+d.id;h.hidden=true;h.innerHTML="";pushDev();document.querySelectorAll(`.h[data-id="${id}"]`).forEach(b=>{b.textContent=isSaved(id)?"♥":"♡"});if(!ST.length&&TAB=="saved")render()};
act.plk=d=>{const id=+d.id,l=S.saved[d.n];S.saved[d.n]=l.includes(id)?l.filter(x=>x!=id):[...l,id];save();sheet(id)};
act.plnew=d=>ask("Yangi playlist","",n=>{if(S.saved[n])return toast("Bunday playlist bor");S.saved[n]=[+d.id];save();sheet(+d.id)});
act.plnew0=()=>ask("Yangi playlist","",n=>{if(S.saved[n])return toast("Bunday playlist bor");S.saved[n]=[];save();render()});
act.plopen=d=>{const l=(S.saved[d.n]||[]).map(i=>S.manga.find(m=>m.id==i)).filter(Boolean);ov(`<div class="row"><h2>${E(d.n)}</h2><span><button data-a="plren" data-n="${E(d.n)}">✎</button><button data-a="pldel" data-n="${E(d.n)}">🗑</button></span></div><p class="mu">${l.length} ta manga</p><div class="gr">${vis(l).map(card).join("")||'<p class="mu">Bo\'sh</p>'}</div>`)};
act.plren=d=>ask("Playlist nomini o'zgartirish",d.n,n=>{if(n==d.n)return;if(S.saved[n])return toast("Bunday playlist bor");const o={};for(const k in S.saved)o[k==d.n?n:k]=S.saved[k];S.saved=o;save();ST.pop();render();act.plopen({n})});
act.pldel=d=>{if(confirm("Playlist o'chirilsinmi?")){delete S.saved[d.n];save();pushDev();ST.pop();render()}};
/* ---- manga sahifasi va o'qish ---- */
function detail(id){const m=S.manga.find(x=>x.id==id);if(!m)return;DM=m.id;PGN.c=5;
const sim=S.manga.filter(x=>x.id!=m.id).map(x=>[x,x.genres.filter(g=>m.genres.includes(g)).length]).filter(o=>o[1]).sort((a,b)=>b[1]-a[1]||(b[0].reads||0)-(a[0].reads||0)).slice(0,6).map(o=>o[0]),my=(S.rate||{})[m.id]||0;
ov(`<div class="dh"><img src="${m.cover}" data-cv="${m.id}" draggable="false"><div><h2>${E(m.title)}</h2>${badge(m).replace("b ","b st ")}${m.age?`<span class="b st ag${m.age>=18?" x":""}">${m.age}+</span>`:""} ${isNew(m)?'<span class="n">YANGI BOB</span>':""}<p class="mu">${m.type} · ${m.status}<br>${[m.studio,m.year].filter(x=>x&&x!="-").map(E).join(" · ")}</p><p class="rtg">★ ${rt(m)} <span class="mu">(${m.rc||0})</span> · ${m.chapters.length} bob · 👁 ${m.reads||0}</p>${heart(m)} ${dlBtn(m)}</div></div><div class="onl2" id="onl"></div>${volStrip(m)}${auth(m)}<div class="chips">${[["tur",m.type],["holat",m.status],["yil",m.year]].filter(x=>x[1]).map(x=>`<span class="ch" data-a="gfind" data-k="${x[0]}" data-v="${E(String(x[1]))}">${E(String(x[1]))}</span>`).join("")}<span class="ch" data-a="shik" data-id="${m.id}">⚠️ Shikoyat</span></div>${contBtn(m)}${m.trn?`<p class="mu">Tarjimon: <b>${E(m.trn)}</b></p>`:""}${(m.titleEn||m.titleRu||m.titleJa||m.titleJaEn)?`<p class="mu">${[m.titleEn,m.titleRu,m.titleJa,m.titleJaEn].filter(Boolean).map(E).join(" · ")}</p>`:""}<p>${E(m.desc)}</p>${adS()}${m.genres.length?`<p class="chl">Janr:</p><div class="chips">${m.genres.map(g=>`<span class="ch" data-a="gfind" data-k="g" data-v="${E(g)}">${E(g)}</span>`).join("")}</div>`:""}${m.tags.length?`<p class="chl">Teg:</p><div class="chips">${m.tags.map(g=>`<span class="ch" data-a="gfind" data-k="t" data-v="${E(g)}">#${E(g)}</span>`).join("")}</div>`:""}<div class="stars" id="stars">Baholang: ${[1,2,3,4,5].map(n=>`<span class="${my>=n?"on":""}" data-a="rate" data-id="${m.id}" data-v="${n}">★</span>`).join("")}</div><div class="row"><h4 style="margin:0">Boblar <span class="mu">${m.chapters.length}</span></h4><span class="limt" id="limt">${limTxt()}</span><button class="srt" id="cs2" data-a="csrt">${S.csort=="asc"?"▲ 1→9":"▼ 9→1"}</button></div><input class="q" id="cq" placeholder="Bob qidirish..."><div id="cl">${crows(m,"")}</div>${m.trName?`<p class="mu">Ushbu ${E(m.type.toLowerCase())} ${m.trUrl?`<a href="${E(m.trUrl)}" target="_blank" rel="noopener">${E(m.trName)}</a>`:E(m.trName)}dan olindi</p>`:""}${sim.length?`<h4>Bunga o'xshash asarlar</h4><div class="gr">${vis(sim).map(card).join("")}</div>`:""}${cmBox(m.id,0)}`);setTimeout(cmInit,50);setTimeout(ping,200)}
act.open=d=>{detail(d.id);OPN++;if(!isPrem()){if(OPN%5==0)promoM();else if(OPN%3==0)fullAd()}};
act.read=async d=>{const m=S.manga.find(x=>x.id==d.id);if(!m)return;if(!ageGate(m,()=>act.read(d)))return;DM=m.id;const cs=[...m.chapters].sort((a,b)=>a.num-b.num),i=cs.findIndex(x=>x.id==d.c),c=cs[i];if(!c)return;
let oc=((S.off||{})[m.id]||{ch:{}}).ch[c.id];if(oc&&oc.pages&&oc.pages[0]){const u0=oc.pages[0].u||oc.pages[0];if(typeof u0=="string"&&!(await idbGet(u0).catch(()=>null))){await rmChapter(m.id,c.id).catch(()=>{});oc=null;toast("Oflayn nusxa topilmadi: internetdan ochiladi")}}let pg=c.pages||PGC[c.id]||(oc&&oc.pages);if(!pg){if(c.vip&&SRV&&!isPrem()&&!adminOn()&&!S.gt)return needLogin("Bu bob obunachilar uchun. Tanga bilan ochish uchun akkauntga kiring");if(!oc&&!S.gt&&!adminOn()&&SRV&&i>=FREE)return needLogin();toast("Yuklanmoqda...");try{const rr=await api("/api/chapter/"+m.id+"/"+c.id+(d.buy=="1"?"?buy=1":""));pg=PGC[c.id]=rr.pages;if(rr.coins)coinSpent(rr.coins)}catch(e){if(e.need=="login")return needLogin(e.message);if(e.need=="coin")return coinAsk(m,c,e);if(e.need=="coins")return coinLack(m,c,e);if(e.need=="vip")return vipDialog();return toast("Bobni yuklab bo'lmadi: "+e.message)}}
if(oc){const ck="o"+c.id;if(PGC[ck])pg=PGC[ck];else{pg=await Promise.all(pg.map(async p=>({u:(await blobUrl(p.u||p))||(p.u||p),w:p.w,h:p.h})));PGC[ck]=pg}}
if(d.rep)ST.pop();
if(!d.nr){m.reads=(m.reads||0)+1;c.views=(c.views||0)+1;if(SRV)api("/api/read/"+m.id+"/"+c.id,{method:"POST"}).catch(()=>{});if(!S.read.includes(m.id))S.read.push(m.id);save()}
const hz=S.dir=="l"||S.dir=="r",lk=(S.likes||{})[c.id],pv=cs[i-1],nx=cs[i+1],ar=(x,t)=>x?`<button data-a="read" data-rep="1" data-id="${m.id}" data-c="${x.id}">${t}</button>`:`<button disabled>${t}</button>`;
ov(`<!--rd--><div class="rb"><button data-a="back">‹</button><div class="rtt"><b>${E(m.title)} · ${cl(c)}</b><small id="rp">1/${pg.length} · 0%</small></div><button data-a="rlist" data-id="${m.id}" data-c="${c.id}">☰</button><button data-a="rset" data-id="${m.id}" data-c="${c.id}">⚙</button><div class="rbar"><i id="rpb"></i></div></div><div class="pgs${hz?" hz "+S.dir:""}" id="pgs">${pg.map((p,k)=>{const u=p.u||p;return (!hz&&(k==1||(k>1&&k%12==0))?adS():"")+`<img src="${u}" draggable="false" decoding="async"${p.w?` loading="lazy" style="aspect-ratio:${p.w}/${p.h}"`:""}>`}).join("")}${hz?"":adS()+(isPrem()?"":promoH())+cmBox(m.id,c.id)}</div><div class="rf"><button class="lk${lk?" on":""}" data-a="rlike" data-id="${m.id}" data-c="${c.id}">${lk?"♥":"♡"} <span id="lc">${c.likes||0}</span></button><button data-a="cmsheet" data-id="${m.id}" data-c="${c.id}">💬</button><span style="flex:1"></span>${ar(pv,"‹")}${ar(nx,"›")}</div>`);
{const o=$("#o");o.scrollTop=0;const g=$("#pgs");if(g)g.scrollLeft=0}trk(pg.length,hz,m.id,c.id);resumeAt(m.id,c.id,hz,pg.length);setTimeout(cmInit,1500)};

/* ---- profil ---- */
function prof(){return `${adS()}<div class="pf"><div class="av">${S.avatar?`<img src="${S.avatar}">`:E((S.name[0]||"?").toUpperCase())}</div><button class="pen" data-a="edit">✎</button><h2>${E(S.name)}</h2>${S.gu?`<p class="mu" style="margin:2px 0 0">${E(S.gu.email||"")}</p>`:""}</div><div class="menu">${[...(S.gt?[]:[["glog","Google orqali kirish"]]),...(S.gt&&!S.bd?[["bdask","Tug'ilgan sanani kiritish"]]:[]),["wal","🪙 Tangalarim"],["mem","Ma'lumot va xotira"],["idc","ID ma'lumotingiz"],["nlist","Bildirishnoma"+(UB()?` <span class="bdg">${UB()}</span>`:"")],["sub","Obuna olish"],["soon","Tarjimonlikka so'rov yuborish"],["soon","Qo'llab-quvvatlash (Donat)"],["ord","Ilova buyurtma berish"],["t18",(S.h18?"⬜":"✅")+" 18+ asarlar ko'rinsin"]].map(x=>`<button data-a="${x[0]}">${x[1]}</button>`).join("")}${S.gt?'<button data-a="gout">Akkauntdan chiqish</button>':""}${adminOn()?'<button class="red" data-a="adm">Admin paneli</button>':""}</div><div class="ft" id="idbox">ID: <b>${S.uid.replace(/(\d{4})(?=\d)/g,"$1 ")}</b><br><span class="mu">Nusxalash uchun ikki marta bosing</span><br>Hisob: ${S.bal} so'm<br><span class="mu">Versiya: ${VER||"-"} · Server: ${SRV?"ulangan":"yo'q"}</span></div>`}
act.soon=()=>toast("Tez orada");
act.edit=()=>{AV=S.avatar;ov(`<h3>Profilni tahrirlash</h3><label class="bt2">Rasm tanlash<input type="file" accept="image/*" id="av" hidden></label>${fl("Ismingiz",`<input class="in" id="nm" value="${E(S.name)}" placeholder="Masalan: Ali">`)}<button class="btn" data-a="psave">Saqlash</button>`)};
act.psave=()=>{S.name=$("#nm").value.trim()||S.name;S.avatar=AV;save();closeOv();render()};
act.mem=()=>{const o=S.off||{},ks=Object.keys(o);ov(`<h3>Ma'lumot va xotira</h3><button class="btn" data-a="clr">Keshni tozalash</button><p class="mu">Kesh faqat vaqtinchalik rasmlarni tozalaydi, yuklab olingan boblarga tegmaydi.</p><h4>Yuklab olinganlar (oflayn)</h4>${ks.map(k=>`<div class="row"><b style="flex:1">${E(o[k].title)} <span class="mu">${Object.keys(o[k].ch).length} bob</span></b><button data-a="dlx" data-id="${k}">🗑</button></div>`).join("")||'<p class="mu">Hali hech narsa yuklab olinmagan.</p>'}`)};
act.clr=async()=>{try{for(const k of await caches.keys())await caches.delete(k)}catch(e){}toast("Kesh tozalandi ✓ Yuklab olingan boblar saqlanib qoladi")};
act.idc=()=>ov(`<h3>ID ma'lumotingiz</h3><input class="in" id="idi" placeholder="ID raqamingizni kiriting" inputmode="numeric"><button class="btn" data-a="idgo">Tekshirish</button><div id="idr"></div>`);
act.idgo=async()=>{const v=$("#idi").value.replace(/\s/g,""),r=$("#idr");
if(await sha(v)==HC){ST.pop();return gate()}
if(v==S.uid){const L=S.read.map(id=>(S.manga.find(m=>m.id==id)||{}).title).filter(Boolean);return r.innerHTML=`<p>Siz ${L.length} ta manga o'qigansiz.</p>${L.map(t=>`<div class="ch">${E(t)}</div>`).join("")}`}
r.innerHTML=/^\d{15,30}$/.test(v)?'<p class="er">🚫 Ushbu ID raqam sizga tegishli emas</p>':'<p class="er">ID raqamingizni to\'g\'ri kiriting</p>'};

/* ---- admin paneli ---- */
function gate(){ov(`<h3>Admin kirish</h3><input class="in" id="pw" type="password" placeholder="Parol" autocomplete="off"><button class="btn" data-a="pwgo">Kirish</button><div id="pr"></div>`)}
act.adm=()=>{if(!adminOn())return toast("Kirish mumkin emas, siz admin emassiz");S.lvl?panel():gate()};
const pwLocal=async()=>{const r=$("#pr");if(Date.now()<(S.lock||0))return r.innerHTML='<p class="er">Juda ko\'p urinish. 10 daqiqadan keyin qayta urining.</p>';
const h=await sha($("#pw").value),L=h==H2?2:h==H1?1:0;
if(!L){S.fail=(S.fail||0)+1;if(S.fail>=5){S.lock=Date.now()+6e5;S.fail=0}save();return r.innerHTML='<p class="er">Kirish mumkin emas: parol noto\'g\'ri</p>'}
S.fail=0;if(!S.admins.includes(S.uid))S.admins.push(S.uid);S.ok=Date.now();S.lvl=L;save();ST.pop();render();panel()};
act.pwgo=async()=>{if(!SRV)return pwLocal();const r=$("#pr");try{const j=await api("/api/auth",{method:"POST",body:{password:$("#pw").value}});S.tok=j.token;S.lvl=j.lvl;if(!S.admins.includes(S.uid))S.admins.push(S.uid);S.ok=Date.now();save();await loadBaza().catch(()=>{});ST.pop();render();panel()}catch(e){r.innerHTML=`<p class="er">${E(e.message)}</p>`}};
act.tgive=()=>ov(`<h3>🪙 Tanga berish</h3><input class="in" id="tg_u" inputmode="numeric" placeholder="Foydalanuvchi ID raqami"><input class="in" id="tg_n" type="number" min="1" placeholder="Nechta tanga"><button class="btn" data-a="tgsend">Berish</button>`);
act.tgsend=async()=>{if(!need())return;const uid=$("#tg_u").value.replace(/\s/g,""),n=+$("#tg_n").value;if(!uid||!(n>0))return toast("ID va tanga sonini yozing");try{await api("/api/admin/coins/give",{method:"POST",body:{uid,n}});$("#tg_n").value="";toast(n+" tanga berildi ✓")}catch(e){toast(e.message)}};
function panel(){ov(`<h3>Admin paneli (${S.lvl}-daraja)</h3><div class="menu"><button data-a="mlist">Mangalarni tahrirlash</button><button data-a="rlman">Reels boshqaruvi</button><button data-a="tarif">Obuna tarifi</button><button data-a="scan">Tozalash (skaner)</button><button data-a="site">Sayt manzili</button><button data-a="tgive">🪙 Tanga berish</button><button data-a="nsend">Bildirishnoma yuborish</button><button data-a="ptest">Push sinash</button><button data-a="alist">Reklamalar</button><button data-a="stat">Statistika</button>${S.lvl==2?`<button data-a="baza">Baza</button><button data-a="ver">Ilova versiyasi</button><button data-a="prem">Obuna berish</button><div class="sw" data-a="shield"><span>Screenshot bloklash</span><i class="tg${SHIELD?" on":""}"><b></b></i></div>`:""}</div><button class="red" data-a="alogout" style="margin-top:12px;width:100%">Admin paneldan chiqish</button>`)}
act.mlist=()=>{if(!need())return;ov(`<!--ml--><h3>${adminOn()?"Mangalar":"Mening mangalarim"}</h3>${[...mine()].sort((a,b)=>b.id-a.id).map(m=>`<div class="row cr2"><img src="${m.cover}" class="th"><b>${m.off?"⏸ ":""}${E(m.title)}</b><span><button data-a="clist" data-id="${m.id}">📑</button><button data-a="lnk" data-id="${m.id}">🔗</button><button data-a="medit" data-id="${m.id}">✎</button><button data-a="mdel" data-id="${m.id}">🗑</button></span></div>`).join("")}`)};
act.medit=d=>{if(need())mform(S.manga.find(m=>m.id==d.id))};
act.mdel=async d=>{if(need()&&confirm("Manga o'chirilsinmi?")){if(SRV){try{await api("/api/admin/manga/"+d.id,{method:"DELETE"});await sync();const x=S.manga.find(m=>m.id==id);if(x&&d.off!==undefined&&!!x.off!==d.off)alert("Faolsizlik saqlanmadi: API serveri eski kodda. Serverni yangilang.")}catch(e){return toast("Xato: "+e.message)}}else S.manga=S.manga.filter(m=>m.id!=d.id);for(const k in S.saved)S.saved[k]=S.saved[k].filter(i=>i!=d.id);save();ST.pop();act.mlist();render()}};
act.baza=async()=>{if(S.lvl<2||!need())return;if(SRV){try{await loadBaza()}catch(e){return toast(e.message)}}ov(`<h3>Baza</h3>${S.baza.map((b,i)=>`<div class="row"><b>Baza ${i+1}</b><span class="mu">${E(b.cloud)}</span><span><button style="font-size:13px;color:#4ade80" data-a="btest" data-i="${i}">Sinash</button><button data-a="bdel" data-i="${i}">🗑</button></span></div>`).join("")||'<p class="mu">Hali baza yo\'q</p>'}<h4>Yangi baza qo'shish</h4>${fl("Cloud name",`<input class="in" id="b_c" placeholder="Masalan: dxyz12abc">`)}${fl("Upload preset (Unsigned)",`<input class="in" id="b_p" placeholder="Masalan: animanxwa">`)}<button class="btn" data-a="badd">Qo'shish</button>`)};
act.badd=async()=>{const c=$("#b_c").value.trim(),p=$("#b_p").value.trim();if(!c||!p)return toast("Ikkala maydonni to'ldiring");if(!need())return;if(SRV){try{await api("/api/admin/baza",{method:"POST",body:{cloud:c,preset:p}});await loadBaza()}catch(e){return toast(e.message)}}else{S.baza.push({cloud:c,preset:p});save()}ST.pop();act.baza()};
act.bdel=async d=>{if(S.lvl<2||!need())return;if(SRV){try{await api("/api/admin/baza/"+(+d.i),{method:"DELETE"});await loadBaza()}catch(e){return toast(e.message)}}else{S.baza.splice(+d.i,1);save()}ST.pop();act.baza()};

/* ---- "+" : manga va bob qo'shish ---- */
function add(){return `<h3>Qo'shish</h3><button class="big" data-a="mform0">Manga qo'shish</button><button class="big" data-a="cpick">BOB qo'shish</button>`}
act.mform0=()=>need()&&mform();
const gchips=()=>[...new Set([...allGenres(),...G])].map(g=>chip("gtog",g,G.includes(g))).join("");
act.gtog=d=>{G=G.includes(d.v)?G.filter(x=>x!=d.v):[...G,d.v];$("#gc").innerHTML=gchips()};
act.gadd=()=>{const v=$("#gx").value.trim();if(v&&!G.includes(v))G.push(v);$("#gx").value="";$("#gc").innerHTML=gchips()};
let FV={};
const TY2=[["Manga","🇯🇵","Yaponiya"],["Manhwa","🇰🇷","Koreya"],["Manhua","🇨🇳","Xitoy"],["Novella","📖","Roman"]].map(x=>[x[0],`<i>${x[1]}</i><b>${x[0]}</b><small>${x[2]}</small>`]);
const fl=(t,h)=>`<div class="fl"><span class="lb">${t}</span>${h}</div>`;
const seg=(k,o,c="")=>`<div class="seg ${c}" data-k="${k}">${o.map(x=>`<button type="button" class="${x[0]}${FV[k]==x[0]?" on":""}" data-a="seg" data-k="${k}" data-v="${x[0]}">${x[1]}</button>`).join("")}</div>`;
act.seg=d=>{FV[d.k]=d.v;document.querySelectorAll(`.seg[data-k="${d.k}"] button`).forEach(b=>b.classList.toggle("on",b.dataset.v==d.v))};
const vv=x=>x&&x!="-"?E(x):"";
function mform(m){const d=m||{title:"",desc:"",author:"",studio:"",genres:[],tags:[],type:"Manga",status:"Ongoing",pay:"Bepul",vols:0,seasons:0,year:new Date().getFullYear(),cover:""};G=[...d.genres];CV=d.cover;CVS=(d.covers||[]).map(c=>({u:c.u,n:c.n||0}));FV={type:d.type,status:d.status,pay:d.pay,age:d.age||0};
ov(`<h3>${m?"Mangani tahrirlash":"Manga qo'shish"}</h3><div id="mf" data-id="${m?m.id:""}">
${fl("Nomi *",`<input class="in" id="f_title" placeholder="Masalan: Soya ovchisi" value="${vv(d.title)}">`)}
${fl("Inglizcha nomi (qidiruv va Google uchun)",`<input class="in" id="f_en" value="${E(d.titleEn||"")}">`)}
${fl("Ruscha nomi (qidiruv va Google uchun)",`<input class="in" id="f_ru" value="${E(d.titleRu||"")}">`)}
${fl("Yaponcha nomi",`<input class="in" id="f_ja" value="${E(d.titleJa||"")}">`)}
${fl("Yaponcha nomining inglizcha yozilishi",`<input class="in" id="f_jen" placeholder="Masalan: Shingeki no Kyojin" value="${E(d.titleJaEn||"")}">`)}
${fl("Tavsif",`<textarea class="in" id="f_desc" placeholder="Manga haqida qisqacha yozing...">${E(d.desc)}</textarea>`)}
<div class="two">${fl("Muallif",`<input class="in" id="f_author" placeholder="Masalan: Chugong, Koge" value="${vv(d.author)}">`)}${fl("Studiya",`<input class="in" id="f_studio" placeholder="Masalan: Studio Dragon" value="${vv(d.studio)}">`)}</div>
${fl("Chiqqan yili",`<input class="in" id="f_year" type="number" placeholder="2024" value="${d.year||""}">`)}
${fl("Qaysi tarjimondan olindi",`<input class="in" id="f_trn" placeholder="Masalan: Akito Telegram kanali" value="${vv(d.trName||"")}">`)}${fl("Tarjimon havolasi",`<input class="in" id="f_tru" placeholder="https://t.me/Akito_Manga" value="${vv(d.trUrl||"")}">`)}${adminOn()?`<label class="mu"><input type="checkbox" id="f_off" ${d.off?"checked":""}> Faolsiz (hammadan yashirish)</label>`:""}
${fl("Turi",seg("type",TY2,"ty"))}
${fl("Holat",seg("status",[["Ongoing","⏳ Ongoing"],["Tugallangan","✅ Tugallangan"]]))}
${fl("Yosh chegarasi (18+ yosh kattalarga ko'rinadi, kichiklarga umuman chiqmaydi)",seg("age",[[0,"Hamma"],[6,"6+"],[12,"12+"],[13,"13+"],[16,"16+"],[18,"18+"]]))}
<div class="two">${fl("Jildlar soni (0 = yo'q)",`<input class="in" id="f_vols" type="number" min="0" value="${d.vols}">`)}${fl("Fasllar soni (0 = yo'q)",`<input class="in" id="f_seasons" type="number" min="0" value="${d.seasons}">`)}</div>
${fl("Janrlar (bir nechtasini tanlang)",`<div class="chips" id="gc">${gchips()}</div><div class="two"><input class="in" id="gx" placeholder="Boshqa janr (o'zingiz yozing)"><button class="bt2" data-a="gadd">Qo'shish</button></div>`)}
${fl("Teglar (vergul yoki Enter bilan qo'shing)",(TAGS=[...(d.tags||[])],tbHTML()))}
${fl("Muqova rasmi (7:10)",`<label class="bt2">Rasm tanlash<input type="file" accept="image/*" id="f_cover" hidden></label><br><img id="cp" class="pv" src="${CV}" ${CV?"":"hidden"}>`)}
${fl("Qo'shimcha muqovalar (jildlar uchun, almashib ko'rinadi)",`<label class="bt2">Rasmlar tanlash<input type="file" accept="image/*" id="f_covers" multiple hidden></label><div id="cvl">${cvRows()}</div>`)}
<button class="btn" data-a="msave">${m?"Saqlash":"Manga qo'shish"}</button></div>`)}
act.msave=async()=>{if(!need())return;const g=i=>$("#f_"+i).value.trim(),id=$("#mf").dataset.id;if(!g("title"))return toast("Nomini yozing");
let cv=CV;if(cv.startsWith("data:image/jpeg")&&(S.baza.length||S.r2)){try{cv=await up(await(await fetch(cv)).blob())}catch(e){toast("Muqova bazaga yuklanmadi: "+e.message)}}
const covers=[];for(const c of CVS){let u=c.u;if(u.startsWith("data:image/jpeg")&&(S.baza.length||S.r2)){try{toast("Muqovalar yuklanmoqda "+(covers.length+1)+"/"+CVS.length);u=await up(await(await fetch(u)).blob());c.u=u}catch(e){return toast("Muqova yuklanmadi: "+e.message)}}covers.push({u,n:c.n})}
const d={covers,title:g("title"),desc:g("desc"),author:g("author"),studio:g("studio"),year:+g("year")||0,type:FV.type,status:FV.status,pay:FV.pay,age:+FV.age||0,vols:+g("vols")||0,seasons:+g("seasons")||0,genres:G,titleEn:g("en"),titleRu:g("ru"),titleJa:g("ja"),titleJaEn:g("jen"),trName:g("trn"),trUrl:g("tru"),...($("#f_off")?{off:$("#f_off").checked}:{}),tags:tbAll(),cover:cv||art(g("title"),3)};
if(SRV){try{await api(id?"/api/admin/manga/"+id:"/api/admin/manga",{method:id?"PUT":"POST",body:d});await sync()}catch(e){return toast("Xato: "+e.message)}}else if(id)Object.assign(S.manga.find(m=>m.id==id),d);else S.manga.push({id:Math.max(0,...S.manga.map(m=>m.id))+1,reads:0,chapters:[],...d});
save();doneBack();render();toast("Saqlandi");
if(SRV&&covers.length){const x=S.manga.find(m=>id?m.id==id:m.title==d.title);if(x&&!(x.covers||[]).length)alert("Qo'shimcha muqovalar serverda saqlanmadi. server.js ni yangilash kerak.")}};
async function up(b,rt){if(S.r2===undefined&&SRV&&S.tok){try{await loadBaza()}catch(e){}}
if(S.r2){try{const sg=await api("/api/admin/sign",{method:"POST",body:{type:b.type||"application/octet-stream"}}),pr=await fetch(sg.url,{method:"PUT",headers:{"Content-Type":b.type||"application/octet-stream"},body:b});if(!pr.ok)throw Error("R2 "+pr.status);return sg.pub}catch(e){if(b.size>40e6)throw Error("To'g'ridan-to'g'ri yuklash ishlamadi ("+e.message+"). R2 bucket CORS ga PUT ruxsatini qo'shing.")}
const r=await fetch(SRV+"/api/admin/up",{method:"POST",headers:{Authorization:"Bearer "+S.tok,"Content-Type":b.type||"application/octet-stream"},body:b}),j=await r.json().catch(()=>({}));if(!r.ok)throw Error(j.error||"Yuklash xatosi "+r.status);return j.url}
let err;for(const z of S.baza){try{const f=new FormData();f.append("file",b);f.append("upload_preset",z.preset);const j=await(await fetch(`https://api.cloudinary.com/v1_1/${z.cloud}/${rt||"image"}/upload`,{method:"POST",body:f})).json();if(j.secure_url)return j.secure_url;err=j.error&&j.error.message}catch(e){err=e.message}}throw Error(err||"Baza qo'shilmagan (Admin paneli → Baza)")}
act.cpick=()=>{if(!need())return;ov(`<h3>Qaysi mangaga BOB qo'shiladi?</h3>${mine().map(m=>`<div class="row" data-a="cform" data-id="${m.id}"><img src="${m.cover}" class="th"><b style="flex:1">${E(m.title)}</b>›</div>`).join("")}`)};
act.cform=d=>{CM=S.manga.find(x=>x.id==d.id);PG=[];FV={vip:0};ov(`<div class="row"><img src="${CM.cover}" class="th"><b style="flex:1">${E(CM.title)}</b></div><div class="t3">${fl("Fasl",`<input class="in" id="c_s" type="number" min="0" placeholder="ixtiyoriy">`)}${fl("Jild",`<input class="in" id="c_v" type="number" min="0" placeholder="ixtiyoriy">`)}${fl("BOB *",`<input class="in" id="c_n" inputmode="text" placeholder="Masalan: 1 yoki 1-10">`)}</div>${fl("Sarlavha (ixtiyoriy)",`<input class="in" id="c_t" placeholder="Masalan: Uyg'onish">`)}${fl("Bob turi",seg("vip",[[1,"Obuna"],[0,"Bepul"]]))}${fl("Sahifalar",`<label class="bt2">PDF yoki JPG / PNG / WEBP tanlash<input type="file" id="c_f" multiple accept=".pdf,image/png,image/jpeg,image/webp" hidden></label>`)}<div id="pl"></div><p id="cs" class="mu"></p><button class="btn" data-a="csave">Bobni qo'shish</button>`)};
function plist(){$("#pl").innerHTML=PG.map((b,i)=>`<div class="row"><img class="th" loading="lazy" decoding="async" src="${URL.createObjectURL(b)}"><b style="flex:1">${i+1}-bo'lak <span class="mu">${Math.round(b.size/1024)} KB</span></b><span><button data-a="pm" data-i="${i}" data-d="-1">↑</button><button data-a="pm" data-i="${i}" data-d="1">↓</button><button data-a="px" data-i="${i}">✕</button></span></div>`).join("");$("#cs").textContent=PG.length?`${PG.length} ta bo'lak · jami ${(PG.reduce((a,b)=>a+b.size,0)/1048576).toFixed(1)} MB`:""}
act.pm=d=>{const i=+d.i,j=i+ +d.d;if(j<0||j>=PG.length)return;[PG[i],PG[j]]=[PG[j],PG[i]];plist()};
act.px=d=>{PG.splice(+d.i,1);plist()};
const MAXW=1440,CUT=1500,CH=()=>CM&&CM.type=="Manga"?15000:CUT;
const dim=f=>new Promise(r=>{const i=new Image(),u=URL.createObjectURL(f);i.onload=()=>{URL.revokeObjectURL(u);r([i.naturalWidth,i.naturalHeight])};i.onerror=()=>r([0,0]);i.src=u});
function cutAt(s,y,e){const h=Math.min(240,e-y-500);if(h<=0)return e;const c=document.createElement("canvas");c.width=s.width;c.height=h;const x=c.getContext("2d",{willReadFrequently:true});x.drawImage(s,0,e-h,s.width,h,0,0,s.width,h);const d=x.getImageData(0,0,s.width,h).data;
for(let r=h-1;r>=0;r--){let lo=255,hi=0;for(let i=0;i<s.width;i+=6){const k=(r*s.width+i)*4,l=(d[k]+d[k+1]+d[k+2])/3;if(l<lo)lo=l;if(l>hi)hi=l}if(hi-lo<6)return e-h+r+1}return e}
async function enc(s,y,h){const c=document.createElement("canvas");c.width=s.width;c.height=h;c.getContext("2d").drawImage(s,0,y,s.width,h,0,0,s.width,h);let b;
for(const q of [.95,.9,.85,.78]){b=await new Promise(r=>c.toBlob(r,"image/webp",q));if(!b||b.type!="image/webp"){b=null;break}if(b.size<1.6e6)break}
if(!b)b=await new Promise(r=>c.toBlob(r,"image/jpeg",.92));b.w=s.width;b.h=h;c.width=c.height=0;return b}
async function pack(s){const o=[];let y=0;while(y<s.height){let e=Math.min(s.height,y+CH());if(e<s.height)e=cutAt(s,y,e);o.push(await enc(s,y,e-y));y=e}return o}
async function addImg(f){const[w]=await dim(f);if(!w)throw Error("rasm emas");let b;try{b=await createImageBitmap(f,w>MAXW?{resizeWidth:MAXW,resizeQuality:"high"}:{})}catch(e){b=await createImageBitmap(f)}
for(const x of await pack(b))PG.push(x);b.close&&b.close()}
async function pdfPages(f){if(!window.pdfjsLib)return toast("PDF kutubxonasi yuklanmadi (internetni tekshiring)");pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
const pdf=await pdfjsLib.getDocument({data:await f.arrayBuffer()}).promise;
for(let i=1;i<=pdf.numPages;i++){$("#cs").textContent=`PDF: ${i}/${pdf.numPages} sahifa tayyorlanmoqda...`;const p=await pdf.getPage(i),v0=p.getViewport({scale:1}),v=p.getViewport({scale:Math.min(3,MAXW/v0.width)}),c=document.createElement("canvas");c.width=Math.round(v.width);c.height=Math.round(v.height);const g=c.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,c.width,c.height);await p.render({canvasContext:g,viewport:v}).promise;for(const x of await pack(c))PG.push(x);c.width=c.height=0;p.cleanup()}
await pdf.destroy()}
act.csave=async()=>{if(!need())return;const R=$("#c_n").value.trim().replace(",",".").match(/^(\d+(?:\.\d+)?)(?:\s*-\s*(\d+))?$/);if(!R)return toast("BOB raqami: 1 yoki 1-10");const n=R[1],to=+R[2]||0;if(!PG.length)return toast("Sahifalarni tanlang");const urls=[];
let k=0,done=0,fail=null;const w=async()=>{while(k<PG.length&&!fail){const i=k++;try{let u,er;for(let t=0;t<3&&!u;t++){try{u=await up(PG[i])}catch(e){er=e}}if(!u)throw er;urls[i]=u;$("#cs").textContent=`Yuklanmoqda ${++done}/${PG.length}...`}catch(e){fail=e}}};
await Promise.all([w(),w(),w()]);if(fail)return $("#cs").textContent="Xato: "+fail.message;
const ch={season:+$("#c_s").value||0,vol:+$("#c_v").value||0,num:+n,to,title:$("#c_t").value.trim(),vip:+FV.vip?1:0,pages:urls.map((u,i)=>({u,w:PG[i].w,h:PG[i].h}))};
if(SRV){try{$("#cs").textContent="Saqlanmoqda...";await api("/api/admin/manga/"+CM.id+"/chapter",{method:"POST",body:ch});await sync()}catch(e){return $("#cs").textContent="Xato: "+e.message}}else CM.chapters.push({id:Date.now(),at:Date.now(),...ch});
save();doneBack();render();toast("BOB qo'shildi")};

/* ---- bir nechta muqova ---- */
let CVS=[];
const CVMAX=20,CVT=3500;
const covList=m=>[m.cover,...(m.covers||[]).map(c=>c.u)].filter(Boolean);
function cvRows(){return CVS.map((c,i)=>`<div class="cvr"><img src="${E(c.u)}" class="th"><label class="mu">Jild <input class="in cvn" type="number" min="0" data-i="${i}" value="${c.n||""}"></label><button type="button" class="bt2" data-a="cvdel" data-i="${i}">✕</button></div>`).join("")}
const cvDraw=()=>{const e=$("#cvl");if(e)e.innerHTML=cvRows()};
act.cvdel=d=>{CVS.splice(+d.i,1);cvDraw()};
document.addEventListener("input",e=>{const t=e.target;if(t.classList.contains("cvn"))CVS[+t.dataset.i].n=Math.max(0,+t.value||0)});
function volStrip(m){const l=[...(m.covers||[])].sort((a,b)=>(a.n||1e9)-(b.n||1e9));if(!l.length)return"";return `<p class="chl">Muqovalar:</p><div class="vols">${l.map(c=>`<figure data-a="cvbig" data-u="${E(c.u)}"><img src="${E(c.u)}" loading="lazy" draggable="false">${c.n?`<figcaption>${+c.n}-jild</figcaption>`:""}</figure>`).join("")}</div>`}
act.cvbig=d=>{const x=document.createElement("div");x.className="cvbig";x.innerHTML=`<img src="${E(d.u)}" draggable="false">`;x.onclick=()=>x.remove();document.body.appendChild(x)};
/* ekranda ko'rinib turgan muqovalarni navbat bilan almashtiradi */
setInterval(()=>{if(document.hidden)return;const step=Math.floor(Date.now()/CVT);
document.querySelectorAll("img[data-cv]").forEach(img=>{const m=S.manga.find(x=>x.id==img.dataset.cv);if(!m||!(m.covers||[]).length)return;
const r=img.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>innerHeight||r.right<0||r.left>innerWidth)return;
const l=covList(m),u=l[(step+ +m.id)%l.length];if(img.getAttribute("src")==u||img.dataset.next==u)return;
img.dataset.next=u;const pre=new Image();pre.onload=()=>{if(!img.isConnected)return;img.src=u;if(img.animate)img.animate([{opacity:.15,transform:"scale(1.07)"},{opacity:1,transform:"scale(1)"}],{duration:700,easing:"ease-out"})};pre.onerror=()=>{delete img.dataset.next};pre.src=u})},500);

/* ---- hodisalar ---- */
let lt=0;
document.addEventListener("click",e=>{const b=e.target.closest("#idbox");if(b){const n=Date.now();if(n-lt<400){lt=0;copy(S.uid,"ID nusxalandi ✓");b.classList.remove("flash");void b.offsetWidth;b.classList.add("flash")}else lt=n}
const a=e.target.closest("[data-a]");if(a&&act[a.dataset.a])act[a.dataset.a](a.dataset,a)});
document.addEventListener("input",e=>{if(e.target.id=="qi"){Q=e.target.value;$("#sg").innerHTML=sres().map(card).join("")||'<p class="mu">Hech narsa topilmadi</p>'}});
document.addEventListener("change",async e=>{const t=e.target;if(!t.files||!t.files[0])return;
if(t.id=="f_cover"){CV=await toUrl(t.files[0],720,1028,true);$("#cp").src=CV;$("#cp").hidden=false}
else if(t.id=="f_covers"){const L=[...t.files];t.value="";for(const f of L){if(CVS.length>=CVMAX){toast("Ko'pi bilan "+CVMAX+" ta muqova");break}try{const u=await toUrl(f,720,1028,true),used=CVS.map(c=>c.n);CVS.push({u,n:Math.max(0,...used)+1})}catch(e){toast("Rasmni o'qib bo'lmadi: "+f.name)}}cvDraw()}
else if(t.id=="av")AV=await toUrl(t.files[0],240,240);
else if(t.id=="n_i"){NI=await toUrl(t.files[0],1000,1000);const p=$("#np2");p.src=NI;p.hidden=false}
else if(t.id=="e_f"){const L=[...t.files];t.value="";PG=[];for(const f of L){try{if(/pdf/i.test(f.type+f.name))await pdfPages(f);else await addImg(f)}catch(e){toast("Faylni o'qib bo'lmadi: "+f.name)}}EP.push(...PG.map(b=>({b,w:b.w,h:b.h})));PG=[];$("#cs").textContent="";eplist()}
else if(t.classList&&t.classList.contains("e_r")){const i=+t.dataset.i;PG=[];try{await addImg(t.files[0])}catch(e){toast("Rasmni o'qib bo'lmadi")}EP.splice(i,1,...PG.map(b=>({b,w:b.w,h:b.h})));PG=[];t.value="";eplist()}
else if(t.id=="c_f"){const L=[...t.files];t.value="";for(let i=0;i<L.length;i++){const f=L[i];$("#cs").textContent=`Tayyorlanmoqda: fayl ${i+1}/${L.length}...`;try{if(/pdf/i.test(f.type+f.name))await pdfPages(f);else await addImg(f)}catch(e){toast("Faylni o'qib bo'lmadi: "+f.name)}plist()}}});
document.addEventListener("contextmenu",e=>{if(!/INPUT|TEXTAREA/.test(e.target.tagName))e.preventDefault()});
document.addEventListener("dragstart",e=>e.preventDefault());

/* ---- ilova havolasi: animanxwa://manhwa/{id}/{bobId} ---- */
const slug=t=>String(t).toLowerCase().replace(/[ʻ'’‘`]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"");
act.lnk=d=>{if(!need())return;const m=S.manga.find(x=>x.id==d.id),pre=S.site?S.site.replace(/\/+$/,"")+"/":"animanxwa://",b=pre+m.type.toLowerCase()+"/"+(slug(m.title)||m.id);
const L=(t,u)=>`<div class="row" data-a="cpy" data-u="${E(u)}"><span><b>${t}</b><br><span class="mu" style="word-break:break-all">${E(u)}</span></span><span>⧉</span></div>`;
ov(`<h3>Havolalar</h3><p class="mu">Bosib nusxalang.${S.site?"":" Sayt manzili kiritilmagan, shuning uchun ilova havolalari ko'rsatilmoqda."}</p>${L("Manga sahifasi",b)}${[...m.chapters].sort((a,c)=>a.num-c.num).map(c=>L(c.num+"-bob",b+"/"+c.num)).join("")}`)};
act.cpy=d=>copy(d.u,"Havola nusxalandi ✓");
act.site=()=>{if(need())ask("Sayt manzili",S.site||"",u=>{S.site=u.replace(/\/+$/,"");save();toast("Saqlandi ✓")},"https://....github.io/...")};
act.btest=async d=>{const z=S.baza[+d.i];toast("Sinalmoqda...");try{const f=new FormData();f.append("file","data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADElEQVR4nGN4KKsHAAMPAS39S+cAAAAAAElFTkSuQmCC");f.append("upload_preset",z.preset);const j=await(await fetch(`https://api.cloudinary.com/v1_1/${z.cloud}/image/upload`,{method:"POST",body:f})).json();toast(j.secure_url?"Baza ishlayapti ✓":"Xato: "+(j.error&&j.error.message))}catch(e){toast("Xato: "+e.message)}};
const dl=u=>{const lg=/^[a-z][\w+.-]*:\/\/login\/?\?(.*)$/i.exec(String(u||""));if(lg){const q=new URLSearchParams(lg[1]);return gfinish(q.get("code")||"",q.get("n")||"")}
if(/^[a-z][\w+.-]*:\/\/profile\/?$/i.test(String(u||""))){closeOv();TAB="prof";render();return}
if(/^[a-z][\w+.-]*:\/\/coins\/?(\?.*)?$/i.test(String(u||""))){closeOv();TAB="home";render();setTimeout(()=>{act.wal();if(/claim=1/.test(u))autoClaim()},300);return}
const p=String(u||"").replace(/^[a-z][\w+.-]*:\/\//i,"").split(/[?#]/)[0].split("/").filter(Boolean).map(x=>decodeURIComponent(x).toLowerCase());
if(!/^(manga|manhwa|manhua|novella)$/.test(p[0]||"")||!p[1])return;
const g=S.manga.find(m=>m.type.toLowerCase()==p[0]&&slug(m.title)==p[1])||S.manga.find(m=>slug(m.title)==p[1])||S.manga.find(m=>m.id==p[1]);
if(!g){if(SRV&&!dl.t){dl.t=1;return sync().then(()=>{dl(u);dl.t=0})}return toast(S.gt?"Manga topilmadi":"Manga topilmadi. Agar u 18+ bo'lsa, Google orqali kiring")}closeOv();detail(g.id);
const c=p[2]&&(g.chapters.find(c=>c.num==p[2])||g.chapters.find(c=>c.id==p[2]));if(c)act.read({id:g.id,c:c.id})};
const CA=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.App;
/* ---- tartiblash, orqaga tugmasi, majburiy yangilash, bildirishnoma, o'qish yo'nalishi ---- */
const tsM=m=>Math.max(m.at||0,...(m.chapters||[]).map(c=>c.at||0));const byId=l=>[...l].sort((a,b)=>tsM(b)-tsM(a)||b.id-a.id);
act.srt=()=>{S.sort=S.sort=="desc"?"asc":"desc";save();render()};
act.ord=()=>window.open("https://telegram.me/Shadow_Sxi","_blank");
const UB=()=>NL.filter(n=>n.at>(S.nseen||0)).length;
function onBack(){
if(UPD)return CA.exitApp();
const af=$("#af");if(af)return af.dataset.ok?act.afx():0;
const np=$("#np");if(np)return act.nx({t:np.dataset.t});
const dg=$(".dg");if(dg)return dg.remove();
const sh=$("#sh");if(sh&&!sh.hidden)return act.shx({});
if(ST.length)return act.back();
if(TAB!="home"){TAB="home";return render()}
if(Date.now()-bk<2500)return CA.exitApp();
bk=Date.now();sync();toast("Yangilandi ✓ Chiqish uchun yana bosing")}
async function chk(){if(!SRV)return;try{const v=await api("/api/version");SHIELD=v.block!==false;applyShield(rdOpen());const t=document.querySelector(".tg");if(t)t.classList.toggle("on",SHIELD);if(BUILD&&v.min&&BUILD<v.min)upd(v.url)}catch(e){}}
function upd(u){if($("#up"))return;UPD=1;document.body.insertAdjacentHTML("beforeend",`<div id="up"><div class="uc"><div class="ui">⚠</div><h2>Yangi versiya chiqdi</h2><p>Ilovadan foydalanishni davom ettirish uchun uni yangilang.</p></div><button class="ub" data-a="ugo" data-u="${E(u||"")}">Yangilash</button></div>`)}
act.ugo=d=>window.open(d.u||"https://t.me/AniManxwaAppNews","_blank");
act.ver=async()=>{if(S.lvl<2||!need())return;let v={min:0,url:""};try{v=await api("/api/version")}catch(e){}
ov(`<h3>Ilova versiyasi</h3><p class="mu">Hozirgi o'rnatilgan: ${VER||"-"}</p>${fl("Minimal versiya raqami (qavs ichidagi son)",`<input class="in" id="v_m" type="number" value="${v.min||""}" placeholder="Masalan: 60">`)}<p class="mu">Bundan kichik versiyali ilovalar ishlamaydi va yangilashni talab qiladi.</p>${fl("Yuklab olish havolasi",`<input class="in" id="v_u" value="${E(v.url)}" placeholder="https://t.me/...">`)}<button class="btn" data-a="vsave">Saqlash</button>`)};
act.vsave=async()=>{if(!need())return;try{await api("/api/admin/version",{method:"POST",body:{min:+$("#v_m").value||0,url:$("#v_u").value.trim()}});toast("Saqlandi ✓");ST.pop();showOv()}catch(e){toast(e.message)}};
act.rset=d=>{let s=$("#sh");if(!s){s=document.createElement("div");s.id="sh";document.body.appendChild(s)}s.hidden=false;
s.innerHTML=`<div class="bd" data-a="shx"></div><div class="sp"><div class="gp"></div><h4>Auto o'qish</h4><div class="pr" data-a="rauto" data-id="${d.id}" data-c="${d.c}"><div class="pn"><b>▶ Auto o'qishni yoqish</b></div></div><h4>O'qish yo'nalishi</h4>${[["v","⬇ Tepadan pastga"],["l","➡ Chapdan o'ngga"],["r","⬅ O'ngdan chapga"]].map(x=>`<div class="pr" data-a="rdir" data-v="${x[0]}" data-id="${d.id}" data-c="${d.c}"><div class="pn"><b>${x[1]}</b></div><span class="ck">${(S.dir||"v")==x[0]?"✓":""}</span></div>`).join("")}</div>`};
act.rauto=d=>{act.shx({});if(S.dir=="l"||S.dir=="r"){S.dir="v";save();act.read({id:d.id,c:d.c,rep:1,nr:1})}axAuto.start()};
act.rdir=d=>{S.dir=d.v;save();act.shx({});act.read({id:d.id,c:d.c,rep:1,nr:1})};
const nhtml=n=>n.kind=="chap"?`<div class="nt">${E(n.title)}</div><div class="mu">${E(n.type)}</div><p>${E(n.type)}ni yangi bobi chiqdi</p><p class="nn">${n.num}-bob chiqdi ✓</p><button class="btn" data-a="nread" data-m="${n.mid}" data-n="${n.num}" data-t="${n.at}">⌬ O'QISH ⌬</button>`
:`${n.image?`<img class="ni" src="${E(n.image)}" draggable="false">`:""}<div class="nt">${E(n.title)}</div><p>${E(n.body)}</p>${n.btn?`<button class="btn" data-a="nurl" data-u="${E(n.btn.u)}" data-t="${n.at}">${E(n.btn.t)}</button>`:""}`;
function popN(){if($("#np")||UPD)return;const n=NL.filter(x=>x.at>(S.nseen||0)).sort((a,b)=>a.at-b.at)[0];if(n)document.body.insertAdjacentHTML("beforeend",`<div class="dg" id="np" data-t="${n.at}"><div class="bd" data-a="nx" data-t="${n.at}"></div><div class="dp nc">${nhtml(n)}<button class="bt2" data-a="nx" data-t="${n.at}" style="margin-top:10px">Yopish</button></div></div>`)}
async function pollN(q){if(!SRV)return;try{NL=await api("/api/notif?uid="+S.uid);if(!S.nseen){S.nseen=NL.length?Math.max(...NL.map(n=>n.at)):1;save()}if(!q)popN();if(TAB=="prof"&&!ST.length)render()}catch(e){}}
function pushDev(){if(!SRV)return;api("/api/dev",{method:"POST",body:{uid:S.uid,saved:[...new Set(Object.values(S.saved).flat())],token:S.ftok||"",build:BUILD}}).catch(()=>{})}
act.nx=d=>{S.nseen=Math.max(S.nseen||0,+d.t||0);save();const e=$("#np");e&&e.remove();popN();if(TAB=="prof"&&!ST.length)render()};
act.nread=d=>{act.nx(d);const g=S.manga.find(x=>x.id==d.m);if(!g)return toast("Manga topilmadi");const c=g.chapters.find(x=>x.num==d.n);closeOv();detail(g.id);if(c)act.read({id:g.id,c:c.id})};
act.nurl=d=>{act.nx(d);/^animanxwa:/i.test(d.u)?dl(d.u):window.open(d.u,"_blank")};
act.nlist=async()=>{await pollN(true);S.nseen=Math.max(S.nseen||0,...NL.map(n=>n.at));save();ov(`<h3>Bildirishnoma</h3>${NL.length?NL.map(n=>`<div class="nc2">${nhtml(n)}<div class="mu" style="margin-top:8px;font-size:12px">${new Date(n.at).toLocaleString()}</div></div>`).join(""):'<p class="mu">Hozircha bildirishnoma yo\'q.</p>'}`)};
act.nsend=()=>{if(!need())return;NI="";ov(`<h3>Bildirishnoma yuborish</h3>${fl("Sarlavha",`<input class="in" id="n_t" maxlength="120" placeholder="Masalan: Yangi manhwa qo'shildi!">`)}${fl("Matn",`<textarea class="in" id="n_b" maxlength="1000" placeholder="Xabar matni..."></textarea>`)}${fl("Rasm (ixtiyoriy)",`<label class="bt2">Rasm tanlash<input type="file" accept="image/*" id="n_i" hidden></label><br><img id="np2" class="pv" hidden>`)}<div class="two">${fl("Tugma matni",`<input class="in" id="n_bt" placeholder="Masalan: Ko'rish">`)}${fl("Tugma havolasi",`<input class="in" id="n_bu" placeholder="https://...">`)}</div><button class="btn" data-a="nsendgo">Yuborish</button><p id="ns" class="mu"></p>`)};
act.nsendgo=async()=>{if(!need())return;const b={title:$("#n_t").value.trim(),body:$("#n_b").value.trim(),btnText:$("#n_bt").value.trim(),btnUrl:$("#n_bu").value.trim()};if(!b.title&&!b.body)return toast("Sarlavha yoki matn yozing");const s=$("#ns");s.textContent="Yuborilmoqda...";try{if(NI)b.image=await up(await(await fetch(NI)).blob());await api("/api/admin/notify",{method:"POST",body:b});doneBack();toast("Yuborildi ✓")}catch(e){s.textContent="Xato: "+e.message}};
/* ---- uslub: reyting, ko'rilgan, o'xshash asarlar, bob tahriri, o'qish paneli ---- */
const fmtD=t=>{const d=new Date(t||0);return String(d.getDate()).padStart(2,"0")+"."+String(d.getMonth()+1).padStart(2,"0")+"."+String(d.getFullYear()).slice(2)};
const rt=m=>m.rating?m.rating.toFixed(1):"-";
const VMIN=1,fmtN=n=>n<1e3?String(n):n<1e6?(n/1e3).toFixed(n<1e4?1:0).replace(".0","")+"K":(n/1e6).toFixed(1).replace(".0","")+"M",vw=m=>(m.reads||0)>=VMIN?" · 👁 "+fmtN(m.reads):""; // ko'rishlar soni (haqiqiy raqam, 10 dan boshlab ko'rsatiladi)
function crows(m,q){q=(q||"").trim().toLowerCase();const asc=[...m.chapters].sort((a,b)=>a.num-b.num),ix=new Map(asc.map((c,i)=>[c.id,i]));let cs=S.csort=="asc"?asc:[...asc].reverse();if(q)cs=cs.filter(c=>cl(c).toLowerCase().includes(q)||String(c.num).includes(q));
const n=q?cs.length:PGN.c,off=(S.off||{})[m.id]||{ch:{}},rc=(S.rc||{})[m.id]||{},lock=SRV&&!S.gt&&!adminOn();
return (cs.slice(0,n).map(c=>{const r=rc[c.id],fin=r&&r.d,part=r&&!r.d&&r.p>=3;
return `<div class="cr"><button class="crb${fin?" rdn":""}" data-a="read" data-id="${m.id}" data-c="${c.id}"><b>${cl(c)}${c.vip?(!isPrem()&&!adminOn()?' <i class="lk2">🔒</i>':' <i class="vipb">VIP</i>'):""}</b><span class="mu">${part?`<em class="cont">▶ ${r.p}%</em> · `:""}👁 ${c.views||0} · ${fmtD(c.at)}</span></button><button class="dlb${off.ch[c.id]?" ok":""}" data-a="dlc" data-id="${m.id}" data-c="${c.id}">${off.ch[c.id]?IC.ok:IC.dl}</button></div>`}).join("")||'<p class="mu">Bob topilmadi</p>')+(!q&&cs.length>5?`<div class="mrow">${n<cs.length?`<button class="yana" data-a="cmore"><span>Yana ${cs.length-n} ta bob</span>${IC.dn}</button>`:""}${n>5?`<button class="mbtn" data-a="cless">${IC.up}<span>Kamroq</span></button>`:""}</div>`:"")}
document.addEventListener("input",e=>{if(e.target.id=="cq"){const m=S.manga.find(x=>x.id==DM);if(m)$("#cl").innerHTML=crows(m,e.target.value)}});
act.csrt=()=>{S.csort=S.csort=="asc"?"desc":"asc";save();const m=S.manga.find(x=>x.id==DM);$("#cl").innerHTML=crows(m,$("#cq").value);$("#cs2").textContent=S.csort=="asc"?"▲ 1→9":"▼ 9→1"};
act.rate=d=>{S.rate=S.rate||{};S.rate[d.id]=+d.v;save();document.querySelectorAll("#stars span").forEach((s,i)=>s.classList.toggle("on",i<+d.v));if(SRV)api("/api/rate/"+d.id,{method:"POST",body:{uid:S.uid,v:+d.v*2}}).then(()=>sync()).catch(()=>{});toast("Bahoyingiz: "+d.v*2+"/10 ✓")};
function trk(n,hz,mid,cid){const o=$("#o"),g=$("#pgs");if(!g)return;let tm,last=null;const t0=Date.now();
const commit=()=>{if(!last||!mid||Date.now()-t0<1500)return;S.rc=S.rc||{};const m=S.rc[mid]=S.rc[mid]||{},old=m[cid]||{};m[cid]={f:last.f,p:last.p,t:Date.now(),d:(old.d||last.p>=85)?1:0};save()};
const f=()=>{const p=$("#rp"),b=$("#rpb");if(!p)return;let i=0,pc=0,fr=0;
if(hz){i=Math.round(Math.abs(g.scrollLeft)/(g.clientWidth||1));fr=i/Math.max(1,n-1);pc=Math.round(fr*100)}
else{fr=o.scrollTop/Math.max(1,o.scrollHeight-o.clientHeight);pc=Math.min(100,Math.round(fr*100));const y=o.scrollTop+o.clientHeight/3,k=g.children;for(i=0;i<k.length;i++)if(k[i].offsetTop+k[i].offsetHeight>y)break}
p.textContent=Math.min(n,i+1)+"/"+n+" · "+pc+"%";b.style.width=pc+"%";last={f:Math.min(1,Math.max(0,fr)),p:pc};clearTimeout(tm);tm=setTimeout(commit,700)};(hz?g:o).onscroll=f}
act.rlike=d=>{const m=S.manga.find(x=>x.id==d.id),c=m&&m.chapters.find(x=>x.id==d.c);if(!c)return;S.likes=S.likes||{};const on=!S.likes[c.id];S.likes[c.id]=on;c.likes=Math.max(0,(c.likes||0)+(on?1:-1));save();const b=document.querySelector(".lk");if(b){b.classList.toggle("on",on);b.innerHTML=(on?"♥":"♡")+' <span id="lc">'+c.likes+'</span>'}if(SRV)api("/api/like/"+m.id+"/"+c.id,{method:"POST",body:{d:on?1:-1}}).catch(()=>{})};
act.rlist=d=>{const m=S.manga.find(x=>x.id==d.id);let s=$("#sh");if(!s){s=document.createElement("div");s.id="sh";document.body.appendChild(s)}s.hidden=false;
s.innerHTML=`<div class="bd" data-a="shx"></div><div class="sp"><div class="gp"></div><h4>Boblar</h4>${[...m.chapters].sort((a,b)=>a.num-b.num).map(c=>`<div class="pr" data-a="rgo" data-id="${m.id}" data-c="${c.id}"><div class="pn"><b>${cl(c)}</b></div><span class="ck">${c.id==d.c?"●":""}</span></div>`).join("")}</div>`};
act.rgo=d=>{act.shx({});act.read({id:d.id,c:d.c,rep:1,nr:1})};
const thm=u=>String(u).includes("/upload/")?u.replace("/upload/","/upload/w_100,q_auto/"):u;
act.clist=d=>{if(!need())return;const m=S.manga.find(x=>x.id==d.id);ov(`<!--cl:${m.id}--><h3>${E(m.title)} — boblar</h3>${[...m.chapters].sort((a,b)=>a.num-b.num).map(c=>`<div class="cr2"><b>${cl(c)}${c.vip?' <i class="vipb">VIP</i>':""}</b><button class="cbn" data-a="cedit" data-id="${m.id}" data-c="${c.id}" title="Tahrirlash">✎</button><button class="cbn" data-a="cdel" data-id="${m.id}" data-c="${c.id}" title="O'chirish"><i class="ic ic-del" style="width:18px;height:18px"></i></button></div>`).join("")||'<p class="mu">Bob yo\'q</p>'}`)};
act.cdel=async d=>{if(need()&&confirm("Bob o'chirilsinmi?")){try{await api("/api/admin/manga/"+d.id+"/chapter/"+d.c,{method:"DELETE"});await sync();ST.pop();act.clist({id:d.id})}catch(e){toast(e.message)}}};
function eplist(){$("#el").innerHTML=EP.map((x,i)=>`<div class="row"><img class="th" loading="lazy" src="${x.b?URL.createObjectURL(x.b):E(thm(x.u))}"><b style="flex:1">${i+1}-bo'lak${x.b?' <span class="mu">(yangi)</span>':""}</b><span><button data-a="epm" data-i="${i}" data-d="-1">↑</button><button data-a="epm" data-i="${i}" data-d="1">↓</button><label class="lb2">↻<input type="file" class="e_r" data-i="${i}" accept="image/*" hidden></label><button data-a="epx" data-i="${i}">✕</button></span></div>`).join("")}
act.epm=d=>{const i=+d.i,j=i+ +d.d;if(j<0||j>=EP.length)return;[EP[i],EP[j]]=[EP[j],EP[i]];eplist()};
act.epx=d=>{EP.splice(+d.i,1);eplist()};
act.cedit=async d=>{if(!SRV)return toast("Server kerak");if(!need())return;const m=S.manga.find(x=>x.id==d.id),c=m.chapters.find(x=>x.id==d.c);toast("Yuklanmoqda...");let pg;try{pg=(await api("/api/chapter/"+m.id+"/"+c.id)).pages}catch(e){return toast(e.message)}
CM=m;EC={mid:m.id,cid:c.id};FV={vip:c.vip?1:0};EP=pg.map(p=>typeof p=="string"?{u:p}:{u:p.u,w:p.w,h:p.h});
ov(`<h3>${E(m.title)} — bobni tahrirlash</h3><div class="t3">${fl("Fasl",`<input class="in" id="e_s" type="number" min="0" value="${c.season||0}">`)}${fl("Jild",`<input class="in" id="e_v" type="number" min="0" value="${c.vol||0}">`)}${fl("BOB *",`<input class="in" id="e_n" inputmode="text" value="${c.num}${c.to?"-"+c.to:""}">`)}</div>${fl("Sarlavha",`<input class="in" id="e_t" value="${E(c.title||"")}">`)}${fl("Bob turi",seg("vip",[[1,"Obuna"],[0,"Bepul"]]))}${fl("Sahifalar",`<label class="bt2">+ Sahifa qo'shish (PDF yoki rasm)<input type="file" id="e_f" multiple accept=".pdf,image/png,image/jpeg,image/webp" hidden></label>`)}<div id="el"></div><p id="cs" class="mu"></p><button class="btn" data-a="epsave">Saqlash</button>`);eplist()};
act.epsave=async()=>{if(!need())return;const R=$("#e_n").value.trim().replace(",",".").match(/^(\d+(?:\.\d+)?)(?:\s*-\s*(\d+))?$/);if(!R)return toast("BOB raqami: 1 yoki 1-10");const n=R[1],to=+R[2]||0;if(!EP.length)return toast("Kamida bitta sahifa bo'lsin");
const s=$("#cs"),tot=EP.filter(x=>x.b).length;let k=0,done=0,fail=null;
const w=async()=>{while(k<EP.length&&!fail){const x=EP[k++];if(!x.b)continue;try{let u,er;for(let t=0;t<3&&!u;t++){try{u=await up(x.b)}catch(e){er=e}}if(!u)throw er;x.u=u;delete x.b;s.textContent="Yuklanmoqda "+(++done)+"/"+tot+"..."}catch(e){fail=e}}};
await Promise.all([w(),w(),w()]);if(fail)return s.textContent="Xato: "+fail.message;
try{s.textContent="Saqlanmoqda...";await api("/api/admin/manga/"+EC.mid+"/chapter/"+EC.cid,{method:"PUT",body:{num:+n,to,vol:+$("#e_v").value||0,season:+$("#e_s").value||0,title:$("#e_t").value.trim(),vip:+FV.vip?1:0,pages:EP.map(x=>({u:x.u,w:x.w,h:x.h}))}});delete PGC[EC.cid];await sync();doneBack();toast("Saqlandi ✓")}catch(e){s.textContent="Xato: "+e.message}};
/* ---- push bildirishnoma (Firebase): ruxsat so'rash va token yuborish ---- */
const PN=window.Capacitor&&(Capacitor.Plugins&&Capacitor.Plugins.PushNotifications||(Capacitor.registerPlugin&&Capacitor.registerPlugin("PushNotifications")));
async function initPush(){if(!PN||!SRV)return;try{let p=await PN.checkPermissions();if(p.receive!=="granted")p=await PN.requestPermissions();if(p.receive!=="granted")return;
PN.addListener("registration",t=>{S.ftok=t.value;save();pushDev()});
PN.addListener("registrationError",e=>console.log("push xato:",JSON.stringify(e)));
PN.addListener("pushNotificationReceived",()=>pollN());
PN.addListener("pushNotificationActionPerformed",a=>{const u=a.notification&&a.notification.data&&a.notification.data.url;if(u)dl(u);pollN()});
try{await PN.createChannel({id:"default",name:"Yangiliklar",description:"Yangi boblar va xabarlar",importance:4,visibility:1})}catch(e){}
await PN.register()}catch(e){console.log("push:",e&&e.message)}}
act.ptest=async()=>{if(!need())return;toast("Yuborilmoqda...");try{await api("/api/admin/pushtest",{method:"POST",body:{uid:S.uid}});toast("Yuborildi ✓ (bir necha soniyada keladi)")}catch(e){toast(e.message)}};
/* ---- screenshot himoyasi: o'qishda doim yoqiq, qolgan joyda admin hal qiladi ---- */
const SG=(window.Capacitor&&(Capacitor.Plugins&&Capacitor.Plugins.ScreenGuard||(Capacitor.registerPlugin&&Capacitor.registerPlugin("ScreenGuard"))))||(window.axDesk&&{set:o=>Promise.resolve(window.axDesk.protect(o.on))});
const rdOpen=()=>(ST[ST.length-1]||"").startsWith("<!--rd-->");
function applyShield(rd){const on=!!(rd||SHIELD);if(SG&&on!==SGon){SGon=on;try{SG.set({on}).catch(()=>{})}catch(e){}}}
act.shield=async()=>{if(S.lvl<2||!need())return;const on=!SHIELD;try{await api("/api/admin/shield",{method:"POST",body:{on}});SHIELD=on;applyShield(rdOpen());const t=document.querySelector(".tg");if(t)t.classList.toggle("on",on);toast(on?"Screenshot bloklandi":"Screenshot ruxsat etildi")}catch(e){toast(e.message)}};
/* ---- reklama va obuna ---- */
const SUBURL="https://telegram.me/Shadow_Sxi";
const isPrem=()=>adminOn()||PREM>Date.now();
const adv={};
function adS(){if(isPrem())return"";const l=ADS.filter(a=>a.kind=="small");if(!l.length)return"";const a=l[AI++%l.length];
if(!adv[a.id]||Date.now()-adv[a.id]>6e4){adv[a.id]=Date.now();if(SRV)api("/api/ad/"+a.id+"/view",{method:"POST"}).catch(()=>{})}
return `<div class="ad" data-a="adclk" data-id="${a.id}" data-u="${E(a.url||"")}"><div class="ai">${a.media=="video"?`<video src="${E(a.src)}" muted autoplay loop playsinline></video>`:`<img src="${E(a.src)}" draggable="false">`}</div><div class="at"><b>${E(a.title)}</b><span>${E(a.text)}</span></div><i class="adb">AD</i></div>`}
act.adclk=d=>{if(SRV)api("/api/ad/"+d.id+"/click",{method:"POST"}).catch(()=>{});if(d.u)window.open(d.u,"_blank")};
const promoH=()=>`<div class="promo"><h3>Reklamalar jonga tegdimi?</h3><p>Unda obuna sotib oling</p><p class="pl1">1. Reklamalarsiz manhwa o'qish</p><p class="pl1">2. Kunlik bob limitisiz o'qish</p><button class="btn" data-a="subgo">Obuna olish</button></div>`;
function promoM(msg){if($("#ad")||UPD)return;document.body.insertAdjacentHTML("beforeend",`<div class="dg" id="ad"><div class="bd" data-a="adx"></div><div class="dp nc">${msg?`<p class="mu">${msg}</p>`:""}${promoH()}<button class="bt2" data-a="adx" style="margin-top:10px">Yopish</button></div></div>`)}
act.adx=()=>{const e=$("#ad");e&&e.remove()};
act.subgo=()=>{act.adx();act.afx();const e=$("#ag");e&&e.remove();window.open("https://telegram.me/AniManxwaBot?start=Obuna_"+S.uid,"_blank")};
act.sub=()=>PREM>Date.now()?toast("Obunangiz faol: "+fmtD(PREM)+" gacha"):promoM();
function fullAd(){if(isPrem()||$("#af")||UPD)return;const l=ADS.filter(a=>a.kind=="full");if(!l.length||Date.now()-LASTF<9e4)return;const a=l[Math.floor(Math.random()*l.length)];LASTF=Date.now();
if(SRV)api("/api/ad/"+a.id+"/view",{method:"POST"}).catch(()=>{});
document.body.insertAdjacentHTML("beforeend",`<div id="af"><div class="am">${a.media=="video"?`<video src="${E(a.src)}" autoplay muted loop playsinline></video>`:`<img src="${E(a.src)}" draggable="false">`}</div><div class="ac"><b>${E(a.title)}</b><span>${E(a.text)}</span></div><div class="ab"><button class="btn" data-a="adclk" data-id="${a.id}" data-u="${E(a.url||"")}">Batafsil</button><button class="bt2" data-a="subgo">Reklamasiz o'qish — Obuna</button></div><button class="ax" id="afx" data-a="afx" disabled>5</button></div>`);
const af=$("#af");let n=5;const t=setInterval(()=>{n--;const b=$("#afx");if(!b){clearInterval(t);return}if(n<=0){clearInterval(t);b.disabled=false;b.textContent="✕";af.dataset.ok=1}else b.textContent=n},1000)}
act.afx=()=>{const e=$("#af");if(e&&e.dataset.ok)e.remove()};
async function ads(){if(!SRV)return;try{ADS=await api("/api/ads")}catch(e){}}
async function me(){if(!SRV)return;try{PREM=(await api("/api/me?uid="+S.uid)).premium||0;S.prem=PREM;save()}catch(e){}}
document.addEventListener("keydown",e=>{if(e.key!="Escape")return;const af=$("#af");if(af)return af.dataset.ok&&act.afx();const np=$("#np");if(np)return act.nx({t:np.dataset.t});const dg=$(".dg");if(dg)return dg.remove();const sh=$("#sh");if(sh&&!sh.hidden)return act.shx({});if(ST.length)act.back()});
window.axOpen=u=>dl(u);
document.addEventListener("change",e=>{const t=e.target;if(t.id=="a_f"&&t.files[0]){AFL=t.files[0];$("#a_p").textContent=AFL.name+" ("+(AFL.size/1048576).toFixed(1)+" MB)"}});
act.alist=async()=>{if(!need())return;let l=[];try{l=await api("/api/admin/ads")}catch(e){return toast(e.message)}
ov(`<h3>Reklamalar</h3><button class="btn" data-a="anew">+ Yangi reklama</button>${l.map(a=>`<div class="row"><div class="ai sm">${a.media=="video"?"🎬":`<img src="${E(a.src)}">`}</div><span style="flex:1;min-width:0"><b>${E(a.title||"(nomsiz)")}</b><br><span class="mu" style="font-size:12px">${a.kind=="full"?"To'liq ekran":"Kichik"} · 👁 ${a.views||0} · 👆 ${a.clicks||0}</span></span><span><button data-a="atog" data-id="${a.id}" data-v="${a.active===false?1:0}">${a.active===false?"▶":"⏸"}</button><button data-a="adel" data-id="${a.id}">🗑</button></span></div>`).join("")||'<p class="mu">Hali reklama yo\'q</p>'}`)};
act.atog=async d=>{try{await api("/api/admin/ad/"+d.id,{method:"PUT",body:{active:d.v=="1"}});ST.pop();act.alist();ads()}catch(e){toast(e.message)}};
act.adel=async d=>{if(confirm("Reklama o'chirilsinmi?")){try{await api("/api/admin/ad/"+d.id,{method:"DELETE"});ST.pop();act.alist();ads()}catch(e){toast(e.message)}}};
act.anew=()=>{FV={akind:"small"};AFL=null;ov(`<h3>Yangi reklama</h3>${fl("Turi",seg("akind",[["small","Kichik kartochka"],["full","To'liq ekran"]]))}${fl("Fayl (rasm yoki video)",`<label class="bt2">Fayl tanlash<input type="file" id="a_f" accept="image/*,video/*" hidden></label><p id="a_p" class="mu"></p>`)}${fl("Sarlavha",`<input class="in" id="a_t" maxlength="80" placeholder="Masalan: Yangi o'yin!">`)}${fl("Qisqa matn",`<input class="in" id="a_x" maxlength="160" placeholder="Masalan: Hoziroq yuklab oling">`)}${fl("Havola",`<input class="in" id="a_u" placeholder="https://...">`)}<button class="btn" data-a="asave">Qo'shish</button><p id="a_s" class="mu"></p>`)};
act.asave=async()=>{if(!need())return;const f=AFL;if(!f)return toast("Fayl tanlang");const s=$("#a_s");s.textContent="Yuklanmoqda...";
try{const vid=/^video/.test(f.type),src=await up(vid?f:await(await fetch(await toUrl(f,1400,1400))).blob(),vid?"video":"image");
await api("/api/admin/ad",{method:"POST",body:{kind:FV.akind||"small",media:vid?"video":"image",src,title:$("#a_t").value.trim(),text:$("#a_x").value.trim(),url:$("#a_u").value.trim()}});await ads();ST.pop();act.alist();toast("Qo'shildi ✓")}catch(e){s.textContent="Xato: "+e.message}};
act.prem=()=>{if(S.lvl<2||!need())return;ov(`<h3>Obuna berish</h3>${fl("Foydalanuvchi ID raqami",`<input class="in" id="p_u" inputmode="numeric" placeholder="Profil → ID ma'lumotingiz dagi raqam">`)}${fl("Necha kunga",`<input class="in" id="p_d" type="number" min="0" value="30">`)}<p class="mu">0 kun yozsangiz obuna bekor qilinadi.</p><button class="btn" data-a="psgo">Saqlash</button>`)};
act.psgo=async()=>{if(!need())return;try{await api("/api/admin/premium",{method:"POST",body:{uid:$("#p_u").value.trim(),days:+$("#p_d").value||0}});toast("Saqlandi ✓");ST.pop()}catch(e){toast(e.message)}};
/* ---- ko'proq/kamroq, oflayn o'qish (yopiq xotira), statistika ---- */
const SV=(p,z,c)=>`<svg viewBox="0 0 24 24" width="${z||22}" height="${z||22}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"${c?` class="${c}"`:""}>${p}</svg>`;
const IC={dl:SV('<path d="M12 4v11"/><path d="M7.5 11 12 15.5 16.5 11"/><path d="M5 20h14"/>'),ok:SV('<circle cx="12" cy="12" r="9"/><path d="M8 12.5 11 15.5 16 9.5"/>'),spin:SV('<circle cx="12" cy="12" r="9" stroke-dasharray="42 16"/>',22,"spin"),dn:SV('<path d="M6 9l6 6 6-6"/>',18),up:SV('<path d="M6 15l6-6 6 6"/>',18)};
const PGN={h:12,c:5};
const vis=l=>l.filter(m=>!m.off&&!(S.h18&&m.age>=18));act.t18=()=>{S.h18=!S.h18;save();render()};
const pgrid=l=>{l=vis(l);const n=PGN.h;return `<div class="gr">${l.slice(0,n).map(card).join("")}</div>${l.length>12?`<div class="mrow">${n<l.length?`<button class="mbtn" data-a="hmore">${IC.dn}<span>Ko'proq</span><i class="cnt">${l.length-n}</i></button>`:""}${n>12?`<button class="mbtn" data-a="hless">${IC.up}<span>Kamroq</span></button>`:""}</div>`:""}`};
act.hmore=()=>{PGN.h+=12;render()};act.hless=()=>{PGN.h=12;render();$("#v").scrollTop=0};
act.cmore=()=>{PGN.c+=10;const m=S.manga.find(x=>x.id==DM);$("#cl").innerHTML=crows(m,$("#cq").value)};
act.cless=()=>{PGN.c=5;const m=S.manga.find(x=>x.id==DM);$("#cl").innerHTML=crows(m,$("#cq").value)};
const idb=()=>new Promise((ok,no)=>{const r=indexedDB.open("axoff",1);r.onupgradeneeded=()=>r.result.createObjectStore("p");r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const idbPut=async(k,v)=>{const d=await idb();return new Promise((ok,no)=>{const t=d.transaction("p","readwrite");t.objectStore("p").put(v,k);t.oncomplete=ok;t.onerror=()=>no(t.error)})};
const idbGet=async k=>{const d=await idb();return new Promise((ok,no)=>{const q=d.transaction("p").objectStore("p").get(k);q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)})};
const idbDel=async k=>{const d=await idb();return new Promise(ok=>{const t=d.transaction("p","readwrite");t.objectStore("p").delete(k);t.oncomplete=ok;t.onerror=ok})};
const blobUrl=async u=>{try{const b=await idbGet(u);return b?URL.createObjectURL(b):null}catch(e){return null}};
async function dlChapter(m,c){const pages=c.pages||PGC[c.id]||(await api("/api/chapter/"+m.id+"/"+c.id)).pages;let k=0;
const w=async()=>{while(k<pages.length){const p=pages[k++],u=p.u||p;if(!(await idbGet(u))){const r=await fetch(u);if(!r.ok)throw Error("rasm yuklanmadi");await idbPut(u,await r.blob())}}};await Promise.all([w(),w(),w()]);
S.off=S.off||{};const o=S.off[m.id]||(S.off[m.id]={title:m.title,ch:{}});o.ch[c.id]={n:c.num,pages:pages.map(p=>({u:p.u||p,w:p.w,h:p.h}))};save()}
async function rmChapter(mid,cid){const o=(S.off||{})[mid];if(!o||!o.ch[cid])return;for(const p of o.ch[cid].pages)await idbDel(p.u);delete o.ch[cid];if(!Object.keys(o.ch).length)delete S.off[mid];delete PGC["o"+cid];save()}
const dlState=m=>{const o=(S.off||{})[m.id],n=o?Object.keys(o.ch).length:0,t=m.chapters.length;return n&&n>=t?IC.ok+" Yuklangan":n?IC.dl+" Yuklab olish ("+n+"/"+t+")":IC.dl+" Yuklab olish"};
const dlBtn=m=>{const o=(S.off||{})[m.id],n=o?Object.keys(o.ch).length:0;return `<button class="dlm${n&&n>=m.chapters.length?" ok":""}" data-a="dlm" data-id="${m.id}">${dlState(m)}</button>`};
act.dlc=async(d,b)=>{const m=S.manga.find(x=>x.id==d.id),c=m.chapters.find(x=>x.id==d.c);
if(((S.off||{})[m.id]||{ch:{}}).ch[c.id]){if(confirm("Yuklab olingan bob xotiradan o'chirilsinmi?")){await rmChapter(m.id,c.id);b.className="dlb";b.innerHTML=IC.dl}return}
b.innerHTML=IC.spin;try{await dlChapter(m,c);b.className="dlb ok";b.innerHTML=IC.ok;toast("Bob oflayn saqlandi ✓")}catch(e){b.innerHTML=IC.dl;toast("Yuklab bo'lmadi: "+e.message)}};
act.dlm=async(d,b)=>{const m=S.manga.find(x=>x.id==d.id);if(!m.chapters.length)return toast("Bob yo'q");if(!confirm("Barcha "+m.chapters.length+" bob telefon xotirasiga yuklab olinsinmi? Internet va xotira sarflanadi."))return;
const cs=[...m.chapters].sort((a,b)=>a.num-b.num);let n=0;for(const c of cs){b.innerHTML=IC.spin+" "+(++n)+"/"+cs.length;try{await dlChapter(m,c)}catch(e){toast("To'xtadi: "+e.message);b.innerHTML=dlState(m);return}}
b.className="dlm ok";b.innerHTML=dlState(m);toast("Manhwa oflayn saqlandi ✓");const box=$("#cl");if(box&&DM==m.id)box.innerHTML=crows(m,$("#cq").value)};
act.dlx=async d=>{if(!confirm("Hammasi o'chirilsinmi?"))return;const o=(S.off||{})[d.id];if(o)for(const c of Object.keys(o.ch))await rmChapter(d.id,c);ST.pop();act.mem()};
let SRG="month";
act.stat=async()=>{if(!need())return;let s;try{s=await api("/api/admin/stats?range="+SRG)}catch(e){return toast(e.message)}const u=s.users;
ov(`<h3>Statistika</h3><div class="two"><div class="sw2"><b>${u.total}</b><span>Jami qurilma (ilova o'rnatilgan)</span></div><div class="sw2"><b>${u.dau}</b><span>Bugun faol</span></div><div class="sw2"><b>${u.wau}</b><span>7 kun ichida faol</span></div><div class="sw2"><b>${u.mau}</b><span>30 kun ichida faol</span></div></div>
<div class="sw2"><b>+${u.since}</b><span>${u.relAt?"Oxirgi yangilanishdan keyin ("+fmtD(u.relAt)+") qo'shildi":"Yangilanishdan keyin qo'shilganlar (Ilova versiyasi saqlanganda hisoblana boshlaydi)"}</span></div>
<div class="two"><div class="sw2"><b>${s.totals.manga}</b><span>Manga</span></div><div class="sw2"><b>${s.totals.chapters}</b><span>Bob</span></div></div><div class="sw2"><b>${s.totals.reads}</b><span>Jami o'qishlar</span></div>
<h4>Eng ko'p o'qilganlar</h4><div class="chips">${[["month","Shu oy"],["year","Shu yil"],["all","Hammasi"]].map(x=>`<span class="ch ${SRG==x[0]?"on":""}" data-a="strg" data-v="${x[0]}">${x[1]}</span>`).join("")}</div>
${s.top.map((x,i)=>`<div class="row"><span>${i+1}. ${E(x.title)}</span><b>${x.n}</b></div>`).join("")||'<p class="mu">Hali ma\'lumot yo\'q (o\'qishlar endi yozib boriladi)</p>'}
<h4>Janrlar bo'yicha o'qishlar</h4>${s.genres.map(x=>`<div class="row"><span>${E(x.g)}</span><b>${x.n}</b></div>`).join("")||'<p class="mu">Hali ma\'lumot yo\'q</p>'}
<h4>Versiyalar</h4>${s.builds.map(x=>`<div class="row"><span>${x.b||"eski"}-versiya</span><b>${x.n}</b></div>`).join("")}`)};
act.strg=d=>{SRG=d.v;ST.pop();act.stat()};
let VER="",BUILD=0,UPD=0,bk=0,NL=[],NI="",DM=0,EP=[],EC=null,SHIELD=true,SGon=true,ADS=[],PREM=+S.prem||0,AI=0,OPN=0,LASTF=0,AFL=null;
if(CA){CA.addListener("backButton",onBack);CA.addListener("appUrlOpen",e=>dl(e.url));CA.getLaunchUrl().then(r=>r&&r.url&&dl(r.url)).catch(()=>{});CA.getInfo().then(i=>{BUILD=+i.build;chk();VER=i.version+" ("+i.build+")";if(TAB=="prof"&&!ST.length)render()}).catch(()=>{})}

if(S.ok&&!adminOn()){S.ok=0;S.lvl=0;save()}
setInterval(()=>{if(S.ok&&!adminOn()){S.ok=0;S.lvl=0;save();if(!ST.length)render()}},6e4);
setInterval(()=>{const c=$("#car");if(!c||!c.children.length||c.matches(":active"))return;const k=[...c.children],i=Math.max(0,k.findIndex(x=>x.classList.contains("on"))),n=k[(i+1)%k.length];c.scrollTo({left:n.offsetLeft+n.offsetWidth/2-c.clientWidth/2,behavior:"smooth"})},5600);
/* ---- Google orqali kirish va yosh chegarasi ---- */
const SITE0="https://zerion.uz";let AGO=null;
const ageOf=bd=>{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(bd||"");if(!m)return null;const n=new Date();let a=n.getFullYear()-+m[1];if(n.getMonth()+1<+m[2]||(n.getMonth()+1==+m[2]&&n.getDate()<+m[3]))a--;return a>=0&&a<130?a:null};
const age=()=>adminOn()?99:ageOf(S.bd);
const ageFilter=()=>{if(!Array.isArray(S.manga)||!SRV)return;if(!(age()>=18))S.manga=S.manga.filter(m=>!((+m.age||0)>=18))}; // 18+ asarlar 18 yoshga to'lmaganlar va kirmaganlarga ko'rinmaydi
function ageGate(m,go){const n=+m.age||0;if(n<=0||adminOn())return true;const a=age();
if(n>=18&&!(a>=18)){S.gt?toast("Bu asar faqat 18 yoshdan katta foydalanuvchilar uchun"):act.glog();return false}
if(a==null||a>=n||(S.ageOk||{})[m.id])return true;
const tp=String(m.type||"manga").toLowerCase();AGO=go;
document.body.insertAdjacentHTML("beforeend",`<div class="dg" id="ag"><div class="bd"></div><div class="dp nc"><div class="agb">${n}+</div><p class="mu">Siz hali ${n} yoshga to'lmagansiz, shu sababli ${tp} o'qish tavsiya etilmaydi. Sababi ${tp}ni tushunmay qolishingiz mumkin.</p><h3 class="agq">O'qishni xohlaysizmi?</h3><div class="two"><button class="btn" data-a="agyes" data-id="${m.id}">Ha</button><button class="bt2" data-a="agno">Keyinroq</button></div></div></div>`);return false}
act.agno=()=>{const e=$("#ag");e&&e.remove();AGO=null};
act.agyes=d=>{(S.ageOk=S.ageOk||{})[d.id]=1;save();const f=AGO;act.agno();f&&f()};
act.glog=()=>{if(!SRV)return toast("Server ulanmagan");S.gn=[...crypto.getRandomValues(new Uint8Array(16))].map(b=>b.toString(16).padStart(2,"0")).join("");save();
ov(`<h3>Kirish</h3><p class="mu">Brauzer ochiladi: Google akkauntingizni tanlang va ruxsat bering, so'ng ilovaga qaytasiz. Yoshingiz Google akkauntdan olinadi va 18+ asarlarni ko'rsatish uchun ishlatiladi.</p><button class="btn" data-a="gopen">Google bilan davom etish</button><button class="btn" data-a="tglog" style="margin-top:10px;background:#229ED9;border-color:#229ED9">Telegram orqali kirish</button><div id="tgs" class="mu" style="margin-top:6px"></div><p class="mu">Ilova o'zi ochilmasa (masalan, o'rnatilmagan Windows versiyasi), saytda chiqqan kodni kiriting:</p><input class="in" id="gcode" placeholder="Kod (masalan: A1B2C3D4)" autocapitalize="characters"><button class="bt2" data-a="gcodego" style="margin-top:8px">Tasdiqlash</button>`)};
act.gopen=()=>window.open(SITE0+"/login.html?n="+S.gn,"_blank");
act.gcodego=()=>gfinish($("#gcode").value,S.gn);
async function gfinish(code,n){if(!code||!n||n!==S.gn)return toast("Kirish so'rovi eskirgan. «Google orqali kirish» ni qaytadan bosing");
try{const j=await api("/api/auth/exchange",{method:"POST",body:{code,n,uid:S.uid}});S.gt=j.token;S.gu=j.user;S.bd=j.user.bd||"";S.gn="";{const wa=adminOn();if(j.uid)S.uid=j.uid;if(wa&&!S.admins.includes(S.uid))S.admins.push(S.uid)}if(Object.keys(S.saved||{}).length&&!S.savT)S.savT=Date.now();
if(S.name=="Foydalanuvchi"&&j.user.name)S.name=j.user.name;if(!S.avatar&&j.user.picture)S.avatar=j.user.picture;
save();closeOv();ageFilter();await sync();gsync();toast("Xush kelibsiz"+(j.user.name?", "+j.user.name:"")+" ✓");if(!S.bd)act.bdask()}catch(e){toast(e.message)}}
act.bdask=()=>ov(`<h3>Tug'ilgan sana</h3><p class="mu">Google akkauntingiz tug'ilgan sanani bermadi. Yosh chegarasi uchun uni kiriting. Sana bir marta kiritiladi va keyin o'zgartirib bo'lmaydi.</p><input class="in" id="bdi" type="date" max="${new Date().toISOString().slice(0,10)}"><button class="btn" data-a="bdgo">Saqlash</button>`);
act.bdgo=async()=>{const v=$("#bdi").value;if(!v)return toast("Sanani tanlang");try{const j=await api("/api/auth/bd",{method:"POST",body:{bd:v}});S.gt=j.token;S.gu=j.user;S.bd=j.user.bd||"";save();closeOv();ageFilter();await sync();toast("Saqlandi ✓")}catch(e){toast(e.message)}};
act.gout=()=>{if(!confirm("Akkauntdan chiqilsinmi?"))return;for(const k in PGC)delete PGC[k];S.gt="";S.gu=null;S.bd="";S.ageOk={};save();ageFilter();sync();render();toast("Chiqdingiz")};
async function gme(){if(!SRV||!S.gt)return;try{const j=await api("/api/auth/me");S.gt=j.token;S.gu=j.user;S.bd=j.user.bd||"";save();ageFilter()}catch(e){if(/Sessiya|Akkaunt/.test(e.message)){S.gt="";S.gu=null;S.bd="";save();ageFilter();sync()}}}

/* ---- bepul boblar, limit, davom etish, janrlar, qurilmalar o'rtasida sinxronlash ---- */
const FREE=5; // login talab qilinmaydigan dastlabki boblar soni (serverdagi FREE bilan bir xil bo'lsin)
const allGenres=()=>[...new Set([...GENRES,...(S.gl||[]),...S.manga.flatMap(m=>m.genres||[])])];
const hm=ms=>{const m=Math.max(1,Math.ceil(ms/6e4));return Math.floor(m/60)+"s "+String(m%60).padStart(2,"0")+"daq"};
const limTxt=()=>"";
setInterval(()=>{const a=$("#limt");if(a)a.textContent=limTxt();const b=$("#limc");if(b)b.textContent=hm(Math.max(0,S.limU-Date.now()))},20000);
function limDialog(){if($("#ag"))return;document.body.insertAdjacentHTML("beforeend",`<div class="dg" id="ag"><div class="bd" data-a="agno"></div><div class="dp nc"><div class="agb">⏳</div><p class="mu">Bugungi bepul limit tugadi. Limit <b id="limc">${hm(Math.max(0,S.limU-Date.now()))}</b> dan keyin tiklanadi.</p><h3 class="agq">Ushbu Manhwani o'qish uchun Obuna talab qilinadi</h3><button class="btn" data-a="subgo">Obuna sotib olish</button><button class="bt2" data-a="agno" style="margin-top:10px">Yopish</button></div></div>`)}
function needLogin(msg){if($("#ag"))return;document.body.insertAdjacentHTML("beforeend",`<div class="dg" id="ag"><div class="bd" data-a="agno"></div><div class="dp nc"><div class="agb">🔒</div><p class="mu">${E(msg||"Dastlabki "+FREE+" ta bob hammaga bepul.")}</p><h3 class="agq">Davom etish uchun akkaunt yarating yoki kiring</h3><p class="mu">Google orqali kirish bepul va bir necha soniya oladi.</p><button class="btn" data-a="glogx">Google orqali kirish</button><button class="bt2" data-a="agno" style="margin-top:10px">Keyinroq</button></div></div>`)}
act.glogx=()=>{act.agno();act.glog()};
act.alogout=()=>{S.ok=0;S.lvl=0;S.tok="";save();closeOv();ageFilter();render();sync();toast("Admin paneldan chiqdingiz")};
function doneBack(){ST.pop();const t=ST[ST.length-1]||"";let m;if(t.startsWith("<!--ml-->")){ST.pop();act.mlist()}else if(t.startsWith("<!--rm-->")){ST.pop();act.rlman()}else if(m=/^<!--cl:(\d+)-->/.exec(t)){ST.pop();act.clist({id:+m[1]})}else showOv()} // saqlangach bir qadam orqaga, ro'yxat yangilanadi
function contBtn(m){if(!m.chapters.length)return"";const asc=[...m.chapters].sort((a,b)=>a.num-b.num),rc=(S.rc||{})[m.id]||{};let last=null;
for(const c of asc){const r=rc[c.id];if(r&&(!last||r.t>last.r.t))last={c,r}}
let c=asc[0],t="▶ O'qishni boshlash";
if(last){if(!last.r.d){c=last.c;t="▶ Davom etish · "+cl(c)+(last.r.p>=3?" · "+last.r.p+"%":"")}else{const nx=asc[asc.findIndex(x=>x.id==last.c.id)+1];if(nx){c=nx;t="▶ Keyingi bob · "+cl(nx)}else{c=last.c;t="↻ Qayta o'qish · "+cl(c)}}}
return `<button class="cont-btn" data-a="read" data-id="${m.id}" data-c="${c.id}">${E(t)}</button>`}
function resumeAt(mid,cid,hz,n){const r=((S.rc||{})[mid]||{})[cid];if(!r||r.d||!(r.p>=3)||r.p>=95)return;const o=$("#o"),g=$("#pgs");if(!o||!g)return;
if(hz){const rtl=getComputedStyle(g).direction=="rtl",i=Math.max(0,Math.round(r.f*Math.max(1,n-1))-1);g.scrollLeft=(rtl?-1:1)*i*g.clientWidth;toast("Davom ettirildi · "+r.p+"%");return}
let a=-1;const ap=()=>{if(a>=0&&Math.abs(o.scrollTop-a)>40)return;o.scrollTop=Math.max(0,r.f*Math.max(1,o.scrollHeight-o.clientHeight)-o.clientHeight*.2);a=o.scrollTop};ap();setTimeout(ap,350);setTimeout(ap,1200);toast("Davom ettirildi · "+r.p+"%")}
function nyFx(){const d=new Date(),m=d.getMonth(),x=d.getDate();if(!(m==11&&x>=15||m==0&&x<=15))return"";const y=m==11?d.getFullYear()+1:d.getFullYear();return `<div class="nyt">🎄 Yangi ${y}-yil muborak! 🎄</div><div class="snow">${Array.from({length:18},(_,i)=>`<i style="left:${(i*37)%100}%;animation-duration:${5+i%5}s;animation-delay:-${(i*7)%9}s">❄</i>`).join("")}</div>`}
/* muqova aylanib bo'lgach og'ir tushadi: zarba paytida muz parchalari sachraydi (vaqt style.css dagi "spin3d" bilan mos) */
let CHT=0;
function carHit(c,el){if(!el||c._hit===el)return;c._hit=el;clearTimeout(CHT);if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
CHT=setTimeout(()=>{const box=c.parentElement;if(!box||!el.isConnected||!el.classList.contains("on")||document.hidden||!box.animate)return;
const br=box.getBoundingClientRect(),r=el.getBoundingClientRect(),x=r.left+r.width/2-br.left,y=r.bottom-br.top-r.height*.18,L=document.createElement("div");L.className="ice";
const add=(cls,css)=>{const e=document.createElement("i");e.className=cls;e.style.cssText=`left:${x}px;top:${y}px;${css||""}`;L.appendChild(e);return e};
add("wave").animate([{transform:"translate(-50%,-50%) scale(.2)",opacity:.9},{transform:"translate(-50%,-50%) scale(1.8)",opacity:0}],{duration:600,easing:"ease-out",fill:"forwards"});
for(let i=0;i<30;i++){const s=i%2?1:-1,w=6+Math.random()*16,dx=s*(r.width*.35+Math.random()*r.width*.75),up=40+Math.random()*170,rot=s*(180+Math.random()*540);
add("shard",`width:${w}px;height:${w*1.5}px`).animate([{transform:"translate(-50%,-50%) rotate(0deg)",opacity:1},{transform:`translate(${dx*.65}px,${-up}px) rotate(${rot*.6}deg)`,opacity:1,offset:.45},{transform:`translate(${dx}px,${60+Math.random()*90}px) rotate(${rot}deg)`,opacity:0}],{duration:800+Math.random()*500,easing:"cubic-bezier(.2,.6,.5,1)",fill:"forwards"})}
box.appendChild(L);setTimeout(()=>L.remove(),1400);
c.animate([{transform:"translateY(0)"},{transform:"translateY(7px)"},{transform:"translateY(-4px)"},{transform:"translateY(2px)"},{transform:"translateY(0)"}],{duration:320})},2550)}
function carFx(){const c=$("#car");if(!c||!c.children.length)return;const mid=c.scrollLeft+c.clientWidth/2;let best=null,bd=1e9;for(const k of c.children){const d=Math.abs(k.offsetLeft+k.offsetWidth/2-mid);if(d<bd){bd=d;best=k}}const bi=[...c.children].indexOf(best);[...c.children].forEach((k,i)=>{k.classList.toggle("on",k===best);k.classList.toggle("lf",i<bi);k.classList.toggle("rg",i>bi)});carHit(c,best);const bg=$("#nybg"),im=best&&best.querySelector("img");if(bg&&im&&bg.dataset.s!==im.src){bg.dataset.s=im.src;bg.style.backgroundImage=`url("${im.src}")`}}
document.addEventListener("scroll",e=>{if(e.target&&e.target.id=="car")carFx()},true);
async function gsync(){if(!S.gt||!SRV||GIN)return;GIN=1;try{const r=await api("/api/auth/data",{method:"PUT",body:{saved:S.saved,savT:S.savT||0,read:S.read,rc:S.rc||{}}});
if((r.savT||0)>(S.savT||0)){S.saved=r.saved||{};S.savT=r.savT}S.read=r.read||S.read;S.rc=r.rc||S.rc;SJ=JSON.stringify(S.saved);localStorage.ax=JSON.stringify(S);if(TAB=="saved"||TAB=="home"||TAB=="prof")render()}catch(e){}GIN=0}

/* ---- Fikrlar (komentlar) ---- */
const cmBox=(m,c)=>`<div class="cmts" data-m="${m}" data-c="${c}"></div>`;
const ago=t=>{const s=Math.max(0,(Date.now()-t)/1e3);if(s<60)return"hozirgina";if(s<3600)return Math.floor(s/60)+" daqiqa oldin";if(s<86400)return Math.floor(s/3600)+" soat oldin";if(s<2592e3)return Math.floor(s/86400)+" kun oldin";return new Date(t).toLocaleDateString("uz-UZ")};
const cmItem=(x,sub)=>`<div class="cmi${sub?" sub":""}" data-id="${x.id}" data-pid="${x.p||x.id}" data-nm="${E(x.name)}"><div class="cma">${x.pic?`<img src="${E(x.pic)}" referrerpolicy="no-referrer" draggable="false">`:E((x.name||"?").slice(0,1).toUpperCase())}</div><div class="cmb"><b>${E(x.name)}</b> <small>${ago(x.at)}</small>${x.mine||adminOn()?`<button class="cmd" data-a="cmdel" data-id="${x.id}"><i class="ic ic-del" style="width:18px;height:18px"></i></button>`:""}<p>${E(x.text).replace(/\n/g,"<br>")}</p><div class="cmx"><button class="cmq" data-a="cmrep">Javob berish</button>${!sub&&x.rc?`<button class="cmq" data-a="cmrs" data-n="${x.rc}">▾ ${x.rc} ta javob</button>`:""}</div><div class="cmrp"></div></div></div>`;
function cmInit(){document.querySelectorAll(".cmts:not([data-ok])").forEach(b=>{b.dataset.ok=1;cmDraw(b)})}
function cmDraw(b){const c=+b.dataset.c;b.innerHTML=`<h4 class="cmh">${c?"Ushbu bob haqida fikringizni yozib keting":"Fikrlar"}</h4>${S.gt?`<div class="cmf"><textarea maxlength="600" rows="2" placeholder="Fikringizni yozing..."></textarea><button class="btn" data-a="cmsend">Yuborish</button></div>`:`<button class="bt2" data-a="glog" style="margin-bottom:12px">Fikr yozish uchun Google orqali kiring</button>`}<div class="cml"></div><button class="mbtn" data-a="cmmore" hidden>Yana</button>`;cmLoad(b,0)}
async function cmLoad(b,before){if(!SRV)return;const l=b.querySelector(".cml");try{const j=await api("/api/comments?"+(b.dataset.r?"r="+b.dataset.r:"m="+b.dataset.m+"&c="+b.dataset.c)+(before?"&before="+before:""));if(!before)l.innerHTML=j.list.length?"":'<p class="mu">Hozircha fikr yo\'q. Birinchi bo\'ling!</p>';l.insertAdjacentHTML("beforeend",j.list.map(x=>cmItem(x)).join(""));const mo=b.querySelector('[data-a="cmmore"]');if(mo){mo.hidden=!j.more;mo.dataset.b=j.list.length?j.list[j.list.length-1].at:0}}catch(e){l.innerHTML=`<p class="mu">${E(e.message)}</p>`}}
act.cmmore=(d,b)=>cmLoad(b.closest(".cmts"),+b.dataset.b);
act.cmsend=async(d,b)=>{const box=b.closest(".cmts"),ta=box.querySelector("textarea"),t=ta.value.trim();if(t.length<2)return toast("Fikr juda qisqa");b.disabled=true;try{const x=await api("/api/comments",{method:"POST",body:{m:+box.dataset.m,c:+box.dataset.c,r:box.dataset.r||"",text:t}});ta.value="";const l=box.querySelector(".cml");if(l.querySelector("p.mu"))l.innerHTML="";l.insertAdjacentHTML("afterbegin",cmItem(x))}catch(e){if(e.need=="login")act.glog();else toast(e.message)}b.disabled=false};
act.cmdel=async(d,b)=>{if(!confirm("Fikr o'chirilsinmi?"))return;try{await api("/api/comments/"+d.id,{method:"DELETE"});b.closest(".cmi").remove()}catch(e){toast(e.message)}};
act.cmsheet=d=>{if($("#ag"))return;document.body.insertAdjacentHTML("beforeend",`<div class="dg" id="ag"><div class="bd" data-a="agno"></div><div class="dp cmsh">${cmBox(d.id,d.c)}<button class="bt2" data-a="agno" style="margin-top:10px">Yopish</button></div></div>`);cmInit()};
/* ---- Reels (qisqa videolar): tasodifiy; ikki marta bosish = layk; fikr, ulashish, saqlash ---- */
let RLD=[],RLEND=false,RLO=null,RLMUTE=true,RLT=0,RLTM=0;const RLV={},RLSEEN=[];
const slugT=t=>String(t).toLowerCase().replace(/[ʻ'’‘`]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"");
const reels=()=>`<div class="rl" id="rl"></div><button class="rmh" data-a="rlmute" id="rmh" ${RLMUTE?"":"hidden"}>🔇 Ovozni yoqish</button>${adminOn()?'<div class="rtop"><button class="radd" data-a="rladd">＋ Reels</button><button class="radd" data-a="rlpend" id="rpn">⏳ Kutilayotgan</button></div>':""}`;
const rlMsg=t=>{const r=$("#rl");if(r)r.innerHTML=`<p class="mu" style="padding:60px 20px;text-align:center">${E(t)}</p>`};
async function rlInit(){RLD=[];RLEND=false;RLSEEN.length=0;const r=$("#rl");if(r)r.innerHTML='<div class="rli"><div class="rsk"></div></div>';await rlMore(true);if(adminOn()&&SRV)api("/api/admin/reels/pending").then(j=>{const b=$("#rpn");if(b)b.textContent="⏳ Kutilayotgan ("+j.list.length+")"}).catch(()=>{})}
async function rlMore(first){if(RLEND)return;if(!SRV)return rlMsg("Reels uchun server kerak");try{const j=await api("/api/reels"+(RLSEEN.length?"?ex="+RLSEEN.slice(-200).join(","):"")),l=j.list||[];l.forEach(x=>RLSEEN.push(x.id));if(l.length<5)RLEND=true;RLD.push(...l);rlDraw(first)}catch(e){if(first)rlMsg("Reels yuklanmadi: "+e.message)}}
const rlItem=(x,i)=>`<div class="rli" data-i="${i}" data-id="${x.id}" data-mid="${x.mid}"><video loop playsinline ${RLMUTE?"muted":""} preload="none" ${x.cv?`poster="${E(x.cv)}"`:""} data-src="${E(x.src)}"></video><div class="rtap" data-a="rltap"></div><button class="rsnd" data-a="rlmute">${RLMUTE?"🔇":"🔊"}</button><div class="rside"><button data-a="rllike" data-id="${x.id}" class="${(S.rl||{})[x.id]?"on":""}"><i class="ic ic-like"></i><small>${x.likes||""}</small></button><button data-a="rlcm" data-id="${x.id}"><i class="ic ic-cm"></i><small>Fikr</small></button><button data-a="rlshare" data-id="${x.id}"><i class="ic ic-sh"></i><small>Ulashish</small></button><button data-a="rlbook" data-id="${x.mid}" class="${isSaved(+x.mid)?"on":""}"><i class="ic ic-bk"></i><small>Saqlash</small></button>${adminOn()?`<button data-a="rldel" data-id="${x.id}"><i class="ic ic-del"></i></button>`:""}</div><div class="rbot"><div class="rrd2" data-a="rlread" data-id="${x.mid}">${x.cv?`<img src="${E(x.cv)}" alt="" draggable="false">`:""}<span>📖 O'qish</span></div><div class="rinfo"><b>${E(x.mt)}</b><span>${E(x.title||x.text)}</span></div></div></div>`;
function rlDraw(first){const r=$("#rl");if(!r)return;if(first)r.innerHTML="";if(!RLD.length)return rlMsg("Hozircha reels yo'q");const from=r.querySelectorAll(".rli").length;RLD.slice(from).forEach((x,k)=>r.insertAdjacentHTML("beforeend",rlItem(x,from+k)));if(RLO)RLO.disconnect();RLO=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting&&e.intersectionRatio>=.7)rlCur(+e.target.dataset.i)},{root:r,threshold:[.7]});r.querySelectorAll(".rli").forEach(x=>RLO.observe(x))}
function rlCur(i){const r=$("#rl");if(!r)return;r.querySelectorAll(".rli").forEach(it=>{const k=+it.dataset.i,v=it.querySelector("video");it.classList.toggle("cur",k==i);if(Math.abs(k-i)<=1){if(!v.getAttribute("src"))v.src=v.dataset.src}else if(v.getAttribute("src")){v.pause();v.removeAttribute("src");v.load()}if(k!=i)v.pause()}); /* faqat joriy va qo'shni video yuklanadi: trafik tejaladi */
const v=r.querySelector(".rli.cur video"),x=RLD[i];if(v){v.muted=RLMUTE;delete v.dataset.p;v.play().catch(()=>{})}if(x&&!RLV[x.id]){RLV[x.id]=1;api("/api/reel/"+x.id+"/view",{method:"POST"}).catch(()=>{})}if(i>=RLD.length-2)rlMore()}
function rlTick(){const r=$("#rl");if(!r||TAB!="reels")return;const open=!$("#o").hidden||$("#ag"),cur=r.querySelector(".rli.cur video");r.querySelectorAll("video").forEach(v=>{if(v===cur&&!open&&!v.dataset.p&&v.getAttribute("src"))v.play().catch(()=>{});else v.pause()})}
setInterval(rlTick,700);
act.rlmute=()=>{RLMUTE=!RLMUTE;const v=document.querySelector(".rli.cur video");if(v){v.muted=RLMUTE;if(!RLMUTE)v.play().catch(()=>{})}document.querySelectorAll(".rsnd").forEach(b=>b.textContent=RLMUTE?"🔇":"🔊");const h=$("#rmh");if(h)h.hidden=!RLMUTE};
act.rltap=(d,b)=>{const it=b.closest(".rli"),now=Date.now();
if(now-RLT<320){clearTimeout(RLTM);RLT=0;const lb=it.querySelector('[data-a="rllike"]');if(!lb.classList.contains("on"))act.rllike({id:it.dataset.id},lb);const h=document.createElement("i");h.className="hpop";h.textContent="♥";it.appendChild(h);setTimeout(()=>h.remove(),800);return} /* ikki marta bosish = layk */
RLT=now;RLTM=setTimeout(()=>{RLT=0;const v=it.querySelector("video");if(v.paused){delete v.dataset.p;v.play().catch(()=>{})}else{v.dataset.p=1;v.pause()}},320)};
act.rllike=(d,b)=>{S.rl=S.rl||{};const on=!S.rl[d.id];if(on)S.rl[d.id]=1;else delete S.rl[d.id];save();const x=RLD.find(z=>z.id==d.id);if(x)x.likes=Math.max(0,(x.likes||0)+(on?1:-1));b.classList.toggle("on",on);b.querySelector("small").textContent=x&&x.likes?x.likes:"";api("/api/reel/"+d.id+"/like",{method:"POST",body:{on}}).catch(()=>{})};
act.rlcm=d=>{if($("#ag"))return;document.body.insertAdjacentHTML("beforeend",`<div class="dg" id="ag"><div class="bd" data-a="agno"></div><div class="dp cmsh"><div class="cmts" data-m="0" data-c="0" data-r="${d.id}"></div><button class="bt2" data-a="agno" style="margin-top:10px">Yopish</button></div></div>`);cmInit()};
act.rlshare=async d=>{const x=RLD.find(z=>z.id==d.id);if(!x)return;const url="https://zerion.uz/reels/"+x.id;try{if(navigator.share){await navigator.share({title:x.mt,text:x.title||x.mt+" — AniManxwa",url});return}}catch(e){if(e&&e.name=="AbortError")return}copy(url,"Havola nusxalandi ✓")};
act.rlbook=(d,b)=>{const id=+d.id;if(!isSaved(id)){const k=Object.keys(S.saved)[0]||"Saqlanganlar";(S.saved[k]=S.saved[k]||[]).push(id);save();toast("Saqlanganlarga qo'shildi ✓");document.querySelectorAll(`.rli[data-mid="${id}"] [data-a="rlbook"]`).forEach(x=>x.classList.add("on"))}else toast("Allaqachon saqlangan");sheet(id)};
act.rlread=d=>{document.querySelectorAll("#rl video").forEach(v=>v.pause());act.open({id:d.id})};
act.rldel=async d=>{if(!confirm("Reels o'chirilsinmi?"))return;try{await api("/api/admin/reel/"+d.id,{method:"DELETE"});rlInit()}catch(e){toast(e.message)}};
function vipOnly(){if($("#ag"))return;document.body.insertAdjacentHTML("beforeend",`<div class="dg" id="ag"><div class="bd" data-a="agno"></div><div class="dp nc"><div class="agb">🎬</div><h3 class="agq">Reels yuklash — obunachilar uchun</h3><p class="mu">VIP foydalanuvchilar o'z reelslarini yuklashi mumkin. Videolar admin tasdiqlagach hammaga ko'rinadi.</p><button class="btn" data-a="subgo">Obuna sotib olish</button><button class="bt2" data-a="agno" style="margin-top:10px">Yopish</button></div></div>`)}
act.rladd=()=>{if(!adminOn()&&!isPrem())return vipOnly();if(!adminOn()&&!S.gt){toast("Avval akkauntga kiring");return act.glog()}
ov(`<h3>Reels yuklash</h3><label class="mu">Video (MP4 yoki WebM, vertikal 9:16, 15–60 soniya, 150 MB gacha)</label><input class="in" id="rl_f" type="file" accept="video/mp4,video/webm"><video id="rl_pv" class="rpv" controls playsinline hidden></video><label class="mu">Qaysi manga haqida? («O'qish» tugmasi shunga olib boradi)</label><select class="in" id="rl_m">${S.manga.map(m=>`<option value="${m.id}">${E(m.title)}</option>`).join("")}</select><input class="in" id="rl_t" placeholder="Sarlavha" maxlength="100"><textarea class="in" id="rl_x" rows="2" placeholder="Tavsif (ixtiyoriy)" maxlength="300"></textarea><div class="rpb" id="rlp" hidden><i id="rlpb"></i></div><button class="btn" data-a="rlsave">Yuklash</button><div id="rls" class="mu"></div>`);
$("#rl_f").onchange=()=>{const f=$("#rl_f").files[0],v=$("#rl_pv");if(f){v.src=URL.createObjectURL(f);v.hidden=false}}};
act.rlsave=async()=>{const f=$("#rl_f").files[0];if(!f)return toast("Videoni tanlang");if(f.size>150e6)return toast("Video 150 MB dan katta");if(!/^video\/(mp4|webm)$/.test(f.type))return toast("Faqat MP4 yoki WebM");const adm=adminOn();
try{$("#rlp").hidden=false;$("#rls").textContent="Yuklanmoqda...";const sg=await api(adm?"/api/admin/sign":"/api/reel/sign",{method:"POST",body:{type:f.type}});
await new Promise((ok,no)=>{const x=new XMLHttpRequest();x.open("PUT",sg.url);x.setRequestHeader("Content-Type",f.type);x.upload.onprogress=e=>{if(e.lengthComputable){const p=Math.round(e.loaded/e.total*100);$("#rlpb").style.width=p+"%";$("#rls").textContent="Yuklanmoqda... "+p+"%"}};x.onload=()=>x.status<300?ok():no(Error("R2 "+x.status));x.onerror=()=>no(Error("Yuklab bo'lmadi (R2 CORS PUT ruxsatini tekshiring)"));x.send(f)});
await api(adm?"/api/admin/reel":"/api/reel/user",{method:"POST",body:{mid:+$("#rl_m").value,src:sg.pub,title:$("#rl_t").value.trim(),text:$("#rl_x").value.trim()}});
doneBack();if(TAB=="reels")rlInit();toast(adm?"Reels qo'shildi ✓":"Yuborildi ✓ Admin tasdiqlagach ko'rinadi")}catch(e){if(e.need=="vip")return vipOnly();if(e.need=="login")return act.glog();$("#rls").textContent="Xato: "+e.message}};
act.rlpend=async()=>{if(!need())return;try{const j=await api("/api/admin/reels/pending");ov(`<h3>Kutilayotgan reels (${j.list.length})</h3>${j.list.map(x=>`<div class="rpq"><video src="${E(x.src)}" controls preload="metadata" playsinline></video><b>${E(x.mt)}</b><small class="mu">${E(x.by)} · ${E(x.title)}</small><div class="two"><button class="btn" data-a="rlok" data-id="${x.id}">Tasdiqlash</button><button class="bt2" data-a="rlno" data-id="${x.id}">O'chirish</button></div></div>`).join("")||'<p class="mu">Kutilayotgan yo\'q</p>'}`)}catch(e){toast(e.message)}};
act.rlok=async(d,b)=>{try{await api("/api/admin/reel/"+d.id+"/ok",{method:"POST"});b.closest(".rpq").remove();toast("Tasdiqlandi ✓")}catch(e){toast(e.message)}};
act.rlno=async(d,b)=>{if(!confirm("O'chirilsinmi?"))return;try{await api("/api/admin/reel/"+d.id,{method:"DELETE"});b.closest(".rpq").remove()}catch(e){toast(e.message)}};

/* ---- obuna (VIP) bob, onlayn hisoblagich, Telegram orqali kirish ---- */
function vipDialog(){if($("#ag"))return;document.body.insertAdjacentHTML("beforeend",`<div class="dg" id="ag"><div class="bd" data-a="agno"></div><div class="dp nc"><div class="agb">🔒</div><h3 class="agq">Ushbu bobni o'qish uchun Obuna talab qilinadi</h3><p class="mu">Obunachilar barcha boblarni limitsiz va reklamasiz o'qiydi.</p><button class="btn" data-a="subgo">Obuna sotib olish</button><button class="bt2" data-a="agno" style="margin-top:10px">Yopish</button></div></div>`)}
function onlUpd(n){const e=$("#onl");if(e)e.innerHTML=n>0?`<i class="od"></i>Hozirda ${n} ta odam o'qimoqda`:""}
async function ping(){if(!SRV||document.hidden)return;const mid=(!$("#o").hidden&&DM)?DM:0;try{const j=await api("/api/ping",{method:"POST",body:{c:S.uid,s:"app",m:mid}});if(mid)onlUpd(j.mr||0)}catch(e){}}
setInterval(ping,30000);
let TGT=0,TGB=false;
const tgSt=t=>{const e=$("#tgs");if(e)e.textContent=t};
const tgEnd=m=>{clearTimeout(TGT);delete S.tgl;save();if(m){tgSt(m);toast(m)}};
async function tgPoll(){clearTimeout(TGT);const p=S.tgl;if(!p||TGB)return;if(Date.now()-p.t>6e5)return tgEnd("Vaqt tugadi. Qaytadan urinib ko'ring.");TGB=true;
try{const j=await api("/api/auth/tg/poll",{method:"POST",body:{n:p.n}});if(j.token&&S.tgl&&S.tgl.n===p.n){tgEnd();TGB=false;return loginOK(j,true)}}
catch(e){if(/eskirgan|topilmadi/i.test(e.message)){TGB=false;return tgEnd(e.message)}tgSt("Aloqa kutilmoqda...")}
TGB=false;if(S.tgl)TGT=setTimeout(tgPoll,2000)}
act.tglog=async()=>{if(!SRV)return toast("Server ulanmagan");const n=[...crypto.getRandomValues(new Uint8Array(12))].map(b=>b.toString(16).padStart(2,"0")).join("");
try{await api("/api/auth/tg/start",{method:"POST",body:{n,uid:S.uid}})}catch(e){return toast(e.message)}
S.tgl={n,t:Date.now()};save();window.open("https://t.me/AniManxwaBot?start=L_"+n,"_blank");tgSt("Telegramda «START» tugmasini bosing, keyin shu yerga qayting...");tgPoll()};

/* ---- Teglar (YouTube kabi chip), janr/teg bo'yicha qidirish, javoblar, internet holati ---- */
let TAGS=[];
const tbHTML=()=>`<div class="tagbox" id="tb">${TAGS.map((t,i)=>`<span class="tgc">${E(t)}<b data-a="tgx" data-i="${i}">×</b></span>`).join("")}<input id="tbi" placeholder="${TAGS.length?"":"Teg yozing, vergul qo'ying"}" autocomplete="off"></div>`;
const tbDraw=()=>{const b=$("#tb");if(b){b.outerHTML=tbHTML();const i=$("#tbi");if(i)i.focus()}};
const tbAdd=v=>{v.split(",").map(x=>x.trim()).filter(Boolean).forEach(t=>{if(TAGS.length<30&&!TAGS.some(x=>x.toLowerCase()==t.toLowerCase()))TAGS.push(t.slice(0,40))})};
const tbAll=()=>{const i=$("#tbi");if(i&&i.value.trim())tbAdd(i.value);return TAGS.slice()};
document.addEventListener("input",e=>{if(e.target.id=="tbi"&&e.target.value.includes(",")){tbAdd(e.target.value);tbDraw()}},true);
document.addEventListener("keydown",e=>{if(e.target.id!="tbi")return;if(e.key=="Enter"){e.preventDefault();if(e.target.value.trim()){tbAdd(e.target.value);tbDraw()}}else if(e.key=="Backspace"&&!e.target.value&&TAGS.length){TAGS.pop();tbDraw()}},true);
act.tgx=d=>{TAGS.splice(+d.i,1);tbDraw()};
const auth=m=>{const l=String(m.author||"").split(",").map(x=>x.trim()).filter(x=>x&&x!="-");return l.length?`<p class="chl">Muallif:</p><div class="chips">${l.map(a=>`<span class="ch" data-a="gfind" data-k="a" data-v="${E(a)}">${E(a)}</span>`).join("")}</div>`:""};
act.shik=d=>{if($("#ag"))return;document.body.insertAdjacentHTML("beforeend",`<div class="dg shd" id="ag"><div class="bd" data-a="agno"></div><div class="dp shk"><div class="shi">⚠️</div><h3>Shikoyat qilish</h3><p class="mu">Nimadan norozisiz? Yozib qoldiring</p><div class="shq">${["Sahifalar ochilmayapti","Sifati past","Tarjimada xato","Bob tartibi noto'g'ri"].map(x=>`<button data-a="shchip" data-t="${E(x)}">${E(x)}</button>`).join("")}</div><textarea id="shtx" maxlength="800" placeholder="Muammoni yozing..."></textarea><div class="shn"><span id="shc">0</span>/800</div><button class="btn" id="shb" data-a="shsend" data-id="${+d.id}">Yuborish</button><button class="bt2" data-a="agno">Bekor qilish</button></div></div>`);
$("#shtx").oninput=e=>$("#shc").textContent=e.target.value.length};
act.shchip=d=>{const t=$("#shtx");t.value=(t.value.trim()?t.value.trim()+", ":"")+d.t;$("#shc").textContent=t.value.length};
act.shsend=async d=>{const t=$("#shtx"),b=$("#shb"),text=t.value.trim();if(text.length<5){t.classList.remove("bad");void t.offsetWidth;t.classList.add("bad");return toast("Kamida 5 ta belgi yozing")}if(b.disabled)return;b.disabled=true;b.textContent="Yuborilmoqda...";
try{await api("/api/complaint",{method:"POST",body:{mid:+d.id,text}});const p=b.closest(".dp");p.innerHTML='<div class="shok">✓</div><h3>Rahmat!</h3><p class="mu">Shikoyatingiz yuborildi</p>';setTimeout(()=>{if(p.isConnected)act.agno()},1600)}catch(e){b.disabled=false;b.textContent="Yuborish";toast("Xato: "+e.message)}};
act.gfind=d=>{closeOv();Q=d.k=="g"||d.k=="tur"?"":d.v;GN=d.k=="g"?d.v:"";TY=d.k=="tur"?d.v:"";TAB="search";render()};
act.cmrep=(d,b)=>{if(!S.gt)return act.glog();const it=b.closest(".cmi"),box=it.querySelector(".cmrp"),old=box.querySelector("textarea");if(old)return old.focus();box.insertAdjacentHTML("afterbegin",`<div class="cmf"><textarea maxlength="600" rows="2" placeholder="Javobingiz...">${it.classList.contains("sub")?"@"+it.dataset.nm+" ":""}</textarea><button class="btn" data-a="cmrsend">Yuborish</button></div>`)};
act.cmrsend=async(d,b)=>{const it=b.closest(".cmi"),box=b.closest(".cmts"),ta=b.parentElement.querySelector("textarea"),t=ta.value.trim();if(t.length<2)return toast("Javob juda qisqa");b.disabled=true;
try{const x=await api("/api/comments",{method:"POST",body:{m:+box.dataset.m,c:+box.dataset.c,r:box.dataset.r||"",p:it.dataset.pid,text:t}});b.parentElement.remove();const top=it.classList.contains("sub")?it.closest(".cmi:not(.sub)"):it,rp=top.querySelector(".cmrp");rp.insertAdjacentHTML("beforeend",cmItem(x,true));rp.dataset.ok=1}catch(e){if(e.need=="login")act.glog();else toast(e.message)}b.disabled=false};
act.cmrs=async(d,b)=>{const top=b.closest(".cmi"),rp=top.querySelector(".cmrp");if(rp.dataset.ok){rp.querySelectorAll(".cmi.sub").forEach(e=>e.remove());delete rp.dataset.ok;b.textContent="▾ "+b.dataset.n+" ta javob";return}
const box=b.closest(".cmts");try{const j=await api("/api/comments?"+(box.dataset.r?"r="+box.dataset.r:"m="+box.dataset.m+"&c="+box.dataset.c)+"&p="+top.dataset.id);rp.insertAdjacentHTML("beforeend",j.list.map(x=>cmItem(x,true)).join(""));rp.dataset.ok=1;b.textContent="▴ Yashirish"}catch(e){toast(e.message)}};
/* reels boshqaruvi (admin) */
let RLM=[];
const rmRow=x=>`<div class="rpq" data-id="${x.id}"><video src="${E(x.src)}#t=0.1" preload="metadata" muted playsinline></video><b>${E(x.mt)}</b><small class="mu">${E(x.title||"—")} · ${x.status=="pending"?"⏳ kutilmoqda":"✓"} · ♥ ${x.likes} · 👁 ${x.views}${x.by?" · "+E(x.by):""}</small><div class="two"><button class="bt2" data-a="rled" data-id="${x.id}">✎ Tahrirlash</button><button class="bt2" data-a="rlno" data-id="${x.id}"><i class="ic ic-del" style="width:22px;height:22px"></i></button></div></div>`;
act.rlman=async()=>{if(!need())return;try{const j=await api("/api/admin/reels");RLM=j.list;ov(`<!--rm--><h3>Reels boshqaruvi (${RLM.length})</h3>${RLM.length?RLM.map(rmRow).join(""):'<p class="mu">Reels yo\'q</p>'}`)}catch(e){toast(e.message)}};
act.rled=d=>{const x=RLM.find(z=>z.id==d.id);if(!x)return;ov(`<h3>Reelsni tahrirlash</h3><label class="mu">Manga</label><select class="in" id="re_m">${S.manga.map(m=>`<option value="${m.id}" ${m.id==x.mid?"selected":""}>${E(m.title)}</option>`).join("")}</select><input class="in" id="re_t" value="${E(x.title)}" maxlength="100" placeholder="Sarlavha"><textarea class="in" id="re_x" rows="2" maxlength="300" placeholder="Tavsif">${E(x.text)}</textarea><button class="btn" data-a="rlupd" data-id="${x.id}">Saqlash</button>`)};
act.rlupd=async d=>{try{await api("/api/admin/reel/"+d.id,{method:"PUT",body:{mid:+$("#re_m").value,title:$("#re_t").value.trim(),text:$("#re_x").value.trim()}});toast("Saqlandi ✓");doneBack();if(TAB=="reels")rlInit()}catch(e){toast(e.message)}};
/* telefon "ovoz balandligi +" tugmasi (yangi APK): reels ovozi yoqiladi */
window.addEventListener("axvolup",()=>{if(TAB=="reels"&&RLMUTE)act.rlmute()});
/* internet holati: tepada yashil / qizil yozuv */
(function(){const b=document.createElement("div");b.id="net";b.className="net";document.body.appendChild(b);let on=navigator.onLine,tm;
const show=v=>{clearTimeout(tm);b.className="net show "+(v?"up":"down");b.textContent=v?"✓ Internet ulandi":"⚠ Internetga ulanmagansiz";if(v)tm=setTimeout(()=>{b.className="net"},2600)};
const set=v=>{if(v===on)return;on=v;show(v)};
window.addEventListener("online",()=>set(true));window.addEventListener("offline",()=>set(false));if(!on)show(false);
const probe=async()=>{try{const c=new AbortController(),t=setTimeout(()=>c.abort(),6000);await fetch("https://www.gstatic.com/generate_204",{mode:"no-cors",cache:"no-store",signal:c.signal});clearTimeout(t);set(true)}catch(e){set(false)}};
setInterval(probe,on?45000:12000);setInterval(()=>{if(!on)probe()},12000)})();

/* ---- TANGA: hamyon, bob uchun to'lov, obuna/tarjimon sotib olish, admin: tarif va tozalash ---- */
const fmtT=ms=>{const m=Math.max(0,Math.floor(ms/6e4));return Math.floor(m/60)+"s "+String(m%60).padStart(2,"0")+"daq"};
const chipHTML=()=>S.gt?`<div class="coinbar" id="cchip" data-a="wal"><span class="cb1">🪙 <b>${S.wl?S.wl.bal:"…"}</b> tanga</span><span class="cb2">${S.wl&&S.wl.avail>0?"+"+S.wl.avail+" tayyor · Olish":"Hamyon ›"}</span></div>`:`<div class="coinbar" id="cchip" data-a="glog"><span class="cb1">🪙 Kiring va <b>bepul tanga</b> oling</span><span class="cb2">Kirish ›</span></div>`;
function coinChip(){const e=$("#cchip");if(e)e.outerHTML=chipHTML()}
async function wallet(){if(!SRV||!S.gt)return null;try{const j=await api("/api/coins");S.wl=j;S.wlt=Date.now();save();coinChip();if($("#wal"))walDraw();if(j.tr)trMine();if(!window.__cn){window.__cn=1;coinNotifs()}return j}catch(e){return null}}
const coinSpent=c=>{if(S.wl)S.wl.bal=c.bal;coinChip();toast("−"+c.spent+" tanga · qoldi "+c.bal+" 🪙")};
function coinDlg(h){if($("#ag"))return;document.body.insertAdjacentHTML("beforeend",`<div class="dg" id="ag"><div class="bd" data-a="agno"></div><div class="dp nc">${h}<button class="bt2" data-a="agno" style="margin-top:10px">Yopish</button></div></div>`)}
function coinAsk(m,c,e){coinDlg(`<div class="agb">🔒</div><h3 class="agq">Obunachilar uchun bob</h3><p class="mu">${E(e.message)}. Sizda: <b>${e.bal}</b> tanga.</p><button class="btn" data-a="coinbuy" data-m="${m.id}" data-c="${c.id}">${e.cost} tanga bilan ochish</button><button class="bt2" data-a="subgo" style="margin-top:10px">Obuna sotib olish</button>`)}
function coinLack(m,c,e){coinDlg(`<div class="agb">🪙</div><h3 class="agq">Tanga yetarli emas</h3><p class="mu">Kerak: ${e.cost}, sizda: ${e.bal}. Har soatda 1 tanga to'planadi.</p>${e.avail>0?`<button class="btn" data-a="wclaim2" data-m="${m.id}" data-c="${c.id}">Tangani olish (+${e.avail})</button>`:""}<button class="bt2" data-a="subgo" style="margin-top:10px">Tanga sotib olish</button><button class="bt2" data-a="wal" style="margin-top:10px">Hamyon</button>`)}
act.coinbuy=d=>{act.agno();act.read({id:d.m,c:d.c,buy:"1"})};
act.wclaim2=async d=>{try{const j=await api("/api/coins/claim",{method:"POST"});S.wl=j;save();coinChip();toast("+"+j.got+" tanga 🪙");act.agno();act.read({id:d.m,c:d.c})}catch(e){toast(e.message)}};
const tDays=t=>{if(t.days!=null&&t.days!=="")return +t.days||0;const m=/(\d+)\s*(kun|oy|yil)/i.exec(t.name||"");return m?m[1]*{kun:1,oy:30,yil:365}[m[2].toLowerCase()]:0};
act.tfbuy=d=>window.open("https://t.me/AniManxwaBot?start=Obuna_Tarif_"+d.n+"_User_ID_"+S.uid,"_blank");
const walBody=()=>{const w=S.wl;if(!w)return '<p class="mu">Yuklanmoqda...</p>';const c=w.cfg,dt=t=>new Date(t).toLocaleDateString("uz-UZ");
return `<div class="wbox"><div class="wbig">🪙 ${w.bal}</div><div class="mu">Bepul: ${w.f} · Sotib olingan: ${w.p}</div></div><button class="btn" data-a="wclaim" ${w.avail?"":"disabled"}>${w.avail?"Tangani olish (+"+w.avail+")":"Hozircha tanga yo'q"}</button>
<p class="mu">Har soatda 1 tanga to'planadi (kuniga 24 tagacha). Olinmagan tangalar soat 10:00 da yonadi (${fmtT(w.left)} qoldi). Bir kun umuman kirmasangiz, bepul tangalaringiz ham yonadi.</p>${w.burned?`<p style="color:#ff8a8a">Kirmagan kuningiz uchun ${w.burned} ta bepul tanga yondi.</p>`:""}
${w.sub?`<p>✅ Obuna ${dt(w.sub.until)} gacha${w.sub.cap?` (bugun ${w.sub.used}/${w.sub.cap} bob)`:""}</p>`:""}${w.tr?`<div class="wbox2">🎓 Tarjimon ${dt(w.tr.until)} gacha<br>Daromad: <b>${w.tr.earn}</b> 🪙 (${w.tr.unl} ta ochilish)<button class="bt2" data-a="tmenu" style="margin-top:8px">Tarjimon paneli</button></div>`:""}
<h4>Tanga evaziga</h4><div class="wshop"><button data-a="wbuy" data-i="day"><span>1 kunlik obuna<br><small class="mu">kuniga ${c.cap} bob</small></span><b>${c.day} 🪙</b></button><button data-a="wbuy" data-i="ten"><span>10 kunlik obuna<br><small class="mu">kuniga ${c.cap10} bob</small></span><b>${c.ten} 🪙</b></button><button data-a="wbuy" data-i="tr"><span>Tarjimon bo'lish (1 oy)<br><small class="mu">cheksiz manhwa yuklash · obuna bobi ochilsa ${c.share}% sizga</small></span><b>${c.tr} 🪙</b></button></div>
<p class="mu" style="margin-top:12px">1 tanga = 1 bob · obuna bobi = ${c.vip} tanga · obuna kunlik chegarasi tugagach, obuna bobi ${c.overCap} tanga (bonus)</p><h4>Tanga sotib olish</h4><div class="wshop">${(c.tariffs||[]).map((t,n)=>`<button data-a="tfbuy" data-n="${n+1}"><span>${E(t.name)}<br><small class="mu">${t.coins} 🪙${tDays(t)?" + "+tDays(t)+" kun obuna":""}</small></span><b>${String(t.price).replace(/\B(?=(\d{3})+(?!\d))/g," ")} so'm</b></button>`).join("")}</div><button class="btn" data-a="subgo" style="margin-top:8px">Botda sotib olish</button>
<label class="chk"><input type="checkbox" data-a="wnotif" ${S.cn===false?"":"checked"}> Soatlik tanga eslatmalari</label>`};
const walDraw=()=>{const e=$("#wal");if(e)e.innerHTML=walBody()};
act.wal=()=>{if(!S.gt)return act.glog();act.agno();ov(`<h3>🪙 Tangalarim</h3><div id="wal">${walBody()}</div>`);wallet()};
act.wclaim=async()=>{try{const j=await api("/api/coins/claim",{method:"POST"});S.wl=j;save();coinChip();walDraw();toast("+"+j.got+" tanga 🪙")}catch(e){toast(e.message)}};
act.wbuy=async d=>{const l={day:"1 kunlik obuna",ten:"10 kunlik obuna",tr:"Tarjimon (1 oy)"}[d.i];if(!confirm(l+" sotib olinsinmi?"))return;try{const j=await api("/api/coins/buy",{method:"POST",body:{item:d.i}});S.wl=j;save();coinChip();walDraw();try{me()}catch(e){}toast("✓ Sotib olindi")}catch(e){toast(e.message)}};
act.wnotif=(d,b)=>{S.cn=b.checked;save();api("/api/coins/notif",{method:"POST",body:{on:b.checked}}).catch(()=>{});coinNotifs()};
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&S.gt&&Date.now()-(S.wlt||0)>6e4)wallet()});
/* admin: "Obuna tarifi" va tozalash skaneri */
const trRow=t=>`<div class="trow"><input class="in tn" value="${E(t.name)}" placeholder="Nomi"><input class="in tp" value="${t.price}" inputmode="numeric" placeholder="So'm"><input class="in tc" value="${t.coins}" inputmode="numeric" placeholder="Tanga"><input class="in td" value="${t.name?tDays(t):""}" inputmode="numeric" placeholder="Obuna (kun)"><button class="bt2" data-a="trdel">✕</button></div>`;
act.tarif=async()=>{if(!need())return;try{const c=await api("/api/admin/coin");ov(`<h3>Obuna tarifi</h3><p class="mu">Narxlar tangada hisoblanadi</p>${[["start","Yangi foydalanuvchiga beriladigan tanga"],["vip","Obuna (VIP) bob narxi"],["day","1 kunlik obuna narxi"],["ten","10 kunlik obuna narxi"],["tr","Tarjimon (1 oy) narxi"],["cap","1 kunlik obunada kunlik bob chegarasi"],["cap10","10 kunlik obunada kunlik bob chegarasi"],["overCap","Chegaradan keyin obuna bobi narxi (bonus)"],["share","Tarjimon ulushi (%)"],["pushFrom","Eslatma boshlanadigan soat (0-23)"],["pushTo","Eslatma tugaydigan soat (0-23)"]].map(([k,t])=>`<label class="mu">${t}</label><input class="in" id="tc_${k}" inputmode="numeric" value="${c[k]}">`).join("")}<h4>Tanga paketlari (so'mga sotiladi)</h4><p class="mu">Nomi · Narxi · Tanga · Obuna kuni (0 = faqat tanga)</p><div id="trows">${c.tariffs.map(trRow).join("")}</div><button class="bt2" data-a="tradd">＋ Paket qo'shish</button><button class="btn" data-a="trsave" style="margin-top:12px">Saqlash</button>`)}catch(e){toast(e.message)}};
act.tradd=()=>$("#trows").insertAdjacentHTML("beforeend",trRow({name:"",price:"",coins:""}));
act.trdel=(d,b)=>b.closest(".trow").remove();
act.trsave=async()=>{const cfg={};["start","vip","day","ten","tr","cap","cap10","overCap","share","pushFrom","pushTo"].forEach(k=>cfg[k]=+$("#tc_"+k).value||0);const tariffs=[...document.querySelectorAll("#trows .trow")].map((r,i)=>({id:"t"+i,name:r.querySelector(".tn").value.trim(),price:+r.querySelector(".tp").value||0,coins:+r.querySelector(".tc").value||0,days:r.querySelector(".td").value.trim()})).filter(t=>t.name&&t.coins>0);
try{await api("/api/admin/coin",{method:"PUT",body:{cfg,tariffs}});toast("Saqlandi ✓");doneBack()}catch(e){toast(e.message)}};
const scanBody=j=>`<p>Egasiz bob sahifalari (bazada): <b>${j.pages}</b></p><p>Egasiz reels: <b>${j.reels}</b></p><p>Egasiz fikrlar: <b>${j.comments}</b></p><p>R2 dagi keraksiz fayllar: <b>${j.files}</b> (${(j.bytes/1048576).toFixed(1)} MB)</p>${j.skipped?`<p class="mu">Yangi yuklangan (24 soatdan kam) ${j.skipped} ta fayl tegilmadi.</p>`:""}${j.note?`<p class="mu">${E(j.note)}</p>`:""}`;
act.scan=async()=>{if(!need())return;toast("Tekshirilmoqda...");try{const j=await api("/api/admin/scan",{method:"POST",body:{}});ov(`<h3>Tozalash skaneri</h3><p class="mu">Ilovada mavjud boblar, muqovalar va reelslarga tegilmaydi. Faqat egasiz qolganlari o'chiriladi.</p>${scanBody(j)}${(j.pages+j.reels+j.comments+j.files)?'<button class="btn" data-a="scanrun">Tozalash</button>':'<p>Hammasi toza ✓</p>'}`)}catch(e){toast(e.message)}};
act.scanrun=async()=>{if(!confirm("Egasiz fayllar va yozuvlar o'chirilsinmi? Bu qaytarilmaydi."))return;try{const j=await api("/api/admin/scan",{method:"POST",body:{apply:true}});ov(`<h3>Tozalandi ✓</h3>${scanBody(j)}`)}catch(e){toast(e.message)}};
/* oflayn: buzilgan nusxalarni topish */
async function memChk(){let n=0;const o=S.off||{};for(const k of Object.keys(o))for(const cid of Object.keys(o[k].ch||{})){const p=o[k].ch[cid].pages,u=p&&p[0]&&(p[0].u||p[0]);if(typeof u=="string"&&!(await idbGet(u).catch(()=>null))){await rmChapter(k,cid).catch(()=>{});n++}}if(n)toast(n+" ta buzilgan oflayn nusxa olib tashlandi, qaytadan yuklab oling")}
{const _m=act.mem;act.mem=()=>{_m();setTimeout(memChk,300)}}
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){} /* brauzer yuklangan boblarni o'chirib yubormasin */

/* ---- Tarjimon paneli ---- */
const isTr=()=>!!(S.wl&&S.wl.tr);
const mine=()=>adminOn()?S.manga:S.manga.filter(m=>(S.trm||[]).includes(m.id));
async function trMine(){try{const j=await api("/api/tr/mine");S.trm=j.ids;save()}catch(e){}}
act.tmenu=()=>{if(!S.gt)return act.glog();const t=S.wl&&S.wl.tr;ov(`<h3>🎓 Tarjimon paneli</h3>${t?`<p class="mu">Daromad: <b>${t.earn}</b> 🪙 · ochilgan boblar: ${t.unl} · ${new Date(t.until).toLocaleDateString("uz-UZ")} gacha</p>`:""}<button class="big" data-a="mform0">Manga qo'shish</button><button class="big" data-a="cpick">BOB qo'shish</button><button class="big" data-a="mlist">Mening mangalarim</button><button class="big" data-a="rladd">Reels yuklash</button><p class="mu" style="margin-top:12px">Obuna (VIP) qilib belgilangan boblar ochilganda har biridan ${S.wl?S.wl.cfg.share:70}% tangasi sizga tushadi.</p>`);trMine()};
/* ---- Tanga eslatmalari: telefonda mahalliy bildirishnoma ("Tangani olish" tugmasi bilan), kompyuterda oddiy bildirishnoma ---- */
const LN=(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform()&&Capacitor.Plugins)?Capacitor.Plugins.LocalNotifications:null;
async function autoClaim(){if(!S.gt||!SRV)return;try{const j=await api("/api/coins/claim",{method:"POST"});S.wl=j;save();coinChip();toast(j.got>0?"+"+j.got+" tanga 🪙":"Hozircha olinadigan tanga yo'q")}catch(e){toast(e.message)}}
const cnCancel=async()=>{try{await LN.cancel({notifications:Array.from({length:24},(_,h)=>({id:9000+h}))})}catch(e){}};
let CNT=0;
async function coinNotifs(){
if(LN){if(!S.gt)return;try{if(S.cn===false){await cnCancel();return}
let p=await LN.checkPermissions();if(p.display!=="granted")p=await LN.requestPermissions();if(p.display!=="granted")return;
await LN.registerActionTypes({types:[{id:"COIN",actions:[{id:"claim",title:"Tangani olish"}]}]});try{await LN.createChannel({id:"coins",name:"Tanga eslatmalari",importance:3,visibility:1})}catch(e){}
const cfg=(S.wl&&S.wl.cfg)||{},from=cfg.pushFrom??8,to=cfg.pushTo??23,list=[];await cnCancel();
for(let h=from;h<=to;h++){const w=h===9;list.push({id:9000+h,title:w?"⏳ Tangalaringiz 1 soatdan keyin yonadi!":"🪙 Yangi tanga tayyor!",body:w?"Soat 10:00 da yig'ilgan tangalar yo'qoladi. Hozir olib qo'ying":"Tangani olib, yangi bob o'qing",schedule:{on:{hour:h,minute:0},allowWhileIdle:true},actionTypeId:"COIN",channelId:"coins",smallIcon:"ic_stat_coin"})}
await LN.schedule({notifications:list})}catch(e){console.log("eslatma:",e)}return}
clearInterval(CNT);if(S.cn===false||!S.gt||!window.Notification)return;if(Notification.permission==="default")try{Notification.requestPermission()}catch(e){}
let last="";CNT=setInterval(()=>{const d=new Date();if(d.getMinutes()!==0)return;const h=d.getHours(),k=d.toDateString()+h;if(k===last)return;last=k;const cfg=(S.wl&&S.wl.cfg)||{};if(h<(cfg.pushFrom??8)||h>(cfg.pushTo??23)||Notification.permission!=="granted")return;
const w=h===9,n=new Notification(w?"⏳ Tangalaringiz 1 soatdan keyin yonadi!":"🪙 Yangi tanga tayyor!",{body:w?"Soat 10:00 da yo'qoladi. Hozir olib qo'ying":"Tangani olib, yangi bob o'qing",icon:"icon.png",tag:"coin"});n.onclick=()=>{window.focus();autoClaim()}},20000)}
if(LN)try{LN.addListener("localNotificationActionPerformed",async()=>{TAB="home";closeOv();render();await autoClaim();setTimeout(()=>act.wal(),200)})}catch(e){}

ageFilter();$("#v").classList.add("fd");render();sync();gme().then(gsync).then(wallet);if(adminOn()&&SRV)loadBaza().catch(()=>{});chk();document.addEventListener("visibilitychange",()=>{if(!document.hidden){sync();chk()}});setInterval(()=>{if(!document.hidden)pollN()},12e4);setTimeout(initPush,3300);

try{window.__axok&&window.__axok()}catch(e){} // yangilanish (OTA) muvaffaqiyatli ishga tushganini bildiradi

/* ===== Fasl va bayram bezaklari ===== */
(()=>{
/* Bayram qo'shish: {from:[oy,kun],to:[oy,kun],mavzu:"yil"|"qish"|"bahor"|"yoz"|"kuz",yozuv:"matn"} */
const BAYRAM=[
 {from:[12,20],to:[1,10],mavzu:"yil",yozuv:"Yangi yil muborak"},
];
/* sinov uchun: localStorage.ax_sana="2027-03-01" */
function bugun(){let t;try{t=localStorage.ax_sana}catch(e){}return t?new Date(t+"T12:00"):new Date()}
function fasl(d){
 const k=(d.getMonth()+1)*100+d.getDate();
 for(const b of BAYRAM){const a=b.from[0]*100+b.from[1],z=b.to[0]*100+b.to[1];if(a<=z?k>=a&&k<=z:k>=a||k<=z)return b}
 return{mavzu:k>=1201||k<220?"qish":k<601?"bahor":k<901?"yoz":"kuz"};
}
/* zarra: rang, soni, yo'nalish (1 pastga, -1 tepaga), tezlik, o'lcham */
const Z={yil:[["#fff","#ffe7b0"],55,1,.7,2.6],qish:[["#fff","#dcecff"],35,1,.45,2.4],bahor:[["#ffb7d0","#ffd9e6"],22,1,.55,4],yoz:[["#ffe27a","#c8ff8a"],18,-1,.25,2],kuz:[["#e8872b","#c9471f","#d9a521"],18,1,.6,5]};
const el=(tag,id)=>{const e=document.createElement(tag);e.id=id;e.setAttribute("aria-hidden","true");document.body.appendChild(e);return e};
const cv=el("canvas","fx"),top=el("div","bz"),cx=cv.getContext("2d"),ov=document.getElementById("o");
const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
let nom="",cfg,P=[],W=0,H=0,oqish=false,oldin=0;
function size(){W=cv.width=innerWidth;H=cv.height=innerHeight}
function yangi(y){return{x:Math.random()*W,y:y??Math.random()*H,r:cfg[4]*(.5+Math.random()*.7),s:cfg[3]*(.6+Math.random()*.8),f:Math.random()*6.3,c:cfg[0][Math.random()*cfg[0].length|0]}}
function bezak(){
 const d=bugun(),b=fasl(d),key=b.mavzu+(b.yozuv||"");
 if(key===nom)return;nom=key;cfg=Z[b.mavzu];P=Array.from({length:cfg[1]},()=>yangi());
 document.body.dataset.fasl=b.mavzu;
 let h="";const n=Math.ceil(Math.max(innerWidth,screen.width)/34);
 for(let i=0;i<n;i++)h+=`<i style="--d:${(i*.37)%2.4}s"></i>`;
 const yil=d.getMonth()==11?d.getFullYear()+1:d.getFullYear();
 top.innerHTML=`<div class="ip">${h}</div>`+(b.yozuv?`<span class="bant l">🎀</span><span class="bant r">🎀</span><b>${b.yozuv}${b.mavzu=="yil"?" "+yil:""}</b>`:"");
 document.body.classList.toggle("bayram",!!b.yozuv);
}
function chiz(t){
 requestAnimationFrame(chiz);
 if(oqish||calm||t-oldin<32)return;
 const k=Math.min((t-oldin)/16.7,3);oldin=t;cx.clearRect(0,0,W,H);
 for(const p of P){
  p.f+=.02*k;p.y+=p.s*cfg[2]*k;p.x+=Math.sin(p.f)*.35*k;
  if(p.y>H+8||p.y<-8)Object.assign(p,yangi(cfg[2]>0?-8:H+8));
  cx.fillStyle=p.c;cx.globalAlpha=nom.startsWith("yoz")?.35+.5*Math.abs(Math.sin(p.f*2)):.8;
  cx.beginPath();
  if(cfg[4]>=4)cx.ellipse(p.x,p.y,p.r,p.r*.55,p.f,0,6.3);else cx.arc(p.x,p.y,p.r,0,6.3);
  cx.fill();
 }
}
/* o'qish oynasi ochilganda zarralar o'chadi, faqat tepada fonarchalar qoladi */
function holat(){
 oqish=!ov.hidden&&!!ov.querySelector(".rdc");
 document.body.classList.toggle("oqish",oqish);
 document.body.classList.toggle("ustki",!ov.hidden&&!oqish);
 if(oqish)cx.clearRect(0,0,W,H);
}
new MutationObserver(holat).observe(ov,{childList:true,attributes:true,attributeFilter:["hidden"]});
addEventListener("resize",size);
document.addEventListener("visibilitychange",()=>{if(!document.hidden)bezak()});
setInterval(bezak,6e4);
size();bezak();holat();requestAnimationFrame(chiz);
})();

/* Telegramdan qaytganda (yoki ilova qayta ochilganda) kirishni davom ettiradi */
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&S.tgl)tgPoll()});
if(S.tgl)tgPoll();

/* ---- auto o'qish ---- */
(function(){
const SP=[.25,.5,.75,1,1.25,1.5,1.75,2],BASE=60; /* 1X = sekundiga 60px */
let v=1,on=false,open=false,pos=0,last=0,hold=0,raf=0;
try{v=+localStorage.getItem("ax_as")||1}catch(e){}
const doc=()=>document.scrollingElement||document.documentElement;
function sc(){ /* hozir ochiq o'qish oynasi */
const p=document.getElementById("pgs");if(p)return p.classList.contains("hz")?null:document.getElementById("o");
const r=document.getElementById("reader");if(r)return r.style.display=="block"?doc():null;
return document.querySelector("#rd .pg")?doc():null}
const bar=document.createElement("div"),pill=document.createElement("button"),css="position:fixed;z-index:99999;left:50%;transform:translateX(-50%);bottom:calc(70px + env(safe-area-inset-bottom,0px));background:rgba(21,21,28,.94);color:#fff;border:1px solid #444;border-radius:24px;font:600 13px sans-serif;";
const B=(a,t,s)=>`<button data-s="${a}" style="border:0;border-radius:14px;padding:8px 10px;color:#fff;font:inherit;background:${s?"#ff3b3b":"#2b2b36"}">${t}</button>`;
function draw(){const ok=!!sc();bar.style.display=ok&&open?"flex":"none";pill.style.display=ok&&!open&&!document.getElementById("pgs")?"block":"none";
bar.innerHTML=B("t",on?"⏸ To'xtatish":"▶ Boshlash",1)+SP.map(x=>B(x,x+"X",x==v)).join("")+B("x","✕")}
function stop(){on=false;cancelAnimationFrame(raf);draw()}
function step(t){if(!on)return;const e=sc();if(!e)return stop();
const dt=Math.min(.1,(t-last)/1000||0);last=t;
if(hold||Math.abs(e.scrollTop-pos)>3)pos=e.scrollTop; /* qo'lda surilsa, o'sha joydan davom etadi */
if(!hold){pos+=BASE*v*dt;e.scrollTop=pos;if(e.scrollTop+e.clientHeight>=e.scrollHeight-2)return stop()}
raf=requestAnimationFrame(step)}
function start(){const e=sc();if(!e)return;cancelAnimationFrame(raf);e.style.scrollBehavior="auto";on=open=true;pos=e.scrollTop;last=performance.now();draw();raf=requestAnimationFrame(step)}
bar.style.cssText=css+"display:none;gap:5px;padding:7px;flex-wrap:wrap;justify-content:center;width:max-content;max-width:94vw";
pill.style.cssText=css+"display:none;padding:10px 16px";pill.textContent="⚙ Auto o'qish";
pill.onclick=()=>{open=true;draw()};
bar.onclick=ev=>{ev.stopPropagation();const b=ev.target.closest("[data-s]");if(!b)return;const a=b.dataset.s;
if(a=="t")on?stop():start();else if(a=="x"){open=false;stop()}else{v=+a;try{localStorage.setItem("ax_as",v)}catch(e){}draw()}};
addEventListener("touchstart",ev=>{if(!bar.contains(ev.target))hold=1},{passive:true});
["touchend","touchcancel"].forEach(n=>addEventListener(n,()=>hold=0,{passive:true}));
let was=false;setInterval(()=>{const ok=!!sc();if(!ok&&(on||open)){open=false;stop()}if(ok!=was){was=ok;draw()}},400);
document.body.append(bar,pill);
window.axAuto={start,open(){open=true;draw()}};
})();
