const entry = document.getElementById('game-entry');
const game = document.getElementById('game');
const header = game.querySelector('.game-header');
const startup = document.getElementById('startup');
const failure = document.getElementById('failure');
const retry = document.getElementById('retry-load');
const tourDialog = document.getElementById('night-tour');
const assetTimeout = 20000;

const copy = {
  ru: {
    tourLoading: 'Ночной тур по Сеулу',
    tourDescription: 'Открываем карту тура…',
    tourError: 'Ночной тур не загрузился',
    gameLoading: 'Сеул зажигает огни',
    gameDescription: 'Готовим улицу и репетиционный зал…',
    gameError: 'Сцена не загрузилась',
    loadDetail: 'Проверь подключение и попробуй снова.',
    retry: 'Загрузить снова',
    back: 'Вернуться в основную игру',
  },
  tr: {
    tourLoading: 'Seul Gece Turu',
    tourDescription: 'Tur haritası açılıyor…',
    tourError: 'Gece turu yüklenemedi',
    gameLoading: 'Seul ışıklarını yakıyor',
    gameDescription: 'Sokak ve prova salonu hazırlanıyor…',
    gameError: 'Sahne yüklenemedi',
    loadDetail: 'Bağlantını kontrol et ve yeniden dene.',
    retry: 'Yeniden yükle',
    back: 'Ana oyuna dön',
  },
};

function storedLanguage() {
  try {
    return localStorage.getItem('encore1.lang') === 'tr' ? 'tr' : 'ru';
  } catch {
    return 'ru';
  }
}

const language = storedLanguage();
const words = copy[language];
let atlasPromise;
let tourAttempt = 0;

function source(key) {
  return new URL(entry.dataset[key], document.baseURI);
}

async function beforeTimeout(operation, description) {
  let timer;
  const deadline = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(`Seoul Encore timed out loading ${description}.`)), assetTimeout);
  });
  try {
    return await Promise.race([operation, deadline]);
  } finally {
    clearTimeout(timer);
  }
}

async function loadScript(url) {
  const script = document.createElement('script');
  script.src = url.href;
  const downloaded = new Promise((resolve, reject) => {
    script.onload = resolve;
    script.onerror = () => reject(new Error(`Seoul Encore could not load ${url.pathname}.`));
    document.head.append(script);
  });
  try {
    await beforeTimeout(downloaded, url.pathname);
  } catch (error) {
    script.remove();
    throw error;
  } finally {
    script.onload = null;
    script.onerror = null;
  }
}

function getAtlas() {
  if (!atlasPromise) {
    const url = source('tourModule');
    if (tourAttempt > 0) url.searchParams.set('retry', String(tourAttempt));
    atlasPromise = beforeTimeout(import(url.href), url.pathname)
      .then(({createNightTour}) => createNightTour(tourDialog))
      .catch(error => {
        tourAttempt++;
        atlasPromise = undefined;
        throw error;
      });
  }
  return atlasPromise;
}

async function openTour(languageIfStillOpen) {
  const atlas = await getAtlas();
  const currentLanguage = languageIfStillOpen();
  if (currentLanguage) atlas.open(currentLanguage);
}

function showLoading(isTour) {
  startup.querySelector('h1').textContent = isTour ? words.tourLoading : words.gameLoading;
  startup.querySelector('p').textContent = isTour ? words.tourDescription : words.gameDescription;
  startup.hidden = false;
}

function showFailure(isTour, error) {
  console.warn('Seoul Encore startup failed.', error);
  game.dataset.state = 'error';
  startup.hidden = true;
  failure.hidden = false;
  failure.querySelector('#failure-title').textContent = isTour ? words.tourError : words.gameError;
  failure.querySelector('#failure-detail').textContent = words.loadDetail;
  failure.querySelector('#error-back').textContent = words.back;
  retry.textContent = words.retry;
  retry.focus({preventScroll: true});
}

async function startScene(showPhone) {
  showLoading(false);
  try {
    await loadScript(source('babylonModule'));
    await loadScript(source('babylonLoaders'));
    const url = source('gameModule');
    const {startGame} = await beforeTimeout(import(url.href), url.pathname);
    header.inert = false;
    await startGame({openTour, showPhone});
  } catch (error) {
    header.inert = true;
    showFailure(false, error);
  }
}

async function startTour() {
  showLoading(true);
  try {
    await openTour(() => language);
    startup.hidden = true;
    tourDialog.addEventListener('close', () => void startScene(true), {once: true});
  } catch (error) {
    showFailure(true, error);
  }
}

if (entry.dataset.entryState !== 'failed') {
  entry.dataset.entryState = 'ready';
  retry.addEventListener('click', () => location.reload());
  document.documentElement.lang = language;
  const directTour = !location.hash && new URL(location.href).searchParams.get('start') === 'night-tour';
  if (directTour) void startTour();
  else void startScene(false);
}
