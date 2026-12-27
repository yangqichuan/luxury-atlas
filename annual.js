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
  const localKey = 'atlas.annual.'
  function read(key) {
    try {
      return Number(localStorage.getItem(localKey + key))
    } catch {
      return 0
    }
  }
  function write(key, n) {
    try {
      if (n) localStorage.setItem(localKey + key, String(n))
      else localStorage.removeItem(localKey + key)
    } catch {} // Storage may be disabled. Keep the value in memory for the current visit.
  }
  let ratio = read('ratio')
  if (!ratios.includes(ratio)) ratio = 0.5
  const custom = new Map()
  const valid = (n) => Number.isSafeInteger(n) && n > 0 && n <= 1000000000
  for (const id of Object.keys(photos)) {
    if (!annualPrices[id] && valid(read(id))) custom.set(id, read(id))
  }
  const value = (id) => {
    const quote = annualPrices[id]
    return quote ? Math.round((quote[0] * annualRates.CNY) / annualRates[quote[1]]) : custom.get(id)
  }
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
    const provenance = annualPrices[id]?.[3] || ''
    const label = custom.has(id)
      ? '自填价格'
      : provenance.includes('起价')
        ? '系列起价'
        : provenance.includes('同系列')
          ? '系列参考价'
          : provenance.includes('挂牌')
            ? '单件挂牌价'
            : provenance.includes('历史')
              ? '首发价'
              : '参考售价'
    return `<div class="amounts"><div><small>${label}</small><b data-price="${id}">${money(price)}</b></div><div><small>参考身价</small><b data-wealth="${id}">${money(Math.round(price * (100 / ratio)))}</b></div></div>`
  }
  function note() {
    return `<p class="math-note">参考身价按人民币单价除以所选比例换算，仅作示意，不设购买门槛。外币按 <a href="https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html" target="_blank" rel="noreferrer">欧洲央行</a> 2026.12.24 汇率折合人民币。报价采集于 2026.12.27，随地区、规格和时间变化。挂牌价对应单件商品，系列起价和同系列报价仅供参考。</p>`
  }
  function blank(id) {
    const n = custom.get(id)
    return `<form class="write-price" data-pricefor="${id}"><label>人民币单价<input type="number" name="amount" required min="1" max="1000000000" step="1" inputmode="numeric" placeholder="输入金额" value="${n || ''}"></label><button type="submit">${n ? '更新' : '换算'}</button>${n ? '<button type="button" data-remove>清除</button>' : ''}</form>`
  }
  function pricing(id) {
    const hasQuote = !!annualPrices[id]
    const missing = inquiries[id]
      ? `<a href="${inquiries[id]}" target="_blank" rel="noreferrer">品牌官网 · 按需定价 ↗</a>`
      : '暂无公开报价记录'

    return `${pair(id)}${hasQuote ? `<div class="quote-ref">${source(id)}</div>` : `<div class="missing">${custom.has(id) ? '自填金额仅保存在此浏览器' : missing + '　可自行填入价格'}</div>${blank(id)}`}<div class="calc-line">${control()}<button type="button" aria-expanded="false" data-how>换算说明</button></div><div hidden>${note()}</div>`
  }
  function entry(id) {
    return `<div class="annual-entry" data-object="${id}"><div class="price-area">${pricing(id)}</div><dl>${annualNotes[id].map((v, i) => `<dt>${['适用人群', '使用场景', '产品定位'][i]}</dt><dd>${v}</dd>`).join('')}</dl>${id === '509h' ? '<a class="open-glass" href="#crystal">3D 看杯型与实拍　↗</a>' : ''}</div>`
  }
  function captionBody(id) {
    const n = value(id)
    if (!n) return inquiries[id] ? '按需定价' : ''
    const type = annualPrices[id]?.[3] || ''
    return (
      (custom.has(id)
        ? '自填 '
        : type.includes('起价')
          ? '起价约 '
          : type.includes('同系列')
            ? '系列约 '
            : type.includes('挂牌')
              ? '挂牌约 '
              : type.includes('历史')
                ? '首发约 '
                : '约 ') + money(n)
    )
  }
  const caption = (id) => `<span class="plate-quote" data-caption="${id}">${captionBody(id)}</span>`
  function summaryBody(id) {
    return value(id)
      ? pair(id) +
          `<div class="brief-source">${annualPrices[id]?.[3] || (custom.has(id) ? '自填价格' : '品牌官网')}  ·  占净资产 <span data-percent>${ratio}%</span></div>`
      : `<div class="brief-source">${inquiries[id] ? '按需定价' : '暂无报价记录'}　·　自填价格 ↗<br>${annualNotes[id][1]}</div>`
  }
  const summary = (id) =>
    `<button type="button" class="brief" data-go="inspect" data-value="${id}" data-brief="${id}" aria-label="查看${photos[id].title}的使用场景与报价">${summaryBody(id)}</button>`
  function refresh(id) {
    document.querySelectorAll('[data-brief]').forEach((node) => {
      if (!id || node.dataset.brief === id) node.innerHTML = summaryBody(node.dataset.brief)
    })
    if (id) {
      document.querySelectorAll('[data-caption]').forEach((node) => {
        if (node.dataset.caption === id) node.textContent = captionBody(id)
      })
      const panel = el('info').querySelector('.price-area')
      panel.innerHTML = pricing(id)
      panel.querySelector('input')?.focus({ preventScroll: true })
    }
    document.querySelectorAll('[data-share]').forEach((node) => (node.value = String(ratio)))
    document.querySelectorAll('[data-wealth]').forEach((node) => {
      node.textContent = money(Math.round(value(node.dataset.wealth) * (100 / ratio)))
    })
  }
  document.addEventListener('change', (e) => {
    if (!e.target.matches('[data-share]')) return
    const r = Number(e.target.value)
    if (!ratios.includes(r)) return
    ratio = r
    write('ratio', ratio)
    refresh()
  })
  el('info').addEventListener('submit', (e) => {
    const id = e.target.dataset.pricefor
    if (!id) return
    e.preventDefault()
    const n = Number(e.target.elements.amount.value)
    if (!valid(n) || annualPrices[id]) return
    custom.set(id, n)
    write(id, n)
    refresh(id)
  })
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-how],[data-remove]')
    if (!btn) return
    if (btn.hasAttribute('data-remove')) {
      const id = btn.form.dataset.pricefor
      custom.delete(id)
      write(id, 0)
      refresh(id)
    } else {
      const note = btn.parentElement.nextElementSibling
      note.hidden = !note.hidden
      btn.setAttribute('aria-expanded', String(!note.hidden))
    }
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
    <div class="annual-info" hidden>${note()}<div class="sources"></div></div></div>`
    show()
  }
  return { mount, show, caption, summary, entry, value, title: (id) => titles[id] || photos[id].title }
})()
