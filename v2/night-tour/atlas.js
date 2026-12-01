import han from './han.js';
import market from './market.js';
import namsan from './namsan.js';
import {createPassport, routeIds} from './passport.js';
import {renderRoute} from './player.js';

const maps = [han, market, namsan];
const copy = {
  tr: {
    title: 'Seul Gece Turu',
    intro: 'Bir rota seç, görevini tamamla ve pasaportuna bir damga ekle.',
    close: 'Gece turunu kapat',
    passport: 'Tur pasaportu',
    progress: count => `${count}/3 damga`,
    earned: 'Damga kazanıldı',
    locked: 'Henüz kazanılmadı',
    open: 'Rotaya çık',
    replay: 'Tekrar oyna',
    saved: 'Damga pasaportuna eklendi.',
    alreadySaved: 'Bu rotanın damgası pasaportunda.',
    pending: 'Damgan şimdilik bu oturumda. Tarayıcıya kaydedilemedi.',
    pendingAtlas: 'Bazı damgalar yalnızca bu oturumda görünüyor.',
    retrySave: 'Kaydı yeniden dene',
    finaleTitle: 'Seul’den bir gece kartı',
    finaleText: 'Suyun ışığını, pazarın sesini ve Namsan’ın yıldızlarını tek gecede topladın.',
    finaleUnlocked: 'Üç damgayı da topladın! Gece kartın pasaportunda açıldı.',
  },
  ru: {
    title: 'Ночной тур по Сеулу',
    intro: 'Выбери маршрут, выполни задание и получи штамп в паспорт.',
    close: 'Закрыть ночной тур',
    passport: 'Паспорт путешествия',
    progress: count => `Штампы: ${count} из 3`,
    earned: 'Штамп получен',
    locked: 'Штамп пока не получен',
    open: 'В путь',
    replay: 'Пройти снова',
    saved: 'Штамп добавлен в твой паспорт.',
    alreadySaved: 'Штамп этого маршрута уже в паспорте.',
    pending: 'Штамп получен на эту игру. Браузер не смог его сохранить.',
    pendingAtlas: 'Некоторые штампы видны только в этой игре.',
    retrySave: 'Повторить сохранение',
    finaleTitle: 'Ночная открытка из Сеула',
    finaleText: 'За одну ночь ты собрала свет реки, звуки рынка и звёзды над Намсаном.',
    finaleUnlocked: 'Все три штампа собраны! В паспорте открылась открытка.',
  },
};

const stampSymbols = {
  han: '<path d="M3 9c2-3 4-3 6 0s4 3 6 0 4-3 6 0M3 15c2-3 4-3 6 0s4 3 6 0 4-3 6 0"/>',
  market: '<path d="M4 10v10h16V10M2 10l2-6h16l2 6H2Zm7 0 1-6m5 6-1-6m-5 16v-6h6v6"/>',
  namsan: '<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2Z"/>',
};

function node(tag, className, value) {
  const element = document.createElement(tag);
  element.className = className;
  if (value !== undefined) element.textContent = value;
  return element;
}

function button(className, value) {
  const element = node('button', className, value);
  element.type = 'button';
  return element;
}

function preview(map, className) {
  const image = node('img', className);
  image.alt = '';
  image.width = 800;
  image.height = 420;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="420" viewBox="0 0 800 420">${map.art}</svg>`;
  image.src = `data:image/svg+xml,${encodeURIComponent(svg)}`;
  return image;
}

function symbol(id, className) {
  const element = node('span', className);
  element.setAttribute('aria-hidden', 'true');
  element.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${stampSymbols[id]}</svg>`;
  return element;
}

