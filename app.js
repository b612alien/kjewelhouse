const localeOrder = ['ko', 'ja', 'en'];
const siteBase = new URL('.', document.currentScript.src).pathname;
let language = 'ja';
try {
  const preference = localStorage.getItem('kjewel-language');
  if (localeOrder.includes(preference)) language = preference;
} catch {}
const local = values => values[localeOrder.indexOf(language)];
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
})[char]);
const landingCopy = {
  intro:['한국의 독립 주얼리 디자인과 제작 파트너를 만나는 B2B 쇼룸','韓国のジュエリーデザインと製作パートナーに出会うB2Bショールーム'],
  sourcing:['제품 소싱','ジュエリーの仕入れ'],
  sourcingDescription:['독창적인 디자인과 새로운 컬렉션을 만나보세요.','個性豊かなデザインと新しいコレクションをご覧ください。'],
  production:['주문제작·OEM·ODM','受注製作・OEM・ODM'],
  productionDescription:['브랜드의 제품을 함께 개발할 제작 파트너를 찾아보세요.','オリジナル商品の開発・製作を支えるパートナーをお探しください。'],
  all:['전체 쇼룸 둘러보기','すべてのブランド・工房を見る'],
  match:['어떤 파트너가 필요하신가요?','どのようなパートナーをお探しですか？'],
  matchDescription:['거래 조건에 맞는 업체를 추천해 드립니다.','お取引条件に合うパートナーをご提案します。']
};
const landingEnglish = {
  intro:'A B2B showroom for independent Korean jewelry and production partners',
  sourcing:'Product Sourcing', sourcingDescription:'Discover distinctive designs and new collections.',
  production:'Custom Production · OEM · ODM', productionDescription:'Find a production partner to develop jewelry for your brand.',
  all:'Explore the Full Showroom', match:'What kind of partner do you need?',
  matchDescription:'Find suppliers that fit your trade requirements.'
};
const landing = key => language === 'en' ? landingEnglish[key] : local(landingCopy[key]);
const arrow = '<span class="arrow" aria-hidden="true">→</span>';
const main = document.querySelector('#main');
const languageControl = document.querySelector('#language');

function home() {
  const routes = [
    ['wholesale','JEWELRY SOURCING','sourcing','sourcing.jpg'],
    ['production','OEM / ODM','production','oem-odm.jpg']
  ];
  return `<div class="shell landing">
    <div class="landing-intro"><h1 lang="en">KJEWEL HOUSE</h1><p>${landing('intro')}</p></div>
    <div class="landing-cards">${routes.map(([service, label, key, image]) => `
      <a class="landing-card" href="/showroom?service=${service}">
        <img src="${siteBase}images/${image}" alt="" width="625" height="500" fetchpriority="high">
        <div class="landing-card-body"><div><span class="kicker" lang="en">${label}</span><h2>${landing(key)}</h2><p>${landing(key+'Description')}</p></div>${arrow}</div>
      </a>`).join('')}</div>
    <div class="landing-all"><a class="button" href="/showroom">${landing('all')}${arrow}</a></div>
    <a class="landing-match" href="/matching"><div><h2>${landing('match')}</h2><p>${landing('matchDescription')}</p></div>${arrow}</a>
  </div>`;
}

function updateLanguage() {
  document.documentElement.lang = language;
  languageControl.value = language;
  languageControl.setAttribute('aria-label', {ja:'表示言語',en:'Display language',ko:'표시 언어'}[language]);
}

function render() {
  updateLanguage();
  document.body.classList.toggle('landing-view',location.pathname === siteBase || location.pathname === siteBase.slice(0,-1));
  main.innerHTML = renderPage();
  if (siteBase !== '/') {
    for (const element of document.querySelectorAll('a[href^="/"],form[action^="/"]')) {
      const attribute = element.tagName === 'FORM' ? 'action' : 'href';
      const value = element.getAttribute(attribute);
      if (!value.startsWith('//') && !value.startsWith(siteBase)) {
        element.setAttribute(attribute,siteBase+value.slice(1));
      }
    }
  }
}
languageControl.addEventListener('change', () => {
  const matchForm = main.querySelector('#match-form');
  if (matchForm && !matching.preview) saveMatch(matchForm);
  language = languageControl.value;
  try { localStorage.setItem('kjewel-language',language); } catch {}
  render();
});

