const points = [
  {x: 100, y: 319, label: {tr: 'Müşteri masası', ru: 'Столик гостя'}},
  {x: 230, y: 312, label: {tr: 'Pazar sokağı', ru: 'Рыночный проход'}},
  {x: 311, y: 157, label: {tr: 'Tava tezgâhı', ru: 'Жаровня'}},
  {x: 472, y: 290, label: {tr: 'Pirinç tezgâhı', ru: 'Рисовая лавка'}},
  {x: 596, y: 147, label: {tr: 'Sos tezgâhı', ru: 'Лавка соусов'}},
  {x: 706, y: 300, label: {tr: 'İçecek tezgâhı', ru: 'Лавка напитков'}},
];

const paths = [[0, 1], [1, 2], [1, 3], [2, 3], [2, 4], [3, 4], [3, 5], [4, 5]];

const stalls = new Map([
  [2, [
    {id: 'bindaetteok', label: {tr: 'Maş fasulyeli krep', ru: 'Блин из маша'}},
    {id: 'hotteok', label: {tr: 'Tarçınlı krep', ru: 'Блин с корицей'}},
  ]],
  [3, [
    {id: 'tteokbokki', label: {tr: 'Acılı pirinç keki', ru: 'Острые рисовые клёцки'}},
    {id: 'gimbap', label: {tr: 'Deniz yosunlu pirinç rulosu', ru: 'Рисовый рулет в водорослях'}},
  ]],
  [4, [
    {id: 'chili-dip', label: {tr: 'Acı biber sosu', ru: 'Соус чили'}},
    {id: 'soy-dip', label: {tr: 'Acısız soya sosu', ru: 'Мягкий соевый соус'}},
  ]],
  [5, [
    {id: 'barley-tea', label: {tr: 'Soğuk arpa çayı', ru: 'Холодный ячменный чай'}},
    {id: 'sikhye', label: {tr: 'Soğuk pirinç şerbeti', ru: 'Холодный сладкий рисовый напиток'}},
  ]],
]);

const order = new Map([
  [2, 'bindaetteok'],
  [3, 'gimbap'],
  [4, 'soy-dip'],
  [5, 'barley-tea'],
]);

const basketIcons = {
  bindaetteok: '<ellipse rx="11" ry="7" fill="#ecb96e"/><path d="M-5-2h1m0 4h1m4-6h1m1 4h1m3 2h1" stroke="#718267" stroke-linecap="round"/>',
  hotteok: '<ellipse rx="11" ry="7" fill="#e99f69"/><path d="M-6 2c-2-8 12-8 12-2 0 4-8 4-8 1 0-2 4-2 4-1" fill="none" stroke="#925040" stroke-width="1.5"/>',
  gimbap: '<circle r="9" fill="#528576"/><circle r="6.4" fill="#f3ddb5"/><path d="M-3.5-2.8h7v5.6h-7z" fill="#dc8d63"/><circle r="1.7" fill="#719577"/>',
  tteokbokki: '<path d="M-7 6 6-7m-2 13L9 1" stroke="#d97061" stroke-width="5" stroke-linecap="round"/><path d="M-8 6 7-8" stroke="#f49b72" stroke-linecap="round"/>',
  'soy-dip': '<ellipse cy="1" rx="10" ry="6" fill="#eed0a6"/><ellipse cy="0" rx="8" ry="4.3" fill="#995f55"/><path d="M-4-1h4" stroke="#fcb08d" stroke-linecap="round"/>',
  'chili-dip': '<ellipse cy="1" rx="10" ry="6" fill="#eed0a6"/><ellipse cy="0" rx="8" ry="4.3" fill="#e26362"/><path d="M-5 0Q0 3 4-2l1-2" fill="none" stroke="#fff1ba" stroke-linecap="round"/>',
  'barley-tea': '<path d="M-6-7H6L4.5 8h-9Z" fill="#e1a56b" stroke="#f6ddb5"/><path d="M-3-7v-4h3m0 9 2 2-2 2-2-2Z" fill="none" stroke="#f7e5cd" stroke-linejoin="round"/>',
  sikhye: '<path d="M-6-7H6L4.5 8h-9Z" fill="#f1d5a4" stroke="#fff0d3"/><path d="M-3-7v-4h3M-2 1h1m3 1h1m-2 3h1" stroke="#a87583" fill="none" stroke-linecap="round"/>',
};

