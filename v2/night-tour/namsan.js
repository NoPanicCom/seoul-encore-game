const points = [
  {x: 105, y: 329, label: {tr: 'Tepe girişi', ru: 'Вход на холм'}},
  {x: 246, y: 256, label: {tr: 'Fener terası', ru: 'Терраса фонарей'}},
  {x: 410, y: 301, label: {tr: 'Çam seyirliği', ru: 'Сосновая площадка'}},
  {x: 547, y: 251, label: {tr: 'Rüzgâr balkonu', ru: 'Балкон ветров'}},
  {x: 674, y: 170, label: {tr: 'Gözlemevi', ru: 'Обсерватория'}},
];
const paths = [[0, 1], [1, 2], [1, 3], [2, 3], [3, 4]];

const stars = {
  gold: {x: 185, y: 166, color: '#ffc977', symbol: '✦', tr: 'Kıvılcım', ru: 'Искра', shape: 'M0-10 2.5-2.5 10 0 2.5 2.5 0 10-2.5 2.5-10 0-2.5-2.5Z'},
  rose: {x: 102, y: 112, color: '#ffa7cb', symbol: '▲', tr: 'Üçgen', ru: 'Треугольник', shape: 'M0-9 9 7H-9Z'},
  teal: {x: 188, y: 72, color: '#88efdc', symbol: '◆', tr: 'Elmas', ru: 'Ромб', shape: 'M0-10 8 0 0 10-8 0Z'},
  violet: {x: 269, y: 112, color: '#c4a4ff', symbol: '✚', tr: 'Artı', ru: 'Плюс', shape: 'M-3-9h6v6h6v6H3v6h-6V3h-6v-6h6Z'},
  white: {x: 305, y: 70, color: '#fff2db', symbol: '○', tr: 'Halka', ru: 'Кольцо', shape: 'M-8 0a8 8 0 1 0 16 0 8 8 0 1 0-16 0Zm4 0a4 4 0 1 1 8 0 4 4 0 1 1-8 0Z'},
};
const sequence = ['gold', 'rose', 'teal', 'violet'];

const clues = {
  1: {tr: 'Uçurtmanın ipi kıvılcımda başlar. İkinci işaret üçgen.', ru: 'Хвост змея начинается у искры. Второй знак — треугольник.'},
  2: {tr: 'Elmas, üçgenin hemen ardından gelir.', ru: 'Ромб идёт сразу за треугольником.'},
  3: {tr: 'Artı uçurtmayı tamamlar. Halka bu desenin dışında kalır.', ru: 'Плюс завершает змея. Кольцо остаётся вне узора.'},
};

const text = {
  tr: {
    intro: 'Üç seyir noktasında gökyüzünü incele, gözlemevinde Sofia’nın uçurtmasını yıldızlardan çiz.',
    start: 'Fener terası, çam seyirliği ve rüzgâr balkonundaki üç ipucunu topla.',
    found: 'Bulunan ipuçları',
    observe: 'Gökyüzünü incele',
    visit: 'Buradan uçurtmanın bir parçası görünüyor.',
    missing: 'İpucu için uğraman gereken yerler',
    connect: 'İpuçlarını sırayla uygula. Uçurtma için dört yıldız seç.',
    selected: 'Bağlanan yıldızlar',
    undo: 'Son yıldızı çıkar',
    check: 'Uçurtmayı kontrol et',
    retry: 'Bu sıra ipuçlarına uymuyor. Son yıldızı çıkarıp sırayı düzeltebilir veya baştan çizebilirsin.',
    reset: 'Baştan çiz',
    done: 'Uçurtma gökyüzünde parlıyor. Namsan damganı kazandın!',
  },
  ru: {
    intro: 'Изучи небо на трёх площадках, а в обсерватории собери из звёзд воздушного змея Софии.',
    start: 'Найди три подсказки на террасе фонарей, у сосен и на балконе ветров.',
    found: 'Подсказок найдено',
    observe: 'Изучить небо',
    visit: 'Отсюда видна часть воздушного змея.',
    missing: 'Загляни сюда за подсказками',
    connect: 'Следуй подсказкам по порядку. Выбери четыре звезды для змея.',
    selected: 'Соединённые звёзды',
    undo: 'Убрать последнюю звезду',
    check: 'Проверить узор',
    retry: 'Порядок не совпадает с подсказками. Убери последнюю звезду или начни заново.',
    reset: 'Начать заново',
    done: 'Воздушный змей сияет в небе. Ты получила штамп Намсана!',
  },
};

