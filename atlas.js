// The gallery, index, feature and comparison all refer to one photo per brand/category pair.
;((catalogue, directories) => {
  const root = el('la-maison')
  const groups = directories.map((row) => row[0]),
    cats = Object.fromEntries(ids.map((id) => [id, keys[id][0]]))
  const brands = catalogue.map((b) => ({
    ...b,
    items: Object.fromEntries(b.links.map(([key, rank]) => [key, [rank, photos[b.id + key].title]])),
  }))
  const pic = Object.fromEntries(Object.keys(photos).map((id) => [id, photoPath(id)]))
  Object.assign(pic, {
    fragrance: 'editorial/fragrance.webp',
    movement: 'editorial/movement.webp',
    jewels: 'editorial/jewels.webp',
    top: 'editorial/dahlia.webp',
  })
  const fit = {
    '101b': [91, 91, 50, 62, 1.004],
    '101a': [80, 107, 51, 50, 1.004],
    '101s': [83, 60, 50, 50, 1.099],
    '101p': [90, 90, 50, 48, 1.004],
    '101w': [58, 83, 50, 50, 1.16],
    '101j': [82, 110, 50, 31, 1.012],
    '101t': [89, 89, 52, 50, 1.004],
    '102a': [100, 125, 49, 46, 1.16],
    '102b': [123, 154, 48, 61, 1.16],
    '102p': [99, 148, 49, 53, 1.058],
    '102m': [103, 111, 47, 51, 1.062],
    '102s': [109, 163, 50, 57, 1.153],
    '102j': [78, 116, 41, 53, 1.138],
    '102w': [66, 83, 53, 50, 1.16],
    '103b': [174, 174, 51, 77, 1.089],
    '103a': [62, 83, 53, 50, 1.16],
    '103s': [82, 93, 50, 69, 1.08],
    '103p': [106, 160, 50, 56, 1.089],
    '103h': [160, 242, 46, 66, 1.085],
    '104b': [88, 110, 51, 58, 1.118],
    '104a': [69, 86, 53, 53, 1.16],
    '104s': [94, 118, 50, 71, 1.089],
    '104t': [93, 116, 49, 49, 1.089],
    '104p': [73, 91, 43, 50, 1.089],
    '105b': [133, 133, 48, 55, 1.041],
    '105a': [87, 87, 50, 50, 1.041],
    '105s': [138, 138, 51, 82, 1.041],
    '105t': [107, 107, 48, 57, 1.041],
    '601a': [56, 83, 50, 49, 1.16],
    '601b': [167, 222, 50, 68, 1.153],
    '601p': [89, 89, 50, 50, 1.004],
    '601m': [89, 89, 50, 42, 1.012],
    '601s': [86, 98, 50, 47, 1.113],
    '603b': [87, 99, 52, 48, 1.076],
    '106a': [81, 108, 51, 49, 1.148],
    '106t': [85, 113, 50, 48, 1.004],
    '106s': [87, 116, 50, 51, 1.02],
    '106b': [90, 119, 53, 49, 1.153],
    '106h': [74, 98, 50, 50, 1.008],
    '109j': [83, 83, 51, 60, 1.16],
    '109w': [108, 108, 50, 50, 1.004],
    '109h': [154, 154, 50, 55, 1.004],
    '109p': [89, 89, 50, 50, 1.004],
    '110j': [129, 129, 50, 49, 1.004],
    '110w': [140, 109, 49, 58, 1.004],
    '110p': [89, 89, 50, 50, 1.004],
    '110b': [136, 136, 50, 50, 1.004],
    '602j': [222, 222, 50, 62, 1.004],
    '602w': [119, 119, 50, 49, 1.004],
    '111w': [70, 100, 49, 51, 1.004],
    '604w': [74, 104, 52, 50, 1.004],
    '107p': [125, 125, 52, 51, 1.004],
    '107m': [84, 84, 51, 51, 1.008],
    '108p': [145, 145, 51, 50, 1.041],
    '108h': [64, 83, 49, 49, 1.16],
    '112v': [83, 83, 50, 50, 1.004],
    '201b': [89, 89, 45, 49, 1.103],
    '201a': [111, 111, 48, 51, 1.103],
    '201s': [86, 86, 46, 47, 1.16],
    '201p': [133, 133, 50, 54, 1.103],
    '201j': [182, 182, 50, 48, 1.103],
    '201w': [89, 89, 50, 50, 1.004],
    '201t': [86, 86, 51, 50, 1.103],
    '201m': [73, 83, 50, 50, 1.16],
    '202b': [152, 190, 50, 69, 1.045],
    '202a': [67, 90, 53, 51, 1.128],
    '202s': [145, 182, 50, 68, 1.045],
    '202p': [88, 88, 50, 50, 1.004],
    '202m': [99, 99, 50, 51, 1.004],
    '202t': [105, 131, 51, 56, 1.045],
    '203b': [133, 157, 50, 60, 1.085],
    '203s': [94, 125, 51, 64, 1.153],
    '203a': [77, 87, 50, 50, 1.076],
    '203j': [133, 157, 51, 50, 1.094],
    '204a': [108, 108, 50, 50, 1.049],
    '204s': [133, 133, 50, 75, 1.049],
    '204b': [123, 123, 45, 63, 1.049],
    '204t': [87, 116, 50, 57, 1.004],
    '205j': [178, 222, 50, 45, 1.004],
    '205w': [118, 118, 51, 50, 1.004],
    '206j': [216, 216, 51, 60, 1.036],
    '207j': [129, 129, 50, 44, 1.004],
    '208h': [148, 107, 46, 67, 1.004],
    '209j': [104, 104, 51, 52, 1.118],
    '209w': [99, 99, 49, 51, 1.118],
    '209b': [127, 127, 51, 56, 1.118],
    '209p': [83, 83, 50, 50, 1.16],
    '209t': [84, 95, 50, 52, 1.071],
    '210j': [94, 95, 48, 50, 1.004],
    '210w': [84, 84, 51, 53, 1.16],
    '210p': [98, 131, 50, 61, 1.036],
    '211j': [84, 105, 50, 38, 1.16],
    '211h': [108, 88, 51, 54, 1.004],
    '211w': [74, 99, 51, 50, 1.143],
    '212j': [100, 100, 51, 50, 1.004],
    '212w': [100, 100, 50, 50, 1.004],
    '301w': [131, 131, 50, 48, 1.004],
    '302w': [108, 108, 51, 52, 1.004],
    '303w': [211, 112, 51, 51, 1.004],
    '607w': [83, 83, 51, 50, 1.16],
    '606w': [108, 72, 39, 50, 1.16],
    '304h': [88, 88, 50, 51, 1.004],
    '304b': [90, 107, 50, 47, 1.16],
    '304w': [73, 93, 52, 50, 1.004],
    '304p': [88, 88, 50, 51, 1.004],
    '605b': [98, 131, 49, 60, 1.045],
    '605a': [68, 91, 51, 50, 1.143],
    '605p': [92, 92, 51, 49, 1.004],
    '605s': [107, 143, 49, 69, 1.045],
    '608a': [46, 83, 55, 50, 1.012],
    '608s': [95, 108, 50, 74, 1.076],
    '608b': [112, 200, 50, 54, 1.004],
    '305b': [107, 133, 51, 48, 1.16],
    '305a': [63, 83, 50, 50, 1.128],
    '305s': [121, 151, 51, 60, 1.16],
    '305p': [114, 143, 53, 52, 1.16],
    '305m': [108, 108, 52, 47, 1.085],
    '305t': [114, 143, 50, 49, 1.16],
    '306a': [100, 133, 51, 56, 1.004],
    '306s': [157, 157, 52, 60, 1.16],
    '306b': [205, 205, 51, 57, 1.16],
    '306t': [62, 83, 55, 50, 1.16],
    '306p': [83, 100, 51, 52, 1.024],
    '307a': [83, 83, 50, 50, 1.004],
    '307b': [91, 121, 49, 55, 1.004],
    '307p': [89, 89, 50, 50, 1.004],
    '307s': [81, 92, 49, 51, 1.076],
    '307h': [98, 98, 50, 50, 1.004],
    '307t': [82, 110, 50, 50, 1.108],
    '308s': [94, 107, 52, 74, 1.076],
    '309w': [83, 83, 54, 50, 1.004],
    '310w': [81, 116, 50, 52, 1.004],
    '311w': [74, 104, 51, 55, 1.004],
    '312j': [91, 91, 50, 44, 1.004],
    '312w': [96, 96, 51, 52, 1.004],
    '401m': [107, 107, 50, 58, 1.004],
    '401p': [83, 83, 50, 50, 1.16],
    '402m': [66, 83, 49, 50, 1.16],
    '403p': [105, 105, 54, 52, 1.004],
    '403h': [131, 131, 51, 60, 1.004],
    '404m': [89, 89, 50, 50, 1.004],
    '404p': [89, 89, 50, 50, 1.004],
    '404a': [68, 91, 50, 50, 1.153],
    '404t': [87, 116, 50, 56, 1.004],
    '405b': [77, 87, 50, 50, 1.004],
    '405t': [92, 123, 50, 52, 1.16],
    '405s': [111, 148, 49, 53, 1.16],
    '405a': [63, 84, 49, 53, 1.16],
    '405j': [115, 154, 49, 52, 1.16],
    '405w': [77, 103, 49, 50, 1.16],
    '405p': [94, 125, 51, 51, 1.16],
    '405h': [97, 129, 50, 51, 1.16],
    '405m': [109, 145, 49, 56, 1.16],
    '406a': [56, 83, 49, 50, 1.08],
    '406b': [103, 119, 47, 47, 1.143],
    '406p': [131, 131, 49, 53, 1.004],
    '406m': [116, 116, 49, 52, 1.004],
    '406w': [103, 103, 47, 54, 1.028],
    '406j': [157, 157, 50, 51, 1.028],
    '406s': [128, 151, 50, 69, 1.041],
    '406t': [108, 74, 50, 54, 1.036],
    '409a': [92, 92, 51, 50, 1.16],
    '409t': [119, 119, 48, 50, 1.041],
    '409b': [98, 131, 50, 67, 1.004],
    '409p': [111, 111, 51, 59, 1.004],
    '409s': [99, 113, 49, 73, 1.076],
    '410a': [67, 89, 50, 50, 1.16],
    '410t': [63, 84, 49, 53, 1.103],
    '410b': [130, 174, 50, 58, 1.085],
    '609a': [60, 83, 51, 50, 1.094],
    '609p': [89, 89, 50, 50, 1.004],
    '609m': [89, 89, 51, 50, 1.004],
    '609b': [94, 118, 50, 44, 1.024],
    '611a': [81, 108, 50, 50, 1.004],
    '611t': [62, 83, 51, 50, 1.16],
    '611s': [81, 108, 51, 50, 1.008],
    '611h': [62, 83, 50, 50, 1.16],
    '612a': [205, 260, 52, 29, 1.089],
    '612p': [89, 89, 50, 50, 1.004],
    '612h': [67, 83, 50, 50, 1.16],
    '612b': [129, 129, 49, 57, 1.004],
    '411a': [39, 83, 50, 50, 1.16],
    '411s': [94, 118, 50, 50, 1.128],
    '411t': [145, 216, 50, 66, 1.053],
    '610a': [73, 93, 50, 50, 1.053],
    '610b': [80, 107, 50, 50, 1.062],
    '610p': [89, 89, 50, 50, 1.004],
    '610s': [87, 116, 50, 50, 1.012],
    '610h': [93, 105, 50, 50, 1.004],
    '412a': [55, 83, 51, 50, 1.16],
    '412s': [82, 93, 50, 57, 1.067],
    '412b': [92, 121, 50, 50, 1.004],
    '412p': [89, 89, 50, 50, 1.004],
    '412m': [93, 93, 50, 50, 1.004],
    '502s': [98, 131, 50, 67, 1.004],
    '502b': [97, 129, 49, 57, 1.004],
    '502t': [98, 131, 50, 57, 1.004],
    '502a': [229, 260, 66, 21, 1.062],
    '502p': [83, 79, 50, 46, 1.16],
    '501s': [94, 125, 51, 52, 1.148],
    '501b': [83, 116, 50, 45, 1.008],
    '501m': [86, 98, 51, 47, 1.004],
    '501p': [89, 89, 50, 47, 1.004],
    '503s': [82, 93, 50, 61, 1.076],
    '503b': [82, 93, 50, 69, 1.076],
    '504s': [101, 101, 50, 62, 1.041],
    '504b': [96, 96, 54, 51, 1.041],
    '504p': [83, 83, 52, 50, 1.004],
    '407w': [81, 121, 51, 56, 1.004],
    '408w': [70, 100, 51, 54, 1.004],
    '505w': [50, 83, 50, 50, 1.058],
    '506j': [100, 100, 50, 50, 1.004],
    '506w': [82, 116, 52, 55, 1.004],
    '506p': [85, 85, 50, 50, 1.004],
    '507j': [83, 83, 50, 62, 1.16],
    '508j': [136, 136, 51, 50, 1.036],
    '508w': [103, 103, 51, 49, 1.036],
    '511m': [129, 129, 50, 62, 1.004],
    '512m': [136, 136, 50, 54, 1.004],
    '510h': [46, 83, 50, 50, 1.16],
    '510p': [46, 83, 50, 50, 1.16],
    '509h': [163, 163, 51, 54, 1.041],
    '509j': [92, 121, 50, 51, 1.004],
  }
  const [edition, glass, story, index, duo] = ['exhibit', 'crystal', 'story', 'index', 'compare'].map(el)
  const book = Object.fromEntries(brands.map((b) => [b.id, b])),
    levels = ['', '延伸', '重要', '招牌']
  const groupEN = ['LVMH', 'Kering', 'Richemont', 'Prada Group', 'Swatch Group', 'Estée Lauder', 'A–Z']
  const labels = ['路威酩轩', '开云', '历峰', '普拉达', '斯沃琪', '雅诗兰黛', '其他品牌']
  const categories = 'bjaswpmthv'.split('')
  const short = (k) => ({ m: '美妆', h: '家居' })[k] || cats[k]
  const escape = (v) =>
    String(v)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
  const img = (b, k) => {
    const key = b.id + k,
      [w, h, x, y, br] = key === '502a' ? [88, 94, 50, 50, 1.05] : fit[key]
    return (
      '<img style="--iw:min(' +
      w +
      'cqw,' +
      w +
      'cqh);--ih:min(' +
      h +
      'cqw,' +
      h +
      'cqh);--x:' +
      x +
      '%;--y:' +
      y +
      '%;--br:' +
      br +
      '" src="' +
      pic[key] +
      '" alt="' +
      escape(b.cn + ' · ' + b.items[k][1]) +
      '">'
    )
  }
  const photo = (b, k) => '<div class="fphoto">' + img(b, k) + '</div>'
  const pad = (n) => String(n).padStart(2, '0')
  const button = (act, value, inner, cls = '', extra = '') =>
    '<button type="button" class="' +
    cls +
    '" data-go="' +
    act +
    '" data-value="' +
    escape(value) +
    '" ' +
    extra +
    '>' +
    inner +
    '</button>'
  const press = (f) => 'aria-pressed="' + !!f + '"'
  const aria = (label) => 'aria-label="' + escape(label) + '"'
  function pick(act, label, chosen, opts, text, extra = '') {
    return (
      '<label class="picker" ' +
      extra +
      '><span>' +
      escape(text) +
      '</span><select  data-pick="' +
      act +
      '" ' +
      aria(label) +
      '>' +
      opts
        .map(
          ([key, val]) =>
            '<option value="' +
            key +
            '"' +
            (key == chosen ? ' selected' : '') +
            '>' +
            escape(val) +
            '</option>',
        )
        .join('') +
      '</select></label>'
    )
  }
  const listNames = (arr) => arr.map((b) => [b.id, b.cn + ' · ' + b.en])
  const steps = (act, i, n, desc) =>
    n <= 1
      ? ''
      : '<div class="steps">' +
        button(act, -1, '‹', 'arrow', aria('上一页' + desc)) +
        '<span>' +
        pad(i + 1) +
        ' / ' +
        pad(n) +
        '</span>' +
        button(act, 1, '›', 'arrow', aria('下一页' + desc)) +
        '</div>'
  const roll = (i, n) => ((i % n) + n) % n
  const presets = {
    w: ['407', '408', 'Watches', 'movement'],
    j: ['209', '210', 'Jewellery', 'jewels'],
    p: ['107', '108', 'Fragrance', 'fragrance'],
    b: ['201', '202', 'Handbags', '201b'],
    h: ['509', '208', 'Art de vivre', '208h'],
    a: ['409', '410', 'Ready-to-wear', '409a'],
    s: ['503', '504', 'Shoes', '503s'],
    t: ['405', '201', 'Accessories', '405t'],
    m: ['401', '402', 'Beauty', '401m'],
  }
  const def = {
    scene: 0,
    topic: 0,
    turn: 0,
    tilt: 0.32,
    id: '201',
    k: 'b',
    by: 'cat',
    page: 0,
    zoom: false,
    g: 1,
    ref: '204',
    col: 'a',
    pg: 0,
    pgc: 0,
    left: '407',
    right: '408',
    cat: 'w',
    axis: 'row',
  }
  let s = { ...def },
    bounds = {},
    small = false,
    cols = 8
  const ordered = (arr, priority) =>
    [...arr].sort((a, b) => (priority.indexOf(a.id) + 1 || 999) - (priority.indexOf(b.id) + 1 || 999))
  const clue = (b, k) =>
    k === b.art
      ? b.tip
      : {
          '201s': '鞋面横跨一枚金属马衔扣',
          '201a': '衣襟上排着双 G 纽扣',
          '201t': '两枚 G 组成腰带扣',
          '202a': '看西装翻领与利落的肩线',
          '202s': '鞋跟由交叠的字母撑起',
          '204a': '肩线舒展，腰线向内收紧',
          '209w': '两侧平行表耳围住长方形表盘',
          '405t': '方巾上铺满马具纹样',
          '406p': '透明方瓶配切面瓶盖',
          '102p': '金色细环沿瓶颈层层叠起',
          '201p': '粉色方瓶配白色花纹标签',
          '202p': '金属字母斜跨瓶身',
        }[b.id + k] || ''
  function related(b, k) {
    const peers = ordered(
      brands.filter((v) => v.id !== b.id && v.items[k]).sort((x, y) => y.items[k][0] - x.items[k][0]),
      {
        b: ['102', '405', '103', '202', '203', '406'],
        j: ['209', '210', '110', '205'],
        h: ['509', '208', '304', '510'],
        w: ['407', '408', '301', '302'],
      }[k] || [],
    )
    const kin =
      b.g === 6
        ? []
        : ordered(
            brands.filter((v) => v.id !== b.id && v.g === b.g),
            b.g === 1 ? ['203', '205', '204', '208', '202'] : [],
          )
    const other = Object.keys(b.items)
      .filter((c) => c !== k)
      .sort((a, c) => b.items[c][0] - b.items[a][0])
    return {
      cat: peers.map((v) => [v, k]),
      group: kin.map((v) => [v, v.art]),
      brand: other.map((c) => [b, c]),
    }
  }
  function renderStory() {
    const b = book[s.id],
      k = s.k,
      l = related(b, k),
      title = b.items[k][1],
      n = small ? 2 : 4
    if (!l[s.by]?.length) {
      s.by = Object.keys(l).find((a) => l[a].length)
      s.page = 0
    }
    const set = l[s.by],
      count = (bounds.page = Math.ceil(set.length / n))
    s.page = roll(s.page, count)
    const tabs = { cat: ['同品类', cats[k]], group: ['同集团', labels[b.g]], brand: ['同品牌', b.cn] }
    const art = title === 'Jackie 1961 手袋' ? 'Jackie <span>1961</span>' : escape(title)
    const detail = clue(b, k) || b.cn + '的' + cats[k] + '代表作'
    const chips = Object.keys(l)
      .filter((a) => l[a].length)
      .map((a) =>
        button(
          'by',
          a,
          tabs[a][0] + '<span class="extra"> · ' + tabs[a][1] + '</span><sup>' + l[a].length + '</sup>',
          '',
          press(a === s.by),
        ),
      )
      .join('')
    const cards = set
      .slice(s.page * n, (s.page + 1) * n)
      .map(([v, c]) =>
        button(
          'visit',
          v.id + c,
          photo(v, c) +
            '<strong>' +
            escape(s.by === 'brand' ? cats[c] + ' · ' + levels[v.items[c][0]] : v.en) +
            '</strong><span class="sub">' +
            escape((s.by === 'brand' ? '' : v.cn + ' · ') + v.items[c][1]) +
            '</span>',
          'related',
        ),
      )
      .join('')
    const who = b.g === 6 ? '' : '　/　' + groups[b.g]
    const close = s.zoom ? '看全貌' : b.id + k === '201b' ? '细看活塞扣' : '放大细节'
    story.innerHTML =
      '<div class="la-frame">' +
      mast(
        '单品特写',
        pick(
          'brand',
          '直接选品牌',
          b.id,
          listNames([...brands].sort((a, c) => a.en.localeCompare(c.en))),
          '选品牌 · ' + brands.length,
        ),
      ) +
      '<div class="spread" aria-live="polite"><div class="lead"><div class="eyebrow">The signature &nbsp; / &nbsp; ' +
      cats[k] +
      ' · ' +
      levels[b.items[k][0]] +
      '</div><div class="byline"><b>' +
      escape(b.en) +
      '</b>　' +
      b.cn +
      who +
      '</div><h1 ' +
      (title.length > 15 ? 'data-long' : '') +
      '>' +
      art +
      '</h1><div class="line">' +
      escape(detail) +
      '</div>' +
      annual.summary(b.id + k) +
      button('zoom', 1, close + (s.zoom ? '　−' : '　＋'), 'inspect-zoom', press(s.zoom)) +
      jumpLinks(b.id + k, 'story') +
      '</div>' +
      button(
        'zoom',
        1,
        img(b, k) +
          '<span class="labelPlate">' +
          cats[k] +
          ' · ' +
          levels[b.items[k][0]] +
          '</span><span class="lens" aria-hidden="true">' +
          (s.zoom ? '−' : '+') +
          '</span>',
        'lead-photo',
        'style="--fit:' + 1 + '" ' + aria(close) + ' ' + press(s.zoom) + (s.zoom ? ' data-close' : ''),
      ) +
      '</div><div class="rails"><nav class="railnav" aria-label="关联作品"><div class="routes">' +
      chips +
      '</div>' +
      steps('page', s.page, count, '相关作品') +
      '</nav><div class="grid" aria-live="polite">' +
      cards +
      '</div></div></div>'
    story
      .querySelector('.lead-photo')
      .insertAdjacentElement('beforebegin', document.createElement('div')).className = 'feature-heart'
    addHeart(story.querySelector('.feature-heart'), b.id + k)
  }
  function addHeart(node, sku) {
    const keep = saveButton(sku)
    keep.setAttribute('aria-pressed', saved.has(sku))
    keep.setAttribute('aria-label', (saved.has(sku) ? '取消收藏' : '收藏') + photos[sku].title)
    node.append(keep)
  }

  const dot = (n) => '<i aria-hidden="true" class="dot w' + n + '"></i>'
  function members() {
    return brands.filter((v) => v.g === s.g)
  }
  function visibleRows() {
    return members().slice(8 * s.pg, 8 * s.pg + 8)
  }
  function colsOf() {
    const arr = visibleRows()
    return categories.filter((c) => arr.some((v) => v.items[c]))
  }
  function reveal() {
    s.pg = Math.floor(members().findIndex((b) => b.id === s.ref) / 8)
    s.pgc = Math.floor(colsOf().indexOf(s.col) / cols)
  }
  function strip(a, k) {
    const group = members()
      .filter((v) => v.items[k])
      .sort((x, y) => y.items[k][0] - x.items[k][0])
    const row = categories.filter((c) => a.items[c]).sort((x, y) => a.items[y][0] - a.items[x][0])
    const data = s.axis === 'row' ? row.map((c) => [a, c]) : group.map((v) => [v, k])
    const tabs =
      button('axis', 'row', a.cn + ' · ' + row.length + ' 个品类', '', press(s.axis === 'row')) +
      button('axis', 'column', cats[k] + ' · ' + group.length + ' 家', '', press(s.axis === 'column'))
    const cards = data
      .map(([v, c]) =>
        button(
          'inspect',
          v.id + c,
          photo(v, c) +
            '<b>' +
            escape(s.axis === 'row' ? cats[c] : v.cn) +
            '<small>' +
            levels[v.items[c][0]] +
            '</small></b><span>' +
            escape(v.items[c][1]) +
            '</span>',
          'mini',
          aria(v.cn + ' · ' + v.items[c][1] + '详情'),
        ),
      )
      .join('')
    return (
      '<div class="slices"><div class="slice-nav"><div>' +
      tabs +
      '</div>' +
      button('allcat', k, '全部' + cats[k] + ' ↗', 'allcat') +
      '</div><div class="mini-list">' +
      cards +
      '</div></div>'
    )
  }
  function renderIndex() {
    const g = s.g,
      arr = members(),
      all = colsOf(),
      a = book[s.ref],
      c = s.col
    bounds.pg = Math.ceil(arr.length / 8)
    bounds.pgc = Math.ceil(all.length / cols)
    s.pg = roll(s.pg, bounds.pg)
    s.pgc = roll(s.pgc, bounds.pgc)
    const subset = visibleRows(),
      colset = all.slice(cols * s.pgc, cols * (s.pgc + 1))
    const legend = [3, 2, 1].map((i) => '<span>' + dot(i) + levels[i] + '</span>').join('')
    const heads = colset
      .map(
        (k) =>
          '<th scope="col">' +
          button('col', k, short(k), 'column', aria('比较' + cats[k] + '品牌') + ' ' + press(k === c)) +
          '</th>',
      )
      .join('')
    const rows = subset
      .map(
        (b) =>
          '<tr class="' +
          (b.id === a.id ? 'selectedrow' : '') +
          '"><th scope="row">' +
          button(
            'row',
            b.id,
            '<span class="name">' + b.cn + '</span><span class="eng">' + escape(b.en) + '</span>',
            'brandname',
            aria(b.cn + '的全部品类'),
          ) +
          '</th>' +
          colset
            .map((k) => {
              const it = b.items[k]
              return (
                '<td>' +
                (it
                  ? button(
                      'sample',
                      b.id + k,
                      dot(it[0]),
                      'cell',
                      aria([b.cn, cats[k], levels[it[0]], it[1]].join('，')) +
                        ' ' +
                        press(a.id === b.id && k === c),
                    )
                  : '') +
                '</td>'
              )
            })
            .join('') +
          '</tr>',
      )
      .join('')
    const title = g === 6 ? '其他品牌' : groups[g],
      chips = groups.map((name, i) => [i, name])
    const links = labels.map((label, i) => button('group', i, label, '', press(i === g))).join('')
    const sku = a.id + c
    index.innerHTML =
      '<div class="la-frame">' +
      mast('集团索引', pick('group', '选择集团或其他品牌', g, chips, '切换名录')) +
      '<div class="directories">' +
      links +
      '</div>' +
      '<div class="sectionline"><div class="heading"><h2>' +
      groupEN[g] +
      '</h2><span class="cn">' +
      title +
      '</span></div><span class="sub">' +
      (g === 6 ? '分属不同公司 · ' : '图鉴收录 ') +
      arr.length +
      ' 家</span></div>' +
      '<div class="reference"><aside class="sample" aria-live="polite">' +
      button('inspect', sku, photo(a, c), 'artlink', aria('查看' + a.cn + ' · ' + a.items[c][1])) +
      '<div class="sampleinfo"><div class="eyebrow">' +
      cats[c] +
      '　/　' +
      levels[a.items[c][0]] +
      '</div><h3>' +
      escape(a.en) +
      '</h3><div>' +
      a.cn +
      '</div><div class="prod">' +
      escape(a.items[c][1]) +
      '</div>' +
      jumpLinks(sku, 'index') +
      '</div></aside>' +
      '<div class="slate"><div class="shead"><div class="badges">' +
      legend +
      '</div>' +
      (bounds.pgc > 1 ? steps('pgc', s.pgc, bounds.pgc, '品类') : '<span class="sub">品牌 × 品类</span>') +
      '</div>' +
      '<table aria-label="' +
      title +
      '品牌与品类"><thead><tr><th scope="col">品牌</th>' +
      heads +
      '</tr></thead><tbody>' +
      rows +
      '</tbody></table><div class="footrow"><span class="sub">空白为未收录 · 分档为编辑判断</span>' +
      steps('pg', s.pg, bounds.pg, '品牌') +
      '</div></div></div>' +
      strip(a, c) +
      '</div>'
  }
  function renderDuo() {
    const k = s.cat,
      l = book[s.left],
      r = book[s.right],
      p = presets[k],
      available = brands.filter((b) => b.items[k]).sort((a, b) => a.en.localeCompare(b.en))
    const nav = Object.keys(presets)
      .map((c) => button('genre', c, cats[c], '', press(c === k)))
      .join('')
    const spread = (v, x, side) => {
      const title = v.items[k][1],
        top = Object.keys(v.items)
          .filter((c) => c !== k && v.items[c][0] === 3)
          .map((c) => cats[c])
          .join(' · ')
      const desc = clue(v, k)
      return (
        '<article class="pair">' +
        pick(
          side,
          side === 'left' ? '更换左侧品牌' : '更换右侧品牌',
          v.id,
          listNames(available.filter((b) => b.id !== x.id)),
          v.en,
          v.en.length > 14 ? 'data-tall' : '',
        ) +
        '<div class="sub">' +
        v.cn +
        (v.g === 6 ? '' : '　/　' + groups[v.g]) +
        '</div>' +
        button('inspect', v.id + k, photo(v, k), 'see', aria('查看' + v.cn + ' · ' + title)) +
        '<h2>' +
        escape(title) +
        '</h2><div class="readline">' +
        escape(desc) +
        '</div>' +
        annual.summary(v.id + k) +
        '<div class="level"><i>' +
        cats[k] +
        '</i><b>' +
        levels[v.items[k][0]] +
        '</b></div><div class="chief">' +
        (top ? '其他招牌　' + top : '') +
        '</div></article>'
      )
    }
    const common = Object.keys(l.items).filter((c) => r.items[c]?.[0] === 3 && l.items[c][0] === 3)
    const note = {
      w: '看表盘右侧的日历窗，再比较两枚表圈的轮廓。',
      b: '看包口正中的金属扣，一只是活塞扣，一只是竖排字母扣。',
      p: '看瓶盖和瓶肩，一只像扇面，一只棱角分明。',
      j: '顺着边缘看，一件排列螺钉纹，一件用金珠勾出四叶。',
      h: '同是花朵，水晶用切面，瓷器用彩绘。',
    }
    const line =
      (p[0] === l.id && p[1] === r.id ? note[k] : '') ||
      (l.g === r.g && l.g !== 6 ? '同属' + groups[l.g] + '　·　' : '') +
        (common.length ? '共同招牌　' + common.map((c) => cats[c]).join('、') : '两家的招牌品类各有侧重')
    duo.innerHTML =
      '<div class="la-frame">' +
      mast('双页对读', '<span class="sub">选择品牌，比较同类作品</span>') +
      '<div class="banner"><img alt="" src="' +
      pic[p[3]] +
      '" style="' +
      (k === 'b' ? 'object-position:50% 63%' : k === 'h' ? 'object-position:50% 58%' : '') +
      '">' +
      '<h1>' +
      p[2] +
      '<i>' +
      cats[k] +
      '对读</i></h1></div><nav aria-label="对读品类" class="shelf">' +
      nav +
      '</nav><div class="duet" aria-live="polite">' +
      spread(l, r, 'left') +
      spread(r, l, 'right') +
      '<div aria-hidden="true" class="amp">&amp;</div></div><div class="footnote">' +
      escape(line) +
      '<div style="font-size:11px;margin-top:4px">分档为编辑判断，用于了解品类对各品牌的代表性。</div></div></div>'
    const shelf = duo.querySelector('.shelf'),
      active = shelf.querySelector('[aria-pressed=true]')
    shelf.scrollLeft = active.offsetLeft - shelf.offsetLeft - (shelf.clientWidth - active.clientWidth) / 2
  }
  function renderAll() {
    renderStory()
    renderIndex()
    renderDuo()
  }
  function jumpLinks(sku, source) {
    const links = [
      ['story', '单品特写'],
      ['index', '集团索引'],
      ['compare', '双页对读'],
    ]
    const forward = links
      .filter(([k]) => k !== source && (k !== 'compare' || sku[3] !== 'v'))
      .map(([k, title]) => '<a href="#' + k + '/' + sku + '">' + title + ' ↗</a>')
      .join('')
    return (
      '<div class="jumpLinks">' +
      button('inspect', sku, '查看详情', '', aria('查看详情 · ' + photos[sku].title)) +
      (sku === '509h' && source !== 'exhibit' ? '<a href="#crystal">3D 看杯型 ↗</a>' : '') +
      forward +
      '</div>'
    )
  }
  function mast(title, action) {
    const chapter = {
      单品特写: ['01', 'The Signature'],
      集团索引: ['02', 'The Maisons'],
      双页对读: ['03', 'In Focus'],
    }[title]
    return (
      '<header class="chapter"><div><em>' +
      chapter[0] +
      '</em><h2>' +
      title +
      '</h2><i>' +
      chapter[1] +
      '</i></div>' +
      action +
      '</header>'
    )
  }
  function go(act, val, container) {
    let align = false
    switch (act) {
      case 'inspect':
        detail(book[val.slice(0, 3)], val[3])
        return
      case 'allcat':
        category(val)
        return
      case 'brand':
        s.id = val
        s.k = book[val].art
        s.by = 'cat'
        s.page = 0
        s.zoom = false
        align = true
        break
      case 'visit':
        s.id = val.slice(0, 3)
        s.k = val[3]
        s.page = 0
        s.zoom = false
        align = true
        break
      case 'by':
        s.by = val
        s.page = 0
        break
      case 'zoom':
        s.zoom = !s.zoom
        break
      case 'page':
        s.page = roll(s.page + Number(val), bounds.page)
        break
      case 'group':
        s.g = Number(val)
        s.ref = members()[0].id
        s.col = book[s.ref].art
        s.axis = 'row'
        reveal()
        break
      case 'sample':
        s.ref = val.slice(0, 3)
        s.col = val[3]
        reveal()
        break
      case 'axis':
        s.axis = val
        break
      case 'row':
        s.ref = val
        s.col = book[val].art
        s.axis = 'row'
        reveal()
        break
      case 'col': {
        const options = visibleRows()
          .filter((b) => b.items[val])
          .sort((a, b) => b.items[val][0] - a.items[val][0])
        s.ref = options[0].id
        s.col = val
        s.axis = 'column'
        reveal()
        break
      }
      case 'pg': {
        s.pg = roll(s.pg + Number(val), bounds.pg)
        const b = members()[8 * s.pg]
        s.ref = b.id
        s.col = b.art
        s.axis = 'row'
        reveal()
        align = true
        break
      }
      case 'pgc': {
        s.pgc = roll(s.pgc + Number(val), bounds.pgc)
        const slice = colsOf().slice(s.pgc * cols, (s.pgc + 1) * cols)
        const found = [book[s.ref], ...visibleRows()].find((b) => slice.some((k) => b.items[k]))
        s.ref = found.id
        s.col = slice.find((k) => found.items[k])
        reveal()
        break
      }
      case 'genre':
        s.cat = val
        ;[s.left, s.right] = presets[val]
        break
      case 'left':
      case 'right':
        s[act] = val
        break
      default:
        return
    }
    if (container === story) renderStory()
    else if (container === index) renderIndex()
    else renderDuo()
    if (align) scrollChapter(container)
    const sub =
      container === story
        ? s.id + s.k
        : container === index
          ? s.ref + s.col
          : s.cat + '/' + s.left + '/' + s.right
    setURL(container.id + '/' + sub, true)
  }
  function act(e) {
    const t = e.target.closest(e.type === 'click' ? 'button[data-go]' : 'select[data-pick]')
    if (!t) return
    const host = t.closest('.la'),
      what = t.dataset.go || t.dataset.pick,
      value = t.dataset.go ? t.dataset.value : t.value
    if (host === glass && what !== 'inspect') return
    go(what, value, host)
    if (!e.detail && !t.isConnected) {
      const back = [...host.querySelectorAll('button,select')].find((node) =>
        t.dataset.pick
          ? node.dataset.pick === what
          : node.dataset.go === what && node.dataset.value === value,
      )
      back?.focus({ preventScroll: true })
    }
  }
  root.addEventListener('click', act)
  root.addEventListener('change', act)
  function measure() {
    const width = root.clientWidth || innerWidth
    small = width <= 700
    cols = small
      ? Math.max(4, Math.min(10, Math.floor((width - 124) / 44)))
      : Math.max(6, Math.min(10, Math.floor((width * 0.46) / 44)))
  }
  measure()
  reveal()
  new ResizeObserver(() => {
    if (root.hidden) return
    const old = cols,
      compact = small
    measure()
    if (old !== cols || compact !== small) {
      if (compact !== small) s.page = 0
      reveal()
      renderAll()
    }
  }).observe(root)
  annual.mount(edition, (id) => photo(book[id.slice(0, 3)], id[3]), addHeart)
  let studioReady = false
  // Only request the photo, renderer and model when the crystal study is opened.
  function openStudio() {
    if (studioReady) return
    studioReady = true
    const links = [
      [
        '看切面',
        '509h',
        '巴卡拉　/　水晶器皿',
        'Dahlia · 大丽花',
        '杯壁的斜切面像交错的花瓣。切到实拍，还能看到杯底的年份和落在桌上的花影。',
      ],
      [
        '同品牌',
        '509j',
        '巴卡拉　/　珠宝',
        '红色心形水晶吊坠',
        '从杯壁到吊坠，巴卡拉把同一种材料用在了餐桌和首饰上。',
      ],
      [
        '同品类',
        '208h',
        '基诺里　/　开云集团',
        'Oriente Italiano',
        '同样是杯子，巴卡拉用切面折射光，基诺里用蓝色花枝衬托粉色的瓷面。',
      ],
      [
        '跨界合作',
        '108p',
        '梵诗柯香　/　路威酩轩集团',
        'Baccarat Rouge 540',
        '调香师 Francis Kurkdjian 为巴卡拉创立 250 周年调制了这款香水。后来，它成为梵诗柯香的常规作品。',
      ],
    ]
    glass.innerHTML =
      '<div class="la-frame"><div class="dark">' +
      '<div class="show"><div class="bio"><div class="eyebrow">Dahlia &nbsp; / &nbsp; 2026</div><h1>Baccarat</h1><h2>巴卡拉 · 大丽花水晶杯</h2><p class="bill">层叠的切面，在杯底开出一朵花。</p><div class="orient" aria-label="水晶杯视角"></div></div>' +
      '<div class="scene" data-photo><div class="shadow"></div><canvas aria-label="可转动的杯型与切面示意"></canvas><img class="original" alt="杯底年份与花瓣投影的俯视实拍" src="' +
      pic.top +
      '"><div class="guide" aria-live="polite">俯视实拍</div></div></div></div>' +
      '<div class="connections"><div class="selector"><i class="mark">Autour de l’objet</i><nav aria-label="单品关系"></nav></div><div class="exhibit" aria-live="polite"></div></div><div class="fine"><span>水晶器皿　 /　高 8.5 cm　口径 9.6 cm</span><i>Baccarat · 2026</i></div></div>'
    const zone = glass.querySelector('.scene'),
      canvas = zone.querySelector('canvas'),
      tip = zone.querySelector('.guide'),
      views = glass.querySelector('.orient')
    const clamp = (n, l, h) => Math.max(l, Math.min(h, n))
    let drawGlass = null,
      unavailable = false
    function topic() {
      if (!links[s.topic]) s.topic = 0
      const [, sku, line, model, desc] = links[s.topic],
        b = book[sku.slice(0, 3)]
      glass.querySelector('nav').innerHTML = links
        .map((a, i) => button('topic', i, a[0], '', press(s.topic === i)))
        .join('')
      glass.querySelector('.exhibit').innerHTML =
        button('inspect', sku, photo(b, sku[3]), 'still', aria('查看' + b.cn + ' · ' + model)) +
        '<div><div class="sub"><b>' +
        line +
        '</b></div><h3>' +
        model +
        '</h3><p>' +
        desc +
        '</p>' +
        jumpLinks(sku, 'exhibit') +
        '</div>'
    }
    function pose() {
      const showPhoto = s.scene === 2 || !drawGlass
      zone.toggleAttribute('data-photo', showPhoto)
      tip.textContent = showPhoto ? '俯视实拍' : '拖动旋转　·　3D 切面示意'
      views.innerHTML = unavailable
        ? '<span class="sub" style="color:#dededf">实拍赏析</span>'
        : ['侧看', '俯看', '实拍'].map((v, i) => button('scene', i, v, '', press(i === s.scene))).join('')
      if (!showPhoto && zone.clientWidth) drawGlass()
    }
    topic()
    pose()
    let dragging = null,
      frame = 0
    const limited = matchMedia('(prefers-reduced-motion:reduce)')
    function aim(which) {
      cancelAnimationFrame(frame)
      s.scene = which
      if (which === 2) {
        pose()
        return
      }
      const target = which === 0 ? 0.18 : 1.555,
        init = s.tilt,
        base = s.turn,
        t0 = performance.now()
      pose()
      function step(t) {
        const u = limited.matches ? 1 : clamp((t - t0) / 660, 0, 1),
          w = u * u * (3 - 2 * u)
        s.tilt = init + (target - init) * w
        s.turn = base + 0.46 * w
        drawGlass?.()
        if (u < 1) frame = requestAnimationFrame(step)
        else canvas.dataset.view = String(which)
      }
      step(t0)
    }
    glass.addEventListener('click', (e) => {
      const t = e.target.closest('button')
      if (!t || !['scene', 'topic'].includes(t.dataset.go)) return
      const i = Number(t.dataset.value)
      if (t.dataset.go === 'scene') aim(i)
      if (t.dataset.go === 'topic') {
        s.topic = i
        topic()
      }
      if (!e.detail)
        glass
          .querySelector('[data-go="' + t.dataset.go + '"][data-value="' + i + '"]')
          ?.focus({ preventScroll: true })
    })
    canvas.addEventListener('webglcontextlost', () => {
      unavailable = true
      drawGlass = null
      zone.dataset.photo = ''
      pose()
    })
    canvas.addEventListener('pointerdown', (e) => {
      cancelAnimationFrame(frame)
      canvas.setPointerCapture(e.pointerId)
      dragging = [e.clientX, e.clientY, s.turn, s.tilt]
    })
    canvas.addEventListener('pointermove', (e) => {
      if (!dragging) return
      s.turn = dragging[2] + (e.clientX - dragging[0]) * 0.012
      s.tilt = clamp(dragging[3] + (e.clientY - dragging[1]) * 0.009, 0.01, Math.PI / 2)
      const idx = s.tilt > 0.9 ? 1 : 0
      if (s.scene !== idx) {
        s.scene = idx
        pose()
      } else drawGlass?.()
    })
    canvas.addEventListener('lostpointercapture', () => {
      if (dragging) {
        dragging = null
      }
    })
    new ResizeObserver(() => {
      if (s.scene !== 2 && zone.clientWidth) drawGlass?.()
    }).observe(zone)

    /* Glass studio. The open tumbler is lathed in rings with staggered rows of bevels. */
    const vertexCode = [
      'uniform vec2 spin; uniform vec3 frameScale;',
      'varying vec3 P; varying vec3 N; varying float cut;varying float flatBase;',
      'vec3 rot(vec3 v){float a=spin.x,b=spin.y;float z=v.z*cos(a)-v.x*sin(a);return vec3(v.x*cos(a)+v.z*sin(a),v.y*cos(b)-z*sin(b),v.y*sin(b)+z*cos(b));}',
      'void main(){P=rot(position);N=rot(normal);cut=uv.x;flatBase=smoothstep(.83,.99,abs(normal.y));float q=1.-P.z*.128;gl_Position=vec4(P.xy*frameScale.xy+vec2(0.,frameScale.z*q),-P.z*.4,q);}',
    ].join(' ')
    const fragmentCode = [
      'varying vec3 P;varying vec3 N;varying float cut;varying float flatBase;',
      'vec3 room(vec3 d){',
      'float f=atan(d.x,d.z), altitude=d.y;',
      'vec3 sky=mix(vec3(.026,.07,.10),vec3(.69,.82,.89),smoothstep(-.94,1.,altitude));',
      'float band=abs(sin(f*2.0+.45+altitude*.4));',
      'float wall=smoothstep(.29,.32,band)*(1.-smoothstep(.68,.74,band));',
      'sky*=.2+.76*wall;sky+=vec3(.94,1.,1.08)*pow(max(0.,cos(f*3.+altitude*.31)),39.);',
      'sky+=vec3(1.15,1.04,.94)*smoothstep(.84,.86,band)*(1.-smoothstep(.965,.99,band))*smoothstep(-.91,-.45,altitude);',
      'sky+=vec3(1.1,1.1,1.1)*exp(-75.*abs(altitude-.22));',
      'sky+=vec3(.73,.92,1.)*pow(abs(altitude),14.);return sky;',
      '}',
      'void main(){vec3 V=normalize(vec3(0.,0.,7.82)-P),n=normalize(N);',
      'if(dot(n,V)<0.)n=-n;float grazing=pow(1.-max(dot(n,V),0.),2.7);',
      'vec3 R=reflect(-V,n); vec3 T=refract(-V,n,.64);',
      'vec3 refl=room(R);vec3 caustic=room(normalize(T*1.85+n*.77));',
      'float edge=smoothstep(.48,.95,grazing);',
      'vec3 cold=vec3(.49,.77,.88);',
      'vec3 col=vec3(.09,.18,.25)+refl*(.61+grazing)+caustic*(.17+.42*cut);',
      'col=mix(col,cold+.41*refl,edge*.68);',
      'float light=max(col.r,max(col.g,col.b));float glitter=smoothstep(.55,1.22,light);',
      'float alpha=clamp(.09+.55*grazing+.60*cut+glitter*.55,.1,.966);',
      'col=mix(col*.70,col,glitter);gl_FragColor=vec4(col,alpha*(1.-.71*flatBase));}',
    ].join(' ')
    function meshData() {
      const tau = Math.PI * 2,
        steps = 256,
        rings = [],
        pos = [],
        norm = [],
        attr = []
      function ring(t, r, cut) {
        const row = []
        for (let i = 0; i < steps; i++) {
          const a = (tau * i) / steps,
            j = a * 16
          function petal(origin, width, phase, depth) {
            const angular = Math.abs(Math.atan2(Math.sin(j + phase), Math.cos(j + phase))) / Math.PI
            const h = (t - origin) / width
            return Math.max(0, 1 - angular * 0.89 - h * h * 0.97) * depth
          }
          const bite = cut
            ? Math.max(
                petal(0.48, 0.265, 0, 0.098),
                petal(0.335, 0.286, Math.PI, 0.104),
                petal(0.099, 0.154, 0, 0.059),
              )
            : 0
          row.push([
            (r - bite) * Math.sin(a),
            1.77 * (t - 0.5),
            (r - bite) * Math.cos(a),
            bite > 0.0001 ? 0.76 : cut && t < 0.205 ? 0.58 : 0,
          ])
        }
        rings.push(row)
      }
      ring(0.001, 0.002, 0)
      ring(0.001, 0.59, 0)
      ring(0.004, 0.648, 0)
      ring(0.011, 0.674, 0)
      for (let y = 0; y <= 58; y++) {
        let t = 0.022 + y * 0.0167
        ring(t, 0.694 + 0.305 * t ** 1.58, 1)
      }
      ring(0.997, 1, 0)
      ring(1, 0.995, 0)
      ring(1, 0.98, 0)
      ring(0.997, 0.973, 0)
      for (let y = 0; y <= 26; y++) {
        let t = 0.993 - y * 0.028
        ring(t, 0.664 + 0.307 * t ** 1.63 - 0.057 * Math.max(0, (0.39 - t) / 0.125) ** 3, 0)
      }
      ring(0.25, 0.57, 0)
      ring(0.229, 0.495, 0)
      ring(0.219, 0.4, 0)
      ring(0.215, 0.001, 0)
      const diff = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
      function cross([x, y, z], [a, b, c]) {
        const n = [y * c - z * b, z * a - x * c, x * b - y * a],
          len = Math.hypot(...n) || 1
        return n.map((v) => v / len)
      }
      const faces = rings.map((r, k) =>
        r.map((v, j) =>
          cross(
            diff(r[(j + 1) % steps], r[roll(j - 1, steps)]),
            diff(rings[Math.min(k + 1, rings.length - 1)][j], rings[Math.max(0, k - 1)][j]),
          ),
        ),
      )
      function face(k, i, l, j, m, q) {
        const p = rings[k][i],
          a = rings[l][j],
          b = rings[m][q],
          n = cross(diff(a, p), diff(b, p))
        const cut = Math.max(p[3], a[3], b[3]),
          flat = cut ? 0.78 : 0
        for (const [r, t] of [
          [k, i],
          [l, j],
          [m, q],
        ]) {
          const v = rings[r][t],
            smooth = faces[r][t]
          pos.push(v[0], v[1], v[2])
          attr.push(cut, 0)
          for (let c = 0; c < 3; c++) norm.push(smooth[c] * (1 - flat) + n[c] * flat)
        }
      }
      for (let k = 0; k < rings.length - 1; k++)
        for (let i = 0; i < steps; i++) {
          const j = (i + 1) % steps
          face(k, i, k, j, k + 1, j)
          face(k, i, k + 1, j, k + 1, i)
        }
      return { position: new Float32Array(pos), normal: new Float32Array(norm), uv: new Float32Array(attr) }
    }
    function dimensions() {
      const w = zone.clientWidth,
        h = zone.clientHeight,
        ratio = Math.min(window.devicePixelRatio || 1, 2)
      const si = Math.sin(s.tilt),
        co = Math.cos(s.tilt)
      const ends = [
        [0.89, 1],
        [0.89, -1],
        [-0.89, 0.7],
        [-0.89, -0.7],
      ].map(([a, b]) => (a * co - b * si) / (1 - 0.128 * (a * si + b * co)))
      const low = Math.min(...ends),
        hi = Math.max(...ends),
        room = h < 310 ? 1.6 : 1.66
      const scale = Math.min((0.82 * w) / h, room / (hi - low)),
        offset = (h < 310 ? 0.087 : 0.059) - (scale * (hi + low)) / 2
      return [Math.round(w * ratio), Math.round(h * ratio), (scale * h) / w, scale, offset]
    }
    function threeScene(T, data) {
      const renderer = new T.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
      })
      const geometry = new T.BufferGeometry()
      for (const [key, values] of Object.entries(data))
        geometry.setAttribute(key, new T.BufferAttribute(values, key === 'uv' ? 2 : 3))
      const scene = new T.Scene(),
        camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.01, 10)
      camera.position.z = 3
      const uniforms = { spin: { value: new T.Vector2() }, frameScale: { value: new T.Vector3() } }
      const mat = new T.ShaderMaterial({
        vertexShader: vertexCode,
        fragmentShader: fragmentCode,
        uniforms,
        side: T.DoubleSide,
        transparent: true,
        depthWrite: false,
      })
      const cup = new T.Mesh(geometry, mat)
      cup.frustumCulled = false
      scene.add(cup)
      return () => {
        const [w, h, x, y, off] = dimensions()
        if (!w || !h) return
        if (canvas.width !== w || canvas.height !== h) renderer.setSize(w, h, false)
        uniforms.spin.value.set(s.turn, s.tilt)
        uniforms.frameScale.value.set(x, y, off)
        renderer.render(scene, camera)
      }
    }
    function nativeScene(data) {
      const gl =
        canvas.getContext('webgl2', { alpha: true, antialias: true }) ||
        canvas.getContext('webgl', { alpha: true, antialias: true })
      if (!gl) throw Error('No WebGL')
      const p = gl.createProgram()
      for (const [type, source] of [
        [gl.VERTEX_SHADER, 'attribute vec3 position;attribute vec3 normal;attribute vec2 uv;' + vertexCode],
        [gl.FRAGMENT_SHADER, fragmentCode],
      ]) {
        const sh = gl.createShader(type)
        gl.shaderSource(sh, 'precision highp float;' + source)
        gl.compileShader(sh)
        if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(sh))
        gl.attachShader(p, sh)
      }
      gl.linkProgram(p)
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error('Program')
      gl.useProgram(p)
      for (const [k, v] of Object.entries(data)) {
        const a = gl.getAttribLocation(p, k)
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
        gl.bufferData(gl.ARRAY_BUFFER, v, gl.STATIC_DRAW)
        gl.vertexAttribPointer(a, k === 'uv' ? 2 : 3, gl.FLOAT, false, 0, 0)
        gl.enableVertexAttribArray(a)
      }
      gl.enable(gl.BLEND)
      gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
      gl.enable(gl.CULL_FACE)
      return () => {
        const [w, h, x, y, off] = dimensions()
        if (!w || !h) return
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w
          canvas.height = h
        }
        gl.viewport(0, 0, w, h)
        gl.clearColor(0, 0, 0, 0)
        gl.clear(gl.COLOR_BUFFER_BIT)
        gl.uniform2f(gl.getUniformLocation(p, 'spin'), s.turn, s.tilt)
        gl.uniform3f(gl.getUniformLocation(p, 'frameScale'), x, y, off)
        for (const f of [gl.FRONT, gl.BACK]) {
          gl.cullFace(f)
          gl.drawArrays(gl.TRIANGLES, 0, data.position.length / 3)
        }
      }
    }
    ;(async () => {
      if (!window.WebGLRenderingContext) {
        unavailable = true
        canvas.dataset.engine = 'photo'
        pose()
        return
      }
      const data = meshData()
      try {
        const T = await import('./vendor/three-170.js')
        drawGlass = threeScene(T, data)
        canvas.dataset.engine = 'three'
      } catch {
        try {
          drawGlass = nativeScene(data)
          canvas.dataset.engine = 'webgl'
        } catch {
          unavailable = true
          canvas.dataset.engine = 'photo'
        }
      }
      pose()
    })()
  }
  const chapterLinks = Array.from(document.querySelectorAll('[data-chapter]'))
  const chapters = [edition, glass, story, index, duo]
  function markChapter(id) {
    for (const a of chapterLinks) {
      if (a.dataset.chapter === id) a.setAttribute('aria-current', 'location')
      else a.removeAttribute('aria-current')
    }
  }
  let scrollTick = false
  function updateChapter() {
    scrollTick = false
    if (root.hidden) return
    const y = document.querySelector('.mast').offsetHeight + Math.min(140, innerHeight * 0.2)
    markChapter((chapters.filter((v) => !v.hidden && v.getBoundingClientRect().top <= y).pop() || edition).id)
  }
  addEventListener(
    'scroll',
    () => {
      if (!scrollTick) {
        scrollTick = true
        requestAnimationFrame(updateChapter)
      }
    },
    { passive: true },
  )
  function scrollChapter(host) {
    const y = host.getBoundingClientRect().top + scrollY - document.querySelector('.mast').offsetHeight
    scrollTo({ top: Math.max(0, Math.round(y)), behavior: 'instant' })
    markChapter(host.id)
  }
  function setURL(path, replace = false) {
    const dest = path === 'exhibit' ? '' : '#' + path
    if (location.hash !== dest)
      history[replace ? 'replaceState' : 'pushState'](null, '', location.pathname + location.search + dest)
  }
  function showArchive(path) {
    root.hidden = true
    el('archive').hidden = false
    markChapter(null)
    document.body.dataset.view = 'archive'
    if (!routing) setURL(path)
  }
  let routing = false,
    initialized = false
  function navigate(path, fromHistory = false) {
    if (['flow', 'poster'].includes(path)) {
      path = 'index'
      fromHistory = true
      setURL('index', true)
    }
    if (!fromHistory) setURL(path)
    if (zoom.open) zoom.close()
    if (el('info').open) el('info').close()
    glass.hidden = path.split('/')[0] !== 'crystal'
    edition.hidden = !glass.hidden
    if (['book', 'saved'].includes(path) || Object.hasOwn(photos, path)) {
      routing = true
      try {
        showArchive(path)
        savedView = path === 'saved'
        slide(-current)
        setSearch(false)
        setTools(false)
        clearFilters()
        if (Object.hasOwn(photos, path)) openProduct()
      } finally {
        routing = false
      }
      return
    }
    root.hidden = false
    el('archive').hidden = true
    document.body.dataset.view = 'tour'
    savedView = false
    el('favorites').setAttribute('aria-pressed', 'false')
    el('book').setAttribute('aria-pressed', 'false')
    setSearch(false)
    setTools(false)
    syncLayout()
    const [chapter, sku, l, r] = path.split('/')
    if (!glass.hidden) openStudio()
    if (chapter === 'exhibit' || !chapter) annual.show(sku)
    const valid = Object.hasOwn(photos, sku)
    if (!initialized) {
      renderAll()
      initialized = true
    }
    if (chapter === 'story' && valid) {
      s.id = sku.slice(0, 3)
      s.k = sku[3]
      s.page = 0
      s.zoom = false
      s.by = 'cat'
      renderStory()
    }
    if (chapter === 'index' && valid) {
      s.ref = sku.slice(0, 3)
      s.col = sku[3]
      s.g = book[s.ref].g
      s.axis = 'row'
      reveal()
      renderIndex()
    }
    if (chapter === 'compare') {
      if (valid && presets[sku[3]]) {
        s.cat = sku[3]
        s.left = sku.slice(0, 3)
        const pair = presets[s.cat]
        s.right = pair[0] === s.left ? pair[1] : pair[0]
      } else if (Object.hasOwn(presets, sku) && l !== r && book[l]?.items?.[sku] && book[r]?.items?.[sku]) {
        s.cat = sku
        s.left = l
        s.right = r
      }
      renderDuo()
    }
    syncFav()
    const section = chapters.find((v) => v.id === chapter) || edition
    scrollChapter(section)
  }
  function syncLayout() {
    const prev = cols,
      wasSmall = small
    measure()
    reveal()
    if (initialized && (prev !== cols || wasSmall !== small)) {
      s.page = 0
      renderAll()
    }
  }
  window.navigate = navigate
  window.showArchive = showArchive
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]')
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
    e.preventDefault()
    navigate(a.hash.slice(1))
  })
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
  addEventListener('hashchange', () => navigate(location.hash.slice(1), true))
  navigate(location.hash.slice(1), true)
})(brands, groups)
