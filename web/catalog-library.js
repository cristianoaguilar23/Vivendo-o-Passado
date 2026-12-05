/* VOP 1.7.3 — Minha Lista persistente para biblioteca nostálgica. */
(async()=>{
 const root=document.getElementById('libraryGrid'); if(!root)return;
 const search=document.getElementById('librarySearch'), type=document.getElementById('libraryType'), decade=document.getElementById('libraryDecade'), genre=document.getElementById('libraryGenre'), count=document.getElementById('libraryResult'), favoritesButton=document.getElementById('libraryFavorites'), clearButton=document.getElementById('libraryClear');
 let titles=[]; try{const r=await fetch('catalog-seed.json');const d=await r.json();titles=d.catalog_seed||[]}catch(e){count.textContent='Falha ao carregar biblioteca. Verifique a conexão.';return;}
 let themeFilter='all';
 const FAVORITES_KEY='vop-nostalgia-library-favorites-v1';
 const titleKey=t=>String(t.type||'')+'::'+String(t.title||'').trim().toLocaleLowerCase('pt-BR');
 function readFavorites(){try{const x=JSON.parse(localStorage.getItem(FAVORITES_KEY)||'[]');return Array.isArray(x)?x:[]}catch(e){return []}}
 function isFavorite(t){return readFavorites().includes(titleKey(t))}
 function saveFavorite(t,enabled){const set=new Set(readFavorites());if(enabled)set.add(titleKey(t));else set.delete(titleKey(t));try{localStorage.setItem(FAVORITES_KEY,JSON.stringify([...set]));return true}catch(e){return false}}
 function updateFavoritesButton(){if(favoritesButton){favoritesButton.textContent=(themeFilter==='favorites'?'Voltar ao catálogo':'♥ Minha lista')+' ('+readFavorites().length+')';favoritesButton.setAttribute('aria-pressed',String(themeFilter==='favorites'));}}
 favoritesButton?.addEventListener('click',()=>{themeFilter=themeFilter==='favorites'?'all':'favorites';search.value='';type.value='all';decade.value='all';genre.value='all';updateFavoritesButton();render();});
 clearButton?.addEventListener('click',()=>{themeFilter='all';search.value='';type.value='all';decade.value='all';genre.value='all';updateFavoritesButton();render();search.focus();});
 const themePatterns={manchete:/Coleção TV Manchete|Jaspion|Changeman|Jiraiya|Ultraman|Winspector|Solbrain|Patrine|Kamen Rider Black|Cybercop|Machine Man|Sharivan|Maskman|Flashman|National Kid|Shurato|Yu Yu Hakusho|Cavaleiros do Zod[ií]aco|Sailor Moon|Pok[eé]mon|Digimon|Y[uú]gi-?Oh|Beyblade/i,sitcom:/Eu, a Patroa e as Crianças|Todo Mundo Odeia o Chris|Malcolm|Friends|Seinfeld|Um Maluco no Pedaço|Fam[ií]lia Dinossauros|The Nanny|Everybody Loves Raymond|Two and a Half Men|King of Queens|That .70s Show|Scrubs|George Lopez|Bernie Mac|Reba|Drake & Josh|Kenan & Kel|iCarly|Hannah Montana|Zack e Cody|Sabrina|Drew Carey|Living Single|Moesha|Spin City|Home Improvement|ALF|Punky Brewster|Dharma & Greg|Sai de Baixo|Os Normais|Toma L[aá], D[aá], C[aá]|A Grande Fam[ií]lia/i,misterio:/Twin Peaks|Arquivo X|The X Files|Lost|Prison Break|Dexter|Breaking Bad|Fringe|The Mentalist|CSI|Cold Case|Criminal Minds|Bones|Without a Trace|Millennium|Veronica Mars|Supernatural|Buffy|The Pretender|24 Horas|Monk|Psych|NCIS|Numb3rs|The Closer|Ghost Whisperer|Medium|Dead Like Me|The 4400|Castle|Grimm|Elementary|Hannibal|The Americans|Mr. Robot/i,sessao:/Goonies|Esqueceram de Mim|De Volta para o Futuro|Curtindo a Vida|Lagoa Azul|Conta Comigo|Querida, Encolhi|Jumanji|Matilda|Karate Kid|aventura|com[eé]dia|fam[ií]lia|fantasia/i};
 window.addEventListener('vop:theme-library',event=>{themeFilter=event.detail?.theme||'all';search.value='';type.value='all';decade.value='all';genre.value='all';render();document.getElementById('nostalgiaLibrary')?.scrollIntoView({behavior:'smooth',block:'start'});});
 const catalogNote=document.querySelector('.catalog-note');if(catalogNote)catalogNote.textContent=`${titles.length.toLocaleString('pt-BR')} títulos no acervo para descoberta. Disponibilidade e idiomas são verificados individualmente antes de habilitar assistir.`;
 [...new Set(titles.flatMap(t=>t.genres||[]))].sort().forEach(g=>{const o=document.createElement('option');o.value=g;o.textContent=g[0].toUpperCase()+g.slice(1);genre.appendChild(o)});
 const names={filme:'Filme',desenho:'Desenho',anime:'Anime',serie:'Série'};
 const colors=['#55304e','#294a68','#66502d','#374f43','#4b386b','#773c38','#30565c'];
 const posterCache=new Map();
 const posterObserver=('IntersectionObserver' in window)?new IntersectionObserver(entries=>{entries.forEach(entry=>{if(!entry.isIntersecting)return;posterObserver.unobserve(entry.target);loadPoster(entry.target.dataset.posterTitle,entry.target);});},{rootMargin:'180px'}):null;
 async function posterFor(title){if(posterCache.has(title))return posterCache.get(title);try{const url='https://en.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(title.replace(/[:]/g,' '));const res=await fetch(url,{headers:{accept:'application/json'}});if(!res.ok){posterCache.set(title,null);return null;}const data=await res.json();const img=data.thumbnail?.source||data.originalimage?.source||null;posterCache.set(title,img);return img;}catch(e){posterCache.set(title,null);return null}}
 function loadPoster(title,element){posterFor(title).then(img=>{if(img&&element.isConnected){element.style.backgroundImage='linear-gradient(0deg,#080611f0 0%,transparent 72%),url('+JSON.stringify(img)+')';}})}
 function watchPoster(element,title){element.dataset.posterTitle=title;if(posterObserver)posterObserver.observe(element);else loadPoster(title,element)}
  function details(t){
  let dlg=document.getElementById('vop155Details');
  if(!dlg){
   dlg=document.createElement('dialog');
   dlg.id='vop155Details';
   dlg.className='vop155-details';
   dlg.innerHTML='<div class="vop155-details-inner"><button class="vop155-details-close" aria-label="Fechar">×</button><div class="vop155-details-poster"></div><div class="vop155-details-copy"><p class="vop155-details-type"></p><h2></h2><p class="vop155-details-meta"></p><p class="vop155-details-synopsis">Buscando sinopse…</p><p class="vop155-details-status">Fonte de reprodução, áudio e legendas não confirmados. Este título está no catálogo para descoberta.</p><button class="vop155-details-source">Pesquisar fontes públicas</button></div></div>';
   document.body.append(dlg);
   dlg.querySelector('.vop155-details-close').onclick=()=>dlg.close();
   dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
  }
  const poster=dlg.querySelector('.vop155-details-poster');
  poster.style.background='linear-gradient(145deg,#58375b,#111 85%)';
  poster.style.backgroundImage='';
  poster.textContent=t.title;
  dlg.querySelector('.vop155-details-type').textContent=names[t.type]||t.type;
  dlg.querySelector('h2').textContent=t.title;
  dlg.querySelector('.vop155-details-meta').textContent=[t.year||'Ano não confirmado',(t.genres||[]).join(' · ')].filter(Boolean).join(' • ');
  const synopsis=dlg.querySelector('.vop155-details-synopsis');
  synopsis.textContent=t.notes&&t.notes.length>45?t.notes:'Sinopse ainda não cadastrada. Estamos enriquecendo as informações deste título.';

  /* Encaminha o título para o catálogo principal e seu sistema de verificação. */
  dlg.querySelector('.vop155-details-source').onclick=()=>{
   const input=document.getElementById('openCatalogSearch');
   if(!input){
    dlg.querySelector('.vop155-details-status').textContent='O catálogo de reprodução não está disponível.';
    return;
   }
   input.value=t.title;
   input.dispatchEvent(new Event('input',{bubbles:true}));
   dlg.close();
   document.getElementById('openCatalog')?.scrollIntoView({behavior:'smooth',block:'start'});
  };

  let fav=dlg.querySelector('.vop155-details-favorite');
  if(!fav){fav=document.createElement('button');fav.className='vop155-details-favorite';dlg.querySelector('.vop155-details-copy').append(fav);}
  const updateFav=()=>{fav.textContent=isFavorite(t)?'♥ Remover da Minha Lista':'♡ Adicionar à Minha Lista';fav.setAttribute('aria-pressed',String(isFavorite(t)))};
  updateFav();
  fav.onclick=()=>{const ok=saveFavorite(t,!isFavorite(t));if(ok){updateFav();updateFavoritesButton();if(themeFilter==='favorites')render();}};
  dlg.showModal();
  posterFor(t.title).then(img=>{if(img&&dlg.open)poster.style.backgroundImage='url('+JSON.stringify(img)+')'});
 }
 function card(t,i){
  const c=document.createElement('article');c.className='vop155-card';c.tabIndex=0;
  const p=document.createElement('div');p.className='vop155-poster';p.style.background=`linear-gradient(145deg,${colors[(i+(t.year||1980)%7)%colors.length]},#100d19 85%)`;
  const badge=document.createElement('span');badge.className='vop155-kind';badge.textContent=names[t.type]||t.type;p.append(badge);
  const glyph=document.createElement('span');glyph.className='vop155-glyph';glyph.textContent=t.type==='anime'?'✦':t.type==='desenho'?'✧':t.type==='serie'?'▣':'◈';p.append(glyph);
  const title=document.createElement('strong');title.className='vop155-poster-title';title.textContent=t.title;p.append(title);
  const h=document.createElement('h3');h.textContent=t.title;const meta=document.createElement('p');meta.className='vop155-meta';meta.textContent=[t.year,(t.genres||[]).slice(0,2).join(' · ')].filter(Boolean).join(' • ');
  const state=document.createElement('span');state.className='vop155-status';state.textContent='Fonte não confirmada';
  const btn=document.createElement('button');btn.className='vop155-lookup';btn.textContent='Detalhes';btn.addEventListener('click',()=>details(t));c.addEventListener('click',()=>details(t));c.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();details(t)}});
  c.append(p,h,meta,state,btn);watchPoster(p,t.title);return c;
 }
 function normalizeText(value){return String(value||'').toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
 function current(){
  const q=normalizeText(search.value.trim());
  return titles.filter(t=>(!q||normalizeText([t.title,t.year,t.notes,(t.genres||[]).join(' ')].join(' ')).includes(q))&&(type.value==='all'||t.type===type.value)&&(decade.value==='all'||t.decade===decade.value||decade.value==='classic'&&!t.decade)&&(genre.value==='all'||(t.genres||[]).includes(genre.value))&&(themeFilter==='all'||themeFilter==='favorites'&&isFavorite(t)||themePatterns[themeFilter]&&themePatterns[themeFilter].test((t.title||'')+' '+(t.notes||'')+' '+(t.genres||[]).join(' '))));
 }
 function row(label,list){
  if(!list.length)return;
  const section=document.createElement('section');section.className='vop155-row';
  const head=document.createElement('div');head.className='vop155-row-head';
  const h=document.createElement('h2');h.textContent=label;
  const n=document.createElement('span');n.textContent=list.length+' títulos';head.append(h,n);
  const rail=document.createElement('div');rail.className='vop155-rail';list.forEach((t,i)=>rail.append(card(t,i)));
  section.append(head,rail);root.append(section);
 }
 function render(){
  posterObserver?.disconnect();
  const list=current();
  count.textContent=`${list.length} título(s) • catálogo de descoberta • reprodução não verificada`;
  root.innerHTML='';
  if(!list.length){root.innerHTML='<div class="library-empty">Nenhum título encontrado com esses filtros.</div>';return;}
  const filtering=search.value.trim()||type.value!=='all'||decade.value!=='all'||genre.value!=='all'||themeFilter!=='all';
  if(filtering){
   const section=document.createElement('section');section.className='vop155-search-results';
   const h=document.createElement('h2');
   h.textContent=themeFilter!=='all'?({favorites:'Minha Lista — títulos salvos',manchete:'TV Manchete — coleção especial',sitcom:'Sitcoms e comédias — coleção especial',misterio:'Mistérios e suspense — coleção especial',sessao:'Sessão da Tarde — coleção especial'}[themeFilter]||'Resultados'):'Resultados';
   const grid=document.createElement('div');grid.className='vop155-results-grid';
   list.forEach((t,i)=>grid.append(card(t,i)));
   section.append(h,grid);root.append(section);return;
  }
  const pick=(fn)=>list.filter(fn);
  row('Recomendados para você',list.slice(0,24));
  row('Filmes clássicos',pick(t=>t.type==='filme').slice(0,30));
  row('Desenhos que marcaram época',pick(t=>t.type==='desenho').slice(0,24));
  row('Animes nostálgicos',pick(t=>t.type==='anime').slice(0,24));
  row('Séries inesquecíveis',pick(t=>t.type==='serie').slice(0,24));
  const has=(t,rx)=>rx.test((t.title||'')+' '+(t.notes||''));
  row('TV Manchete — heróis, animes e nostalgia',pick(t=>has(t,/Coleção TV Manchete|Jaspion|Changeman|Jiraiya|Ultraman|Winspector|Solbrain|Patrine|Kamen Rider Black|Cybercop|Machine Man|Sharivan|Maskman|Flashman|National Kid|Shurato|Yu Yu Hakusho|Cavaleiros do Zod[ií]aco|Sailor Moon/i)));
  row('Sitcoms e comédias para rever',pick(t=>t.type==='serie'&&has(t,/Eu, a Patroa e as Crianças|Todo Mundo Odeia o Chris|Malcolm|Friends|Seinfeld|Um Maluco no Pedaço|Fam[ií]lia Dinossauros|The Nanny|Everybody Loves Raymond|Two and a Half Men|King of Queens|That .70s Show|Scrubs|George Lopez|Bernie Mac|Reba|Drake & Josh|Kenan & Kel|iCarly|Hannah Montana|Zack e Cody|Sabrina|Drew Carey|Living Single|Moesha|Spin City|Home Improvement|ALF|Punky Brewster|Dharma & Greg|Sai de Baixo|Os Normais|Toma L[aá], D[aá], C[aá]|A Grande Fam[ií]lia/i)).slice(0,32));
  row('Mistérios, suspense e investigação',pick(t=>has(t,/Twin Peaks|Arquivo X|The X Files|Lost|Prison Break|Dexter|Breaking Bad|Fringe|The Mentalist|CSI|Cold Case|Criminal Minds|Bones|Without a Trace|Millennium|Veronica Mars|Supernatural|Buffy|The Pretender|24 Horas|Monk|Psych|NCIS|Numb3rs|The Closer|Ghost Whisperer|Medium|Dead Like Me|The 4400|Castle|Grimm|Elementary|Hannibal|The Americans|Mr. Robot/i)).slice(0,32));
  row('Sessão da Tarde — aventura e diversão',pick(t=>t.type==='filme'&&has(t,/aventura|com[eé]dia|fam[ií]lia|fantasia/i)&&t.decade&&['1980s','1990s','2000s'].includes(t.decade)).slice(0,24));
  row('Nostalgia 1990s — desenhos e séries',pick(t=>t.decade==='1990s').slice(0,24));
  row('Nostalgia 2000s — desenhos e séries',pick(t=>t.decade==='2000s').slice(0,24));
  ['1970s','1980s'].forEach(d=>row('Nostalgia '+d,pick(t=>t.decade===d).slice(0,22)));
  row('Cinema brasileiro',pick(t=>(t.genres||[]).includes('brasileiro')||/brasil|central do brasil|auto da compadecida|cidade de deus|carandiru|tropa de elite|lisbela/i.test(t.title)).slice(0,20));
 }
 [search,type,decade,genre].forEach(e=>e.addEventListener('input',()=>{if(themeFilter==='favorites')themeFilter='all';updateFavoritesButton();render()}));
 updateFavoritesButton();
 render();
})();
