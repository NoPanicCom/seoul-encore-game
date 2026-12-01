const SVG = 'http://www.w3.org/2000/svg';
const WALK_SPEED = 540;

const copy = {
  tr: {back: 'Tur haritasına dön', moves: 'Yakındaki duraklar', walking: 'Yolda…'},
  ru: {back: 'К карте тура', moves: 'Ближайшие остановки', walking: 'В пути…'},
};

function element(tag, classes, content) {
  const node = document.createElement(tag);
  node.className = classes;
  if (content !== undefined) node.textContent = content;
  return node;
}

function svgElement(tag, attributes) {
  const node = document.createElementNS(SVG, tag);
  for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
  return node;
}

function button(classes, label) {
  const node = element('button', classes, label);
  node.type = 'button';
  return node;
}

function distance(from, to) {
  return Math.hypot(to.x - from.x, to.y - from.y);
}

function shortestPath(points, links, from, to) {
  const cost = points.map(() => Infinity);
  const previous = [];
  const remaining = new Set(points.keys());
  cost[from] = 0;
  while (remaining.size) {
    let nearest;
    for (const candidate of remaining) {
      if (nearest === undefined || cost[candidate] < cost[nearest]) nearest = candidate;
    }
    if (!Number.isFinite(cost[nearest])) break;
    if (nearest === to) {
      const path = [];
      for (let stop = to; stop !== from; stop = previous[stop]) path.push(stop);
      return path.reverse();
    }
    remaining.delete(nearest);
    for (const next of links[nearest]) {
      const nextCost = cost[nearest] + distance(points[nearest], points[next]);
      if (nextCost >= cost[next]) continue;
      cost[next] = nextCost;
      previous[next] = nearest;
    }
  }
  return [];
}

function makeMap(map, links, lang, move) {
  const svg = svgElement('svg', {
    class: 'tour-route-map tour-map', viewBox: '0 0 800 420',
    'data-tour-map': '', 'aria-hidden': 'true',
  });
  const art = svgElement('g', {'pointer-events': 'none'});
  art.innerHTML = map.art;
  const overlay = svgElement('g', {'data-tour-overlay': '', 'pointer-events': 'none'});
  const routes = svgElement('g', {'pointer-events': 'none'});
  for (const [from, to] of map.paths) {
    const start = map.points[from];
    const end = map.points[to];
    routes.append(svgElement('path', {
      class: 'tour-map-path',
      d: `M ${start.x} ${start.y} L ${end.x} ${end.y}`,
      fill: 'none', stroke: '#e5daff', 'stroke-width': 3,
      'stroke-dasharray': '4 8', 'stroke-linecap': 'round',
    }));
  }

  const stops = map.points.map(({x, y, label}, index) => {
    const stop = svgElement('g', {
      class: 'tour-map-point',
      transform: `translate(${x} ${y})`,
      'data-tour-point': index,
      'data-current': 'false',
      'data-reachable': 'false',
    });
    const title = svgElement('title', {});
    title.textContent = label[lang];
    stop.append(
      title,
      svgElement('circle', {r: 30, fill: 'transparent'}),
      svgElement('circle', {class: 'tour-map-point-ring', r: 12, fill: '#211833', stroke: map.color, 'stroke-width': 3}),
      svgElement('circle', {r: 4, fill: map.color, 'pointer-events': 'none'}),
    );
    stop.addEventListener('click', () => move(index));
    return stop;
  });

  const marker = svgElement('g', {class: 'tour-map-player tour-marker', 'pointer-events': 'none'});
  marker.append(
    svgElement('circle', {r: 15, fill: map.color, stroke: '#fff8ff', 'stroke-width': 2.5}),
    svgElement('path', {
      d: 'M 0 -7 Q 1 -1 7 0 Q 1 1 0 7 Q -1 1 -7 0 Q -1 -1 0 -7 Z',
      fill: '#221433',
    }),
  );
  svg.append(art, overlay, routes, ...stops, marker);

  function position(x, y) {
    marker.setAttribute('transform', `translate(${x} ${y})`);
  }

  function select(index) {
    const reachable = links[index];
    stops.forEach((stop, stopIndex) => {
      stop.dataset.current = String(stopIndex === index);
      stop.dataset.reachable = String(reachable.includes(stopIndex));
      stop.classList.toggle('is-current', stopIndex === index);
      stop.classList.toggle('is-reachable', reachable.includes(stopIndex));
    });
  }

  function showOverlay(markup) {
    overlay.innerHTML = markup ?? '';
  }

  return {svg, position, select, showOverlay};
}

