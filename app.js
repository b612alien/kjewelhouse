const languages = ['ko', 'en', 'ja'];
const header = document.querySelector('#header');
const main = document.querySelector('#main');
const footer = document.querySelector('#footer');
let locale = 'ko';
try {
  const saved = localStorage.getItem('kedit-language');
  if (languages.includes(saved)) locale = saved;
} catch {}

const local = value => value[languages.indexOf(locale)];
const t = key => local(copy[key]);
const photo = (index, alt, eager = false) => `<img src="assets/jewel-${index}.jpg" alt="${alt}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
const button = (path, label, primary = false) => `<a class="button${primary ? ' primary' : ''}" href="#${path}">${label} <span aria-hidden="true">↗</span></a>`;
const title = (label, heading, description = '') => `<div class="intro"><span class="eyebrow">${label}</span><h1>${heading}</h1>${description ? `<p>${description}</p>` : ''}</div>`;
const inquiryTypes = ['sourcing', 'quote', 'sample', 'custom', 'wholesale'];
const themes = ['all', 'minimal', 'organic', 'color'];
const finderCategories = ['earrings','rings','bracelets','necklaces','all'];
const finderFilters = ['due','unitMin','unitMax','quantity'];
let finder = {step:1, filters:{}};
const collections = {
  eun:['구조','Structure','構造'], mulgyeol:['물의 표면','Water Surface','水面'],
  heuk:['그림자','Shadow','影'], noyul:['늦은 빛','Late Light','遅い光'],
  boro:['광물 표본','Mineral Studies','鉱物標本']
};

function card(maker, piece = false) {
  const label = piece ? local(maker.piece) : maker.name;
  const image = maker.id === 'gyeol' && piece ? 11 : maker.image;
  return `<a class="card" data-theme="${maker.theme}" href="#${maker.group}/${maker.id}${piece ? '/piece' : ''}">
    <div class="card-media">${photo(image, '')}</div><div class="card-body">
    <div class="card-meta"><small>${piece ? maker.name : local(maker.region)}</small><span aria-hidden="true">↗</span></div>
    <h3>${label}</h3><p>${piece ? local(maker.material) : local(maker.bio)}</p></div></a>`;
}

function home() {
  const routes = [['atelier','landingAtelier','atelierOffer','landing-atelier-profile.jpg'],['brands','landingBrands','brandOffer','landing-brands.jpg']];
  return `<section class="landing" aria-labelledby="landing-title">
    <video class="landing-video" aria-hidden="true" muted loop playsinline preload="none" poster="assets/landing-showroom.jpg" data-source="assets/landing-showroom.mp4"></video>
    <div class="landing-content"><div class="landing-heading"><h1 id="landing-title">KJEWEL HOUSE</h1><p>${t('landingIntro')}</p></div>
    <div class="landing-routes">${routes.map(([route,label,offer,image]) => `<a class="landing-card" href="#${route}"><img src="assets/${image}" alt="" width="640" height="640" fetchpriority="high"><span class="landing-card-copy"><span>${t(offer)}</span><strong>${t(label)}</strong></span><span class="landing-arrow" aria-hidden="true"></span></a>`).join('')}</div>
    <a class="landing-inquiry" href="#finder"><span>${t('landingInquiry')}</span><span class="round-arrow" aria-hidden="true">→</span></a></div>
    <button class="video-toggle" type="button" hidden>${t('playVideo')}</button>
  </section>`;
}

function setupLandingVideo(paused) {
  const video = main.querySelector('.landing-video');
  if (!video) return;
  const toggle = main.querySelector('.video-toggle');
  const play = () => {
    if (!video.getAttribute('src')) video.src = video.dataset.source;
    video.play().catch(() => { toggle.textContent = t('playVideo'); });
  };
  video.addEventListener('play', () => { toggle.textContent = t('pauseVideo'); });
  video.addEventListener('pause', () => { toggle.textContent = t('playVideo'); });
  toggle.addEventListener('click', () => { if (video.paused) play(); else video.pause(); });
  toggle.hidden = false;
  if (!paused && !matchMedia('(prefers-reduced-motion: reduce)').matches) play();
}

function directory(group) {
  return `<div class="shell">${title(group.toUpperCase(),t(group),t(group+'Intro'))}<div class="grid section">${makers.filter(maker => maker.group === group).map(maker => card(maker)).join('')}</div></div>`;
}

function facts(maker, trade = false) {
  const duration = local([maker.weeks+'주',maker.weeks+' weeks',maker.weeks+'週間']);
  const fields = [['material',local(maker.material)],['region',local(maker.region)],['lead',duration]];
  if (trade) fields.push(['moq',maker.minimum+t('units')],['unitPrice',tradePrice(maker)]);
  return `<dl class="facts">${fields.map(([key,value]) => `<div><dt>${t(key)}</dt><dd>${value}</dd></div>`).join('')}</dl>`;
}

function tradePrice(maker) {
  return new Intl.NumberFormat(locale,{style:'currency',currency:'KRW'}).format(tradeOffers[maker.id].unitPrice);
}

function koreaToday(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);
  const date = Object.fromEntries(parts.map(({type,value}) => [type,value]));
  return `${date.year}-${date.month}-${date.day}`;
}

function readyDate(today, weeks) {
  const date = new Date(today+'T00:00:00Z');
  date.setUTCDate(date.getUTCDate()+weeks*7);
  return date.toISOString().slice(0,10);
}

function findOffers(group, category, filters, today) {
  return makers.filter(maker => {
    const offer = tradeOffers[maker.id];
    return maker.group === group
      && (category === 'all' || offer.categories.includes(category))
      && (!filters.due || readyDate(today,maker.weeks) <= filters.due)
      && (!filters.unitMin || offer.unitPrice >= Number(filters.unitMin))
      && (!filters.unitMax || offer.unitPrice <= Number(filters.unitMax))
      && (!filters.quantity || maker.minimum <= Number(filters.quantity));
  });
}

function finderResult(maker, today) {
  const brand = maker.group === 'brands';
  const base = maker.group+'/'+maker.id;
  const date = new Intl.DateTimeFormat(locale,{dateStyle:'medium',timeZone:'UTC'}).format(new Date(readyDate(today,maker.weeks)+'T00:00:00Z'));
  return `<article class="finder-result">${card(maker,brand)}
    <p class="finder-date"><strong>${t('estimatedDue')}</strong> <time datetime="${readyDate(today,maker.weeks)}">${date}</time></p>
    ${facts(maker,true)}
    <div class="actions">${button(base+'/pass',t('pass'))}${button('inquiry/'+(brand?'wholesale':'custom')+'/'+maker.id,t(brand?'wholesale':'custom'),true)}</div></article>`;
}

function finderPage() {
  const {step,group,category,filters} = finder;
  const today = koreaToday();
  const back = `<button type="button" class="button" data-finder-back>${t('finderBack')}</button>`;
  const routeLabel = group === 'atelier' ? 'finderOem' : 'finderDesign';
  let area;
  if (step === 1) {
    area = `<h2>${t('finderMode')}</h2><div class="split finder-modes">
      ${[['atelier','finderOem'],['brands','finderDesign']].map(([value,key]) => `<button type="button" class="finder-mode" data-finder-mode="${value}"><strong>${t(key)}</strong><span>${t(key+'Intro')}</span></button>`).join('')}</div>`;
  } else if (step === 2) {
    area = `<h2>${t('finderCategory')}</h2><div class="actions">${finderCategories.map(key => `<button type="button" class="button" data-finder-category="${key}">${t(key)}</button>`).join('')}</div><div class="actions">${back}</div>`;
  } else if (step === 3) {
    area = `<h2>${t('finderTerms')}</h2><p class="lede">${t('finderOptional')}</p><form class="form" id="finder-form">
      <div class="split">
        <label>${t('due')}<input type="date" name="due" min="${today}"></label>
        <label>${t('quantity')}<input type="number" name="quantity" min="1" max="1000000" step="1" aria-describedby="finder-quantity-hint"><span class="finder-hint" id="finder-quantity-hint">${t('quantityHint')}</span></label>
        <label>${t('unitMin')}<input type="number" name="unitMin" min="0" max="1000000000" step="1"></label>
        <label>${t('unitMax')}<input type="number" name="unitMax" min="0" max="1000000000" step="1"></label>
      </div><div class="actions">${back}<button class="button primary">${t('finderSearch')} →</button></div></form>`;
  } else {
    const results = findOffers(group,category,filters,today);
    area = `<div class="heading"><h2>${t('finderResults')} (${results.length})</h2><div class="actions"><button type="button" class="button" data-finder-back>${t('finderEdit')}</button><button type="button" class="button" data-finder-restart>${t('finderRestart')}</button></div></div>
      <p>${t('finderSample')}</p>${results.length ? `<div class="grid finder-results">${results.map(maker => finderResult(maker,today)).join('')}</div>` : `<p>${t('finderEmpty')}</p>`}`;
  }
  return `<div class="shell">${title('K-PASS',t('finder'),t('finderIntro'))}<section class="finder-stage section rule" tabindex="-1"><p class="eyebrow">${step <= 3 ? `${step} / 3` : t('finderResults')}${step > 1 ? ' · '+t(routeLabel) : ''}${step > 2 ? ' · '+t(category) : ''}</p>${area}</section></div>`;
}

function detail(maker, piece, showPass = false) {
  const isBrand = maker.group === 'brands';
  const type = isBrand ? 'wholesale' : 'custom';
  const base = `${maker.group}/${maker.id}`;
  const collection = isBrand ? local(collections[maker.id]) : t('portfolio');
  const heading = piece ? local(maker.piece) : maker.name;
  if (showPass) return `<div class="shell section">${button('finder',t('finderResults'))}<div class="inset finder-pass">${title('K-PASS',maker.name)}${facts(maker,true)}<p>${t('finderSample')}</p><div class="actions">${button(base,t(maker.group))}${button('inquiry/'+type+'/'+maker.id,t(type),true)}</div></div></div>`;
  return `<div class="shell section rule"><div class="breadcrumbs"><a class="plain" href="#${maker.group}">${t(maker.group)}</a>${piece ? ` / <a class="plain" href="#${base}">${maker.name}</a>` : ''}</div>
    <div class="split detail">${photo(maker.id === 'gyeol' && piece ? 11 : maker.image,piece ? heading : '',true)}<div><span class="eyebrow">${piece ? t('product') : local(maker.region)}</span><h1>${heading}</h1>
    <p>${piece ? collection+' · '+maker.name : local(maker.bio)}</p>${facts(maker,piece)}
    <div class="actions">${button('inquiry/'+type+'/'+maker.id,t(type),true)}${piece ? button('inquiry/sample/'+maker.id,t('sample')) : `<button type="button" class="button" id="show-pass">${t('pass')} ↗</button>`}</div></div></div>
    ${!piece ? `<dialog id="pass" class="inset" aria-label="K-PASS"><span class="eyebrow">${maker.name}</span><h2>K-PASS</h2>${facts(maker,true)}<p>${t('finderSample')}</p><form method="dialog"><button class="button">${t('close')}</button></form></dialog>` : ''}
    ${piece ? '' : `<section class="section"><div class="heading"><div><span class="eyebrow">${isBrand ? t('collection') : 'ATELIER'}</span><h2>${collection}</h2></div></div><div class="grid">${card(maker,true)}</div></section>`}</div>`;
}

function selection() {
  return `<div class="shell">${title('EDITOR’S SELECTION',t('edit'),t('editIntro'))}<div class="actions filter" aria-label="${t('edit')}">${themes.map(theme => `<button type="button" class="button" data-filter="${theme}" aria-pressed="${theme === 'all'}">${t(theme)}</button>`).join('')}</div><div class="grid section">${makers.map(maker => card(maker,true)).join('')}</div></div>`;
}

function about() {
  return `<div class="shell">${title('ABOUT',t('about'),t('aboutIntro'))}<div class="split section detail">${photo(1,'')}<div class="inset about-copy"><h2>K-PASS</h2><p>${t('passIntro')}</p>${button('brands/eun',t('pass'),true)}</div></div></div>`;
}

function inquiry(type, id, draft = '') {
  return `<div class="shell">${title('INQUIRY',t('inquiry'))}<div class="split section rule"><p>${t('inquiryIntro')}</p>
    <form class="form" id="inquiry-form"><div class="split"><label>${t('type')}<select name="type">${inquiryTypes.map(key => `<option value="${key}" ${type === key ? 'selected' : ''}>${t(key)}</option>`).join('')}</select></label>
    <label>${t('partner')}<select name="maker"><option value="">${t('undecided')}</option>${makers.map(maker => `<option value="${maker.id}" ${id === maker.id ? 'selected' : ''}>${maker.name}</option>`).join('')}</select></label></div>
    <label>${t('message')}<textarea name="message" required maxlength="4000"></textarea></label>
    <button class="button primary">${t('download')} ↓</button><output aria-live="polite"></output></form></div></div>`;
}

function render(focus = false) {
  const [page = 'home', id, sub] = location.hash.slice(1).split('/').filter(Boolean);
  const maker = makers.find(entry => entry.group === page && entry.id === id);
  const isEntry = page === 'home' && !id;
  const paused = !focus && main.querySelector('.landing-video')?.paused;
  const oldForm = main.querySelector('form#inquiry-form');
  const draft = !focus && oldForm ? Object.fromEntries(new FormData(oldForm)) : {};
  const filter = !focus && main.querySelector('[data-filter][aria-pressed="true"]')?.dataset.filter;
  document.documentElement.lang = locale;
  document.body.classList.toggle('is-entry',isEntry);
  document.title = `K-EDIT — ${maker?.name ?? t('showroom')}`;
  header.innerHTML = `<div class="shell bar">${isEntry ? '<span class="logo">K-EDIT</span>' : `<a class="logo" href="#home" aria-label="K-EDIT Home">K-EDIT</a><nav class="nav" aria-label="K-EDIT">${nav.map(([key,...labels]) => `<a href="#${key}" ${page === key ? 'aria-current="page"' : ''}>${local(labels)}</a>`).join('')}</nav>`}
    <select class="locale" aria-label="${t('language')}">${['한국어','English','日本語'].map((label,index) => `<option value="${languages[index]}" ${locale === languages[index] ? 'selected' : ''}>${label}</option>`).join('')}</select></div>`;
  footer.innerHTML = `<div class="shell foot"><a class="logo" href="#home">K-EDIT</a><p>${t('demo')}</p><a class="plain" href="#about">KJEWEL HOUSE ↗</a></div>`;
  footer.hidden = isEntry;
  const pages = {home, finder:finderPage, atelier:() => directory('atelier'), brands:() => directory('brands'), edit:selection, about, inquiry:() => inquiry(draft.type ?? id,draft.maker ?? sub)};
  const knownPage = Object.hasOwn(pages,page) && (!id || page === 'inquiry');
  main.innerHTML = maker && (!sub || sub === 'piece' || sub === 'pass') ? detail(maker,sub === 'piece',sub === 'pass') : knownPage ? pages[page]() : `<div class="shell section"><h1>${t('missing')}</h1><div class="actions">${button('home',t('returnHome'),true)}</div></div>`;
  const form = main.querySelector('#inquiry-form');
  if (isEntry) setupLandingVideo(paused);
  if (form) form.elements.message.value = draft.message ?? '';
  const finderForm = main.querySelector('#finder-form');
  if (finderForm) finderFilters.forEach(key => { finderForm.elements[key].value = finder.filters[key] ?? ''; });
  if (filter) applyFilter(filter);
  if (focus) {
    main.focus({preventScroll:true});
    window.scrollTo(0,0);
  }
}

function renderFinderStep() {
  render();
  main.querySelector('.finder-stage').focus();
}

function applyFilter(theme) {
  main.querySelectorAll('[data-filter]').forEach(button => button.setAttribute('aria-pressed',String(button.dataset.filter === theme)));
  main.querySelectorAll('[data-theme]').forEach(card => { card.hidden = theme !== 'all' && card.dataset.theme !== theme; });
}

header.addEventListener('change', event => {
  if (!event.target.matches('.locale')) return;
  locale = event.target.value;
  try { localStorage.setItem('kedit-language',locale); } catch {}
  render();
  header.querySelector('.locale').focus();
});

main.addEventListener('click', event => {
  const filter = event.target.closest('[data-filter]');
  if (filter) applyFilter(filter.dataset.filter);
  if (event.target.closest('#show-pass')) main.querySelector('#pass').showModal();
  const mode = event.target.closest('[data-finder-mode]');
  const category = event.target.closest('[data-finder-category]');
  if (mode) finder = {...finder,group:mode.dataset.finderMode,step:2};
  else if (category) finder = {...finder,category:category.dataset.finderCategory,step:3};
  else if (event.target.closest('[data-finder-back]')) finder.step--;
  else if (event.target.closest('[data-finder-restart]')) finder = {step:1,filters:{}};
  else return;
  renderFinderStep();
});

main.addEventListener('input', event => {
  const form = event.target.form;
  if (form?.id !== 'finder-form') return;
  form.elements.unitMax.setCustomValidity('');
  finder.filters = Object.fromEntries(new FormData(form));
});

main.addEventListener('submit', event => {
  const form = event.target;
  if (form.id === 'finder-form') {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(form));
    const invalid = values.unitMax !== '' && Number(values.unitMax) < Number(values.unitMin);
    form.elements.unitMax.setCustomValidity(invalid ? t('finderPriceError') : '');
    if (!form.reportValidity()) return;
    finder = {...finder,filters:values,step:4};
    renderFinderStep();
    return;
  }
  if (form.id !== 'inquiry-form') return;
  event.preventDefault();
  const values = new FormData(form);
  const maker = makers.find(entry => entry.id === values.get('maker'));
  const content = ['K-EDIT · '+t('inquiry'), t('type')+' — '+t(values.get('type')), t('partner')+' — '+(maker?.name ?? t('undecided')), '', t('message'), values.get('message')].join('\n');
  const url = URL.createObjectURL(new Blob(['\uFEFF',content], {type:'text/plain;charset=utf-8'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'K-EDIT-inquiry.txt';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url),1000);
  form.querySelector('output').textContent = t('downloaded');
});

window.addEventListener('hashchange', () => render(true));
render();
