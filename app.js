'use strict';
const $ = s => document.querySelector(s);
const state = {page:'Alle',genre:'Alle',query:'',sort:'featured'};
let saved;
try { saved = new Set(JSON.parse(localStorage.getItem('nordlys-list') || '[]')); } catch { saved = new Set(); }
const safe = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let toastTimer;
function toast(message){$('#toast').textContent=message;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2500);}
function toggleSave(id){if(saved.has(id)){saved.delete(id);toast('Fjernet fra Min liste');}else{saved.add(id);toast('Gemt i Min liste');}try{localStorage.setItem('nordlys-list',JSON.stringify([...saved]));}catch{toast('Listen kan kun gemmes, mens siden er åben.');}render();}
function render(){
 let items=CATALOG.filter(item=>(state.page==='Alle'||(state.page==='list'?saved.has(item.id):item.type===state.page))&&(state.genre==='Alle'||item.genre===state.genre)&&`${item.title} ${item.description}`.toLocaleLowerCase('da').includes(state.query));
 if(state.sort==='new')items.sort((a,b)=>b.year-a.year);if(state.sort==='title')items.sort((a,b)=>a.title.localeCompare(b.title,'da'));
 $('#count').textContent=saved.size;$('#results').textContent=`${items.length} ${items.length===1?'titel':'titler'}`;
 $('#catalog-title').textContent=state.page==='list'?'Din liste. Dine favoritter.':state.page==='Film'?'Film til din næste filmaften.':state.page==='Serie'?'Find dit næste serieunivers.':'En god aften starter her.';
 $('#grid').innerHTML=items.map(item=>`<article class="card"><div class="poster-wrap"><button class="poster-button" data-details="${safe(item.id)}" aria-label="Læs om ${safe(item.title)}"><img src="${safe(item.poster)}" alt="Illustreret demoplakat til ${safe(item.title)}" loading="lazy"></button><span class="badge">${item.type==='Serie'?'DEMOSERIE':'DEMOFILM'}</span><button class="save ${saved.has(item.id)?'saved':''}" data-save="${safe(item.id)}" aria-label="${saved.has(item.id)?'Fjern':'Gem'} ${safe(item.title)} ${saved.has(item.id)?'fra':'i'} Min liste" aria-pressed="${saved.has(item.id)}">${saved.has(item.id)?'✓':'+'}</button></div><h3>${safe(item.title)}</h3><div class="card-meta"><span>${item.year}</span><span>${safe(item.genre)}</span><span>${safe(item.duration)}</span></div><p class="card-description">${safe(item.description)}</p></article>`).join('');
 $('#empty').hidden=items.length>0;$('#empty-text').textContent=state.page==='list'?'Gem film og serier med + på plakaterne.':'Prøv en anden søgning eller genre.';
}
function showDetails(id){const item=CATALOG.find(x=>x.id===id);if(!item)return;$('#detail-content').innerHTML=`<div class="detail-layout"><img src="${safe(item.poster)}" alt="Illustreret plakat til ${safe(item.title)}"><div class="detail-copy"><p class="demo-label">${item.type==='Serie'?'DEMOSAMLING':'BLENDER STUDIO · DEMOFILM'}</p><h2>${safe(item.title)}</h2><p>${item.year} · ${safe(item.genre)} · ${safe(item.duration)}</p><p>${safe(item.description)}</p><button class="primary" data-play="${safe(item.id)}">▶ &nbsp; ${item.type==='Serie'?'Vælg afsnit':'Afspil film'}</button><p class="demo-label">Original demoplakat · Ikke officiel filmkunst</p></div></div>`;$('#details').showModal();}
const video=$('#video');let playingItem;let currentEpisode=0;
function setSource(index){currentEpisode=index;const item=playingItem;const source=item.episodes?item.episodes[index].video:item.video;$('#playing-title').textContent=item.title+(item.episodes?' — '+item.episodes[index].title:'');$('#video-status').textContent='';video.src=source;video.load();document.querySelectorAll('[data-episode]').forEach((el,i)=>el.classList.toggle('active',i===index));video.play().catch(()=>{$('#video-status').textContent='Tryk på play i afspilleren for at starte.';});}
function play(id){playingItem=CATALOG.find(x=>x.id===id);if(!playingItem)return;if($('#details').open)$('#details').close();$('#episodes').innerHTML=playingItem.episodes?playingItem.episodes.map((ep,i)=>`<button data-episode="${i}">${safe(ep.title)}</button>`).join(''):'';$('#player').showModal();setSource(0);}
function stop(){video.pause();video.removeAttribute('src');video.load();$('#video-status').textContent='';}
$('#grid').addEventListener('click',event=>{const save=event.target.closest('[data-save]');const details=event.target.closest('[data-details]');if(save)toggleSave(save.dataset.save);else if(details)showDetails(details.dataset.details);});
$('#details').addEventListener('click',event=>{const button=event.target.closest('[data-play]');if(button)play(button.dataset.play);});
$('#episodes').addEventListener('click',event=>{const button=event.target.closest('[data-episode]');if(button)setSource(Number(button.dataset.episode));});
document.querySelectorAll('nav button').forEach(button=>button.addEventListener('click',()=>{state.page=button.dataset.page;document.querySelectorAll('nav button').forEach(x=>x.classList.toggle('active',x===button));render();$('.catalog').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}));
document.querySelectorAll('[data-genre]').forEach(button=>button.addEventListener('click',()=>{state.genre=button.dataset.genre;document.querySelectorAll('[data-genre]').forEach(x=>x.classList.toggle('selected',x===button));render();}));
$('#search').addEventListener('input',event=>{state.query=event.target.value.trim().toLocaleLowerCase('da');render();});$('#sort').addEventListener('change',event=>{state.sort=event.target.value;render();});
$('#hero-play').onclick=()=>play('bunny');$('#hero-info').onclick=()=>showDetails('bunny');$('#close-details').onclick=()=>$('#details').close();$('#close-player').onclick=()=>$('#player').close();$('#player').addEventListener('close',stop);
video.addEventListener('error',()=>{if(video.getAttribute('src'))$('#video-status').textContent='Videoen kunne ikke indlæses. Prøv igen, eller kontrollér videolinket og din forbindelse.';});
video.addEventListener('ended',()=>{if(playingItem?.episodes&&currentEpisode<playingItem.episodes.length-1)setSource(currentEpisode+1);});
$('#reset').onclick=()=>{state.page='Alle';state.genre='Alle';state.query='';$('#search').value='';document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('active',b.dataset.page==='Alle'));document.querySelectorAll('[data-genre]').forEach(b=>b.classList.toggle('selected',b.dataset.genre==='Alle'));render();};
render();