export function renderRoute(container, map, lang, onComplete, onBack) {
  const text = copy[lang];
  const quest = map.createQuest();
  const links = map.points.map(() => []);
  for (const [from, to] of map.paths) {
    links[from].push(to);
    links[to].push(from);
  }
  let at = 0;
  let frame = null;
  let completed = false;
  let destroyed = false;
  const root = element('section', 'tour-route tour-player');
  root.style.setProperty('--tour-route-color', map.color);
  const header = element('header', 'tour-route-header');
  const back = button('tour-back tour-button', text.back);
  back.dataset.tourBack = '';
  back.addEventListener('click', onBack);
  const heading = element('h2', 'tour-route-title', map.name[lang]);
  heading.tabIndex = -1;
  header.append(back, heading);
  const intro = element('p', 'tour-route-intro', map.intro[lang]);
  const mapFrame = element('div', 'tour-map-frame');
  const drawnMap = makeMap(map, links, lang, move);
  mapFrame.append(drawnMap.svg);
  const controls = element('div', 'tour-route-controls');
  const location = element('h3', 'tour-location');
  location.tabIndex = -1;
  const hint = element('p', 'tour-hint');
  hint.dataset.tourHint = '';
  hint.setAttribute('role', 'status');
  const actions = element('div', 'tour-actions tour-route-actions');
  const reward = element('p', 'tour-result tour-reward');
  reward.setAttribute('role', 'status');
  reward.hidden = true;
  const moves = element('div', 'tour-moves tour-route-navigation');
  moves.setAttribute('role', 'group');
  moves.setAttribute('aria-label', text.moves);
  controls.append(location, hint, actions, reward, moves);
  root.append(header, intro, mapFrame, controls);
  container.replaceChildren(root);

  function paint(view = quest.view(at, lang)) {
    container.dataset.tourAt = String(at);
    location.textContent = map.points[at].label[lang];
    hint.textContent = view.hint;
    drawnMap.select(at);
    drawnMap.showOverlay(view.overlay);

    const focusedAction = document.activeElement?.dataset.tourAction;
    const actionButtons = view.actions.map(({id, label}) => {
      const control = button('tour-action tour-button', label);
      control.dataset.tourAction = id;
      control.addEventListener('click', () => paint(quest.act(at, id, lang)));
      return control;
    });
    actions.replaceChildren(...actionButtons);
    actions.hidden = actionButtons.length === 0;
    moves.replaceChildren(...links[at].map(next => {
      const control = button('tour-move tour-button', map.points[next].label[lang]);
      control.dataset.tourMove = String(next);
      control.addEventListener('click', event => move(next, event.detail === 0));
      return control;
    }));
    if (focusedAction !== undefined) {
      const nextFocus = actionButtons.find(control => control.dataset.tourAction === focusedAction);
      (nextFocus ?? actionButtons[0] ?? location).focus({preventScroll: true});
    }

    if (view.complete && !completed) {
      completed = true;
      const result = onComplete(map.id);
      if (result?.message) {
        reward.textContent = result.message;
        reward.dataset.saved = String(result.saved);
        reward.dataset.allComplete = String(result.allComplete);
        reward.hidden = false;
      }
    }
  }

  function arrive(destination, focusControls) {
    frame = null;
    at = destination;
    const stop = map.points[at];
    drawnMap.position(stop.x, stop.y);
    root.removeAttribute('aria-busy');
    paint();
    if (focusControls) (actions.firstElementChild ?? location).focus({preventScroll: true});
  }

  function move(destination, focusControls = false) {
    if (destroyed || frame !== null || destination === at) return;
    const path = shortestPath(map.points, links, at, destination);
    if (!path.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      arrive(destination, focusControls);
      return;
    }
    hint.textContent = text.walking;
    root.setAttribute('aria-busy', 'true');
    for (const control of [...actions.children, ...moves.children]) control.disabled = true;

    const legs = path.map((next, index) => {
      const to = map.points[next];
      const from = map.points[index === 0 ? at : path[index - 1]];
      return {from, to, length: distance(from, to)};
    });
    let started;
    function animate(now) {
      started ??= now;
      let remaining = (now - started) * WALK_SPEED / 1000;
      for (const {from, to, length} of legs) {
        if (remaining < length) {
          const progress = remaining / length;
          drawnMap.position(from.x + (to.x - from.x) * progress, from.y + (to.y - from.y) * progress);
          frame = window.requestAnimationFrame(animate);
          return;
        }
        remaining -= length;
      }
      arrive(destination, focusControls);
    }
    frame = window.requestAnimationFrame(animate);
  }

  const start = map.points[at];
  drawnMap.position(start.x, start.y);
  paint();
  heading.focus({preventScroll: true});

  return {
    destroy() {
      destroyed = true;
      if (frame !== null) window.cancelAnimationFrame(frame);
      if (root.parentNode === container) {
        delete container.dataset.tourAt;
        root.remove();
      }
    },
  };
}