const copy = {
  showroom:['전체 쇼룸','ショールーム一覧'], wholesale:['제품 소싱','ジュエリーの仕入れ'],
  production:['주문제작·OEM·ODM','受注製作・OEM・ODM'], trade:['거래 유형','取引形態'],
  wholesaleService:['완제품 도매','完成品の卸売'], oem:['OEM','OEM'], odm:['ODM','ODM'],
  mat:['소재','素材'], category:['제품 종류','製品カテゴリ'], moqRange:['업체 최소 주문 수량(MOQ) 범위','最低発注数（MOQ）の範囲'],
  minMOQ:['하한','下限'], maxMOQ:['상한','上限'], moqError:['상한은 하한 이상이어야 합니다.','上限は下限以上にしてください。'],
  search:['업체명·소재·서비스 검색','取引先名・素材・サービスを検索'], apply:['검색','検索'], reset:['초기화','リセット'],
  any:['전체','すべて'], results:['검색 결과','検索結果'], none:['조건에 맞는 업체가 없습니다. 필터를 조정해 보세요.','条件に合う取引先が見つかりません。条件を変更してお試しください。'],
  demo:['가상 업체 · 데모 데이터','架空の取引先・デモデータ'], directoryNote:['업체의 소재, 품목, 거래 조건을 비교할 수 있습니다.','素材、製品カテゴリ、取引条件を比較できます。'],
  brand:['브랜드','ブランド'], atelier:['주얼리 공방','ジュエリー工房'], hybrid:['브랜드·제작 공방','ブランド兼製作工房'],
  silver:['은 925','シルバー925'], '14k':['14K 골드','14金'], '18k':['18K 골드','18金'], other:['기타','その他'],
  rings:['반지','リング'], earrings:['귀걸이','ピアス・イヤリング'], bracelets:['팔찌','ブレスレット'], necklaces:['목걸이','ネックレス'],
  minimal:['미니멀','ミニマル'], organic:['자연의 질감','自然の質感'], color:['컬러 포인트','色のアクセント'],
  styles:['스타일','スタイル'], details:['상세 보기','詳細を見る'], catalog:['컬렉션 · 제작 포트폴리오','コレクション・制作実績'],
  terms:['거래 조건','取引条件'], materials:['주요 소재','主な素材'], location:['제작 지역','制作地域'],
  wholesaleMOQ:['도매 최소 주문 수량','卸売の最低発注数'], productionMOQ:['제작 최소 주문 수량','製作の最低発注数'],
  leadTime:['제작 기간','製作期間'], sample:['샘플 제공','サンプル提供'], reorder:['재주문 가능 여부','追加発注'],
  yes:['가능','可'], no:['불가','不可'], unknown:['문의 필요','要問い合わせ'], days:['일','日'], units:['개','点'],
  verified:['정보 확인일','情報確認日'], spec:['K-PASS 제품 정보서','K-PASS製品情報シート'], back:['쇼룸 목록','一覧に戻る'],
  about:['KJEWEL HOUSE 소개','KJEWEL HOUSEについて'],
  aboutText:['한국의 독립 주얼리 브랜드와 제작 공방을 일본의 편집숍 및 주얼리 브랜드에 연결합니다. 완제품 도매와 OEM·ODM 거래를 업체별로 비교할 수 있습니다.','韓国の独立系ジュエリーブランド・工房と、日本のセレクトショップやジュエリーブランドをつなぎます。完成品の卸売やOEM・ODMの条件を取引先ごとに比較できます。'],
  contact:['문의','お問い合わせ'], contactText:['희망 품목과 거래 조건을 작성해 맞춤 파트너 후보를 확인하세요.','希望の製品と取引条件を入力すると、候補の取引先を確認できます。'],
  matching:['맞춤 파트너 매칭','パートナーマッチング'], matchingText:['거래 조건을 입력하면 등록된 업체 정보로 후보를 찾습니다.','取引条件を入力すると、登録情報から候補を探せます。'],
  company:['업체명','会社名・店舗名'], email:['담당자 이메일','担当者のメールアドレス'],
  quantity:['예상 발주 수량','予定発注数'], due:['희망 납기일','希望納期'], note:['추가 요청','その他のご要望'],
  privacy:['입력 정보는 이 탭의 미리보기에만 사용합니다. 서버로 전송하거나 저장하지 않습니다. 실제 문의 접수와 이메일 발송은 연결되어 있지 않습니다.','入力内容はこのタブ内のプレビューにのみ使用します。サーバーへの送信・保存は行いません。問い合わせの受付やメール送信には対応していません。'],
  preview:['미리보기 및 후보 확인','プレビューと候補を確認'], edit:['입력 내용 수정','入力内容を修正'],
  chooseService:['거래 유형을 한 개 이상 선택해 주세요.','取引形態を1つ以上選択してください。'],
  optional:['선택 사항','任意'], preferred:['관심 업체','関心のある取引先'],
  availableServices:['조건에 맞는 거래 방식','条件に合う取引形態'],
  matchNote:['희망 납기는 오늘부터 제작 완료까지의 기간으로 비교합니다. 배송 기간은 별도이며, 납기나 수량 조건을 확인할 수 없는 업체는 해당 필터의 결과에서 제외합니다.','希望納期は本日から製作完了までの日数で比較します。配送期間は別です。納期や発注数の条件が不明な取引先は該当する絞り込み結果から除外します。'],
  notFound:['페이지를 찾을 수 없습니다.','ページが見つかりません。'],
  editorial:['주얼리 셀렉션','ジュエリーセレクション'],
  editorialIntro:['한국의 독립 브랜드와 공방에서 고른 주얼리를 소재와 형태별로 살펴보세요.','韓国の独立系ブランドと工房から選んだジュエリーを、素材やフォルムからご覧ください。'],
  spotlight:['실버의 형태','シルバーの造形'],
  spotlightText:['은을 넓게 펼친 면과 간결한 곡선. EUN FORM의 아치 커프에서 무광 실버의 질감을 살펴보세요.','広い銀の面とすっきりとした曲線。EUN FORMのアークカフで、マットなシルバーの質感をご覧ください。'],
  explorePiece:['제품과 업체 보기','作品と取引先を見る'],
  selection:['제품 셀렉션','作品セレクション'],
  editByStyle:['스타일별로 보기','スタイルから探す'],
  filterProducts:['검색 및 거래 조건','検索と取引条件']
};
const english = {
  showroom:'Full Showroom', wholesale:'Product Sourcing', production:'Custom Production · OEM · ODM',
  trade:'Trade services', wholesaleService:'Finished Jewelry Wholesale', oem:'OEM', odm:'ODM',
  mat:'Material', category:'Product category', moqRange:'Supplier minimum order quantity (MOQ)',
  minMOQ:'Lower limit', maxMOQ:'Upper limit', moqError:'The upper limit must be at least the lower limit.',
  search:'Search suppliers, materials, or services', apply:'Search', reset:'Reset',
  any:'All', results:'Results', none:'No suppliers match these criteria. Try adjusting your filters.',
  demo:'Fictional supplier · Demo data', directoryNote:'Compare suppliers by material, product category, and trade terms.',
  brand:'Brand', atelier:'Jewelry Atelier', hybrid:'Brand & Atelier',
  silver:'Sterling Silver', '14k':'14K Gold', '18k':'18K Gold', other:'Other',
  rings:'Rings', earrings:'Earrings', bracelets:'Bracelets', necklaces:'Necklaces',
  minimal:'Minimal', organic:'Organic Textures', color:'Color Accents',
  styles:'Styles', details:'View Details', catalog:'Collection & Production Portfolio',
  terms:'Trade Terms', materials:'Main Materials', location:'Production Location',
  wholesaleMOQ:'Wholesale Minimum Order', productionMOQ:'Production Minimum Order',
  leadTime:'Production Lead Time', sample:'Samples', reorder:'Reorders',
  yes:'Available', no:'Unavailable', unknown:'Ask supplier', days:' days', units:' pieces',
  verified:'Information Confirmed On', spec:'K-PASS Product Sheet', back:'Back to Showroom',
  about:'About KJEWEL HOUSE', aboutText:'KJEWEL HOUSE connects independent Korean jewelry brands and ateliers with Japanese boutiques and jewelry brands. Compare wholesale and OEM or ODM terms by supplier.',
  contact:'Contact', contactText:'Enter your product and trade requirements to find potential partners.',
  matching:'Partner Matching', matchingText:'Enter your trade requirements to find candidates from the supplier directory.',
  company:'Company or Store Name', email:'Contact Email', quantity:'Estimated Order Quantity', due:'Requested Delivery Date', note:'Additional Requests',
  privacy:'Your entries are used only for the preview in this tab. They are never sent to a server or saved. Inquiry submission and email delivery are unavailable.',
  preview:'Preview and See Candidates', edit:'Edit Your Details',
  chooseService:'Select at least one trade service.', optional:'Optional', preferred:'Supplier of Interest',
  availableServices:'Trade Services That Match',
  matchNote:'Lead times are calculated from today to production completion. Shipping is separate. Suppliers with unknown lead times or minimum orders are excluded when the corresponding filter is used.',
  notFound:'Page Not Found',
  editorial:'Jewelry Selection',
  editorialIntro:'Explore pieces from independent Korean brands and ateliers by material and form.',
  spotlight:'Silver in Form',
  spotlightText:'A broad plane of silver and a simple arc. Explore the matte finish of EUN FORM’s Arc Cuff.',
  explorePiece:'Explore the Piece and Maker',
  selection:'Selected Pieces',
  editByStyle:'Browse by Style',
  filterProducts:'Search and Trade Filters'
};
const t = key => language === 'en' ? english[key] : local(copy[key]);
const translate = values => values?.[language] ?? values?.ja ?? values?.ko ?? '';
const serviceNames = {wholesale:'wholesaleService', oem:'oem', odm:'odm'};
const materials = ['silver','14k','18k','other'];
const categories = ['earrings','rings','bracelets','necklaces'];
const editorialStyles = ['minimal','organic','color'];
const serviceKeys = Object.keys(serviceNames);
const matching = {values:{services:[]}, preview:false};