function drawConstellation(selected, complete) {
  const coordinates = selected.map(id => stars[id]);
  const closed = complete ? [...coordinates, coordinates[0]] : coordinates;
  const line = closed.map(({x, y}) => `${x},${y}`).join(' ');
  const rings = coordinates.map(({x, y}) => `<circle cx="${x}" cy="${y}" r="14"/>`).join('');
  const tail = complete ? '<path d="M185 176c-9 11 8 12 3 21s-15 9-16 17m7-16 13 3m-17 4-9 3"/>' : '';
  return `<g stroke="#fff1d2" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <polyline points="${line}" opacity=".72"/>${rings}${tail}
  </g>`;
}

function createQuest() {
  const observed = new Set();
  const selected = [];
  let mismatch = false;
  let complete = false;

  function view(at, lang) {
    const copy = text[lang];
    if (complete) return {hint: copy.done, actions: [], complete, overlay: drawConstellation(selected, complete)};

    if (clues[at]) {
      const observedHere = observed.has(at);
      return {
        hint: observedHere
          ? `${clues[at][lang]} · ${copy.found} ${observed.size}/3`
          : copy.visit,
        actions: observedHere ? [] : [{id: 'observe', label: copy.observe}],
        complete,
      };
    }

    if (at !== 4) return {hint: copy.start, actions: [], complete};
    if (observed.size < 3) {
      const remaining = [1, 2, 3].filter(point => !observed.has(point));
      const destinations = remaining.map(point => points[point].label[lang]).join(', ');
      return {hint: `${copy.missing} · ${destinations}`, actions: [], complete};
    }

    const starList = selected.map(id => stars[id][lang]).join(' → ');
    const notebook = Object.values(clues).map(clue => clue[lang]).join(' ');
    const hint = [
      mismatch ? copy.retry : copy.connect,
      notebook,
      `${copy.selected} ${selected.length}/4${starList ? ` · ${starList}` : ''}`,
    ].join(' ');
    const actions = selected.length === 4
      ? [{id: 'check', label: copy.check}]
      : Object.entries(stars)
        .filter(([id]) => !selected.includes(id))
        .map(([id, star]) => ({id, label: `${star.symbol} ${star[lang]}`}));
    if (selected.length) actions.push({id: 'undo', label: copy.undo});
    if (selected.length > 1) actions.push({id: 'reset', label: copy.reset});
    return {hint, actions, complete, overlay: selected.length ? drawConstellation(selected, complete) : ''};
  }

  function act(at, actionId, lang) {
    if (!view(at, lang).actions.some(action => action.id === actionId)) return view(at, lang);

    mismatch = false;
    switch (actionId) {
      case 'observe':
        observed.add(at);
        break;
      case 'undo':
        selected.pop();
        break;
      case 'reset':
        selected.length = 0;
        break;
      case 'check':
        complete = sequence.every((id, index) => id === selected[index]);
        mismatch = !complete;
        break;
      default:
        selected.push(actionId);
    }
    return view(at, lang);
  }

  return {view, act};
}

const starChart = Object.values(stars).map(({x, y, color, shape}) => `
  <circle cx="${x}" cy="${y}" r="14" fill="${color}" opacity=".16"/>
  <path d="${shape}" transform="translate(${x} ${y})" fill="${color}" fill-rule="evenodd"/>
`).join('');

