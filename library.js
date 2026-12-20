/* Pure filename parsing, shared by the browser and the import tests. */
(function (root) {
  'use strict';
  const VIDEO = /\.(mp4|webm|m4v|mov|mkv|avi|ogv)$/i;
  const EPISODE = /(?:\b|[._ -])s(\d{1,2})[ ._-]*e(\d{1,3})(?:e\d{1,3})?|(?:\b|[._ -])(\d{1,2})x(\d{1,3})(?:\b|[._ -])/i;
  const RELEASE = /(?:^|\s)(?:2160p|1080[pi]|720p|480p|4k|uhd|bluray|blu ray|bdrip|brrip|webrip|web[- ]?dl|hdtv|dvdrip|remux|x26[45]|h[ .]?26[45]|hevc|avc|aac|dts|ddp?\d?|hdr10?|dv|repack|proper|multi|10bit|8bit)(?:\b|\s)/i;
  const normalize = value => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('da').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  function clean(value) {
    let text=String(value).replace(/[._]/g,' ').replace(/\[[^\]]*\]/g,' ').replace(/\s+/g,' ').trim();
    const release=text.search(RELEASE);if(release>=0)text=text.slice(0,release);
    return text.replace(/[(){}]/g,' ').replace(/\s+/g,' ').replace(/^[\s-]+|[\s-]+$/g,'').trim();
  }
  function parseFile(file) {
    if(!VIDEO.test(file.name))return null;
    const path=(file.webkitRelativePath||file.name).replace(/\\/g,'/');
    const parts=path.split('/');const base=file.name.replace(/\.[^.]+$/,'');
    const marker=EPISODE.exec(base);const seasonFolder=[...parts.slice(0,-1)].reverse().find(p=>/^(?:season|sæson|saeson|s)[ ._-]*\d{1,2}$/i.test(p));
    const looseEpisode=seasonFolder && /^(?:episode|afsnit|ep|e)?[ ._-]*(\d{1,3})(?:\b|[ ._-])/i.exec(base+' ');
    let season=marker?Number(marker[1]||marker[3]):seasonFolder?Number(seasonFolder.match(/\d+/)[0]):null;
    const episode=marker?Number(marker[2]||marker[4]):looseEpisode?Number(looseEpisode[1]):null;
    let titleRaw=marker?base.slice(0,marker.index):base;
    if(episode!==null && (!clean(titleRaw)||looseEpisode)) {
      titleRaw=[...parts.slice(0,-1)].reverse().find(p=>! /^(?:season|sæson|saeson|s)[ ._-]*\d{1,2}$/i.test(p))||base;
    }
    const yearMatch=titleRaw.match(/(?:[ ._(\[-])((?:19|20)\d{2})(?=$|[ ._)\]-])/);
    const year=yearMatch?Number(yearMatch[1]):'';
    let title=clean(yearMatch?titleRaw.slice(0,yearMatch.index):titleRaw);
    if(!title) title=clean(titleRaw)||file.name;
    const type=episode!==null?'Serie':'Film';
    const parent=parts.slice(0,-1).filter(p=>! /^(?:season|sæson|saeson|s)[ ._-]*\d{1,2}$/i.test(p)).join('/');
    const id=type==='Serie'?`local:series:${parent}:${normalize(title)}:${year}`:`local:film:${path}`;
    return {id,title,searchTitle:title,type,year,season,episode,path,file};
  }
  function buildLibrary(files) {
    const map=new Map();let fileCount=0;
    for(const file of files){const parsed=parseFile(file);if(!parsed)continue;fileCount++;
      let item=map.get(parsed.id);
      if(!item){item={id:parsed.id,title:parsed.title,searchTitle:parsed.title,type:parsed.type,year:parsed.year,genre:'Egne filer',duration:parsed.type==='Serie'?'':'Lokal video',description:'En titel fra dit eget bibliotek. Forbind TMDB for at hente cover og beskrivelse.',local:true,metadataState:'none',file:parsed.type==='Film'?file:null,episodes:parsed.type==='Serie'?[]:undefined};map.set(parsed.id,item);}
      if(item.episodes)item.episodes.push({title:`S${String(parsed.season).padStart(2,'0')} · E${String(parsed.episode).padStart(2,'0')} — ${file.name}`,season:parsed.season,episode:parsed.episode,file});
    }
    for(const item of map.values())if(item.episodes){item.episodes.sort((a,b)=>a.season-b.season||a.episode-b.episode||a.file.name.localeCompare(b.file.name));item.duration=`${item.episodes.length} afsnit`;}
    return {items:[...map.values()],fileCount};
  }
  const api={parseFile,buildLibrary,normalize,clean};root.LibraryFiles=api;
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof globalThis!=='undefined'?globalThis:this);