function link(href, label, primary = false) {
  return `<a href="${escapeHtml(href)}" class="button${primary ? ' primary' : ''}">${label}${arrow}</a>`;
}
function heading(title, intro = '') {
  return `<div class="page-heading"><h1>${title}</h1>${intro ? `<p>${intro}</p>` : ''}</div>`;
}
function tags(values) {
  return `<ul class="tags">${values.map(value => `<li>${escapeHtml(value)}</li>`).join('')}</ul>`;
}
function displayNumber(value, suffix) {
  return Number.isFinite(value) ? new Intl.NumberFormat(language).format(value) + t(suffix) : t('unknown');
}
function availability(value) {
  return value === true ? t('yes') : value === false ? t('no') : t('unknown');
}
function image(src, alt = '') {
  if (!src) return '<div class="image-missing" aria-hidden="true"></div>';
  return `<img src="${siteBase}${escapeHtml(src.replace(/^\//,''))}" alt="${escapeHtml(alt)}" loading="lazy">`;
}
function supplierPath(supplier) {
  return '/showroom/' + encodeURIComponent(supplier.slug);
}
function card(supplier, matchedServices) {
  const path = supplierPath(supplier);
  return `<article class="supplier-card"><a href="${path}" class="supplier-image">${image(supplier.images?.[0])}<span class="sr-only">${escapeHtml(supplier.name)}</span></a>
    <div class="supplier-body"><p class="kicker">${t(supplier.supplierType)}${supplier.demo ? ' · '+t('demo') : ''}</p>
    <h2><a href="${path}">${escapeHtml(supplier.name)}</a></h2>
    ${tags((matchedServices ?? supplier.services).map(service => t(serviceNames[service])))}
    <p class="muted">${supplier.materials.map(t).join(' · ')}</p>
    ${matchedServices ? `<p class="match-terms">${matchedServices.map(service => `${t(serviceNames[service])} · ${displayNumber(moq(supplier,service),'units')}`).join(' / ')} · ${displayNumber(supplier.leadTime,'days')}</p>` : ''}
    ${link(path,t('details'))}</div></article>`;
}
function moq(supplier, service) {
  return service === 'wholesale' ? supplier.wholesaleMOQ : supplier.productionMOQ;
}
function routeServices(route) {
  if (route === 'wholesale') return ['wholesale'];
  if (route === 'production') return ['oem','odm'];
  return serviceKeys;
}
function listMatches(params) {
  const allowed = routeServices(params.get('service'));
  const service = params.get('trade');
  const material = params.get('material');
  const category = params.get('category');
  const style = params.get('style');
  const minimum = Number(params.get('minMOQ'));
  const maximum = Number(params.get('maxMOQ'));
  const query = (params.get('q') ?? '').trim().normalize('NFKC').toLocaleLowerCase();
  return suppliers.filter(supplier => {
    const offered = supplier.services.filter(key => allowed.includes(key) && (!serviceKeys.includes(service) || key === service));
    const labels = key => [...copy[key],english[key]];
    const terms = [supplier.name, ...Object.values(supplier.descriptions), ...supplier.materials.flatMap(labels), ...supplier.services.flatMap(key => labels(serviceNames[key]))];
    return offered.length > 0
      && (!(minimum > 0 || maximum > 0) || offered.some(key => {
        const quantity = moq(supplier,key);
        return Number.isFinite(quantity) && (!(minimum > 0) || quantity >= minimum) && (!(maximum > 0) || quantity <= maximum);
      }))
      && (!materials.includes(material) || supplier.materials.includes(material))
      && (!categories.includes(category) || supplier.productCategories.includes(category))
      && (!editorialStyles.includes(style) || supplier.styles?.includes(style))
      && (!query || terms.join(' ').normalize('NFKC').toLocaleLowerCase().includes(query));
  });
}
function editorialCard(supplier, piece) {
  return `<article class="edit-piece"><a href="${supplierPath(supplier)}#portfolio">
    <div class="edit-piece-image">${image(piece.image)}</div>
    <div class="edit-piece-caption"><div><h3>${escapeHtml(translate(piece.name))}</h3>
    <p>${escapeHtml(supplier.name)} · ${supplier.materials.map(t).join(' / ')}</p></div>${arrow}</div>
    <p class="edit-piece-demo">${supplier.demo ? t('demo') : ''}</p></a></article>`;
}
function editorialSpotlight() {
  const supplier = suppliers.find(entry => entry.id === 'eun');
  const piece = supplier?.portfolio?.[0];
  if (!piece) return '';
  return `<section class="edit-spotlight"><a class="edit-spotlight-image" href="${supplierPath(supplier)}#portfolio" aria-label="${escapeHtml(translate(piece.name))}">${image(piece.image)}</a>
    <div class="edit-spotlight-copy"><p class="kicker">${escapeHtml(supplier.name)}</p><h2>${t('spotlight')}</h2>
    <p>${t('spotlightText')}</p>${link(supplierPath(supplier)+'#portfolio',t('explorePiece'))}</div></section>`;
}
function styleLinks(params, style) {
  return `<nav class="tabs edit-themes" aria-label="${t('editByStyle')}">${['',...editorialStyles].map(key => {
    const next = new URLSearchParams(params);
    if (key) next.set('style',key); else next.delete('style');
    for (const [name,value] of next) if (!value) next.delete(name);
    const query = next.toString();
    return `<a class="button" href="/showroom${query?'?'+escapeHtml(query):''}#selection" ${key===style?'aria-current="page"':''}>${t(key||'any')}</a>`;
  }).join('')}</nav>`;
}
function options(values, selected, labels = key => t(key)) {
  return values.map(value => `<option value="${value}"${value === selected ? ' selected' : ''}>${labels(value)}</option>`).join('');
}
function select(name, label, values, selected, labels) {
  return `<label>${t(label)}<select name="${name}"><option value="">${t('any')}</option>${options(values,selected,labels)}</select></label>`;
}
function showroom(params) {
  const route = params.get('service');
  const active = ['wholesale','production'].includes(route) ? route : '';
  const results = listMatches(params);
  const clear = '/showroom'+(active ? '?service='+active : '');
  const style = editorialStyles.includes(params.get('style')) ? params.get('style') : '';
  const filtered = ['trade','material','category','minMOQ','maxMOQ','q'].some(key => params.get(key));
  const pieces = active ? [] : results.flatMap(supplier => (supplier.portfolio ?? []).map(piece => ({supplier,piece})));
  const filters = `<form class="filters panel" action="/showroom" method="get">
      ${style ? `<input type="hidden" name="style" value="${style}">` : ''}
      ${active ? `<input type="hidden" name="service" value="${active}">` : ''}
      <label>${t('search')}<input name="q" type="search" maxlength="120" value="${escapeHtml(params.get('q'))}"></label>
      ${select('trade','trade',routeServices(active),params.get('trade'),key => t(serviceNames[key]))}
      ${select('material','mat',materials,params.get('material'))}${select('category','category',categories,params.get('category'))}
      <fieldset class="moq-range"><legend>${t('moqRange')}</legend><div class="form-grid">
        <label>${t('minMOQ')}<input type="number" name="minMOQ" min="1" step="1" value="${escapeHtml(params.get('minMOQ'))}"></label>
        <label>${t('maxMOQ')}<input type="number" name="maxMOQ" min="1" step="1" value="${escapeHtml(params.get('maxMOQ'))}"></label>
      </div></fieldset>
      <div class="actions"><button class="button primary">${t('apply')}</button><a class="button" href="${clear}">${t('reset')}</a></div>
    </form>`;
  return `<div class="shell page${active ? '' : ' edited-showroom'}">${heading(t(active || 'editorial'),t(active ? 'directoryNote' : 'editorialIntro'))}
    <nav class="tabs" aria-label="${t('trade')}">${[['','showroom'],['wholesale','wholesale'],['production','production']].map(([value,key]) => `<a class="button" href="/showroom${value ? '?service='+value : ''}" ${value === active ? 'aria-current="page"' : ''}>${t(key)}</a>`).join('')}</nav>
    ${active ? `${filters}
    <h2 class="results-title">${t('results')} (${results.length})</h2>
    ${results.length ? `<div class="supplier-grid">${results.map(supplier => card(supplier)).join('')}</div>` : `<p class="panel muted">${t('none')}</p>`}` :
    `${!style && !filtered ? editorialSpotlight() : ''}
    <section class="edit-selection" id="selection"><h2>${t('selection')} <span>(${pieces.length})</span></h2>
    ${styleLinks(params,style)}
    <details class="edit-filters" ${filtered ? 'open' : ''}><summary>${t('filterProducts')}</summary>${filters}</details>
    ${pieces.length ? `<div class="edit-grid">${pieces.map(({supplier,piece})=>editorialCard(supplier,piece)).join('')}</div>` : `<p class="panel muted">${t('none')}</p>`}</section>`}</div>`;
}
function supplierDetail(supplier) {
  const canProduce = supplier.services.some(service => service !== 'wholesale');
  const fields = [
    ['location',translate(supplier.locations) || t('unknown')],
    ['materials',supplier.materials.map(t).join(' · ')],
    ['category',supplier.productCategories.map(t).join(' · ')],
    ['styles',(supplier.styles ?? []).map(t).join(' · ') || t('unknown')],
    ...(supplier.services.includes('wholesale') ? [['wholesaleMOQ',displayNumber(supplier.wholesaleMOQ,'units')]] : []),
    ...(canProduce ? [['productionMOQ',displayNumber(supplier.productionMOQ,'units')]] : []),
    ['leadTime',displayNumber(supplier.leadTime,'days')], ['sample',availability(supplier.sampleAvailability)],
    ['reorder',availability(supplier.reorderAvailability)], ...(supplier.verifiedAt ? [['verified',supplier.verifiedAt]] : [])
  ];
  const spec = supplier.specSheetUrl;
  const safeSpec = typeof spec === 'string' && (/^https:\/\//.test(spec) || /^\/(?!\/)/.test(spec));
  return `<div class="shell page"><a class="back" href="/showroom">← ${t('back')}</a>
    <div class="detail-layout"><div class="detail-image">${image(supplier.images?.[0],supplier.name)}</div>
    <div><p class="kicker">${t(supplier.supplierType)}${supplier.demo ? ' · '+t('demo') : ''}</p>
    ${heading(escapeHtml(supplier.name),escapeHtml(translate(supplier.descriptions)))}
    ${tags(supplier.services.map(service => t(serviceNames[service])))}
    <h2 class="results-title">${t('terms')}</h2><dl class="facts">${fields.map(([key,value]) => `<div><dt>${t(key)}</dt><dd>${escapeHtml(value)}</dd></div>`).join('')}</dl>
    <div class="actions">${link('/matching?supplier='+encodeURIComponent(supplier.slug),t('contact'),true)}${safeSpec ? link(spec,t('spec')) : ''}</div></div></div>
    ${supplier.portfolio?.length ? `<section class="portfolio" id="portfolio"><h2>${t('catalog')}</h2><div class="supplier-grid">${supplier.portfolio.map(piece => `<figure>${image(piece.image)}<figcaption>${escapeHtml(translate(piece.name))}</figcaption></figure>`).join('')}</div></section>` : ''}</div>`;
}


function todayInJapan() {
  const entries = new Intl.DateTimeFormat('en',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts();
  const date = Object.fromEntries(entries.map(({type,value}) => [type,value]));
  return `${date.year}-${date.month}-${date.day}`;
}
function recommended(values, today = todayInJapan()) {
  const days = values.due ? (Date.parse(values.due) - Date.parse(today)) / 86400000 : Infinity;
  const quantity = Number(values.quantity);
  return suppliers.flatMap(supplier => {
    if (values.category && !supplier.productCategories.includes(values.category)) return [];
    if (values.material && !supplier.materials.includes(values.material)) return [];
    if (values.due && (!Number.isFinite(supplier.leadTime) || supplier.leadTime > days)) return [];
    const matches = supplier.services.filter(service => {
      const minimum = moq(supplier,service);
      return values.services.includes(service) && (!quantity || (Number.isFinite(minimum) && minimum <= quantity));
    });
    return matches.length ? [{supplier, matches}] : [];
  });
}
function matchPage(params) {
  const pref = suppliers.find(supplier => supplier.slug === params.get('supplier'));
  const {values,preview} = matching;
  const field = (name,type,extra = '') => `<label>${t(name)}<input type="${type}" name="${name}" value="${escapeHtml(values[name])}" ${extra}></label>`;
  const services = Object.hasOwn(values,'company') ? values.services : pref?.services ?? [];
  const items = preview ? recommended(values) : [];
  const summary = [
    ['company',values.company], ['email',values.email], ['trade',values.services.map(service => t(serviceNames[service])).join(' · ')],
    ['category',values.category && t(values.category)], ['mat',values.material && t(values.material)],
    ['quantity',values.quantity], ['due',values.due], ['note',values.note]
  ];
  return `<div class="shell page">${heading(t('matching'),t('matchingText'))}
    ${pref ? `<p class="preferred">${t('preferred')} · <a href="${supplierPath(pref)}">${escapeHtml(pref.name)}</a></p>` : ''}
    <p class="privacy" id="privacy">${t('privacy')}</p>
    ${preview ? `<section><div class="panel"><dl class="facts match-summary">${summary.filter(([,value]) => value).map(([key,value]) => `<div><dt>${t(key)}</dt><dd>${escapeHtml(value)}</dd></div>`).join('')}</dl><button class="button" id="match-edit" type="button">${t('edit')}</button></div>
      <h2 class="results-title">${t('results')} (${items.length})</h2>
      ${items.length ? `<p class="muted">${t('availableServices')}</p><div class="supplier-grid">${items.map(({supplier,matches}) => card(supplier,matches)).join('')}</div>` : `<p class="panel muted">${t('none')}</p>`}</section>`
    : `<form id="match-form" class="panel matching-form" aria-describedby="privacy">
      <div class="form-grid">${field('company','text','required maxlength="100" autocomplete="organization"')}${field('email','email','required maxlength="160" autocomplete="email"')}</div>
      <fieldset><legend>${t('trade')}</legend><div class="check-group">${serviceKeys.map(service => `<label><input type="checkbox" name="services" value="${service}" ${services.includes(service) ? 'checked' : ''}> ${t(serviceNames[service])}</label>`).join('')}</div><p class="form-error" role="alert" id="service-error"></p></fieldset>
      <div class="form-grid">${select('category','category',categories,values.category)}${select('material','mat',materials,values.material)}
      ${field('quantity','number','min="1" max="1000000" step="1"')}${field('due','date',`min="${todayInJapan()}"`)}</div>
      <p class="muted">${t('matchNote')}</p>
      <label>${t('note')} (${t('optional')})<textarea name="note" maxlength="1500" rows="4">${escapeHtml(values.note)}</textarea></label>
      <button class="button primary">${t('preview')}${arrow}</button></form>`}
  </div>`;
}
function saveMatch(form) {
  const data = new FormData(form);
  matching.values = Object.fromEntries(data);
  matching.values.services = data.getAll('services').filter(service => serviceKeys.includes(service));
}
function renderPage() {
  const path = ('/'+location.pathname.slice(siteBase.length)).replace(/\/$/,'') || '/';
  const params = new URLSearchParams(location.search);
  if (path === '/') return home();
  if (path === '/showroom') return showroom(params);
  const supplier = path.startsWith('/showroom/') && suppliers.find(entry => supplierPath(entry) === path);
  if (supplier) return supplierDetail(supplier);
  if (path === '/matching') return matchPage(params);
  if (path === '/about' || path === '/contact') {
    const key = path.slice(1);
    return `<div class="shell page">${heading(t(key),t(key+'Text'))}${link(key === 'about' ? '/showroom' : '/matching',t(key === 'about' ? 'showroom' : 'matching'),true)}</div>`;
  }
  return `<div class="shell page">${heading(t('notFound'))}${link('/showroom',t('showroom'))}</div>`;
}
main.addEventListener('submit', event => {
  const form = event.target;
  if (form.matches('.filters')) {
    const {minMOQ,maxMOQ} = form.elements;
    if (minMOQ.value && maxMOQ.value && maxMOQ.valueAsNumber < minMOQ.valueAsNumber) {
      event.preventDefault();
      maxMOQ.setCustomValidity(t('moqError'));
      maxMOQ.reportValidity();
    }
    return;
  }
  if (form.id !== 'match-form') return;
  event.preventDefault();
  saveMatch(form);
  if (!matching.values.services.length) {
    form.querySelector('#service-error').textContent = t('chooseService');
    form.querySelector('[name=services]').focus();
    return;
  }
  matching.preview = true;
  render();
  main.focus();
});
main.addEventListener('input', event => {
  if (['minMOQ','maxMOQ'].includes(event.target.name)) event.target.form.elements.maxMOQ.setCustomValidity('');
});
main.addEventListener('change', event => {
  if (event.target.name === 'services') main.querySelector('#service-error').textContent = '';
});
main.addEventListener('click', event => {
  if (!event.target.closest('#match-edit')) return;
  matching.preview = false;
  render();
  main.querySelector('[name=company]').focus();
});
render();
if (location.hash === '#portfolio' || location.hash === '#selection') {
  requestAnimationFrame(() => document.querySelector(location.hash)?.scrollIntoView());
}
