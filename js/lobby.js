import { studioTotals } from './studio.js';
const copy = {
    tr: {
        concert: 'Konser gecesi',
        start: 'Rol seç', world: 'Kulise gir',
        explore: 'Keşfet',
        city: 'Seul',
        nightTour: 'Seul Gece Turu',
        nightTourDetail: 'Üç rota, bir gece pasaportu',
        pets: 'Patili dostlar',
        studio: 'Stil stüdyosu',
        album: 'Albüm',
        replay: 'Konseri tekrar oyna',
        fan: 'Oyun fikri · Sofia',
        plan: 'Oyun planı',
    },
    ru: {
        concert: 'Вечер концерта',
        start: 'Выбрать роль', world: 'Войти за кулисы',
        explore: 'Исследуй',
        city: 'Сеул',
        nightTour: 'Ночной тур по Сеулу',
        nightTourDetail: 'Три маршрута и ночной паспорт',
        pets: 'Питомцы',
        studio: 'Гардероб',
        album: 'Альбом',
        replay: 'Сыграть концерт снова',
        fan: 'Идея игры · София',
        plan: 'План игры (TR)',
    },
};
const lineup = ['jisoo', 'jennie', 'rose', 'lisa'];
const art = {
    city: '<span class="el-phone"><i></i><b></b></span>',
    pets: '<img src="art/lobby/pet.webp" alt="" width="160" height="171">',
    studio: '<img src="art/lobby/styling.webp" alt="" width="166" height="224">',
    album: '<span class="el-stack"><img src="art/lobby/rose.webp" alt="" width="257" height="520"></span>',
};
function shortcut(id, name, count = '') {
    return `<button type="button" class="el-card el-card--${id}" data-act="${id}">
    <span class="el-card-label">${name}${count}</span>
    <span class="el-card-art" aria-hidden="true">${art[id]}</span>
    <i class="el-arrow" aria-hidden="true"></i>
  </button>`;
}
export function renderLobby(lang, count, total, hasReplay, resumeLabel = '', photoCount = 0) {
    const label = copy[lang];
    const albumCount = photoCount ? (lang === 'ru' ? 'Фото · ' : 'Foto · ') + photoCount : count + ' / ' + total;
    const portraits = lineup.map(member => `<span class="el-portrait">
    <img src="art/world/hero-${member}.webp" alt="" width="256" height="410">
  </span>`).join('');
    return `<div class="encore-lobby">
    <section class="el-cover" aria-labelledby="encore-title">
      <div class="el-marquee">
        <span>BLACKPINK</span>
        <span>${label.concert}</span>
      </div>
      <div class="el-lineup" aria-hidden="true">${portraits}</div>
      <span class="el-glint el-glint--left" aria-hidden="true"></span>
      <span class="el-glint el-glint--right" aria-hidden="true"></span>
      <h1 class="el-title" id="encore-title"><span>Seoul</span> <strong>Encore</strong></h1>
    </section>
    <div class="el-walks">
      <a class="el-3d" href="v2/"><img src="art/lobby/v2-concert.jpg" alt="" width="360" height="440"><span><small>YG · 3D</small><strong>${lang === 'ru' ? 'На сцену с Нари' : 'Nari’yle sahneye'}</strong></span></a>
      <a class="el-3d" href="v2/?start=hongdae"><img src="art/lobby/v2-hongdae.jpg" alt="" width="360" height="440"><span><small>HONGDAE · 3D</small><strong>${lang === 'ru' ? 'Прогулка с Пикселем' : 'Pixel’le gezintiye'}</strong></span></a>
      <a class="el-3d el-city" href="v2/?start=city"><img src="art/lobby/v2-city.jpg" alt="" width="640" height="280"><span><small>SEOUL · 3D</small><strong>${lang === 'ru' ? 'Открыть кварталы Сеула' : 'Seul mahallelerini keşfet'}</strong></span></a>
      <a class="el-night-ticket" href="v2/?start=night-tour">
        <span class="el-night-ticket-icon" aria-hidden="true"></span>
        <span class="el-night-ticket-copy"><strong>${label.nightTour}</strong><small>${label.nightTourDetail}</small></span>
        <span class="el-night-ticket-stub" aria-hidden="true"><i class="el-arrow"></i></span>
      </a>
    </div>
    <button type="button" class="el-chapter" data-act="chapter"><span class="el-chapter-copy"><strong>${lang === 'ru' ? 'Два дня в Сеуле' : 'Seul’de İki Gün'}</strong><small>${lang === 'ru' ? 'Из отеля на сцену с Нари' : 'Otelden Nari’yle sahneye'}</small></span><span class="el-chapter-arrow" aria-hidden="true">→</span></button>
    <button type="button" class="el-start" data-act="random">
      <span class="el-play" aria-hidden="true"></span>
      <strong>${lang === 'ru' ? 'Вытянуть роль' : 'Rolünü kurayla çek'}</strong>
      <i class="el-arrow" aria-hidden="true"></i>
    </button>
    <div class="concert-entries">
      <button class="secondary" data-act="arena">${lang === 'ru' ? 'На концерт BLACKPINK' : 'BLACKPINK konserine git'}</button>
      <button class="secondary" data-act="shop">${lang === 'ru' ? 'Купить лайтстик' : 'Lightstick satın al'}</button>
    </div>
    <button type="button" class="el-role-select secondary" data-act="walk">${lang === 'ru' ? 'Гулять по Сеулу за Софию' : 'Sofia ile Seul’de yürü'}</button>
    <button type="button" class="el-role-select secondary" data-act="world">${label.world}</button>
    <button type="button" class="el-role-select secondary" data-act="start">${label.start}</button>
    ${resumeLabel ? `<button class="resume" data-act="resume">${resumeLabel}</button>` : ''}
    <nav class="el-shortcuts" aria-labelledby="encore-explore">
      <h2 id="encore-explore">${label.explore}</h2>
      <div class="el-grid">
        ${shortcut('city', label.city)}
        ${shortcut('pets', label.pets)}
        ${shortcut('studio', label.studio, '<span class="el-count">' + (lang === 'ru' ? studioTotals.outfits + ' образа · ' + studioTotals.pieces + ' предмета' : studioTotals.outfits + ' görünüm · ' + studioTotals.pieces + ' parça') + '</span>')}
        ${shortcut('album', label.album, `<span class="el-count">${albumCount}</span>`)}
      </div>
    </nav>
    <button type="button" class="el-role-select secondary" data-act="official-home">${lang === 'ru' ? '♫ Официальные клипы BLACKPINK' : '♫ BLACKPINK’in resmî klipleri'}</button>
    ${hasReplay ? `<button type="button" class="el-replay" data-act="replay">
      <span class="el-replay-icon" aria-hidden="true"></span>
      <strong>${label.replay}</strong>
      <i class="el-arrow" aria-hidden="true"></i>
    </button>` : ''}
    <footer class="el-footer">
      <span>${label.fan}</span>
      <a href="tasarim-odasi.html" lang="tr">${label.plan}</a>
    </footer>
  </div>`;
}