function basketOverlay(basket, complete) {
  const slots = [...order.keys()].map((point, index) => {
    const icon = basketIcons[basket.get(point)];
    const x = 56 + 38 * index;
    return `
      <g transform="translate(${x} 23)">
        <circle r="15" fill="${icon ? '#54394b' : '#2c1f37'}" stroke="#e2a884" stroke-opacity="${icon ? '.7' : '.33'}"/>
        ${icon ?? '<circle r="2" fill="#caa49e" opacity=".65"/>'}
      </g>`;
  }).join('');
  const bag = complete
    ? '<path d="m13 23 5 5 10-12" fill="none" stroke="#ccedb3" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>'
    : '<path d="M11 18h17l2 14H9Z" fill="#b5756b"/><path d="M15 20v-3a4.5 4.5 0 0 1 9 0v3" fill="none" stroke="#ffdbb2" stroke-width="1.6"/>';
  return `
    <g transform="translate(294 348)">
      <rect x="1" y="3" width="211" height="45" rx="22.5" fill="#180f21" opacity=".85"/>
      <rect width="211" height="45" rx="22.5" fill="#38263e" stroke="${complete ? '#aaca92' : '#a66f6d'}"/>
      ${bag}
      ${slots}
    </g>`;
}

const copy = {
  tr: {
    start: 'Bir müşteri sipariş vermek için masada bekliyor.',
    startAway: 'Siparişi almak için önce müşteri masasına uğra.',
    take: 'Siparişi al',
    request: 'Sipariş: maş fasulyeli bir tava atıştırmalığı, yosuna sarılmış pirinç, acısız sos ve soğuk, şekersiz bir içecek.',
    selection: (count, total) => `Sepet: ${count}/${total}.`,
    carrying: (item) => `Buradan aldığın: ${item}.`,
    return: 'Sepet dolu. Teslim etmek için masaya dön.',
    deliver: 'Siparişi teslim et',
    wrong: (items) => `Müşteri şu tezgâhlardaki ürünleri değiştirmeni istiyor: ${items}.`,
    complete: 'Müşteri siparişi beğendi. Gwangjang Pazarı damgası senin!',
  },
  ru: {
    start: 'Гость ждёт за столиком и готов сделать заказ.',
    startAway: 'Сначала подойди к столику гостя и прими заказ.',
    take: 'Принять заказ',
    request: 'Заказ: закуска из маша с жаровни, рис в водорослях, неострый соус и холодный напиток без сахара.',
    selection: (count, total) => `В корзине: ${count}/${total}.`,
    carrying: (item) => `Ты взяла здесь: ${item}.`,
    return: 'Корзина полна. Возвращайся к столику с заказом.',
    deliver: 'Отнести заказ',
    wrong: (items) => `Гость просит заменить продукты из этих лавок: ${items}.`,
    complete: 'Гостю понравился заказ. Штамп рынка Кванчжан твой!',
  },
};