export function createNightTour(dialog) {
  const passport = createPassport();
  const header = node('header', 'tour-chrome');
  const title = node('h2', 'tour-title');
  title.id = 'night-tour-title';
  const dismiss = button('tour-close', '×');
  dismiss.dataset.tourClose = '';
  const content = node('div', 'tour-content');
  header.append(title, dismiss);
  dialog.append(header, content);

  let route;
  let opener;
  let lang = 'ru';

  function setScreen(screen) {
    route?.destroy();
    route = undefined;
    dialog.dataset.tourScreen = screen;
    content.replaceChildren();
    dialog.scrollTop = 0;
  }

  function showAtlas(focusRouteId) {
    setScreen('atlas');
    const words = copy[lang];
    const {earned, pending} = passport.read();
    const intro = node('p', 'tour-intro', words.intro);
    const cards = node('div', 'tour-grid');
    let focusedCard;

    for (const map of maps) {
      const card = button('tour-card');
      card.dataset.tourRoute = map.id;
      card.style.setProperty('--tour-card-color', map.color);
      const artwork = preview(map, 'tour-card-art');
      const cover = node('span', 'tour-card-cover');
      cover.append(artwork, symbol(map.id, 'tour-card-icon'));
      const label = node('span', 'tour-card-label', map.name[lang]);
      const action = node('span', 'tour-card-action', earned.has(map.id) ? words.replay : words.open);
      const arrow = node('span', 'tour-card-arrow', '↗');
      arrow.setAttribute('aria-hidden', 'true');
      action.append(arrow);
      const caption = node('span', 'tour-card-caption');
      caption.append(label, action);
      card.append(cover, caption);
      card.addEventListener('click', () => showRoute(map));
      cards.append(card);
      if (map.id === focusRouteId) focusedCard = card;
    }

    const page = node('section', 'tour-passport');
    const passportHeader = node('header', 'tour-passport-header');
    passportHeader.append(node('h3', 'tour-passport-title', words.passport), node('p', 'tour-progress', words.progress(earned.size)));
    const stamps = node('ul', 'tour-stamps');
    for (const map of maps) {
      const stamp = node('li', 'tour-stamp');
      stamp.dataset.tourStamp = map.id;
      stamp.dataset.earned = String(earned.has(map.id));
      stamp.style.setProperty('--tour-card-color', map.color);
      const status = node('span', 'tour-sr-only', earned.has(map.id) ? words.earned : words.locked);
      const name = node('span', 'tour-stamp-name', map.name[lang]);
      stamp.append(symbol(map.id, 'tour-stamp-icon'), name, status);
      stamps.append(stamp);
    }
    page.append(passportHeader, stamps);

    if (pending.size > 0) {
      const warning = node('div', 'tour-pending');
      const retry = button('tour-button', words.retrySave);
      retry.addEventListener('click', () => {
        for (const id of pending) passport.award(id);
        showAtlas();
        (content.querySelector('.tour-pending button') || dismiss).focus();
      });
      warning.append(node('p', '', words.pendingAtlas), retry);
      page.append(warning);
    }

    const finale = node('section', 'tour-finale');
    finale.dataset.tourFinale = '';
    finale.hidden = earned.size !== routeIds.length;
    const finalArt = node('div', 'tour-finale-art');
    finalArt.setAttribute('aria-hidden', 'true');
    for (const map of maps) finalArt.append(preview(map, 'tour-finale-panel'));
    const finalCaption = node('div', 'tour-finale-copy');
    finalCaption.append(node('h3', 'tour-finale-title', words.finaleTitle), node('p', '', words.finaleText));
    finale.append(finalArt, finalCaption);
    content.append(intro, cards, page, finale);
    focusedCard?.focus();
  }

  function showRoute(map) {
    setScreen('route');
    const words = copy[lang];
    route = renderRoute(content, map, lang, () => {
      const {earned, pending, saved, first} = passport.award(map.id);
      const allComplete = earned.size === routeIds.length;
      let message = saved ? (first ? words.saved : words.alreadySaved) : words.pending;
      if (allComplete && first) message += ` ${words.finaleUnlocked}`;
      if (saved && pending.size > 0) message += ` ${words.pendingAtlas}`;
      return {message, saved, allComplete};
    }, () => showAtlas(map.id));
  }

  function close() {
    if (dialog.open) dialog.close();
  }

  dismiss.addEventListener('click', close);
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    setScreen('atlas');
    opener?.focus();
    opener = undefined;
  });

  function open(language) {
    if (dialog.open) return;
    lang = language === 'tr' ? 'tr' : 'ru';
    const words = copy[lang];
    opener = document.activeElement;
    title.textContent = words.title;
    dismiss.setAttribute('aria-label', words.close);
    dialog.lang = lang;
    showAtlas();
    dialog.showModal();
    dismiss.focus();
  }

  return {open, close};
}
