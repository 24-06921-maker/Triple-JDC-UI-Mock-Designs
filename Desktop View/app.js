const $=(s,e=document)=>e.querySelector(s);
const peso=n=>"₱"+Number(n).toLocaleString("en-PH",{minimumFractionDigits:2,maximumFractionDigits:2});
const LS=(k,v)=>v===undefined?JSON.parse(localStorage.getItem(k)||"null"):localStorage.setItem(k,JSON.stringify(v));
const user=()=>JSON.parse(sessionStorage.getItem("jdc.user")||"null");
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const sum=(a,k)=>a.reduce((x,t)=>x+t[k],0);
const today=()=>new Date().toISOString().slice(0,10);
const fdate=d=>new Date(d+"T00:00").toLocaleDateString("en-PH",{month:"short",day:"numeric",year:"numeric"});
const FLEET=[{name:"Ben",role:"Owner-Operator",truck:"L300"},{name:"Liza",role:"Operations Assistant",truck:"None"}];
function trips(){let t=LS("jdc.trips");if(!t){t=[{id:2,date:"2026-12-08",customer:"Sample Customer B",type:"Direct",km:35,fare:1200,com:0,tip:0,exp:350,net:850,sync:0},{id:1,date:"2026-12-08",customer:"Sample Customer A",type:"Lalamove",km:22,fare:850,com:170,tip:50,exp:296,net:434,sync:1}];LS("jdc.trips",t)}return t}
function calc(f){const km=Math.max(0,f.end-f.start),fuel=km*f.rate,com=f.type=="Lalamove"?f.fare*.2:0,exp=fuel+f.other;return{km,fuel,com,exp,net:f.fare-com+f.tip-exp}}
function row(t){return`<div class="row"><div><b>${esc(t.customer)}</b><div class="mut">${fdate(t.date)} · ${t.type} · ${t.km} km</div></div><div class="r"><b>${peso(t.net)}</b><br><span class="b ${t.sync?"ok":"wait"}">${t.sync?"Synced":"Pending sync"}</span></div></div>`}
function toast(m){const e=document.createElement("div");e.className="toast";e.textContent=m;document.body.append(e);setTimeout(()=>e.remove(),2200)}
function shell(active,ownerOnly){const u=user();if(!u||(ownerOnly&&u.role!="Owner")){location.href=u?"dashboard.html":"index.html";return}
const N=[["dash","dashboard.html","⌂","Home"],["trip","new-trip.html","＋","New trip"],["rec","records.html","☰","Records"],["sum","summary.html","▥","Summary"],["fleet","fleet.html","⚙","Fleet",1],["bak","backup.html","⟲","Backup",1]].filter(n=>!n[4]||u.role=="Owner");
const a=document.createElement("aside");a.innerHTML='<div class="brand"><i>J</i>Triple JDC</div>'+N.map(n=>`<a href="${n[1]}" class="${n[0]==active?"on":""}"><span aria-hidden="true">${n[2]}</span>${n[3]}</a>`).join("")+`<div class="who">${esc(u.name)} · ${u.role}<br><a href="index.html" onclick="sessionStorage.clear()">Log out</a></div>`;
const app=document.createElement("div");app.id="app";document.body.prepend(app);app.append(a,$("main"))}
addEventListener("online",()=>{LS("jdc.trips",trips().map(t=>({...t,sync:1})))});
if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js");
