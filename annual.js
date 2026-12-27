// All views draw from one price per pictured object. No personal asset values are collected.
const annual = (() => {
  const selections = {
    work: ['上班', ['405b', '407w', '201s']],
    travel: ['出差', ['409a', '304b', '209w']],
    town: ['逛街', ['201b', '305t', '306s']],
    dinner: ['晚餐', ['406b', '209j', '403p']],
    home: ['居家', ['403h', '307h', '509h']],
  }
  const titles = {
    '405b': 'Birkin 25 手提包',
    '407w': 'Datejust 41 腕表',
    '209w': 'Tank Must 小号腕表',
    '406b': '大号经典口盖包',
    '403p': '英国梨与小苍兰',
    '409a': 'Kensington 风衣',
    '304b': '大班 4810 公文包',
    '403h': '青柠罗勒与柑橘蜡烛',
    '307h': 'Medusa Red 瓷盘',
  }
  // This solitaire has an explicit price-on-request notice for the pictured reference.
  const inquiries = {
    '602j': 'https://www.chaumet.com/cn_zh/josephine-amour-d-aigrette-solitaire-2cts-085110',
  }
  const byId = Object.fromEntries(brands.map((b) => [b.id, b]))
  const number = new Intl.NumberFormat('zh-CN', { maximumFractionDigits: 2 })
  const money = (n) => '¥' + number.format(n)
  const ratios = [0.1, 0.25, 0.5, 1, 2]
  // Only the ratio is a visitor preference. Old locally entered prices are ignored.
  const ratioKey = 'atlas.annual.ratio'
  let ratio = 0.5
  try {
    const savedRatio = Number(localStorage.getItem(ratioKey))
    if (ratios.includes(savedRatio)) ratio = savedRatio
  } catch {}
  const value = (id) => {
    const quote = annualPrices[id]
    return quote ? Math.round((quote[0] * annualRates.CNY) / annualRates[quote[1]]) : null
  }
  const wealth = (id) => money(Math.round(value(id) * (100 / ratio)))
  function basis(id) {
    const source = annualPrices[id]?.[3] || '品牌官网'
    if (source.includes('近似款')) return ['近似款参考价', '近似款约 ']
    if (source.includes('同款起价')) return ['官网起价', '起价约 ']
    if (source.includes('起价')) return ['系列起价', '起价约 ']
    if (source.includes('同系列')) return ['系列参考价', '系列约 ']
    if (source.includes('成交')) return ['拍卖成交价', '成交约 ']
    if (source.includes('估价')) return ['拍卖估价', '估价约 ']
    if (source.includes('二手')) return ['二手挂牌价', '二手约 ']
    if (source.includes('挂牌')) return ['单件挂牌价', '挂牌约 ']
    if (source.includes('市场')) return ['市场参考价', '市场约 ']
    if (source.includes('历史')) return ['首发价', '首发约 ']
    if (source.includes('促销')) return ['促销参考价', '促销约 ']
    if (source.includes('零售')) return ['零售参考价', '零售约 ']
    return ['参考售价', '约 ']
  }
  const noPrice = (id) => (inquiries[id] ? '按需定价' : '暂无可靠报价')
  function control() {
    return `<label class="share">单价占净资产 <span><select aria-label="单价占净资产比例" data-share>${ratios.map((r) => `<option value="${r}" ${r === ratio ? 'selected' : ''}>${r}%</option>`).join('')}</select></span></label>`
  }
  function source(id) {
    const row = annualPrices[id]
    if (!row) return ''
    const [amount, currency, edition, label = '品牌官网', href = photos[id].ref] = row
    return `<a class="provenance" href="${href}" target="_blank" rel="noreferrer">${label}  ·  ${currency} ${number.format(amount)}  ↗</a><span>${edition}</span>`
  }
  function pair(id) {
    const price = value(id)
    if (!price) return ''
    const [label] = basis(id)
    return `<div class="amounts"><div><small>${label}</small><b data-price="${id}">${money(price)}</b></div><div><small>参考身价</small><b data-wealth="${id}">${wealth(id)}</b></div></div>`
  }
  function noteText() {
    return `<p class="math-note">参考身价按人民币单价除以所选比例换算，仅作示意，不设购买门槛。外币按 <a href="https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html" target="_blank" rel="noreferrer">欧洲央行</a> 2026.12.24 汇率折合人民币。报价采集于 2026.12.27，随地区、规格和时间变化。挂牌价为卖方要价。标为同系列或近似款时，金额和参考身价均按所列参照物计算。</p>`
  }
  function pricing(id) {
    const inquiry = inquiries[id]
      ? `<a class="inquiry" href="${inquiries[id]}" target="_blank" rel="noreferrer">品牌官网 · 按需定价 ↗</a>`
      : ''
    if (!annualPrices[id]) return `<div class="missing">${inquiry || noPrice(id)}</div>`
    const [, , , label = '', , note] = annualPrices[id]
    const context = note || (label.includes('近似款') ? '金额取自所列近似款，图中原件未见公开定价。' : '')
    return `${pair(id)}<div class="quote-ref">${source(id)}</div>${inquiry}${context ? `<p class="quote-context">${context}</p>` : ''}<div class="calc-line">${control()}<button type="button" aria-expanded="false" data-how>换算说明</button></div><div hidden>${noteText()}</div>`
  }
  function entry(id) {
    return `<div class="annual-entry" data-object="${id}"><div class="price-area">${pricing(id)}</div><dl>${annualNotes[id].map((v, i) => `<dt>${['适用人群', '使用场景', '产品定位'][i]}</dt><dd>${v}</dd>`).join('')}</dl>${id === '509h' ? '<a class="open-glass" href="#crystal">3D 看杯型与实拍　↗</a>' : ''}</div>`
  }
  function captionBody(id) {
    const n = value(id)
    return n ? basis(id)[1] + money(n) : noPrice(id)
  }
  const caption = (id) => `<span class="plate-quote" data-caption="${id}">${captionBody(id)}</span>`
  function summaryBody(id) {
    return value(id)
      ? pair(id) +
          `<div class="brief-source">${annualPrices[id][3] || '品牌官网'}  ·  占净资产 <span data-percent>${ratio}%</span></div>`
      : `<div class="brief-source">${noPrice(id)}　·　查看详情 ↗<br>${annualNotes[id][1]}</div>`
  }
  const summary = (id) =>
    `<button type="button" class="brief" data-go="inspect" data-value="${id}" data-brief="${id}" aria-label="查看${photos[id].title}的使用场景与报价">${summaryBody(id)}</button>`
  document.addEventListener('change', (e) => {
    if (!e.target.matches('[data-share]')) return
    const r = Number(e.target.value)
    if (!ratios.includes(r)) return
    ratio = r
    try {
      localStorage.setItem(ratioKey, String(ratio))
    } catch {}
    document.querySelectorAll('[data-share]').forEach((node) => (node.value = String(ratio)))
    document.querySelectorAll('[data-percent]').forEach((node) => (node.textContent = ratio + '%'))
    document
      .querySelectorAll('[data-wealth]')
      .forEach((node) => (node.textContent = wealth(node.dataset.wealth)))
  })
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-how]')
    if (!btn) return
    const note = btn.parentElement.nextElementSibling
    note.hidden = !note.hidden
    btn.setAttribute('aria-expanded', String(!note.hidden))
  })
  let host, photo, addHeart, active
  function show(path) {
    const key = Object.hasOwn(selections, path) ? path : 'work'
    if (active === key) return
    active = key
    const [scene, items] = selections[key]
    host.dataset.scene = key
    host.querySelector('.sources').innerHTML = items
      .map((id) => `<div><b>${byId[id.slice(0, 3)].cn}</b> ${source(id)}</div>`)
      .join('')
    host.querySelectorAll('[data-season]').forEach((a) => {
      if (a.dataset.season === key) a.setAttribute('aria-current', 'page')
      else a.removeAttribute('aria-current')
    })
    host.querySelector('.folios').innerHTML = items
      .map((id, i) => {
        const b = byId[id.slice(0, 3)]
        const title = titles[id] || photos[id].title
        return `<article class="folio" data-folio="${id}">
        <button type="button" data-go="inspect" data-value="${id}" aria-label="查看${b.cn} · ${title}">
        <div class="display-case">${photo(id)}<i>0${i + 1}</i></div>
        <div class="identity">
        <h2>${b.en}<span>${b.cn}</span></h2>
        <div class="object-name">${title} <span aria-hidden="true">↗</span></div>
        ${pair(id)}
        <div class="occasion">${annualNotes[id][1]}</div>
        </div></button>
        <div class="folio-fav"></div></article>`
      })
      .join('')
    host.querySelectorAll('.folio-fav').forEach((slot, i) => addHeart(slot, items[i]))
    host.querySelector('.folios').setAttribute('aria-label', scene + '选物')
  }
  function mount(node, renderPhoto, heart) {
    host = node
    photo = renderPhoto
    addHeart = heart
    host.innerHTML = `<div class="annual-sheet"><div class="annual-head"><div class="edition-title"><h1>日常所需</h1><i>Les essentiels</i></div>
    <nav aria-label="使用场景">${Object.entries(selections)
      .map(([key, [name]]) => `<a data-season="${key}" href="#exhibit/${key}">${name}</a>`)
      .join('')}</nav>
    ${control()}</div>
    <div class="folios" aria-live="polite"></div>
    <div class="annual-end"><div><span>人民币折算价</span><i></i>参考身价仅作比例换算</div><button type="button" aria-expanded="false" data-how>价格与来源</button></div>
    <div class="annual-info" hidden>${noteText()}<div class="sources"></div></div></div>`
    show()
  }
  return { mount, show, caption, summary, entry, value, title: (id) => titles[id] || photos[id].title }
})()
