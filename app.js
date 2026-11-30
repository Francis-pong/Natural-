(() => {
  const imageData = {
    'limon-persa': ['https://www.iac.sp.gov.br/media/noticias/IAC__5.JPG', 'Instituto Agronômico'],
    nispero: ['https://assessment.ifas.ufl.edu/site/assets/files/3904/sapodilla_tree.600x600.jpg', 'UF/IFAS'],
    jobo: ['https://stthomassource.com/wp-content/uploads/sites/2/2023/09/Hog-plums-scaled.jpg', 'St. Thomas Source'],
    china: ['https://media.v2.siweb.es/uploaded_thumb_big/57c02415f8bc02f8ee86547d078819af/naranjo_lane_late_03.jpg', 'Árboles de Mallorca'],
    toronja: ['https://gardensonline.com.au/Uploads/Plant/1200/Citrus-X-Paradisi-WS2.jpg', 'GardensOnline'],
    oregano: ['https://www.kambagc.com.au/cdn/shop/files/Plant_Oregano_bd3e56ca-6d2f-4e1d-a128-7d0181bc606b.jpg?v=1715875160', 'Kambagc'],
    tomate: ['https://www.aeseeds.com/mountain-magic-f1-tomato-seed/02513_01_mountainmagic.jpg', 'Aeseeds'],
    aji: ['https://storage.googleapis.com/powop-assets/kew_profiles/KPPCONT_054822_thumbnail.jpg', 'Kew Science']
  };
  const imagePages = {
    'limon-persa':'https://www.iac.sp.gov.br/noticiasdetalhes.php?tag=1546',
    nispero:'https://assessment.ifas.ufl.edu/assessments/manilkara-zapota/',
    jobo:'https://stthomassource.com/content/2023/09/15/opinion-hog-plums-a-rich-part-of-virgin-islands-history-and-culture/',
    china:'https://arbolesdemallorca.com/D/product/naranjo-navel-late-citrus-x-sinensis/',
    toronja:'https://www.gardensonline.com.au/GardenShed/PlantFinder/Show_1200.aspx',
    oregano:'https://www.kambagc.com.au/products/renaissance-herbs-oregano',
    tomate:'https://www.aeseeds.com/mountain-magic-f1-tomato-seed/',
    aji:'https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:316944-2/general-information'
  };
  const grid = document.querySelector('#crop-grid');
  const search = document.querySelector('#search');
  const filters = [...document.querySelectorAll('.filter')];
  const detail = document.querySelector('#detail-view');
  const main = document.querySelector('#main-content');
  const footer = document.querySelector('.site-footer');
  const categories = { 'limon-persa':'Frutal', nispero:'Frutal', jobo:'Frutal', china:'Frutal', toronja:'Frutal', oregano:'Aromática', tomate:'Hortaliza', aji:'Hortaliza' };
  const slugCategory = { 'limon-persa':'frutal', nispero:'frutal', jobo:'frutal', china:'frutal', toronja:'frutal', oregano:'aromatica', tomate:'hortaliza', aji:'hortaliza' };
  let filter = 'todos';
  const escapeHtml = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function drawCards() {
    const q = (search.value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
    const shown = CROPS.filter(c => (filter === 'todos' || slugCategory[c.id] === filter) && `${c.name} ${c.scientific} ${c.family}`.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().includes(q));
    grid.innerHTML = shown.map(c => `<article class="crop-card" style="--visual-bg:${['#e9efdf','#f0eadd','#f4edd9','#edf0dc','#f3ebdc','#e4eee5','#f3e8df','#f2eadc'][CROPS.indexOf(c)]}">
      <div class="crop-visual"><img class="crop-photo" src="${imageData[c.id][0]}" alt="${escapeHtml(c.title)} en cultivo" loading="lazy" onerror="this.parentElement.classList.add('no-photo');this.remove()"><span class="crop-kind">${categories[c.id]}</span><span class="crop-emoji" aria-hidden="true">${c.icon}</span></div>
      <div class="crop-info"><h3>${escapeHtml(c.title)}</h3><p class="latin">${escapeHtml(c.scientific)}</p>
        <div class="crop-bottom"><small>${escapeHtml(c.family)}</small><a href="#${c.id}" aria-label="Consultar ficha de ${escapeHtml(c.title)}">Ver ficha <span>↗</span></a></div>
      </div></article>`).join('');
    document.querySelector('#crop-count').textContent = String(shown.length).padStart(2, '0');
    document.querySelector('#no-results').hidden = shown.length !== 0;
  }
  function renderDetail(id) {
    const c = CROPS.find(x => x.id === id);
    if (!c) { main.hidden = false; detail.hidden = true; footer.hidden = false; document.title = 'Agrovía — La agricultura conectada al conocimiento'; return; }
    const first = c.sections.find(s => s.title.startsWith('Descripción'));
    const rest = c.sections.filter(s => s !== first);
    detail.innerHTML = `<section class="detail-hero"><div class="detail-hero-inner">
      <a class="back-link" href="#catalogo"><span>←</span> Volver al catálogo</a>
      <div class="detail-title-row"><div><div class="eyebrow"><span class="eyebrow-dot"></span> FICHA DE CULTIVO · ${escapeHtml(categories[c.id].toUpperCase())}</div><h1>${escapeHtml(c.title)}</h1><p class="latin">${escapeHtml(c.scientific)}</p></div><div class="detail-art"><img src="${imageData[c.id][0]}" alt="${escapeHtml(c.title)} en cultivo" onerror="this.remove();this.parentElement.textContent='${c.icon}'"></div></div>
      <div class="detail-meta"><div><small>Nombre común</small><strong>${escapeHtml(c.name)}</strong></div><div><small>Nombre científico</small><strong><i>${escapeHtml(c.scientific)}</i></strong></div><div><small>Familia botánica</small><strong>${escapeHtml(c.family)}</strong></div><div><small>Tipo de cultivo</small><strong>${escapeHtml(categories[c.id])}</strong></div></div>
    </div></section><article class="detail-content"><p class="image-credit">Imagen de referencia: <a href="${imagePages[c.id]}" target="_blank" rel="noopener">${imageData[c.id][1]} ↗</a></p><div class="detail-sections">${(first ? [first, ...rest] : rest).map(s => `<section class="detail-section ${s.title.startsWith('Aclaración') ? 'wide' : ''}"><h2>${escapeHtml(s.title || 'Información adicional')}</h2><p>${escapeHtml(s.text)}</p></section>`).join('')}</div></article><div class="detail-end"><span>Agrovía · Guía digital de cultivos</span><a href="#catalogo">Explorar otro cultivo →</a></div>`;
    main.hidden = true; detail.hidden = false; footer.hidden = false;
    document.title = `${c.name} | Agrovía`;
    window.scrollTo(0, 0);
  }
  function route() {
    const id = location.hash.slice(1);
    if (CROPS.some(c => c.id === id)) renderDetail(id);
    else { detail.hidden = true; main.hidden = false; footer.hidden = false; document.title = 'Agrovía — La agricultura conectada al conocimiento'; if (id === 'inicio' || id === 'catalogo' || id === 'sobre') setTimeout(() => document.getElementById(id)?.scrollIntoView(), 0); }
  }
  search.addEventListener('input', drawCards);
  filters.forEach(button => button.addEventListener('click', () => { filters.forEach(x => x.classList.remove('active')); button.classList.add('active'); filter = button.dataset.filter; drawCards(); }));
  document.querySelector('.menu-toggle').addEventListener('click', e => { const nav = document.querySelector('.nav-links'); const open = nav.classList.toggle('open'); e.currentTarget.setAttribute('aria-expanded', String(open)); });
  document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => document.querySelector('.nav-links').classList.remove('open')));
  document.addEventListener('keydown', e => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); search.focus(); } });
  window.addEventListener('hashchange', route);
  drawCards(); route();
})();
