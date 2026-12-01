const points = [
  {x: 112, y: 334, label: {tr: 'Festival panosu', ru: 'Щит фестиваля'}},
  {x: 242, y: 275, label: {tr: 'Batı iskelesi', ru: 'Западный причал'}},
  {x: 391, y: 314, label: {tr: 'Orta iskele', ru: 'Средний причал'}},
  {x: 548, y: 248, label: {tr: 'Köprü iskelesi', ru: 'Причал у моста'}},
  {x: 692, y: 303, label: {tr: 'Seyir terası', ru: 'Смотровая площадка'}},
];

const colors = [
  {id: 'pink', light: '#ff91ba', label: {tr: 'Pembe', ru: 'Розовый'}},
  {id: 'violet', light: '#cc9bff', label: {tr: 'Mor', ru: 'Фиолетовый'}},
  {id: 'blue', light: '#8de8ff', label: {tr: 'Mavi', ru: 'Синий'}},
];
const solution = ['pink', 'violet', 'blue'];
const lanterns = [[222, 243], [372, 275], [529, 221]];
const bridge = `
  <path d="M437 189c88 1 129-9 180-20s95-14 183-12" fill="none" stroke="#fdd293" stroke-opacity=".27" stroke-width="9"/>
  <path d="M444 194c36 0 73 0 102-7s55-10 77-14 59-10 81-11 62-2 89-1" fill="none" stroke="#fff4be" stroke-width="4" stroke-dasharray="2 12" stroke-linecap="round"/>
  <path d="M448 210h28m-21 7h17m4 8h20m-43 8h23m40-20h19m51-7h38m-31 13h46m-55 12h24" stroke="#ff91ba" stroke-opacity=".54" stroke-width="2" stroke-linecap="round"/>
  <path d="M602 190h31m20 6h32m-66 10h19m27 6h32m-62 15h40m-28 9h20" stroke="#cc9bff" stroke-opacity=".65" stroke-width="2" stroke-linecap="round"/>
  <path d="M702 175h35m-34 9h21m18 13h32m-50 13h47m-44 13h16m6 11h29m-65 11h22" stroke="#8de8ff" stroke-opacity=".56" stroke-width="2" stroke-linecap="round"/>
`;

const clue = {
  tr: 'Köprüye en yakın fener su gibi mavi. Gün batımının pembesi, gökyüzünün morundan daha batıda.',
  ru: 'Ближайший к мосту фонарь синий, как река. Розовый фонарь заката стоит западнее фиолетового.',
};

const copy = {
  tr: {
    board: 'Festival panosunda üç fener için bir not var.',
    read: 'Festival notunu oku',
    station: 'Bu iskelenin feneri için bir renk seç.',
    selected: 'Seçili renk',
    needClue: 'Önce festival panosundaki notu oku.',
    needLights: 'Her iskeleye uğrayıp bir renk seç. Ardından bu terasa dön.',
    ready: 'Üç fener de hazır. Seyir terasındaki düğmeyle köprüyü yakmayı dene.',
    submit: 'Köprüyü yak',
    feedback: (count) => `Doğru renkteki fener sayısı ${count}/3. İskeleden renkleri değiştirebilirsin.`,
    complete: 'Üç fener aynı anda yandı. Renkleri nehrin üzerinde dans ediyor!',
  },
  ru: {
    board: 'На щите фестиваля есть записка о трёх фонарях.',
    read: 'Прочитать записку',
    station: 'Выбери цвет фонаря на этом причале.',
    selected: 'Выбранный цвет',
    needClue: 'Сначала прочитай записку на щите фестиваля.',
    needLights: 'Выбери цвет на каждом причале и возвращайся на смотровую площадку.',
    ready: 'Все три фонаря готовы. Нажми кнопку на площадке, чтобы зажечь мост.',
    submit: 'Зажечь мост',
    feedback: (count) => `Верных цветов ${count}/3. Вернись на причалы, чтобы поменять цвета.`,
    complete: 'Все три фонаря зажглись. Их цвета танцуют на воде!',
  },
};