function createQuest() {
  const basket = new Map();
  let ordered = false;
  let complete = false;
  let replacements = [];

  function view(at, lang) {
    const text = copy[lang];
    if (complete) return {hint: text.complete, actions: [], complete, overlay: basketOverlay(basket, complete)};
    if (!ordered) {
      return {
        hint: at === 0 ? text.start : text.startAway,
        actions: at === 0 ? [{id: 'take-order', label: text.take}] : [],
        complete,
      };
    }

    const full = basket.size === order.size;
    const options = stalls.get(at) ?? [];
    const picked = options.find(({id}) => id === basket.get(at));
    const hints = [text.request, text.selection(basket.size, order.size)];
    if (picked) hints.push(text.carrying(picked.label[lang]));
    if (full && at !== 0 && !replacements.length) hints.push(text.return);
    if (replacements.length) {
      hints.push(text.wrong(replacements.map((point) => points[point].label[lang]).join(', ')));
    }
    const actions = options.map(({id, label}) => ({id, label: label[lang]}));
    if (at === 0 && full) actions.push({id: 'deliver', label: text.deliver});
    return {hint: hints.join(' '), actions, complete, overlay: basketOverlay(basket, complete)};
  }

  function act(at, actionId, lang) {
    const current = view(at, lang);
    if (!current.actions.some(({id}) => id === actionId)) return current;

    if (actionId === 'take-order') {
      ordered = true;
    } else if (actionId === 'deliver') {
      replacements = [...order].filter(([point, item]) => basket.get(point) !== item)
        .map(([point]) => point);
      complete = replacements.length === 0;
    } else {
      basket.set(at, actionId);
      replacements = replacements.filter((point) => point !== at || order.get(at) !== actionId);
    }
    return view(at, lang);
  }

  return {view, act};
}

function stall(x, y, canopy, trim, goods) {
  return `
    <g transform="translate(${x} ${y})">
      <ellipse cx="0" cy="28" rx="94" ry="68" fill="url(#gw-market-pool)"/>
      <path d="M-65 47-49 57h113l21-10-12-5H-68Z" fill="#140f20" opacity=".8"/>
      <path d="M-54-10v57m108-57v57" stroke="#573345" stroke-width="5"/>
      <rect x="-53" y="12" width="106" height="27" fill="#382536"/>
      <path d="M-53 12h106v8H-53z" fill="#a76b60"/>
      <path d="M-44 25v10m21-10v10m21-10v10m21-10v10m23-10v10"
        stroke="#6b4450" stroke-width="1.5"/>
      <path d="M-54-36h107L69-12H-68Z" fill="${canopy}"/>
      <path d="M-39-36h17l-5 24h-20Zm52 0h18l6 24H16Zm30 0h10L69-12H53Z" fill="${trim}"/>
      <path d="M-68-12h137v6q-9 10-17 1-9 9-17 0-9 9-17 0-9 9-17 0-9 9-17 0-9 9-17 0-9 9-17 0-9 9-18 0Z" fill="${trim}"/>
      <path d="M-64-12H65" stroke="#ffedc9" stroke-opacity=".56" stroke-width="1.4"/>
      <circle cx="-56" cy="-1" r="3" fill="#fff0b0"/>
      <circle cx="57" cy="-1" r="3" fill="#fff0b0"/>
      ${goods}
    </g>`;
}

