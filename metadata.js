(function(root){
  'use strict';
  const GENRES={28:'Action',12:'Eventyr',16:'Animation',35:'Komedie',80:'Krimi',99:'Dokumentar',18:'Drama',10751:'Familie',14:'Fantasy',36:'Historie',27:'Gyser',10402:'Musik',9648:'Mysterium',10749:'Romantik',878:'Sci-fi',10770:'TV-film',53:'Thriller',10752:'Krig',37:'Western',10759:'Action',10765:'Sci-fi',10762:'Børn',10763:'Nyheder',10764:'Reality',10766:'Soap',10767:'Talkshow',10768:'Krig'};
  const imageURL=(path,size='w500')=>typeof path==='string'&&/^\/[A-Za-z0-9._-]+$/.test(path)?`https://image.tmdb.org/t/p/${size}${path}`:'';
  const normalized=value=>root.LibraryFiles.normalize(value);
  function confidentMatch(item,results){
    const matches=results.filter(result=>[result.title,result.original_title,result.name,result.original_name].some(name=>name&&normalized(name)===normalized(item.searchTitle))&&(!item.year||String(result.release_date||result.first_air_date||'').slice(0,4)===String(item.year)));
    return matches.length===1?matches[0]:null;
  }
  function metadataFrom(result,type){
    return {title:result.title||result.name||'',year:(result.release_date||result.first_air_date||'').slice(0,4),description:result.overview||'Der er endnu ingen beskrivelse til denne titel hos TMDB.',poster:imageURL(result.poster_path),backdrop:imageURL(result.backdrop_path,'w1280'),genre:(result.genres||[]).map(g=>GENRES[g.id]||g.name).join(' · ')||'Ukendt genre',genres:(result.genres||[]).map(g=>GENRES[g.id]||g.name),tmdbId:result.id,tmdbType:type==='Serie'?'tv':'movie',metadataState:'matched'};
  }
  function client(token,fetcher=root.fetch.bind(root)){
    const access=token.trim().replace(/^Bearer\s+/i,'');
    async function request(path,params={},signal){
      const url=new URL(`https://api.themoviedb.org/3/${path}`);
      for(const [key,value]of Object.entries(params))url.searchParams.set(key,value);
      for(let attempt=0;attempt<3;attempt++){
        const response=await fetcher(url.href,{headers:{Authorization:`Bearer ${access}`,Accept:'application/json'},signal,credentials:'omit',referrerPolicy:'no-referrer'});
        if(response.status===429&&attempt<2){const wait=Math.min(10,Math.max(1,Number(response.headers.get('Retry-After'))||2))*1000;await new Promise((resolve,reject)=>{const timer=setTimeout(()=>{signal?.removeEventListener('abort',cancel);resolve();},wait);function cancel(){clearTimeout(timer);reject(new DOMException('Afbrudt','AbortError'));}signal?.addEventListener('abort',cancel,{once:true});if(signal?.aborted)cancel();});continue;}
        if(!response.ok){const error=new Error(response.status===401?'TMDB afviste token. Kontrollér din API Read Access Token.':response.status===429?'TMDB modtager for mange forespørgsler. Prøv igen om lidt.':`TMDB kunne ikke svare (HTTP ${response.status}).`);error.status=response.status;throw error;}
        return response.json();
      }
    }
    return {validate:signal=>request('configuration',{},signal),async search(query,type,signal){const data=await request(`search/${type==='Serie'?'tv':'movie'}`,{query,language:'da-DK',include_adult:'false'},signal);return data.results||[];},async details(id,type,signal){const path=`${type==='Serie'?'tv':'movie'}/${Number(id)}`;const details=await request(path,{language:'da-DK'},signal);if(!details.overview){const english=await request(path,{language:'en-US'},signal);details.overview=english.overview;}return metadataFrom(details,type);}};
  }
  const api={client,confidentMatch,metadataFrom,imageURL};root.MovieMetadata=api;
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof globalThis!=='undefined'?globalThis:this);