const art = `
  <defs>
    <linearGradient id="nt-namsan-sky" x2="0" y2="1">
      <stop stop-color="#161735"/>
      <stop offset=".62" stop-color="#343366"/>
      <stop offset="1" stop-color="#9b5670"/>
    </linearGradient>
    <linearGradient id="nt-namsan-hill" x2=".82" y2="1">
      <stop stop-color="#2e585d"/>
      <stop offset=".63" stop-color="#182e45"/>
      <stop offset="1" stop-color="#151b36"/>
    </linearGradient>
    <linearGradient id="nt-namsan-tower" x2="1" y2="0">
      <stop stop-color="#6f61a5"/>
      <stop offset=".5" stop-color="#dfbbd8"/>
      <stop offset="1" stop-color="#755881"/>
    </linearGradient>
    <radialGradient id="nt-namsan-moon">
      <stop stop-color="#ffe2c9" stop-opacity=".85"/>
      <stop offset="1" stop-color="#ffe2c9" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="nt-namsan-lamp">
      <stop stop-color="#ffce91" stop-opacity=".85"/>
      <stop offset="1" stop-color="#ffce91" stop-opacity="0"/>
    </radialGradient>
    <pattern id="nt-namsan-windows" width="32" height="22" patternUnits="userSpaceOnUse">
      <path d="M5 4h3m8 0h3m7 11h3M8 15h3" stroke="#f6af9d" stroke-width="2" opacity=".55"/>
    </pattern>
    <path id="nt-namsan-city-shape" d="M0 219h14v-18h11v18h13v-32h18v20h14v-14h14v39h9v-22h24v-17h11v34h9v-14h16v31h11v-24h22v-35h11v34h23v-50h20v42h15v-25h20v32h13v-10h15v23h16v-45h16v24h15v-34h17v44h18v-24h15v21h20v-30h12v17h14v-29h23v33h13v-13h16v33h22v-50h12v27h23v-21h27v19h20v-15h14v31h13v-22h10v-24h16v25h28v-22h26v29h20v-47h24v29h17v-26h19v33h25v-27h13v-12h25v59H0Z"/>
    <g id="nt-namsan-pine">
      <path d="M0 0h3v27H0z" fill="#624c67"/>
      <path d="M1 0-9 13h5l-10 11h30L6 13h5Z" fill="#25585a"/>
      <path d="M1 0 1 24h15L6 13h5Z" fill="#37706a"/>
    </g>
    <g id="nt-namsan-lantern">
      <circle cy="-11" r="20" fill="url(#nt-namsan-lamp)" opacity=".64"/>
      <path d="M0 0v-17h10" fill="none" stroke="#e0b0aa" stroke-width="2"/>
      <path d="M5-15h9l-2 7H7Z" fill="#ffdb9a"/>
      <path d="M5-15h9" stroke="#884f68" stroke-width="2"/>
    </g>
  </defs>
  <path d="M0 0h800v420H0Z" fill="url(#nt-namsan-sky)"/>
  <circle cx="545" cy="72" r="78" fill="url(#nt-namsan-moon)" opacity=".41"/>
  <path d="M571 52a27 27 0 1 1-39-5c-1 18 20 33 39 5Z" fill="#ffe1c1"/>
  <path d="M23 32h3m34 75h3m285-68h3m37 100h3m47-68h3m41 52h3m92-108h3m174 101h3m16-52h3M424 31h3m53 128h3m148-91h3" stroke="#ebe4fc" stroke-width="2" stroke-linecap="round" opacity=".8"/>
  <path d="M33 176c55-14 123-17 163-15m207-64c32-12 68-15 119-13m48 41c45-10 112-16 171-15m-354 73c53-13 110-14 187-14" fill="none" stroke="#d1a5d5" stroke-width="3" opacity=".19" stroke-linecap="round"/>
  <path d="M32 105h316m-158-69v154M65 143h250M67 77h250M110 57v109m154-109v109" stroke="#aaa5d7" opacity=".15" stroke-dasharray="2 6" fill="none"/>
  <rect x="66" y="54" width="254" height="132" rx="8" fill="#1e1e3d" fill-opacity=".72" stroke="#aca2dd" stroke-opacity=".31"/>
  <path d="M72 71V60h12m218 0h12v11m0 98v11h-12m-218 0H72v-11" stroke="#c3a9e3" stroke-opacity=".65" fill="none"/>
  ${starChart}
  <g opacity=".78"><use href="#nt-namsan-city-shape" fill="#53415d"/><use href="#nt-namsan-city-shape" fill="url(#nt-namsan-windows)"/></g>
  <path d="M0 265c61-40 118-54 180-52 82 3 127 43 198 47 122 8 151-58 242-65 61-5 116 5 180-20v245H0Z" fill="#365964"/>
  <path d="M0 317c87-12 146-89 216-93 99-5 132 72 201 43 34-14 65-48 109-61 36-11 60-10 91-25 34-17 74-43 103-45 30-2 68 19 80 25v259H0Z" fill="url(#nt-namsan-hill)"/>
  <path d="M0 375c46 0 87-9 136-46 60-47 118-47 158-29m-237 74c78-32 99-60 163-60 45 0 109 34 174 23 62-11 103-70 153-76m10 51c36-13 80-50 107-73 47-42 85-54 136-40M294 380c59 13 121-4 174-31s83-34 124-40" fill="none" stroke="#7ea8a8" stroke-opacity=".18"/>
  <path d="M105 329 246 256 410 301 547 251 674 170M246 256l301-5" fill="none" stroke="#a97788" stroke-width="21" stroke-linejoin="round" stroke-linecap="round" opacity=".44"/>
  <path d="M105 329 246 256 410 301 547 251 674 170M246 256l301-5" fill="none" stroke="#deb2a4" stroke-width="2" opacity=".48"/>
  <path d="M73 331v-36h64v36m-66-34 34-23 34 23m-57 7h46" fill="none" stroke="#d8aeae" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M199 258v-15h94v15m-87-16v-11m25 11v-11m25 11v-11m26 11v-11" fill="none" stroke="#c49da4" stroke-width="2"/>
  <use href="#nt-namsan-lantern" x="202" y="249"/>
  <use href="#nt-namsan-lantern" x="276" y="249"/>
  <use href="#nt-namsan-pine" x="375" y="274"/>
  <use href="#nt-namsan-pine" x="443" y="277"/>
  <use href="#nt-namsan-pine" x="457" y="288"/>
  <use href="#nt-namsan-pine" x="472" y="314" opacity=".72"/>
  <path d="M517 237h58m-49 0v-11m17 11v-11m18 11v-11m-39 1c18-5 36-5 54 0m-26 13 23 16m-60-17-10 14" fill="none" stroke="#bcaad4" stroke-width="2" stroke-linecap="round"/>
  <path d="M539 224v-14l12 4-12 4m28 6v-17l13 5-13 4" fill="none" stroke="#feb2b7" stroke-width="2" stroke-linejoin="round"/>
  <path d="M654 165h76l-13-15h-49Z" fill="#8f6c99" stroke="#eac3d8" stroke-width="2"/>
  <path d="M654 165h76v10h-76Z" fill="#483857"/>
  <path d="M677 151 686 69h12l8 82Z" fill="url(#nt-namsan-tower)"/>
  <path d="M692 23v43m0-31 6 3m-6 7-6 3" fill="none" stroke="#f3b1cc" stroke-width="3" stroke-linecap="round"/>
  <path d="M679 58h26l7 7-4 11h-32l-4-11Z" fill="#aa78a6" stroke="#e8a9c7" stroke-width="2"/>
  <path d="M676 67h32m-28 3h24m-20 23h18" stroke="#ffdbaa" stroke-width="2" stroke-linecap="round"/>
  <path d="M686 117h12m-13 9h14m-15 10h16" stroke="#eee0eb" stroke-width="2" opacity=".52"/>
  <use href="#nt-namsan-lantern" x="637" y="171"/>
  <use href="#nt-namsan-lantern" x="736" y="179"/>
  <g opacity=".86">
    <use href="#nt-namsan-pine" x="37" y="349" transform="scale(1.09 1)"/>
    <use href="#nt-namsan-pine" x="64" y="369"/>
    <use href="#nt-namsan-pine" x="167" y="350"/>
    <use href="#nt-namsan-pine" x="188" y="341"/>
    <use href="#nt-namsan-pine" x="232" y="375"/>
    <use href="#nt-namsan-pine" x="736" y="264"/>
    <use href="#nt-namsan-pine" x="752" y="285"/>
    <use href="#nt-namsan-pine" x="774" y="239"/>
    <use href="#nt-namsan-pine" x="761" y="355"/>
    <use href="#nt-namsan-pine" x="792" y="347"/>
  </g>
  <path d="M0 404c81-16 132-16 195-9 123 15 245 13 335-22 115-45 193-28 270-69v116H0Z" fill="#121832" opacity=".64"/>
`;

export default {
  id: 'namsan',
  name: {tr: 'Namsan Tepesi', ru: 'Холм Намсан'},
  intro: {tr: text.tr.intro, ru: text.ru.intro},
  color: '#c4a4ff',
  art,
  points,
  paths,
  createQuest,
};