const art = `
  <defs>
    <linearGradient id="gw-market-sky" x2="0" y2="1">
      <stop stop-color="#211633"/><stop offset="1" stop-color="#4c2947"/>
    </linearGradient>
    <linearGradient id="gw-market-floor" x2="0" y2="1">
      <stop stop-color="#633a50"/><stop offset="1" stop-color="#2a1b37"/>
    </linearGradient>
    <radialGradient id="gw-market-pool" cy=".35">
      <stop stop-color="#ed986f" stop-opacity=".42"/><stop offset="1" stop-color="#ed986f" stop-opacity="0"/>
    </radialGradient>
    <pattern id="gw-market-bricks" width="48" height="20" patternUnits="userSpaceOnUse" patternTransform="skewX(-19)">
      <path d="M0 0h48v10H0M24 10v10M0 0v10" fill="none" stroke="#f4b597" stroke-opacity=".13"/>
    </pattern>
    <g id="gw-market-lantern">
      <path d="M0-12v7m0 12v5" stroke="#e37b63" stroke-width="1.3"/>
      <path d="M-6-4Q0-8 6-4v7q-6 7-12 0Z" fill="#f8795b"/>
      <ellipse cy="0" rx="2.8" ry="5.6" fill="#ffd28c"/>
      <path d="M-4-5h8M-4 5h8" stroke="#ffe0a2" stroke-width="1.1"/>
    </g>
  </defs>
  <rect width="800" height="420" fill="url(#gw-market-sky)"/>
  <circle cx="104" cy="43" r="23" fill="#e99697" opacity=".14"/>
  <circle cx="104" cy="43" r="16" fill="#f3c7b1" opacity=".82"/>
  <path d="M0 110V70h45v24h13V56h29v59h45V86h33v13h18V54h51v39h49V79h33v32h32V59h34V39h10v20h19v49h38V84h38v10h31V67h60v43h54V81h57v22h19V60h33v12h59v35h64v78H0Z" fill="#22182f"/>
  <path d="M26 93v4m48-32v8m70 24v4m62-35v4m152 6v8m15-8v8m194-7v6m18-6v6m70 10v7m71-19v6"
    stroke="#e39f82" stroke-opacity=".49" stroke-width="4" stroke-linecap="round"/>
  <path d="M0 174Q159 158 271 109Q409 123 539 109Q662 126 800 164V420H0Z" fill="url(#gw-market-floor)"/>
  <path d="M0 174Q159 158 271 109Q409 123 539 109Q662 126 800 164V420H0Z" fill="url(#gw-market-bricks)"/>
  <path d="M0 386Q172 346 236 279T331 146M238 283Q381 246 467 263T800 344M471 263Q539 213 607 139" fill="none" stroke="#a47176" stroke-opacity=".24" stroke-width="37"/>
  <path d="M0 385Q172 345 236 279M360 262q71-13 110 0M720 329l80 15" fill="none" stroke="#f9b9a2" stroke-opacity=".25" stroke-width="1.5"/>
  <g fill="#302036" stroke="#704459" stroke-width="2">
    <path d="M0 0h800v13l-58 11H604l-30-10H438l-47 10H273L232 13H143l-50 13H0Z"/>
    <path d="M0 113h93l31 33-37 16H0ZM669 114h131v54h-88l-55-39Z"/>
    <path d="M0 420v-19l58-19h124l23 13h147l50 18h107l32-16h186l45-17 28 4v36Z"/>
  </g>
  <g fill="none" stroke="#ab726f" stroke-opacity=".44">
    <path d="M12 122h76l20 23m571-23h107m-704 272h101l23 13m340 1h171"/>
    <path d="M0 52Q195 108 398 42Q584 97 800 42" stroke="#1b142c" stroke-width="2"/>
    <path d="M195 181q62-14 123-28m58 176q98-23 169 4m95 27 94 18" />
  </g>
  <g>
    <use href="#gw-market-lantern" x="48" y="69"/><use href="#gw-market-lantern" x="143" y="83"/>
    <use href="#gw-market-lantern" x="228" y="82"/><use href="#gw-market-lantern" x="349" y="62"/>
    <use href="#gw-market-lantern" x="431" y="62"/><use href="#gw-market-lantern" x="511" y="76"/>
    <use href="#gw-market-lantern" x="642" y="77"/><use href="#gw-market-lantern" x="761" y="62"/>
  </g>
  <g transform="translate(95 244)">
    <ellipse cx="0" cy="15" rx="94" ry="76" fill="url(#gw-market-pool)"/>
    <path d="M-37 20v33m70-33v33" stroke="#58384b" stroke-width="5"/>
    <ellipse cy="22" rx="48" ry="21" fill="#9a635d"/>
    <ellipse cy="18" rx="48" ry="17" fill="#c3876c" stroke="#e4a77b" stroke-width="2"/>
    <path d="m-5 7 28-4 9 10-28 4z" fill="#f3dbb3"/>
    <path d="m4 8 13-2m-11 5 17-2" stroke="#c59079" stroke-width="1"/>
    <ellipse cx="-21" cy="18" rx="12" ry="5" fill="#f8d7aa"/>
    <path d="M-27 4h12l-2 14h-8Z" fill="#a64b51" stroke="#ef9a6d"/>
    <path d="M56-10h23v18H56zm-123 38h21v16h-21z" fill="#a9656f"/>
    <path d="M59 8v9m18-9v9m-141 27v8m15-8v8" stroke="#452b41" stroke-width="3"/>
  </g>
  ${stall(311, 100, '#d76c65', '#edaa75', `
      <ellipse cx="-19" cy="10" rx="24" ry="8" fill="#30242e" stroke="#5b4449" stroke-width="2"/>
      <ellipse cx="-25" cy="8" rx="9" ry="4.3" fill="#e6ab61"/>
      <ellipse cx="-9" cy="10" rx="8" ry="4" fill="#f2bc71"/>
      <path d="M5 10 21 5" stroke="#453341" stroke-width="3"/>
      <path d="M-25 1q-5-5 1-9m14 8q-5-5 1-9" fill="none" stroke="#ffedcc" stroke-opacity=".65"/>
    `)}
  ${stall(472, 231, '#4e8980', '#93ac8a', `
      <ellipse cy="10" rx="31" ry="6.5" fill="#e1a77b"/>
      <g fill="#35756d" stroke="#bce0a7" stroke-width="1.2">
        <ellipse cx="-16" cy="8" rx="7" ry="4.6"/><ellipse cx="-1" cy="9" rx="7" ry="4.6"/><ellipse cx="15" cy="10" rx="7" ry="4.6"/>
      </g>
      <path d="M-17 8h2m13 1h2m14 1h2" stroke="#f5ba88" stroke-width="2"/>
    `)}
  ${stall(596, 90, '#af5b71', '#d999a1', `
      <path d="M-27 10v-8l3-3v-4h5v4l3 3v8Zm15 2V3l3-3v-5h5v5l3 3v9Zm16 1V5l3-3v-4h5v4l3 3v8Z" fill="#d9756d" stroke="#f9c894" stroke-width="1"/>
      <ellipse cx="26" cy="11" rx="10" ry="4" fill="#7f493b" stroke="#e9b888"/>
    `)}
  ${stall(706, 240, '#80649c', '#bf93ba', `
      <path d="M-28 0h16l-2 14h-12Zm22-3h15L7 12H-4Zm21 3h16l-2 14H17Z" fill="#d99466" stroke="#ffd8a4" stroke-width="1.2"/>
      <path d="M-21 1v-5l4-3M1-1v-6l4-3M23 2v-6l4-3" fill="none" stroke="#f4d0c0" stroke-width="1.4"/>
    `)}
  <g fill="#3b283e" stroke="#825563" stroke-width="1.5">
    <path d="M156 167h47l-7 32h-35zm207 206h58l-7 19h-44zm263-29h35l-5 22h-25zm127-138h38l-8 24h-24z"/>
  </g>
  <g fill="#79917f">
    <path d="M179 175q-17-2-26-15 17-1 26 15 0-15 14-24 0 16-14 24 12-6 23-5-10 10-23 5Z"/>
    <path d="M644 350q-11-3-16-13 12 0 16 13 0-11 10-17 0 12-10 17 10-3 15-3-5 7-15 3Z"/>
  </g>
  <g fill="#edb18a" opacity=".58">
    <circle cx="217" cy="219" r="2"/><circle cx="251" cy="364" r="2"/><circle cx="334" cy="327" r="2.3"/>
    <circle cx="532" cy="294" r="2"/><circle cx="569" cy="369" r="1.9"/><circle cx="725" cy="375" r="2"/>
    <circle cx="752" cy="181" r="2.2"/><circle cx="55" cy="194" r="2"/>
  </g>`;

export default {
  id: 'market',
  name: {tr: 'Gwangjang Pazarı', ru: 'Рынок Кванчжан'},
  intro: {
    tr: 'Müşterinin siparişini dinle, dört tezgâhtan alışveriş yap ve sepeti masaya götür.',
    ru: 'Прими заказ гостя, выбери продукты в четырёх лавках и отнеси корзину к столику.',
  },
  color: '#ffc183',
  art,
  points,
  paths,
  createQuest,
};