function drawLights(selections, complete) {
  const lights = selections.map((selected, index) => {
    const color = colors.find(({id}) => id === selected);
    if (!color) return '';
    const [x, y] = lanterns[index];
    return `
      <g transform="translate(${x} ${y})" fill="${color.light}">
        <circle r="19" opacity=".17"/><circle r="11" opacity=".31"/><circle r="6"/>
        <circle r="2" fill="#fff5ed"/>
      </g>
    `;
  }).join('');
  return complete ? bridge + lights : lights;
}

function createQuest() {
  let hasRead = false;
  let complete = false;
  let correctCount = null;
  const selections = new Array(solution.length).fill(null);

  function result(hint, actions = []) {
    return {hint, actions, complete, overlay: drawLights(selections, complete)};
  }

  function view(at, lang) {
    const words = copy[lang];
    if (complete) return result(words.complete);
    if (!Number.isInteger(at) || at < 0 || at >= points.length) return result('');
    if (at === 0) {
      return result(hasRead ? clue[lang] : words.board, hasRead ? [] : [{id: 'read-board', label: words.read}]);
    }

    if (!hasRead) return result(words.needClue);
    if (at === points.length - 1) {
      const ready = selections.every(Boolean);
      const hint = correctCount === null ? (ready ? words.ready : words.needLights) : words.feedback(correctCount);
      return result(hint, ready ? [{id: 'light-bridge', label: words.submit}] : []);
    }

    const selected = colors.find(({id}) => id === selections[at - 1]);
    const hint = selected ? `${words.selected} · ${selected.label[lang]}. ${clue[lang]}` : `${words.station} ${clue[lang]}`;
    return result(hint, colors.map(({id, label}) => ({id, label: label[lang]})));
  }

  function act(at, actionId, lang) {
    if (!view(at, lang).actions.some(({id}) => id === actionId)) return view(at, lang);
    if (actionId === 'read-board') {
      hasRead = true;
    } else if (actionId === 'light-bridge') {
      correctCount = selections.filter((color, index) => color === solution[index]).length;
      complete = correctCount === solution.length;
    } else {
      selections[at - 1] = actionId;
      correctCount = null;
    }
    return view(at, lang);
  }

  return {view, act};
}

