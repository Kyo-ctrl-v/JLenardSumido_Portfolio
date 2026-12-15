'use strict';
const $ = (s, root=document) => root.querySelector(s);
const esc = (s='') => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const allCategories = ['All','Web Development','System Development','Mobile Applications','UI/UX Design','Graphic Design','Networking','Data Analytics'];
let activeCategory = 'All';
let expanded = false;
const featured = $('#featured'), grid = $('#project-grid'), filters = $('#filters');
const dialog = $('#project-dialog'), imageDialog = $('#image-dialog');
let lastTrigger = null, lastImageTrigger = null;
function card(p,featuredCard=false){
 return `<article class="project-card" data-kind="${esc(p.categories[0])}"><button class="cover" data-project="${esc(p.id)}" aria-label="Explore ${esc(p.title)}"><span class="cover-index" aria-hidden="true">${String(projects.indexOf(p)+1).padStart(2,'0')} / WORK</span>${p.cover?`<img src="${esc(p.cover)}" class="${p.contain?'contain':''}" alt="${esc(p.title)} project preview" ${featuredCard?'':'loading="lazy"'}>`:`<div class="placeholder-cover"><span>${esc(p.type)}</span><b>${esc(p.title)}<span class="accent">.</span></b><span>${esc(p.subtitle)}</span></div>`}</button><div class="card-body"><div class="card-meta"><span class="eyebrow">${esc(p.categories.join(' / '))}</span><span class="eyebrow">${esc(p.type)}</span></div><h3>${esc(p.title)}</h3><p>${esc(p.description)}</p><button class="card-link" data-project="${esc(p.id)}">View project <span aria-hidden="true">↗</span></button></div></article>`;
}
featured.innerHTML=projects.filter(p=>p.featured).map(p=>card(p,true)).join('');
filters.innerHTML=allCategories.map(c=>`<button class="filter" data-category="${esc(c)}" aria-pressed="${c==='All'}">${esc(c)}</button>`).join('');
function renderGrid(){
 const matching=projects.filter(p=>activeCategory==='All'||p.categories.includes(activeCategory));
 const visible=activeCategory==='All'&&!expanded?matching.slice(0,9):matching;
 grid.innerHTML=visible.map(p=>card(p)).join('')||'<p class="muted">More projects coming soon.</p>';
 $('#project-count').textContent=`${visible.length} of ${matching.length} projects`;
 $('#show-more')?.remove();
 if(activeCategory==='All'&&matching.length>9){const b=document.createElement('button');b.id='show-more';b.className='btn secondary';b.style.marginTop='20px';b.textContent=expanded?'Show fewer projects ↑':`Show all ${matching.length} projects ↓`;b.addEventListener('click',()=>{expanded=!expanded;renderGrid();$('#show-more')?.focus()});grid.after(b)}
}
filters.addEventListener('click',e=>{const b=e.target.closest('[data-category]');if(!b)return;activeCategory=b.dataset.category;expanded=false;filters.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));renderGrid()});
renderGrid();
function openProject(p, trigger){
 lastTrigger=trigger; const details=p.images||[];
 $('#dialog-content').innerHTML=`<p class="eyebrow">${esc(p.categories.join(' / '))} · ${esc(p.type)}</p><h2 id="dialog-title" class="detail-title">${esc(p.title)}</h2><p class="subline">${esc(p.subtitle)}</p><p class="detail-text">${esc(p.overview||p.description)}</p>${p.contribution?`<div class="detail-section"><h3>My contribution</h3><p class="detail-text">${esc(p.contribution)}</p></div>`:''}${p.features?.length?`<div class="detail-section"><h3>Highlights</h3><ul>${p.features.map(f=>`<li>${esc(f)}</li>`).join('')}</ul></div>`:''}${(p.videos|| (p.video?[p.video]:[])).map(v=>`<div class="detail-section video-section ${v.portrait?'portrait-video':''}"><h3>${esc(v.title||'System demonstration')}</h3><video controls playsinline preload="metadata" poster="${esc(v.poster)}" aria-label="${esc(v.title||'System demonstration')}"><source src="${esc(v.src)}" type="video/mp4">Your browser does not support this video.</video><p class="video-caption">${esc(v.caption)}</p></div>`).join('')}${details.length?`<div class="detail-section"><h3>Project gallery</h3><div class="detail-gallery">${details.map((i,n)=>`<button data-image="${n}" aria-label="Enlarge ${esc(i.caption)}"><img src="${esc(i.src)}" alt="${esc(i.caption)}" loading="lazy"><span>${esc(i.caption)} ↗</span></button>`).join('')}</div></div>`:''}${p.note?`<p class="detail-note">${esc(p.note)}</p>`:''}${p.links?.length?`<div class="detail-section"><h3>Explore further</h3><div class="detail-links">${p.links.map(l=>`<a class="btn secondary" href="${esc(l.href)}" ${l.download?'download':l.href.startsWith('#')?'':'target="_blank" rel="noopener noreferrer"'}>${esc(l.label)} ${l.download?'↓':'↗'}</a>`).join('')}</div></div>`:''}`;
 $('#dialog-content').querySelectorAll('[data-image]').forEach(b=>b.addEventListener('click',()=>{lastImageTrigger=b;const im=details[Number(b.dataset.image)];$('#full-image').src=im.src;$('#full-image').alt=im.caption;$('#image-caption').textContent=im.caption;imageDialog.showModal()}));
 $('#dialog-content').querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>dialog.close()));
 dialog.showModal();dialog.scrollTop=0;document.body.classList.add('no-scroll');$('#close-dialog').focus();
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-project]');if(b){const p=projects.find(x=>x.id===b.dataset.project);if(p)openProject(p,b)}});
$('#close-dialog').addEventListener('click',()=>dialog.close());$('#close-image').addEventListener('click',()=>imageDialog.close());
for(const d of [dialog,imageDialog])d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});
dialog.addEventListener('close',()=>{dialog.querySelectorAll('video').forEach(v=>v.pause());document.body.classList.remove('no-scroll');lastTrigger?.focus()});imageDialog.addEventListener('close',()=>{lastImageTrigger?.focus()});
const skillIcons=['&lt;/&gt;','▤','✳','▥','⌘','◇'];
$('#skills-grid').innerHTML=skillGroups.map(([n,title,tags])=>`<article class="panel skill-panel"><div class="skill-icon" aria-hidden="true">${skillIcons[Number(n)-1]}</div><p class="eyebrow">${esc(n)} / SKILLS</p><h3>${esc(title)}</h3><div class="tags">${tags.map(s=>`<span class="tag">${esc(s)}</span>`).join('')}</div></article>`).join('');
const socialIcons={github:'<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.2-1.5 6.2-6.8A5.3 5.3 0 0 0 19 5a4.9 4.9 0 0 0-.1-3.7S17.8 1 15 2.7a13.4 13.4 0 0 0-6 0C6.2 1 5.1 1.3 5.1 1.3A4.9 4.9 0 0 0 5 5a5.3 5.3 0 0 0-1.4 3.7c0 5.3 3.2 6.5 6.2 6.8a3.4 3.4 0 0 0-.8 2.6V22"/>',linkedin:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7m4 0v-7m0 3a3 3 0 0 1 6 0v4"/><circle cx="8" cy="7" r=".6"/>',facebook:'<path d="M14 21v-8h3l.5-3H14V8.4c0-.9.3-1.4 1.6-1.4H18V4.2A16 16 0 0 0 15.6 4C13 4 11 5.6 11 8.5V10H8v3h3v8"/>'};
function socialMarkup(l,compact=false){return `<a class="${compact?'hero-social':'btn secondary social-link'}" href="${esc(l.href)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(l.label)} (opens in new tab)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${socialIcons[l.icon]||''}</svg><span>${esc(l.label)}</span>${compact?'':'<span aria-hidden="true">↗</span>'}</a>`;}
$('#socials').innerHTML=socialLinks.map(l=>socialMarkup(l)).join('');
$('#hero-socials').innerHTML=socialLinks.map(l=>socialMarkup(l,true)).join('');
if(!socialLinks.length){$('#socials').hidden=true;$('#hero-socials').hidden=true;}
const theme=$('#theme');
function updateTheme(){const dark=document.documentElement.dataset.theme!=='light';theme.setAttribute('aria-label',`Switch to ${dark?'light':'dark'} theme`);theme.title=theme.getAttribute('aria-label');theme.innerHTML=dark?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></svg>':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M20 15.3A8.5 8.5 0 0 1 8.7 4a8.5 8.5 0 1 0 11.3 11.3z"/></svg>';}
updateTheme();theme.addEventListener('click',()=>{const next=document.documentElement.dataset.theme==='light'?'dark':'light';document.documentElement.dataset.theme=next;try{localStorage.setItem('lenard-theme',next)}catch(e){}updateTheme()});
const menu=$('#menu'), nav=$('#navlinks');function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');menu.textContent='☰'}
menu.addEventListener('click',()=>{if(nav.classList.contains('open'))closeMenu();else{nav.classList.add('open');menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Close navigation');menu.textContent='✕'}});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus()}});
$('#year').textContent=new Date().getFullYear();
