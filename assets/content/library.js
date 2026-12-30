function escapeHTML(value){return String(value??"").replace(/[&<>"']/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]))}

function link(href){if(typeof href!=="string"||!href.startsWith("/")||href.startsWith("//"))throw Error("Invalid local link");return escapeHTML(href)}

function shareControl(r){const href=link(r.detailUrl||r.readUrl),t=escapeHTML(r.title);return `<a class="vs-share-link" href="${href}" data-vs-share="${href}" data-vs-title="${t}" aria-label="Share ${t}">Share ↗</a>`}

function chapterTotal(r){return Array.isArray(r.chapters)?r.chapters.length:r.chapterCount||0}

function status(r,view){const count=chapterTotal(r);if(r.availability==="planned")return"In preparation";if(r.availability==="preview")return"Free preview available";if(r.availability==="series")return`${count} chapters available · Free`;if(r.availability==="editions")return`Complete ${view==="stories"?"story":"eBook"} · ${r.language}`;if(r.type==="comic")return`Complete comic · ${r.language} · ${r.pageCount} pages`;if(count)return`All ${count} chapters · Free`;return`Complete ${view==="stories"?"story":"eBook"} · Free`}

function bookCard(r){const t=escapeHTML(r.bookTitle||r.title);const href=link(r.detailUrl||r.readUrl);return `<div class="vs-book-item"><a class="book" href="${href}"${href.includes(".pdf")?' target="_blank" rel="noopener"':""} aria-label="Open ${t}"><div class="shelf-stage"><span class="shelf-volume"><img class="book-cover" src="${link(r.cover)}" alt="${t} book cover" loading="lazy"></span></div><div class="book-number">${escapeHTML(r.label)}</div><h3>${t}</h3><p>${escapeHTML(r.description)}${r.availability==="series"?` · ${chapterTotal(r)} chapters free`:r.availability==="planned"?" · In preparation":r.availability==="preview"?" · Free preview":""}</p></a>${shareControl(r)}</div>`}

function shelfCard(r,view){const t=escapeHTML(r.title), planned=r.availability==="planned",coverClass=view==="comics"?"book-cover":"cover",read=r.readUrl||r.detailUrl,readHref=link(read),detail=link(r.detailUrl||read),pdf=read.includes(".pdf"),info=view==="ebooks",action=view==="comics"?"action primary":"",readText=planned?"Details":r.availability==="preview"?"Read Preview":r.availability==="editions"?"Read / Download →":view==="stories"?"Read Free →":"Read";let out=`<article class="volume"><div class="library-stage"><a class="${coverClass}" href="${detail}"${info?' data-content-info="'+escapeHTML(r.id)+'"':""} aria-label="${t}"><img src="${link(r.cover)}" alt="${t}" loading="lazy"></a></div><div class="plate"><strong>${t}</strong><div class="actions"><span class="price"${planned?"":' style="color:#86efac"'}>${planned?"Coming Soon":"₹0"}</span>`;
if(info)out+=`<a class="content-info" href="${detail}" data-content-info="${escapeHTML(r.id)}">ⓘ Info</a>`;
if(!planned||!info)out+=`<a${action?` class="${action}"`:""} href="${readHref}"${pdf?' target="_blank" rel="noopener"':""}>${readText}</a>`;
if(r.downloadUrl)out+=`<a${view==="comics"?' class="action"':""} href="${link(r.downloadUrl)}" download>${r.availability==="preview"?"Download Sample":"Download"}</a>`;
return out+`</div><span class="status">${escapeHTML(status(r,view))}</span></div><div class="vs-shelf-share">${shareControl(r)}</div></article>`}

function chapterCard(ch,kind){const t=escapeHTML(ch.title),n=ch.number;if(kind==="novel")return `<article class="episode"><div class="number">${String(n).padStart(2,"0")}</div><div><div class="tag">CHAPTER ${n}</div><h3 lang="hi">${t}</h3><div class="sub">Hindi · PDF</div></div><a class="read" href="${link(ch.url)}" target="_blank" rel="noopener" aria-label="Read chapter ${n} PDF">${n<=5?"Read Free":"Read Chapter"} <span aria-hidden="true">↗</span></a></article>`;return `<a class="card" href="${link(ch.url)}"><img src="${link(ch.cover)}" alt=""><span><small>अध्याय ${n}</small><strong>${t}</strong><small>निःशुल्क पढ़ें →</small></span></a>`}

function kidsCard(r){const t=escapeHTML(r.title),planned=r.availability==="planned";return `<article class="kids-book-card ${planned?"maths":"jungle"}"><a class="kids-book-cover vs-real-cover ${planned?"vs-math-wrap":""}" href="${link(r.detailUrl)}"><img src="${link(r.cover)}" alt="${t} cover" loading="lazy"></a><div><h3>${t}</h3><p>${escapeHTML(r.description)}</p><small>${escapeHTML(r.label)} · ${planned?"In preparation":"Free 2-page sample"}</small><div class="vs-sample-actions"><a href="${link(r.detailUrl)}">Book Details →</a>${r.downloadUrl?`<a href="${link(r.downloadUrl)}" download>Download Sample</a>`:""}</div></div><div class="vs-shelf-share">${shareControl(r)}</div></article>`}
function shelf(records,view){return records.filter(r=>r.views&&Number.isFinite(r.views[view])).sort((a,b)=>a.views[view]-b.views[view]).map(r=>view==="books"?bookCard(r):view==="kids"?kidsCard(r):shelfCard(r,view)).join("")}

function init(){
const nodes=Array.from(document.querySelectorAll("[data-content-view]")),chapterNodes=Array.from(document.querySelectorAll("[data-content-chapters]")),counts=Array.from(document.querySelectorAll("[data-content-count]"));
const info=document.getElementById("info");let records=[];
function setupInfo(){
 if(!info||!info.showModal)return;
 info.querySelector(".close").onclick=()=>info.close();info.addEventListener("click",e=>{if(e.target===info)info.close()});
 document.addEventListener("click",e=>{const a=e.target.closest("[data-content-info]");if(!a||!records.length||e.metaKey||e.ctrlKey||e.shiftKey)return;const r=records.find(x=>x.id===a.dataset.contentInfo);if(!r)return;e.preventDefault();
 const by=id=>document.getElementById(id), target=by("art");target.src=r.cover;target.alt=r.title;by("name").textContent=r.title;by("genre").textContent=r.language+" · "+r.genre;by("desc").textContent=r.description;by("cost").textContent=r.availability==="planned"?"Coming Soon":"₹0";by("availability").textContent=status(r,"ebooks");const readLink=by("free-read");readLink.href=r.readUrl||r.detailUrl;readLink.textContent=r.availability==="planned"?"Book Details →":r.availability==="preview"?"Read Preview →":"Read Free →";const shareLink=by("info-share"),detailLink=by("info-detail");if(shareLink){shareLink.href=r.detailUrl;shareLink.dataset.vsShare=r.detailUrl;shareLink.dataset.vsTitle=r.title;}if(detailLink)detailLink.href=r.detailUrl;info.showModal();
 const origin=a.querySelector("img")||Array.from(document.querySelectorAll(".cover[data-content-info]")).find(x=>x.dataset.contentInfo===r.id)?.querySelector("img");
 if(origin&&origin.animate&&!matchMedia("(prefers-reduced-motion: reduce)").matches){const x=origin.getBoundingClientRect(),z=target.getBoundingClientRect();if(z.width&&z.height&&x.width){const ghost=origin.cloneNode();ghost.className="flying";Object.assign(ghost.style,{left:z.left+"px",top:z.top+"px",width:z.width+"px",height:z.height+"px"});info.appendChild(ghost);target.style.visibility="hidden";const anim=ghost.animate([{transformOrigin:"top left",transform:"translate("+(x.left-z.left)+"px,"+(x.top-z.top)+"px) scale("+x.width/z.width+","+x.height/z.height+") rotateY(-12deg)"},{transformOrigin:"top left",transform:"translate(0,0) scale(1)"}],{duration:430,easing:"cubic-bezier(.2,.75,.2,1)"});const done=()=>{ghost.remove();target.style.visibility="visible"};anim.onfinish=done;anim.oncancel=done}}
 });
}
setupInfo();fetch("/assets/content/catalog.json",{cache:"no-cache"}).then(r=>{if(!r.ok)throw Error("Catalogue unavailable");return r.json()}).then(data=>{if(data.schemaVersion!==1||!Array.isArray(data.records)||!data.records.length)throw Error("Invalid catalogue");const incoming=data.records;
 if(new Set(incoming.map(r=>r.id)).size!==incoming.length)throw Error("Duplicate content ID");
 const updates=nodes.map(n=>[n,shelf(incoming,n.dataset.contentView)]);
 for(const n of chapterNodes){const r=incoming.find(r=>r.id===n.dataset.contentChapters);if(!r||!Array.isArray(r.chapters))throw Error("Invalid chapter list");updates.push([n,r.chapters.slice().sort((a,b)=>a.number-b.number).map(c=>chapterCard(c,n.dataset.chapterKind)).join("")])}
 // Prepare all markup before touching the document. Static snapshots remain if validation fails.
 const countUpdates=counts.map(n=>{const r=incoming.find(x=>x.id===n.dataset.contentCount);if(!r)throw Error("Invalid count");return[n,n.dataset.countTemplate.replace("{count}",chapterTotal(r))]});
 updates.forEach(([n,html])=>{n.innerHTML=html});countUpdates.forEach(([n,value])=>{n.textContent=value});records=incoming;document.documentElement.setAttribute("data-content-catalog","ready");
 }).catch(()=>{document.documentElement.setAttribute("data-content-catalog","fallback")});
}
if(typeof document!=='undefined')init();