const art = `
  <defs>
    <linearGradient id="han-sky" x2="0" y2="1">
      <stop stop-color="#161735"/><stop offset="1" stop-color="#714472"/>
    </linearGradient>
    <linearGradient id="han-wave" x2="0" y2="1">
      <stop stop-color="#172a51"/><stop offset=".55" stop-color="#252c65"/><stop offset="1" stop-color="#49376d"/>
    </linearGradient>
    <linearGradient id="han-land" x2="0" y2="1">
      <stop stop-color="#35304d"/><stop offset="1" stop-color="#191a34"/>
    </linearGradient>
    <linearGradient id="han-beam" x2="0" y2="1">
      <stop stop-color="#ffce96" stop-opacity=".64"/><stop offset="1" stop-color="#ffce96" stop-opacity="0"/>
    </linearGradient>
    <pattern id="han-planks" width="12" height="12" patternUnits="userSpaceOnUse">
      <rect width="12" height="12" fill="#604864"/>
      <path d="M0 0v12 M5 4h3 M7 9h3" stroke="#291d3a" stroke-opacity=".44"/>
    </pattern>
    <g id="han-tree">
      <path d="M0 4v25" stroke="#807192" stroke-width="2"/>
      <path d="M0 0c-13 0-19 7-20 14 2 6 8 8 15 7 11 3 21-1 22-7C18 6 11 1 0 0Z" fill="#34415b"/>
      <path d="M-19 14C-9 12-7 6 0 4c7 0 13 3 18 10" fill="none" stroke="#755484" stroke-opacity=".8"/>
    </g>
    <g id="han-lamp">
      <path d="M0 0v21M-3 21h6" fill="none" stroke="#574360" stroke-width="2"/>
      <circle r="8" fill="#fcb693" fill-opacity=".12"/>
      <rect x="-2.5" y="-3" width="5" height="6" rx="1" fill="#ffe1ae"/>
    </g>
  </defs>
  <rect width="800" height="420" fill="url(#han-sky)"/>
  <circle cx="163" cy="68" r="37" fill="#e58aba" opacity=".15"/>
  <circle cx="163" cy="68" r="24" fill="#fbb1c4"/>
  <path d="M138 70h51m-44 12h36m-26 8h13" stroke="#d670a7" stroke-width="2" opacity=".55"/>
  <path d="M44 60h2m32-31h2m126 20h2m50 35h2m46-53h2m91 24h2m25-32h2m47 75h2m81-57h2m67 46h2m40-58h2m59 37h2m48-22h2" stroke="#ffe0db" stroke-linecap="round" opacity=".74"/>
  <path d="M0 129 84 99l41 19 63-21 77 17 58-19 47 21 41-13 66 8 45-18 83 21 73-25 122 39v87H0Z" fill="#41345b"/>
  <path d="M0 135h23v-15h25v-18h11v18h27v11h16v-23h22v18h17V94h23v30h14v-14h26v14h25v-18h27v28h22v-18h38v5h12v-25h20v42h22v-21h17v-34h24v40h21v-13h26v13h19v-15h23v18h18v-29h29v32h29v-13h19v10h21v-28h14v32h17v-19h24v12h17v-18h29v30h18v-14h18v12h29v-16h23v20h19v-13h19v27H0Z" fill="#211e3d"/>
  <path d="M30 127h10m28 0h9m32-11h7m30-13h12m-12 8h12m27 6h13m40-4h13m39 10h13m28-20h9m48-11h11m-11 9h11m-11 9h11m36 7h15m50-12h11m44 19h11m25-16h5m29 10h11m45 4h13m41 8h13m42-10h8" stroke="#ffba90" stroke-dasharray="2 3" stroke-width="2" opacity=".78"/>
  <path d="M0 150c125-9 190-4 278-7s145 18 248 11 201-19 274-11v277H0Z" fill="url(#han-wave)"/>
  <path d="M0 157q130-11 250-5t250 5 300-5" fill="none" stroke="#9e70a0" stroke-opacity=".52" stroke-width="2"/>
  <path d="M25 181h77m13 8h29m34-15h57m32-5h32m36 24h85m-403 36h93m28-10h66m94 16h65m40-23h95m-185 54h78m286-45h72m-34 59h60m-54 32h50m-364 63h64m31-221h45m-368 66h28m25 59h68m-21 30h32" fill="none" stroke="#a783c8" stroke-opacity=".3" stroke-width="2" stroke-linecap="round"/>
  <path d="M111 160h65l-10 7h-45z M133 174h22l-5 4h-13z M476 209h28l-3 14h-21z M738 204h24l10 35h-42z" fill="#efa3bd" opacity=".16"/>
  <path d="M437 189c88 1 129-9 180-20s95-14 183-12v9c-89-3-130 1-183 12s-99 21-180 20Z" fill="#3c2954"/>
  <path d="M437 189c88 1 129-9 180-20s95-14 183-12" fill="none" stroke="#ffc98d" stroke-width="2"/>
  <path d="M490 198v23h11v-24m242-37v57h10v-56" fill="none" stroke="#3b2d58" stroke-width="5"/>
  <path d="M529 185v-50h7v49m174-21v-45h7v44" fill="#815394" stroke="#bc83a8" stroke-width="2"/>
  <path d="M532 134Q617 205 713 117M461 189l71-55m181-17 68 39" fill="none" stroke="#ecadbc" stroke-opacity=".75" stroke-width="1.5"/>
  <path d="M549 147v37m19-27v24m19-16v13m19-10v7m19-6v2m19-6v3m19-10v7m19-19v18m18-27v25" fill="none" stroke="#ecadbc" stroke-opacity=".52"/>
  <path d="M444 194c36 0 73 0 102-7s55-10 77-14 59-10 81-11 62-2 89-1" fill="none" stroke="#ffda9d" stroke-width="3" stroke-dasharray="2 15" stroke-linecap="round"/>
  <path d="M492 198h17l19 58h-46zm67-9h19l19 67h-54zm70-14h18l19 81h-58zm68-11h18l42 104h-89z" fill="url(#han-beam)" opacity=".37"/>
  <path d="M216 205h68l-13 9h-41Z" fill="#221d41" stroke="#b37eaa"/>
  <path d="M224 204h51v3h-51zM235 197h28l6 7h-40z" fill="#c5869e"/>
  <path d="M236 198h10v5h-10zm15 0h10v5h-10z" fill="#ffe0a2"/>
  <path d="M212 224h81m-62 7h40" stroke="#c892c0" stroke-opacity=".38" stroke-width="2" stroke-linecap="round"/>
  <path d="M0 321c56-18 103-24 150-10 85-35 126 22 230 19 116-1 175-34 216-34 66 0 111-8 204-5v129H0Z" fill="url(#han-land)"/>
  <path d="M0 321c56-18 103-24 150-10 85-35 126 22 230 19 116-1 175-34 216-34 66 0 111-8 204-5" fill="none" stroke="#bf809c" stroke-opacity=".53" stroke-width="3"/>
  <path d="M112 334 242 275 391 314 548 248 692 303" fill="none" stroke="#251d3a" stroke-width="25" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M112 331 242 272 391 311 548 245 692 300" fill="none" stroke="#bc867c" stroke-width="21" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M112 331 242 272 391 311 548 245 692 300" fill="none" stroke="url(#han-planks)" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="m183 288 1-47 20-9h62v55m93 15 1-53 40-11 24 11v54m98-50v-38l26-10 28 10v56" fill="none" stroke="#241c35" stroke-width="2"/>
  <path d="M206 271v-27l14-10h44l13 13v24l-15 17h-42zm148 44v-33l17-14h44l16 16v29l-16 17h-45zm164-68v-26l17-13h33l17 14v27l-17 15h-33zm133 57v-33l17-14h51l18 15v31l-18 17h-50z" fill="url(#han-planks)" stroke="#d1a499" stroke-width="2"/>
  <path d="M31 358c64-13 112 4 196 0s132-18 188-8 140 17 211-4 121-16 174-14" fill="none" stroke="#795873" stroke-opacity=".5" stroke-width="6"/>
  <path d="M30 378c64-13 117 2 190 6s141-20 196-9 142 30 213 8 122-19 171-15" fill="none" stroke="#27243c" stroke-width="14"/>
  <path d="M70 327v-39m31 28v-28m-34-1h36v25H67z" fill="#48334d" stroke="#dd9a86" stroke-width="2"/>
  <path d="M73 292h24v14H73z" fill="#a46872"/>
  <path d="M78 297h14m-14 4h14" stroke="#ffe4b2" stroke-width="1" stroke-dasharray="3 2"/>
  <use href="#han-lamp" x="222" y="243"/><use href="#han-lamp" x="372" y="275"/>
  <use href="#han-lamp" x="529" y="221"/><use href="#han-lamp" x="666" y="272"/>
  <path d="M715 277h11v15h-11zm-8 16h24v5h-24z" fill="#ad777c" stroke="#433149"/>
  <path d="M714 276h13" stroke="#ffd19e" stroke-width="2"/>
  <use href="#han-tree" x="39" y="311"/><use href="#han-tree" x="32" y="368"/>
  <use href="#han-tree" x="149" y="354"/><use href="#han-tree" x="210" y="366"/>
  <use href="#han-tree" x="289" y="352"/><use href="#han-tree" x="481" y="363"/>
  <use href="#han-tree" x="578" y="341"/><use href="#han-tree" x="607" y="357"/>
  <use href="#han-tree" x="707" y="348"/><use href="#han-tree" x="779" y="312"/>
  <path d="M262 391h23m27-28h17m97 2h13m96-33h14m207 54h15" stroke="#da8eaf" stroke-opacity=".45" stroke-width="2" stroke-linecap="round" stroke-dasharray="1 5"/>
`;

export default {
  id: 'han',
  name: {tr: 'Han Nehri', ru: 'Река Хан'},
  intro: {
    tr: 'İskeleleri dolaş ve festival köprüsünün üç fenerini yak.',
    ru: 'Обойди причалы и зажги три фонаря на фестивальном мосту.',
  },
  color: '#f5aec6',
  art,
  points,
  paths: [[0, 1], [1, 2], [2, 3], [3, 4]],
  createQuest,
};
